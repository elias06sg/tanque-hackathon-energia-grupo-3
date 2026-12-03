'use server';
// Acciones del ingeniero: propuesta final, aprobación (contrato y dispositivo) y liquidación mensual.
import { randomBytes } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { deudaConAliado, diagnosticar, evaluarViabilidad, liquidarMes, type Parametros } from '@/lib/energia';
import { exigirUsuario } from '@/lib/servidor/acceso';
import { aFactura, catalogo, diagnosticoPorId, facturasDelSitio, liquidacionesDe, recomendacionVigente, visitaDe } from '@/lib/servidor/datos';
import { huellaToken } from '@/lib/servidor/ingesta';
import { esEquipo, parametrosActivos, supabaseAdmin } from '@/lib/servidor/supabase';
import { error, num, texto, type Estado } from './estado';
import { leerFactura } from './factura-form';

const TIPOS = ['fijo', 'automatico', 'automatico_con_filtro'];

async function soloEquipo() {
  const u = await exigirUsuario();
  return esEquipo(u) ? u : null;
}

export async function guardarRecomendacionFinal(diagnosticoId: string, _: Estado, d: FormData): Promise<Estado> {
  if (!(await soloEquipo())) return error('Solo el equipo de ingeniería puede hacer esto');
  const diag = await diagnosticoPorId(diagnosticoId);
  if (!diag) return error('Diagnóstico no encontrado');
  if (diag.estado !== 'en_evaluacion') return error('La propuesta se arma después de confirmar la visita');
  const visita = await visitaDe(diagnosticoId);
  if (visita?.estado !== 'realizada') return error('Primero registre la evaluación en planta');
  const kvar = num(d, 'kvar_recomendado');
  const tipo = texto(d, 'tipo_banco');
  const pasos = num(d, 'num_pasos');
  const costoBanco = num(d, 'costo_banco');
  const costoInst = num(d, 'costo_instalacion');
  const justificacion = texto(d, 'justificacion');
  if (!(kvar != null && kvar > 0)) return error('Escriba los kVAr del banco');
  if (!tipo || !TIPOS.includes(tipo)) return error('Elija el tipo de banco');
  if (pasos != null && !(Number.isInteger(pasos) && pasos > 0)) return error('Los pasos deben ser un entero positivo');
  if (!(costoBanco != null && costoBanco >= 0) || !(costoInst != null && costoInst >= 0))
    return error('Escriba el costo del banco y el de la instalación');
  if (!justificacion) return error('Explique por qué se elige este banco');
  const previa = await recomendacionVigente(diagnosticoId);
  const db = supabaseAdmin();
  const { data: param } = await db.from('parametros').select('datos').eq('id', diag.parametros_id).maybeSingle();
  const params = (param?.datos ?? (await parametrosActivos()).datos) as Parametros;
  await db.from('recomendaciones').update({ vigente: false }).eq('diagnostico_id', diagnosticoId).eq('vigente', true);
  const { error: e } = await db.from('recomendaciones').insert({
    diagnostico_id: diagnosticoId,
    etapa: 'final',
    origen: 'ingeniero',
    kvar_calculado: previa?.kvar_calculado ?? kvar,
    kvar_recomendado: kvar,
    tipo_banco: tipo,
    num_pasos: pasos,
    kvar_por_paso: pasos ? kvar / pasos : null,
    catalogo_banco_id: texto(d, 'catalogo_banco_id'),
    justificacion,
    costo_banco: costoBanco,
    costo_instalacion: costoInst,
    // Deuda con el aliado: el 80 % del ahorro paga banco, instalación, medidor e ingeniero.
    costo_total: deudaConAliado(costoBanco, costoInst, params.plan),
  });
  if (e) return error(e.message);
  revalidatePath(`/sitios/${diag.sitio_id}`);
  return { mensaje: 'Propuesta guardada' };
}

/** RF-15. Congela la línea base, crea el contrato y el dispositivo. Devuelve el token una sola vez. */
export async function aprobar(diagnosticoId: string, _: Estado): Promise<Estado> {
  const u = await soloEquipo();
  if (!u) return error('Solo el equipo de ingeniería puede hacer esto');
  const diag = await diagnosticoPorId(diagnosticoId);
  if (!diag) return error('Diagnóstico no encontrado');
  if (diag.estado !== 'en_evaluacion') return error('Este diagnóstico no está listo para aprobar');
  const rec = await recomendacionVigente(diagnosticoId);
  if (rec?.etapa !== 'final') return error('Primero guarde la propuesta final con sus costos');
  const db = supabaseAdmin();
  const { data: param } = await db.from('parametros').select('id, datos').eq('id', diag.parametros_id).single();
  const params = (param?.datos ?? (await parametrosActivos()).datos) as Parametros;
  const deuda = Number(rec.costo_total);
  const viab = evaluarViabilidad(deuda, Number(diag.ahorro_mensual_esperado), params.plan);
  if (!viab.ok) return error(`El plan no es viable: ${viab.error}`);

  // Línea base con las facturas del diagnóstico.
  const { data: sitio } = await db.from('sitios').select('horas_operacion_mes').eq('id', diag.sitio_id).single();
  const facturas = (await facturasDelSitio(diag.sitio_id)).filter((f) => !f.liquidada).map(aFactura);
  const r = diagnosticar(facturas, sitio?.horas_operacion_mes ?? null, params, await catalogo());
  if (!r.ok) return error(r.error);
  const lb = r.valor.lineaBase;
  const { data: linea, error: e1 } = await db
    .from('lineas_base')
    .insert({
      sitio_id: diag.sitio_id,
      diagnostico_id: diagnosticoId,
      exceso_por_kwh: lb.excesoPorKwh,
      kwh_prom: lb.kwhProm,
      kvarh_penalizada_prom: lb.kvarhPenalizadaProm,
      valor_reactiva_prom: lb.valorReactivaProm,
      cargo_d_prom: lb.cargoDProm,
      meses_usados: lb.mesesUsados,
    })
    .select('id')
    .single();
  if (e1) return error(e1.message);

  const { error: e2 } = await db.from('contratos').insert({
    sitio_id: diag.sitio_id,
    linea_base_id: linea.id,
    recomendacion_id: rec.id,
    parametros_id: param?.id ?? diag.parametros_id,
    deuda_inicial: deuda,
    deuda_actual: deuda,
    mes_pago_estimado: viab.valor.mesBancoPagado,
  });
  if (e2) return error(e2.message);

  const token = randomBytes(24).toString('base64url');
  const { error: e3 } = await db.from('dispositivos').insert({ sitio_id: diag.sitio_id, token_hash: huellaToken(token), simulado: true });
  if (e3) return error(e3.message);
  await db.from('diagnosticos').update({ estado: 'aprobado', aprobado_por: u.id, aprobado_en: new Date().toISOString() }).eq('id', diagnosticoId);
  revalidatePath(`/sitios/${diag.sitio_id}`);
  return { mensaje: 'Aprobado: contrato y dispositivo creados', secreto: { etiqueta: 'Token del dispositivo', valor: token } };
}

