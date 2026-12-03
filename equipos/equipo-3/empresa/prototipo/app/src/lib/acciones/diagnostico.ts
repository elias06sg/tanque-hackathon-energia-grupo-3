'use server';
// Acciones del diagnóstico: empresa, sitios, facturas, estimación y visita.
import { revalidatePath } from 'next/cache';
import { diagnosticar, type Parametros } from '@/lib/energia';
import { exigirUsuario, sitioVisible } from '@/lib/servidor/acceso';
import { aFactura, catalogo, diagnosticoDelSitio, diagnosticoPorId, facturasDelSitio } from '@/lib/servidor/datos';
import { esEquipo, parametrosActivos, supabaseAdmin } from '@/lib/servidor/supabase';
import { error, num, texto, type Estado } from './estado';
import { leerFactura } from './factura-form';
import { facturasEjemplo } from '@/lib/servidor/facturas-ejemplo';

const EDITABLE = ['borrador', 'estimado'];

function leerSitio(d: FormData) {
  const nombre = texto(d, 'sitio_nombre');
  const nivel = num(d, 'nivel_tension');
  const horas = num(d, 'horas_operacion_mes');
  if (!nombre) return 'Escriba el nombre del sitio';
  if (nivel == null || ![1, 2, 3, 4].includes(nivel)) return 'El nivel de tensión va de 1 a 4';
  if (horas != null && !(horas > 0 && horas <= 744)) return 'Las horas de operación al mes van de 1 a 744';
  return { nombre, nivel_tension: nivel, horas_operacion_mes: horas };
}

export async function registrarEmpresa(_: Estado, d: FormData): Promise<Estado> {
  const u = await exigirUsuario();
  if (u.clienteId) return error('Su usuario ya tiene una empresa');
  const razon = texto(d, 'razon_social');
  const nit = texto(d, 'nit');
  if (!razon || !nit) return error('Escriba la razón social y el NIT');
  const sitio = leerSitio(d);
  if (typeof sitio === 'string') return error(sitio);
  const db = supabaseAdmin();
  const { data: cliente, error: e1 } = await db
    .from('clientes')
    .insert({ razon_social: razon, nit, ciudad: texto(d, 'ciudad') })
    .select('id')
    .single();
  if (e1) return error(e1.code === '23505' ? 'Ya hay una empresa registrada con ese NIT' : e1.message);
  await db.from('perfiles').update({ cliente_id: cliente.id }).eq('id', u.id);
  const { error: e2 } = await db.from('sitios').insert({ cliente_id: cliente.id, ...sitio });
  if (e2) return error(e2.message);
  revalidatePath('/cliente');
  return { mensaje: 'Empresa registrada' };
}

export async function crearSitio(_: Estado, d: FormData): Promise<Estado> {
  const u = await exigirUsuario();
  if (!u.clienteId) return error('Primero registre su empresa');
  const sitio = leerSitio(d);
  if (typeof sitio === 'string') return error(sitio);
  const { error: e } = await supabaseAdmin().from('sitios').insert({ cliente_id: u.clienteId, ...sitio });
  if (e) return error(e.message);
  revalidatePath('/cliente');
  return { mensaje: 'Sitio agregado' };
}

/** Las facturas del diagnóstico se pueden cambiar mientras no se haya pedido la visita. */
async function puedeEditarFacturas(sitioId: string) {
  const diag = await diagnosticoDelSitio(sitioId);
  return !diag || EDITABLE.includes(diag.estado);
}

export async function guardarFactura(sitioId: string, _: Estado, d: FormData): Promise<Estado> {
  const u = await exigirUsuario();
  if (!(await sitioVisible(u, sitioId))) return error('Sitio no encontrado');
  if (!(await puedeEditarFacturas(sitioId))) return error('El diagnóstico ya avanzó: las facturas no se pueden cambiar');
  const f = leerFactura(d);
  if (typeof f === 'string') return error(f);
  const db = supabaseAdmin();
  const { data: previa } = await db
    .from('facturas')
    .select('id, liquidaciones(id)')
    .eq('sitio_id', sitioId)
    .eq('periodo_inicio', f.periodo_inicio)
    .maybeSingle();
  const liq = previa?.liquidaciones as unknown;
  if (Array.isArray(liq) ? liq.length : liq) return error('Esa factura ya se usó en una liquidación');
  const { error: e } = await db
    .from('facturas')
    .upsert({ sitio_id: sitioId, ...f, origen: 'manual', revisada: true }, { onConflict: 'sitio_id,periodo_inicio' });
  if (e) return error(e.message);
  // Las facturas cambiaron: la estimación anterior ya no vale.
  await db.from('diagnosticos').update({ estado: 'borrador' }).eq('sitio_id', sitioId).eq('estado', 'estimado');
  revalidatePath(`/sitios/${sitioId}`);
  return { mensaje: previa ? 'Factura actualizada' : 'Factura guardada' };
}

