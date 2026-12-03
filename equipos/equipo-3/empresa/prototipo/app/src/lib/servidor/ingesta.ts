// Lógica de la ingesta. Ver docs/arquitectura.md, sección 5.
import { createHash } from 'node:crypto';
import {
  diasConExceso,
  evaluarAlertas,
  factorPotencia,
  resumirHora,
  type Lectura,
  type TipoAlerta,
} from '@/lib/energia';
import { leerTodo, parametrosActivos, supabaseAdmin } from './supabase';

export const MAX_LOTE = 1000;
const HORA_MS = 3600_000;

export const huellaToken = (token: string) => createHash('sha256').update(token).digest('hex');

type Rechazo = { indice: number; motivo: string };

/** Valida el cuerpo de la petición. Pura: se prueba sin base de datos. */
export function validarLote(cuerpo: unknown, ahora: number): { lecturas: (Lectura & { indice: number })[]; rechazadas: Rechazo[] } | { error: string } {
  const lista = (cuerpo as { lecturas?: unknown })?.lecturas;
  if (!Array.isArray(lista)) return { error: 'El cuerpo debe ser { "lecturas": [...] }' };
  if (lista.length < 1 || lista.length > MAX_LOTE) return { error: `Se aceptan de 1 a ${MAX_LOTE} lecturas por petición` };
  const lecturas: (Lectura & { indice: number })[] = [];
  const rechazadas: Rechazo[] = [];
  lista.forEach((x: Record<string, unknown>, indice) => {
    const t = typeof x?.ts === 'string' ? Date.parse(x.ts) : NaN;
    const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : NaN);
    const p = num(x?.p_kw);
    const qi = num(x?.q_ind_kvar);
    const qc = x?.q_cap_kvar == null ? 0 : num(x.q_cap_kvar);
    const pasos = x?.pasos_activos == null ? null : num(x.pasos_activos);
    if (Number.isNaN(t)) return rechazadas.push({ indice, motivo: 'Hora no válida' });
    if (t > ahora + 60_000) return rechazadas.push({ indice, motivo: 'Hora en el futuro' });
    if ([p, qi, qc].some((v) => Number.isNaN(v) || v < 0))
      return rechazadas.push({ indice, motivo: 'Potencias faltantes o negativas' });
    if (pasos != null && (Number.isNaN(pasos) || pasos < 0)) return rechazadas.push({ indice, motivo: 'Pasos no válidos' });
    lecturas.push({ indice, ts: new Date(t).toISOString(), pKw: p, qIndKvar: qi, qCapKvar: qc, pasosActivos: pasos });
  });
  return { lecturas, rechazadas };
}

/** Inicio (UTC) del mes de Colombia que contiene el instante. */
export function inicioMesLocal(ms: number): number {
  const d = new Date(ms - 5 * HORA_MS);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) + 5 * HORA_MS;
}

type FilaLectura = { ts: string; p_kw: number; q_ind_kvar: number; q_cap_kvar: number; pasos_activos: number | null };
const aLectura = (f: FilaLectura): Lectura => ({
  ts: f.ts,
  pKw: Number(f.p_kw),
  qIndKvar: Number(f.q_ind_kvar),
  qCapKvar: Number(f.q_cap_kvar),
  pasosActivos: f.pasos_activos,
});