/** Demo: un dispositivo nuevo con su token (por si se perdió el anterior). El anterior queda inactivo. */
export async function nuevoToken(sitioId: string, _: Estado): Promise<Estado> {
  if (!(await soloEquipo())) return error('Solo el equipo de ingeniería puede hacer esto');
  const db = supabaseAdmin();
  await db.from('dispositivos').update({ activo: false }).eq('sitio_id', sitioId);
  const token = randomBytes(24).toString('base64url');
  const { error: e } = await db.from('dispositivos').insert({ sitio_id: sitioId, token_hash: huellaToken(token), simulado: true });
  if (e) return error(e.message);
  return { mensaje: 'Dispositivo nuevo creado', secreto: { etiqueta: 'Token del dispositivo', valor: token } };
}

/** RF-21. Factura del mes → ahorro oficial → reparto → deuda. */
export async function liquidar(contratoId: string, _: Estado, d: FormData): Promise<Estado> {
  if (!(await soloEquipo())) return error('Solo el equipo de ingeniería puede hacer esto');
  const db = supabaseAdmin();
  const { data: c } = await db
    .from('contratos')
    .select('*, lineas_base(exceso_por_kwh), parametros(datos)')
    .eq('id', contratoId)
    .maybeSingle();
  if (!c) return error('Contrato no encontrado');
  if (c.estado === 'terminado') return error('El contrato ya terminó');
  const uno = <T,>(x: T | T[]) => (Array.isArray(x) ? x[0] : x);
  const params = uno(c.parametros).datos as Parametros;
  const exceso = Number(uno(c.lineas_base).exceso_por_kwh);

  const f = leerFactura(d);
  if (typeof f === 'string') return error(f);
  if (f.cargo_d == null) return error('Escriba el cargo D de la factura');
  const previas = await liquidacionesDe(contratoId);
  const ultimo = previas.length ? previas[previas.length - 1].mes_contrato : 0;
  const mes = num(d, 'mes_contrato') ?? ultimo + 1;
  if (!(Number.isInteger(mes) && mes > ultimo && mes <= params.plan.plazoMeses))
    return error(`El mes del contrato debe ser mayor que ${ultimo} y máximo ${params.plan.plazoMeses}`);

  const r = liquidarMes({
    mesContrato: mes,
    excesoPorKwh: exceso,
    factura: { kwh: f.kwh_activa, m: f.factor_m ?? 1, d: f.cargo_d, cobroFacturado: f.valor_reactiva },
    estado: { deuda: Number(c.deuda_actual) },
    condiciones: params.plan,
    mesesDeInteres: mes - ultimo,
  });
  if (!r.ok) return error(r.error);

  const { data: factura, error: e1 } = await db
    .from('facturas')
    .insert({ sitio_id: c.sitio_id, ...f, origen: 'manual', revisada: true })
    .select('id')
    .single();
  if (e1) return error(e1.code === '23505' ? 'Ya hay una factura de ese periodo' : e1.message);
  const x = r.valor.fila;
  const { error: e2 } = await db.from('liquidaciones').insert({
    contrato_id: contratoId,
    factura_id: factura.id,
    mes_contrato: mes,
    ahorro: x.ahorro,
    etapa: x.etapa,
    interes: x.interes,
    pago_aliado: x.pagoAliado,
    pago_nuestro: x.pagoNuestro,
    cliente_se_queda: x.clienteSeQueda,
    deuda_despues: x.deudaDespues,
  });
  if (e2) {
    await db.from('facturas').delete().eq('id', factura.id);
    return error(e2.message);
  }
  const deuda = r.valor.estado.deuda;
  await db
    .from('contratos')
    .update({
      deuda_actual: deuda,
      estado: mes >= params.plan.plazoMeses ? 'terminado' : deuda <= 1e-6 ? 'banco_pagado' : 'activo',
    })
    .eq('id', contratoId);
  revalidatePath(`/sitios/${c.sitio_id}/cuenta`);
  return { mensaje: `Mes ${mes} liquidado${r.avisos.length ? ': ' + r.avisos.join('. ') : ''}` };
}