export async function eliminarFactura(sitioId: string, facturaId: string, _: Estado): Promise<Estado> {
  const u = await exigirUsuario();
  if (!(await sitioVisible(u, sitioId))) return error('Sitio no encontrado');
  if (!(await puedeEditarFacturas(sitioId))) return error('El diagnóstico ya avanzó: las facturas no se pueden cambiar');
  const db = supabaseAdmin();
  const { error: e } = await db.from('facturas').delete().eq('id', facturaId).eq('sitio_id', sitioId);
  if (e) return error(e.message);
  await db.from('diagnosticos').update({ estado: 'borrador' }).eq('sitio_id', sitioId).eq('estado', 'estimado');
  revalidatePath(`/sitios/${sitioId}`);
  return { mensaje: 'Factura eliminada' };
}

/** Corre el motor con las facturas (y los datos de campo, si hay) y guarda la recomendación preliminar. */
async function calcular(sitioId: string, horas: number | null, params: Parametros, campo?: { pMedidaKw?: number | null; thdCorriente?: number | null }) {
  const facturas = (await facturasDelSitio(sitioId)).filter((f) => !f.liquidada).map(aFactura);
  if (facturas.length === 0) return { error: 'Cargue al menos una factura' } as const;
  const r = diagnosticar(facturas, horas, params, await catalogo(), campo);
  if (!r.ok) return { error: r.error } as const;
  return { r } as const;
}

