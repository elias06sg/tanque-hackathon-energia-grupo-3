// Estimación del diagnóstico: corre el motor con las facturas del sitio y guarda el resultado.
// Sin revisar permisos: quien la llama ya verificó que el sitio es del usuario.
import { diagnosticar, type Parametros } from '@/lib/energia';
import { aFactura, catalogo, facturasDelSitio } from './datos';
import { parametrosActivos, supabaseAdmin } from './supabase';

/** Corre el motor con las facturas (y los datos de campo, si hay) y guarda la recomendación preliminar. */
export async function calcular(sitioId: string, horas: number | null, params: Parametros, campo?: { pMedidaKw?: number | null; thdCorriente?: number | null }) {
  const facturas = (await facturasDelSitio(sitioId)).filter((f) => !f.liquidada).map(aFactura);
  if (facturas.length === 0) return { error: 'Cargue al menos una factura' } as const;
  const r = diagnosticar(facturas, horas, params, await catalogo(), campo);
  if (!r.ok) return { error: r.error } as const;
  return { r } as const;
}

export async function guardarPreliminar(diagnosticoId: string, banco: NonNullable<Extract<ReturnType<typeof diagnosticar>, { ok: true }>['valor']['banco']>) {
  const db = supabaseAdmin();
  await db.from('recomendaciones').update({ vigente: false }).eq('diagnostico_id', diagnosticoId).eq('vigente', true);
  const b = banco.banco;
  const { error: e } = await db.from('recomendaciones').insert({
    diagnostico_id: diagnosticoId,
    etapa: 'preliminar',
    origen: 'sistema',
    kvar_calculado: banco.qcConMargen,
    kvar_recomendado: b?.kvarTotal ?? banco.qcConMargen,
    tipo_banco: banco.tipo,
    num_pasos: b?.numPasos ?? null,
    kvar_por_paso: b ? b.kvarTotal / b.numPasos : null,
    catalogo_banco_id: b?.id ?? null,
    costo_banco: b?.precioReferencia ?? null,
  });
  if (e) throw new Error(e.message);
}

/** Calcula y guarda la estimación del sitio (estado 'estimado'). Devuelve el id y el veredicto. */
export async function estimarSitio(sitioId: string, horas: number | null, previoId: string | null): Promise<{ error: string } | { id: string; veredicto: string }> {
  const params = await parametrosActivos();
  const c = await calcular(sitioId, horas, params.datos);
  if ('error' in c) return { error: c.error! };
  const v = c.r.valor;
  const fila = {
    sitio_id: sitioId,
    parametros_id: params.id,
    estado: 'estimado',
    veredicto: v.veredicto,
    perdida_anual: v.perdidaAnual,
    ahorro_mensual_esperado: v.ahorroMensual,
    m_maximo: v.mMaximo,
    resultado: { ...v, avisos: c.r.avisos },
  };
  const db = supabaseAdmin();
  const { data, error: e } = previoId
    ? await db.from('diagnosticos').update(fila).eq('id', previoId).select('id').single()
    : await db.from('diagnosticos').insert(fila).select('id').single();
  if (e) return { error: e.message };
  await guardarPreliminar(data.id, v.banco);
  return { id: data.id, veredicto: v.veredicto };
}