/** Guarda el lote, actualiza el resumen por hora y evalúa las alertas. */
export async function procesarLote(dispositivo: { id: string; sitio_id: string }, lecturas: Lectura[]) {
  const db = supabaseAdmin();
  const { datos: params } = await parametrosActivos();
  const sitio = dispositivo.sitio_id;

  // 1. Guardar. Repetir una lectura (mismo dispositivo y hora) no la duplica.
  const filas = lecturas.map((l) => {
    const fp = factorPotencia(l.pKw, l.qIndKvar, l.qCapKvar);
    return {
      dispositivo_id: dispositivo.id,
      sitio_id: sitio,
      ts: l.ts,
      p_kw: l.pKw,
      q_ind_kvar: l.qIndKvar,
      q_cap_kvar: l.qCapKvar,
      fp: fp.ok ? fp.valor.fp : null,
      pasos_activos: l.pasosActivos ?? null,
    };
  });
  const { error } = await db.from('lecturas').upsert(filas, { onConflict: 'dispositivo_id,ts', ignoreDuplicates: true });
  if (error) throw new Error(error.message);

  // 2. Recalcular las horas afectadas con todas sus lecturas.
  const horas = [...new Set(lecturas.map((l) => Math.floor(Date.parse(l.ts) / HORA_MS) * HORA_MS))].sort((a, b) => a - b);
  const desde = new Date(horas[0]).toISOString();
  const hasta = new Date(horas[horas.length - 1] + HORA_MS).toISOString();
  const guardadas = await leerTodo<FilaLectura>((a, b) =>
    db
      .from('lecturas')
      .select('ts, p_kw, q_ind_kvar, q_cap_kvar, pasos_activos')
      .eq('sitio_id', sitio)
      .gte('ts', desde)
      .lt('ts', hasta)
      .order('ts')
      .range(a, b),
  );
  const resumenes = horas.map((h) => {
    const r = resumirHora(new Date(h).toISOString(), guardadas.map(aLectura), params.reglaCobro, params.umbralesAlerta.huecoMaxMin);
    return {
      sitio_id: sitio,
      hora: r.hora,
      kwh: r.kwh,
      kvarh_ind: r.kvarhInd,
      kvarh_cap: r.kvarhCap,
      kvarh_penalizada: r.kvarhPenalizada,
      fp_promedio: r.fpPromedio,
      n_lecturas: r.nLecturas,
    };
  });
  const { error: e2 } = await db.from('lecturas_hora').upsert(resumenes, { onConflict: 'sitio_id,hora' });
  if (e2) throw new Error(e2.message);

  // 3. Alertas, solo con la lectura más reciente del lote (la precarga no abre alertas del pasado).
  const ultima = Math.max(...lecturas.map((l) => Date.parse(l.ts)));
  if (Date.now() - ultima > 15 * 60_000) return;
  await revisarAlertas(sitio, ultima, params);
}

async function revisarAlertas(sitio: string, ahora: number, params: Awaited<ReturnType<typeof parametrosActivos>>['datos']) {
  const db = supabaseAdmin();
  const u = params.umbralesAlerta;
  const [ventana, horasMes, activas, contrato] = await Promise.all([
    db
      .from('lecturas')
      .select('ts, p_kw, q_ind_kvar, q_cap_kvar, pasos_activos')
      .eq('sitio_id', sitio)
      .gt('ts', new Date(ahora - u.ventanaMin * 60_000).toISOString())
      .lte('ts', new Date(ahora).toISOString())
      .order('ts'),
    db
      .from('lecturas_hora')
      .select('hora, kvarh_penalizada')
      .eq('sitio_id', sitio)
      .gte('hora', new Date(inicioMesLocal(ahora)).toISOString()),
    db.from('alertas').select('id, tipo').eq('sitio_id', sitio).eq('estado', 'activa'),
    db.from('contratos').select('recomendaciones(kvar_por_paso)').eq('sitio_id', sitio).neq('estado', 'terminado').limit(1).maybeSingle(),
  ]);
  // Sin tipos generados, Supabase puede devolver la relación como objeto o como lista.
  const rel = contrato.data?.recomendaciones as unknown;
  const rec = (Array.isArray(rel) ? rel[0] : rel) as { kvar_por_paso: number | null } | undefined;
  const kvarPorPaso = rec?.kvar_por_paso ?? null;
  const r = evaluarAlertas({
    ahora: new Date(ahora).toISOString(),
    lecturas: (ventana.data ?? []).map(aLectura),
    activas: (activas.data ?? []).map((a) => a.tipo as TipoAlerta),
    fpObjetivo: params.fpObjetivo,
    diasConExceso: diasConExceso((horasMes.data ?? []).map((h) => ({ hora: h.hora, kvarhPenalizada: Number(h.kvarh_penalizada) }))),
    kvarPorPaso: kvarPorPaso == null ? null : Number(kvarPorPaso),
    umbrales: u,
  });
  if (r.abrir.length)
    await db.from('alertas').insert(r.abrir.map((a) => ({ sitio_id: sitio, ...a, inicio: new Date(ahora).toISOString() })));
  for (const tipo of r.cerrar)
    await db
      .from('alertas')
      .update({ estado: 'cerrada', fin: new Date(ahora).toISOString() })
      .eq('sitio_id', sitio)
      .eq('tipo', tipo)
      .eq('estado', 'activa');
}
