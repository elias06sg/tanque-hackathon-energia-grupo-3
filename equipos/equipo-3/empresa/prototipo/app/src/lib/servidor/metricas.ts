// Métricas de cada cliente para el panel del administrador.
import { supabaseAdmin } from './supabase';

type Liquidacion = { mes_contrato: number; ahorro: number; pago_aliado: number; pago_nuestro: number; cliente_se_queda: number; deuda_despues: number; etapa: string };
type Contrato = { id: string; estado: string; deuda_inicial: number; deuda_actual: number; fecha_firma: string; mes_pago_estimado: number | null; liquidaciones: Liquidacion[] };
type Diagnostico = { estado: string; veredicto: string | null; ahorro_mensual_esperado: number | null; perdida_anual: number | null; creado_en: string };
type SitioFila = { id: string; nombre: string; nivel_tension: number; diagnosticos: Diagnostico[]; contratos: Contrato[]; alertas: { estado: string }[] };
type ClienteFila = { id: string; razon_social: string; nit: string; ciudad: string | null; creado_en: string; sitios: SitioFila[] };

const SELECCION =
  'id, razon_social, nit, ciudad, creado_en, sitios(id, nombre, nivel_tension, diagnosticos(estado, veredicto, ahorro_mensual_esperado, perdida_anual, creado_en), contratos(id, estado, deuda_inicial, deuda_actual, fecha_firma, mes_pago_estimado, liquidaciones(mes_contrato, ahorro, pago_aliado, pago_nuestro, cliente_se_queda, deuda_despues, etapa)), alertas(estado))';

const suma = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
const ultimoDiag = (s: SitioFila) => [...(s.diagnosticos ?? [])].sort((a, b) => b.creado_en.localeCompare(a.creado_en))[0] ?? null;

export type ResumenCliente = ReturnType<typeof resumir>;

/** Suma lo de todos los sitios de un cliente. */
function resumir(c: ClienteFila) {
  const sitios = c.sitios ?? [];
  const contratos = sitios.flatMap((s) => s.contratos ?? []);
  const liqs = contratos.flatMap((k) => k.liquidaciones ?? []);
  const diags = sitios.map(ultimoDiag).filter((d): d is Diagnostico => d != null);
  const estado = contratos.length
    ? contratos.some((k) => k.estado === 'activo')
      ? 'Pagando la instalación'
      : contratos.some((k) => k.estado === 'banco_pagado')
        ? 'En servicio (banco pagado)'
        : 'Contrato terminado'
    : diags[0]
      ? `Diagnóstico: ${diags[0].estado.replace(/_/g, ' ')}`
      : 'Sin diagnóstico';
  return {
    id: c.id,
    razonSocial: c.razon_social,
    nit: c.nit,
    ciudad: c.ciudad,
    creadoEn: c.creado_en,
    numSitios: sitios.length,
    estado,
    conContrato: contratos.length > 0,
    ahorroEsperado: suma(diags.map((d) => Number(d.ahorro_mensual_esperado ?? 0))),
    perdidaAntes: suma(diags.map((d) => Number(d.perdida_anual ?? 0))),
    deudaInicial: suma(contratos.map((k) => Number(k.deuda_inicial))),
    deudaActual: suma(contratos.map((k) => Number(k.deuda_actual))),
    mesContrato: Math.max(0, ...liqs.map((l) => l.mes_contrato)),
    mesPagoEstimado: contratos[0]?.mes_pago_estimado ?? null,
    ahorroAcumulado: suma(liqs.map((l) => Math.max(0, Number(l.ahorro)))),
    clienteSeQueda: suma(liqs.map((l) => Number(l.cliente_se_queda))),
    pagadoAliado: suma(liqs.map((l) => Number(l.pago_aliado))),
    ingresoNuestro: suma(liqs.map((l) => Number(l.pago_nuestro))),
    alertasActivas: sitios.flatMap((s) => s.alertas ?? []).filter((a) => a.estado === 'activa').length,
  };
}

export async function resumenClientes() {
  const { data, error } = await supabaseAdmin().from('clientes').select(SELECCION).order('creado_en', { ascending: false });
  if (error) throw new Error(error.message);
  return (data as unknown as ClienteFila[]).map(resumir);
}

/** Todo lo de un cliente: su resumen, sus sitios con las liquidaciones mes a mes, usuarios y la operación reciente. */
export async function metricasCliente(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const db = supabaseAdmin();
  const { data, error } = await db.from('clientes').select(SELECCION).eq('id', id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return null;
  const c = data as unknown as ClienteFila;
  const sitioIds = (c.sitios ?? []).map((s) => s.id);
  const desde = new Date(Date.now() - 24 * 3600_000).toISOString();
  const [{ data: usuarios }, { data: horas }, { data: alertas }] = await Promise.all([
    db.from('perfiles').select('nombre, rol').eq('cliente_id', id),
    sitioIds.length
      ? db.from('lecturas_hora').select('hora, kwh, kvarh_penalizada, fp_promedio').in('sitio_id', sitioIds).gte('hora', desde).order('hora')
      : Promise.resolve({ data: [] }),
    sitioIds.length
      ? db.from('alertas').select('id, tipo, mensaje, inicio, estado').in('sitio_id', sitioIds).order('inicio', { ascending: false }).limit(10)
      : Promise.resolve({ data: [] }),
  ]);
  const h = (horas ?? []) as { hora: string; kwh: number; kvarh_penalizada: number; fp_promedio: number | null }[];
  const conFp = h.filter((x) => x.fp_promedio != null);
  return {
    resumen: resumir(c),
    sitios: (c.sitios ?? []).map((s) => ({
      id: s.id,
      nombre: s.nombre,
      nivelTension: s.nivel_tension,
      diagnostico: ultimoDiag(s),
      contrato: (s.contratos ?? [])[0] ?? null,
      liquidaciones: [...((s.contratos ?? [])[0]?.liquidaciones ?? [])].sort((a, b) => a.mes_contrato - b.mes_contrato),
    })),
    usuarios: (usuarios ?? []) as { nombre: string; rol: string }[],
    operacion: {
      horas: h.length,
      horasSinExceso: h.filter((x) => Number(x.kvarh_penalizada) <= 0).length,
      fpPromedio: conFp.length ? suma(conFp.map((x) => Number(x.fp_promedio))) / conFp.length : null,
      kwh: suma(h.map((x) => Number(x.kwh))),
    },
    alertas: (alertas ?? []) as { id: string; tipo: string; mensaje: string; inicio: string; estado: string }[],
  };
}
