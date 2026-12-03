// Grupo A: fórmulas eléctricas.
import { falla, ok, type Resultado } from './tipos';

export type Caracter = 'inductivo' | 'capacitivo' | 'unitario';

/** A-01. Factor de potencia desde energía (kWh, kVArh) o potencia (kW, kVAr). */
export function factorPotencia(
  p: number,
  qInd: number,
  qCap = 0,
): Resultado<{ fp: number; caracter: Caracter }> {
  if (p < 0 || qInd < 0 || qCap < 0) return falla('Las potencias y energías no pueden ser negativas');
  const q = qInd - qCap;
  if (p === 0 && q === 0) return falla('Sin carga: no se puede calcular el factor de potencia');
  const fp = p / Math.sqrt(p * p + q * q);
  const caracter: Caracter = q > 0 ? 'inductivo' : q < 0 ? 'capacitivo' : 'unitario';
  return ok({ fp, caracter });
}

/** A-02. tan φ desde el factor de potencia. */
export function tanDesdeFp(fp: number): Resultado<number> {
  if (!(fp > 0 && fp <= 1)) return falla('El factor de potencia debe estar entre 0 (excluido) y 1');
  return ok(Math.sqrt(1 - fp * fp) / fp);
}

/** A-02. Factor de potencia desde tan φ. */
export function fpDesdeTan(tan: number): number {
  return 1 / Math.sqrt(1 + tan * tan);
}

/** A-03. Potencia activa media en horas de operación. */
export function potenciaOperacion(
  kwh: number,
  horasOperacion: number | null | undefined,
  dias: number,
): Resultado<number> {
  if (kwh < 0) return falla('La energía activa no puede ser negativa');
  if (horasOperacion && horasOperacion > 0) return ok(kwh / horasOperacion);
  if (!(dias > 0)) return falla('Faltan las horas de operación y los días del periodo');
  return ok(kwh / (dias * 24), [
    'Potencia subestimada: no se declararon horas de operación, se usaron las 24 horas del día',
  ]);
}

/** A-04. Potencia del banco requerida (kVAr). */
export function bancoRequerido(p: number, fpActual: number, fpObjetivo: number): Resultado<number> {
  if (p < 0) return falla('La potencia no puede ser negativa');
  if (fpActual >= fpObjetivo) return ok(0);
  const t1 = tanDesdeFp(fpActual);
  const t2 = tanDesdeFp(fpObjetivo);
  if (!t1.ok) return t1;
  if (!t2.ok) return t2;
  return ok(p * (t1.valor - t2.valor));
}
