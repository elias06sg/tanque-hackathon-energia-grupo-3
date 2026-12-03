// Cliente de prueba para la demo: empresa, planta, 5 facturas del diagnóstico, visita, contrato
// firmado hace 7 meses con sus liquidaciones y lecturas del medidor de las últimas 6 horas.
// Todo pasa por el mismo motor de cálculo (lib/energia) que usan las pantallas reales.
import { randomBytes } from 'node:crypto';
import { deudaConAliado, diagnosticar, evaluarViabilidad, liquidarMes, type Lectura, type Parametros } from '@/lib/energia';
import { aFactura, catalogo, facturasDelSitio, recomendacionVigente } from './datos';
import { estimarSitio } from './estimar';
import { huellaToken, procesarLote } from './ingesta';
import { parametrosActivos, supabaseAdmin } from './supabase';

export const CORREO_CLIENTE_DEMO = 'cliente@factoruno.test';

const CARGO_D = 180; // $/kWh
const HORAS_OPERACION = 520;
const MESES_CONTRATO = 7; // meses ya liquidados
const COSTO_BANCO = 15_000_000; // cotización media de Tablesa, Nova Grid y CELCO (investigacion/cotizaciones.md)

/** Factura de un mes de la planta de prueba. Con el banco instalado casi no queda reactiva penalizada. */
function factura(ini: Date, conBanco: boolean, m = 1) {
  const fin = new Date(Date.UTC(ini.getUTCFullYear(), ini.getUTCMonth() + 1, 0));
  const dias = fin.getUTCDate();
  const variacion = 0.95 + ((ini.getUTCMonth() * 7) % 10) / 100; // cada mes un poco distinto
  const horasTurno = Math.round(dias * (26 / 30) * 16);
  const horasBajas = dias * 24 - horasTurno;
  const kwh = Math.round((250 * horasTurno + 40 * horasBajas) * variacion);
  const pen = conBanco ? Math.round(kwh * 0.004) : Math.round(((200 - 125) * horasTurno + (32 - 20) * horasBajas) * variacion);
  return {
    periodo_inicio: ini.toISOString().slice(0, 10),
    periodo_fin: fin.toISOString().slice(0, 10),
    dias,
    kwh_activa: kwh,
    kvarh_inductiva: Math.round(kwh * (conBanco ? 0.33 : 0.802)),
    kvarh_capacitiva: 0,
    kvarh_penalizada: pen,
    factor_m: m,
    cargo_d: CARGO_D,
    valor_reactiva: Math.round(pen * m * CARGO_D),
  };
}

const mesUTC = (base: Date, desplazamiento: number) => new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + desplazamiento, 1));

/** Lecturas cada 5 minutos de las últimas 6 horas, con el banco compensando. Dos lecturas con exceso. */
function lecturasRecientes(ahora: number): Lectura[] {
  const lista: Lectura[] = [];
  const pasos = 72;
  for (let i = pasos; i >= 1; i--) {
    const ts = new Date(Math.floor(ahora / 300_000) * 300_000 - i * 300_000);
    const horaLocal = (ts.getUTCHours() + 24 - 5) % 24; // Colombia
    const enTurno = horaLocal >= 6 && horaLocal < 22;
    const p = (enTurno ? 250 : 40) * (0.95 + ((i * 13) % 10) / 100);
    const exceso = i === 20 || i === 21; // arranque de un compresor
    lista.push({ ts: ts.toISOString(), pKw: Math.round(p), qIndKvar: Math.round(p * (exceso ? 0.56 : 0.3)), qCapKvar: 0, pasosActivos: exceso ? 3 : 5 });
  }
  return lista;
}

type Resultado = { ok: true; clienteId: string } | { ok: false; error: string };