async function guardarPreliminar(diagnosticoId: string, banco: NonNullable<Extract<ReturnType<typeof diagnosticar>, { ok: true }>['valor']['banco']>) {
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

export async function calcularEstimacion(sitioId: string, _: Estado): Promise<Estado> {
  const u = await exigirUsuario();
  const sitio = await sitioVisible(u, sitioId);
  if (!sitio) return error('Sitio no encontrado');
  const previo = await diagnosticoDelSitio(sitioId);
  if (previo && !EDITABLE.includes(previo.estado)) return error('El diagnóstico ya avanzó a la visita');
  const params = await parametrosActivos();
  const c = await calcular(sitioId, sitio.horas_operacion_mes, params.datos);
  if ('error' in c) return error(c.error!);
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
  const { data, error: e } = previo
    ? await db.from('diagnosticos').update(fila).eq('id', previo.id).select('id').single()
    : await db.from('diagnosticos').insert(fila).select('id').single();
  if (e) return error(e.message);
  await guardarPreliminar(data.id, v.banco);
  revalidatePath(`/sitios/${sitioId}`);
  return { mensaje: 'Estimación calculada' };
}

export async function solicitarVisita(diagnosticoId: string, _: Estado, d: FormData): Promise<Estado> {
  const u = await exigirUsuario();
  const diag = await diagnosticoPorId(diagnosticoId);
  if (!diag || !(await sitioVisible(u, diag.sitio_id))) return error('Diagnóstico no encontrado');
  if (diag.estado !== 'estimado') return error('Primero calcule la estimación');
  if (diag.veredicto !== 'si') return error('La visita se ofrece cuando el ahorro alcanza el mínimo del plan');
  const horarios = texto(d, 'horarios_preferidos');
  const contacto = texto(d, 'contacto');
  if (!horarios || !contacto) return error('Indique los horarios y un contacto');
  const db = supabaseAdmin();
  const { error: e } = await db
    .from('visitas')
    .upsert({ diagnostico_id: diagnosticoId, estado: 'solicitada', horarios_preferidos: horarios, contacto }, { onConflict: 'diagnostico_id' });
  if (e) return error(e.message);
  await db.from('diagnosticos').update({ estado: 'visita_solicitada' }).eq('id', diagnosticoId);
  revalidatePath(`/sitios/${diag.sitio_id}`);
  return { mensaje: 'Visita solicitada. Un ingeniero lo contactará.' };
}

// ───────────── Ingeniero ─────────────

async function diagnosticoDelEquipo(diagnosticoId: string) {
  const u = await exigirUsuario();
  if (!esEquipo(u)) return { error: 'Solo el equipo de ingeniería puede hacer esto' } as const;
  const diag = await diagnosticoPorId(diagnosticoId);
  if (!diag) return { error: 'Diagnóstico no encontrado' } as const;
  return { u, diag } as const;
}

export async function confirmarVisita(diagnosticoId: string, _: Estado, d: FormData): Promise<Estado> {
  const x = await diagnosticoDelEquipo(diagnosticoId);
  if ('error' in x) return error(x.error!);
  if (x.diag.estado !== 'visita_solicitada') return error('La visita no está pendiente de confirmar');
  const fechaTexto = texto(d, 'fecha_programada');
  if (!fechaTexto) return error('Escriba la fecha de la visita');
  // datetime-local llega sin zona: es hora de Colombia.
  const fecha = new Date(fechaTexto.length === 16 ? fechaTexto + ':00-05:00' : fechaTexto);
  if (Number.isNaN(fecha.getTime())) return error('Fecha no válida');
  const db = supabaseAdmin();
  const { error: e } = await db
    .from('visitas')
    .update({ estado: 'agendada', ingeniero_id: x.u.id, fecha_programada: fecha.toISOString() })
    .eq('diagnostico_id', diagnosticoId);
  if (e) return error(e.message);
  await db.from('diagnosticos').update({ estado: 'en_evaluacion' }).eq('id', diagnosticoId);
  revalidatePath(`/sitios/${x.diag.sitio_id}`);
  return { mensaje: 'Visita confirmada' };
}

export async function registrarEvaluacion(diagnosticoId: string, _: Estado, d: FormData): Promise<Estado> {
  const x = await diagnosticoDelEquipo(diagnosticoId);
  if ('error' in x) return error(x.error!);
  if (x.diag.estado !== 'en_evaluacion') return error('Primero confirme la visita');
  const p = num(d, 'p_medida_kw');
  const thd = num(d, 'thd_corriente');
  if (p != null && !(p > 0)) return error('La potencia medida debe ser mayor que cero');
  if (thd != null && !(thd >= 0)) return error('El THD no puede ser negativo');
  const db = supabaseAdmin();
  const { error: e } = await db
    .from('visitas')
    .update({
      estado: 'realizada',
      p_medida_kw: p,
      thd_corriente: thd,
      banco_existente: d.get('banco_existente') === 'on',
      observaciones: texto(d, 'observaciones'),
    })
    .eq('diagnostico_id', diagnosticoId);
  if (e) return error(e.message);
  // Recalcular el banco con los datos de campo.
  const { data: sitio } = await db.from('sitios').select('horas_operacion_mes').eq('id', x.diag.sitio_id).single();
  const params = await parametrosActivos();
  const c = await calcular(x.diag.sitio_id, sitio?.horas_operacion_mes ?? null, params.datos, { pMedidaKw: p, thdCorriente: thd });
  if ('error' in c) return error(c.error!);
  await db
    .from('diagnosticos')
    .update({ resultado: { ...c.r.valor, avisos: c.r.avisos } })
    .eq('id', diagnosticoId);
  await guardarPreliminar(diagnosticoId, c.r.valor.banco);
  revalidatePath(`/sitios/${x.diag.sitio_id}`);
  return { mensaje: 'Evaluación registrada y banco recalculado' };
}


/** Demo: carga 12 facturas de ejemplo si el sitio aún no tiene facturas. */
export async function cargarFacturasEjemplo(sitioId: string, _: Estado): Promise<Estado> {
  const u = await exigirUsuario();
  if (!(await sitioVisible(u, sitioId))) return error('Sitio no encontrado');
  if ((await facturasDelSitio(sitioId)).length > 0) return error('El sitio ya tiene facturas');
  const filas = facturasEjemplo().map((f) => ({ sitio_id: sitioId, ...f, origen: 'manual', revisada: true }));
  const { error: e } = await supabaseAdmin().from('facturas').insert(filas);
  if (e) return error(e.message);
  revalidatePath(`/sitios/${sitioId}`);
  return { mensaje: '12 facturas de ejemplo cargadas' };
}
