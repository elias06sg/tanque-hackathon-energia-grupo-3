// Lee los campos de una factura desde un formulario. Compartido por el diagnóstico y la liquidación.
import { num, texto } from './estado';

export type FacturaForm = {
  periodo_inicio: string;
  periodo_fin: string;
  dias: number;
  kwh_activa: number;
  kvarh_inductiva: number;
  kvarh_capacitiva: number | null;
  kvarh_penalizada: number | null;
  factor_m: number | null;
  cargo_d: number | null;
  valor_reactiva: number;
};

const FECHA = /^\d{4}-\d{2}-\d{2}$/;

export function leerFactura(d: FormData): FacturaForm | string {
  const inicio = texto(d, 'periodo_inicio');
  const fin = texto(d, 'periodo_fin');
  if (!inicio || !fin || !FECHA.test(inicio) || !FECHA.test(fin)) return 'Escriba las fechas del periodo';
  const diasCalc = Math.round((Date.parse(fin) - Date.parse(inicio)) / 86_400_000) + 1;
  if (!(diasCalc > 0)) return 'La fecha final debe ser posterior a la inicial';
  const f: FacturaForm = {
    periodo_inicio: inicio,
    periodo_fin: fin,
    dias: num(d, 'dias') ?? diasCalc,
    kwh_activa: num(d, 'kwh_activa') ?? NaN,
    kvarh_inductiva: num(d, 'kvarh_inductiva') ?? NaN,
    kvarh_capacitiva: num(d, 'kvarh_capacitiva'),
    kvarh_penalizada: num(d, 'kvarh_penalizada'),
    factor_m: num(d, 'factor_m'),
    cargo_d: num(d, 'cargo_d'),
    valor_reactiva: num(d, 'valor_reactiva') ?? NaN,
  };
  for (const [k, v] of Object.entries(f))
    if (typeof v === 'number' && (Number.isNaN(v) || v < 0)) return `Revise el campo ${k.replace(/_/g, ' ')}`;
  if (f.factor_m != null && f.factor_m < 1) return 'El factor M va de 1 a 12';
  return f;
}
