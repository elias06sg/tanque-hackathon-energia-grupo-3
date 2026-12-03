import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ahorroEstimadoMes, cumplimientoMes, fechaLocal, proyectarMes, type Parametros } from '@/lib/energia';
import { numero, pesos, porcentaje } from '@/lib/formato';
import { exigirUsuario, sitioVisible } from '@/lib/servidor/acceso';
import { contratoDelSitio } from '@/lib/servidor/datos';
import { inicioMesLocal } from '@/lib/servidor/ingesta';
import { leerTodo, supabaseAdmin } from '@/lib/servidor/supabase';
import { instanteActual } from '@/lib/servidor/reloj';
import { EnVivo, type AlertaVivo, type LecturaVivo } from './EnVivo';

type Hora = { hora: string; kwh: number; kvarh_ind: number; kvarh_cap: number; kvarh_penalizada: number; fp_promedio: number | null; n_lecturas: number };

// RF-17 y RF-18. Tablero del sitio: lo de ahora en vivo y el cumplimiento del mes.
export default async function Tablero({ params }: PageProps<'/sitios/[id]/tablero'>) {
  const { id } = await params;
  const u = await exigirUsuario();
  const sitio = await sitioVisible(u, id);
  if (!sitio) notFound();
  const contrato = await contratoDelSitio(id);
  if (!contrato)
    return (
      <main>
        <h1>{sitio.nombre}</h1>
        <p>El tablero se activa cuando el sitio tiene contrato.</p>
      </main>
    );

  const db = supabaseAdmin();
  const ahora = instanteActual();
  const inicioMes = inicioMesLocal(ahora);
  const [{ data: param }, horasFilas, { data: lecturas }, { data: alertas }] = await Promise.all([
    db.from('parametros').select('datos').eq('id', contrato.parametros_id).single(),
    leerTodo<Hora>((a, b) =>
      db
        .from('lecturas_hora')
        .select('*')
        .eq('sitio_id', id)
        .gte('hora', new Date(inicioMes).toISOString())
        .order('hora')
        .range(a, b),
    ),
    db
      .from('lecturas')
      .select('ts, p_kw, q_ind_kvar, q_cap_kvar, fp, pasos_activos')
      .eq('sitio_id', id)
      .gte('ts', new Date(ahora - 3600_000).toISOString())
      .order('ts', { ascending: false })
      .limit(720),
    db.from('alertas').select('id, tipo, mensaje, inicio, fin, estado').eq('sitio_id', id).order('inicio', { ascending: false }).limit(50),
  ]);
  const p = param?.datos as Parametros;
  const lb = contrato.lineas_base;
  const cargoD = Number(lb.cargo_d_prom ?? 0);

  const horas = horasFilas.map((h) => ({
    hora: h.hora,
    kwh: Number(h.kwh),
    kvarhInd: Number(h.kvarh_ind),
    kvarhCap: Number(h.kvarh_cap),
    kvarhPenalizada: Number(h.kvarh_penalizada),
    fpPromedio: h.fp_promedio == null ? null : Number(h.fp_promedio),
    nLecturas: h.n_lecturas,
  }));
  const c = cumplimientoMes(horas, p.umbralesAlerta.metaCumplimiento, cargoD);

  // Penalización por día (hora de Colombia) para proyectar el mes.
  const porDia = new Map<string, number>();
  for (const h of horas) porDia.set(fechaLocal(h.hora), (porDia.get(fechaLocal(h.hora)) ?? 0) + h.kvarhPenalizada * cargoD);
  const hoy = fechaLocal(new Date(ahora).toISOString());
  const [anio, mes, dia] = hoy.split('-').map(Number);
  const diasMes = new Date(Date.UTC(anio, mes, 0)).getUTCDate();
  const proy = proyectarMes(c.cobroAcumulado, [...porDia.values()], dia, diasMes, p.umbralesAlerta.diasProyeccion);
  const kwhMes = horas.reduce((s, h) => s + h.kwh, 0);
  const ahorro = ahorroEstimadoMes(Number(lb.exceso_por_kwh) * kwhMes, c.kvarhPenalizada, cargoD);

  return (
    <main>
      <p>
        <Link href={`/sitios/${id}`}>← {sitio.nombre}</Link> · <Link href={`/sitios/${id}/cuenta`}>Estado de cuenta</Link>
      </p>
      <h1>Tablero · {sitio.nombre}</h1>

      <EnVivo
        sitioId={id}
        lecturasIniciales={((lecturas ?? []) as LecturaVivo[]).reverse()}
        alertasIniciales={(alertas ?? []) as AlertaVivo[]}
        numPasos={contrato.recomendaciones?.num_pasos ?? null}
      />

      <section>
        <h2>Cumplimiento del mes</h2>
        <dl>
          <dt>Horas sin exceso</dt>
          <dd>
            {porcentaje(c.pctCumplimiento)} ({c.horasSinExceso} de {c.horasConDatos} h) · meta {porcentaje(p.umbralesAlerta.metaCumplimiento, 0)} ·{' '}
            {c.cumpleMeta ? 'Cumple' : 'No cumple'}
          </dd>
          <dt>Días con exceso</dt>
          <dd>
            {c.diasConExceso} de {p.reglaCobro.diasParaM} (a los {p.reglaCobro.diasParaM} el operador aplica el factor M)
          </dd>
          <dt>Reactiva penalizada en el mes</dt>
          <dd>{numero(c.kvarhPenalizada)} kVArh</dd>
          <dt>Cobro acumulado</dt>
          <dd>{pesos(c.cobroAcumulado)}</dd>
          <dt>Cobro proyectado a fin de mes</dt>
          <dd>
            {pesos(proy.proyectado)}
            {proy.avisos.length ? ` (${proy.avisos.join('; ')})` : ''}
          </dd>
          <dt>Ahorro estimado del mes frente a la línea base</dt>
          <dd>
            {pesos(ahorro.cop)} ({porcentaje(ahorro.porcentaje, 0)} menos reactiva penalizada)
          </dd>
        </dl>
        <p>Se actualiza cada minuto. El ahorro oficial sale de la factura del mes.</p>
      </section>
    </main>
  );
}