export async function crearClienteDemo(adminId: string): Promise<Resultado> {
  const db = supabaseAdmin();
  const hoy = new Date();
  const sello = hoy.getTime().toString(36).toUpperCase();
  const { id: parametrosId, datos: params } = await parametrosActivos();

  // 1. Empresa y planta.
  const { data: cliente, error: e1 } = await db
    .from('clientes')
    .insert({ razon_social: `Textiles del Valle S.A.S. (prueba ${sello})`, nit: `PRUEBA-${sello}`, ciudad: 'Yumbo' })
    .select('id')
    .single();
  if (e1) return { ok: false, error: e1.message };
  const { data: sitio, error: e2 } = await db
    .from('sitios')
    .insert({ cliente_id: cliente.id, nombre: 'Planta Yumbo', nivel_tension: 2, horas_operacion_mes: HORAS_OPERACION })
    .select('id')
    .single();
  if (e2) return { ok: false, error: e2.message };

  // Si existe el usuario cliente de prueba, queda asociado a esta empresa.
  const { data: usuarios } = await db.auth.admin.listUsers({ perPage: 1000 });
  const usuarioCliente = usuarios?.users.find((u) => u.email === CORREO_CLIENTE_DEMO);
  if (usuarioCliente) await db.from('perfiles').update({ cliente_id: cliente.id, rol: 'cliente' }).eq('id', usuarioCliente.id);

  // 2. Las 5 facturas del diagnóstico: los 5 meses antes de la firma (una con factor M = 2).
  const firma = mesUTC(hoy, -MESES_CONTRATO);
  const previas = [5, 4, 3, 2, 1].map((n) => ({ sitio_id: sitio.id, ...factura(mesUTC(firma, -n), false, n === 3 ? 2 : 1), origen: 'manual', revisada: true }));
  const { error: e3 } = await db.from('facturas').insert(previas);
  if (e3) return { ok: false, error: e3.message };

  // 3. Estimación con el motor.
  const est = await estimarSitio(sitio.id, HORAS_OPERACION, null);
  if ('error' in est) return { ok: false, error: est.error };

  // 4. Visita realizada y propuesta final con el banco cotizado.
  await db.from('visitas').insert({
    diagnostico_id: est.id,
    estado: 'realizada',
    horarios_preferidos: 'mañana (7 a 12)',
    contacto: 'Laura Gómez · Jefe de mantenimiento · 300 000 0000',
    ingeniero_id: adminId,
    fecha_programada: mesUTC(firma, -1).toISOString(),
    p_medida_kw: 252,
    thd_corriente: 4.2,
    banco_existente: false,
    observaciones: 'Datos de prueba. Sin armónicos relevantes; banco automático de 150 kVAr en 6 pasos.',
  });
  const pre = await recomendacionVigente(est.id);
  const deuda = deudaConAliado(COSTO_BANCO, 0, params.plan);
  await db.from('recomendaciones').update({ vigente: false }).eq('diagnostico_id', est.id);
  const { data: rec, error: e4 } = await db
    .from('recomendaciones')
    .insert({
      diagnostico_id: est.id,
      etapa: 'final',
      origen: 'ingeniero',
      kvar_calculado: pre?.kvar_calculado ?? 150,
      kvar_recomendado: 150,
      tipo_banco: 'automatico',
      num_pasos: 6,
      kvar_por_paso: 25,
      justificacion: 'Cotización media de tres proveedores (datos de prueba).',
      costo_banco: COSTO_BANCO,
      costo_instalacion: 0,
      costo_total: deuda,
    })
    .select('id')
    .single();
  if (e4) return { ok: false, error: e4.message };

  // 5. Línea base, contrato y dispositivo, como en la aprobación real.
  const facturas = (await facturasDelSitio(sitio.id)).map(aFactura);
  const r = diagnosticar(facturas, HORAS_OPERACION, params, await catalogo());
  if (!r.ok) return { ok: false, error: r.error };
  const lb = r.valor.lineaBase;
  const viab = evaluarViabilidad(deuda, r.valor.ahorroMensual, params.plan);
  const { data: linea, error: e5 } = await db
    .from('lineas_base')
    .insert({
      sitio_id: sitio.id,
      diagnostico_id: est.id,
      exceso_por_kwh: lb.excesoPorKwh,
      kwh_prom: lb.kwhProm,
      kvarh_penalizada_prom: lb.kvarhPenalizadaProm,
      valor_reactiva_prom: lb.valorReactivaProm,
      cargo_d_prom: lb.cargoDProm,
      meses_usados: lb.mesesUsados,
    })
    .select('id')
    .single();
  if (e5) return { ok: false, error: e5.message };
  const { data: contrato, error: e6 } = await db
    .from('contratos')
    .insert({
      sitio_id: sitio.id,
      linea_base_id: linea.id,
      recomendacion_id: rec.id,
      parametros_id: parametrosId,
      deuda_inicial: deuda,
      deuda_actual: deuda,
      fecha_firma: firma.toISOString().slice(0, 10),
      mes_pago_estimado: viab.ok ? viab.valor.mesBancoPagado : null,
    })
    .select('id')
    .single();
  if (e6) return { ok: false, error: e6.message };
  const { data: dispositivo, error: e7 } = await db
    .from('dispositivos')
    .insert({ sitio_id: sitio.id, token_hash: huellaToken(randomBytes(24).toString('base64url')), simulado: true })
    .select('id, sitio_id')
    .single();
  if (e7) return { ok: false, error: e7.message };
  await db.from('diagnosticos').update({ estado: 'aprobado', aprobado_por: adminId, aprobado_en: firma.toISOString() }).eq('id', est.id);

  // 6. Liquidación de cada mes del contrato con su factura (el banco opera desde el mes 2).
  const liq = await liquidarMeses(contrato.id, sitio.id, firma, lb.excesoPorKwh, deuda, params);
  if (liq) return { ok: false, error: liq };

  // 7. Lecturas recientes del medidor (resumen por hora y alertas incluidos).
  await procesarLote(dispositivo, lecturasRecientes(hoy.getTime()));
  return { ok: true, clienteId: cliente.id };
}

async function liquidarMeses(contratoId: string, sitioId: string, firma: Date, exceso: number, deudaInicial: number, params: Parametros) {
  const db = supabaseAdmin();
  let deuda = deudaInicial;
  for (let mes = 1; mes <= MESES_CONTRATO; mes++) {
    const f = factura(mesUTC(firma, mes - 1), mes >= 2);
    const r = liquidarMes({
      mesContrato: mes,
      excesoPorKwh: exceso,
      factura: { kwh: f.kwh_activa, m: f.factor_m, d: f.cargo_d, cobroFacturado: f.valor_reactiva },
      estado: { deuda },
      condiciones: params.plan,
    });
    if (!r.ok) return r.error;
    const { data: fila, error: e1 } = await db.from('facturas').insert({ sitio_id: sitioId, ...f, origen: 'manual', revisada: true }).select('id').single();
    if (e1) return e1.message;
    const x = r.valor.fila;
    const { error: e2 } = await db.from('liquidaciones').insert({
      contrato_id: contratoId,
      factura_id: fila.id,
      mes_contrato: mes,
      ahorro: x.ahorro,
      etapa: x.etapa,
      interes: x.interes,
      pago_aliado: x.pagoAliado,
      pago_nuestro: x.pagoNuestro,
      cliente_se_queda: x.clienteSeQueda,
      deuda_despues: x.deudaDespues,
    });
    if (e2) return e2.message;
    deuda = r.valor.estado.deuda;
  }
  await db
    .from('contratos')
    .update({ deuda_actual: deuda, estado: deuda <= 1e-6 ? 'banco_pagado' : 'activo' })
    .eq('id', contratoId);
  return null;
}
