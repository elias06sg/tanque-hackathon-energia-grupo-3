// Lecturas de la base de datos que comparten pantallas y acciones. Siempre después de revisar el acceso.
import type { BancoCatalogo, Factura } from '@/lib/energia';
import { supabaseAdmin } from './supabase';

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Fila = Record<string, any>;

const n = (v: unknown) => (v == null ? null : Number(v));

export function aFactura(f: Fila): Factura {
  return {
    periodoInicio: f.periodo_inicio,
    periodoFin: f.periodo_fin,
    dias: f.dias,
    kwh: Number(f.kwh_activa),
    kvarhInd: Number(f.kvarh_inductiva),
    kvarhCap: n(f.kvarh_capacitiva),
    kvarhPenalizada: n(f.kvarh_penalizada),
    factorM: n(f.factor_m),
    cargoD: n(f.cargo_d),
    valorReactiva: Number(f.valor_reactiva),
  };
}

/** Facturas del sitio, de la más antigua a la más reciente, con la liquidación que las usó (si hay). */
export async function facturasDelSitio(sitioId: string): Promise<Fila[]> {
  const { data, error } = await supabaseAdmin()
    .from('facturas')
    .select('*, liquidaciones(id)')
    .eq('sitio_id', sitioId)
    .order('periodo_inicio');
  if (error) throw new Error(error.message);
  return (data ?? []).map((f) => ({ ...f, liquidada: Array.isArray(f.liquidaciones) ? f.liquidaciones.length > 0 : !!f.liquidaciones }));
}

export async function catalogo(): Promise<BancoCatalogo[]> {
  const { data, error } = await supabaseAdmin().from('catalogo_bancos').select('*').order('kvar_total');
  if (error) throw new Error(error.message);
  return (data ?? []).map((b) => ({
    id: b.id,
    referencia: b.referencia,
    kvarTotal: Number(b.kvar_total),
    numPasos: b.num_pasos,
    tipo: b.tipo,
    precioReferencia: n(b.precio_referencia),
  }));
}

/** Diagnóstico más reciente del sitio, con todo (incluido el banco estimado: no mandarlo al cliente). */
export async function diagnosticoDelSitio(sitioId: string): Promise<Fila | null> {
  const { data } = await supabaseAdmin()
    .from('diagnosticos')
    .select('*')
    .eq('sitio_id', sitioId)
    .order('creado_en', { ascending: false })
    .limit(1)
    .maybeSingle();
  return data;
}

export async function diagnosticoPorId(id: string): Promise<Fila | null> {
  const { data } = await supabaseAdmin().from('diagnosticos').select('*').eq('id', id).maybeSingle();
  return data;
}

export async function visitaDe(diagnosticoId: string): Promise<Fila | null> {
  const { data } = await supabaseAdmin().from('visitas').select('*').eq('diagnostico_id', diagnosticoId).maybeSingle();
  return data;
}

/** Recomendación vigente del diagnóstico (preliminar o final). */
export async function recomendacionVigente(diagnosticoId: string): Promise<Fila | null> {
  const { data } = await supabaseAdmin()
    .from('recomendaciones')
    .select('*, catalogo_bancos(referencia)')
    .eq('diagnostico_id', diagnosticoId)
    .eq('vigente', true)
    .maybeSingle();
  return data;
}

export async function contratoDelSitio(sitioId: string): Promise<Fila | null> {
  const { data } = await supabaseAdmin()
    .from('contratos')
    .select('*, lineas_base(*), recomendaciones(*)')
    .eq('sitio_id', sitioId)
    .order('creado_en', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!data) return null;
  const uno = (x: unknown) => (Array.isArray(x) ? x[0] : x);
  return { ...data, lineas_base: uno(data.lineas_base), recomendaciones: uno(data.recomendaciones) };
}

export async function liquidacionesDe(contratoId: string): Promise<Fila[]> {
  const { data } = await supabaseAdmin()
    .from('liquidaciones')
    .select('*, facturas(periodo_inicio, periodo_fin, kwh_activa, valor_reactiva)')
    .eq('contrato_id', contratoId)
    .order('mes_contrato');
  return data ?? [];
}
