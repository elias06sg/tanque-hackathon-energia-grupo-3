// Grupo B: penalización y cobro de la reactiva (CREG 015 de 2018).
import { falla, ok, type Factura, type ReglaCobro, type Resultado } from './tipos';

export type Penalizacion = { inductiva: number; capacitiva: number; total: number };

/** B-01. kVArh penalizados de un periodo (una hora en el monitoreo). */
export function kvarhPenalizados(
  kwh: number,
  kvarhInd: number,
  kvarhCap: number,
  regla: ReglaCobro,
): Penalizacion {
  const inductiva = Math.max(0, kvarhInd - regla.umbralInductiva * kwh);
  const capacitiva = regla.cobraCapacitiva ? Math.max(0, kvarhCap) : 0;
  return { inductiva, capacitiva, total: inductiva + capacitiva };
}

/** B-02. kVArh penalizados de una factura mensual. */
export function penalizacionFactura(f: Factura, regla: ReglaCobro): Resultado<number> {
  if (f.kvarhPenalizada != null) {
    if (f.kvarhPenalizada < 0) return falla('Los kVArh penalizados no pueden ser negativos');
    return ok(f.kvarhPenalizada);
  }
  const calc = kvarhPenalizados(f.kwh, f.kvarhInd, f.kvarhCap ?? 0, regla).total;
  const avisos =
    regla.periodo === 'hora'
      ? ['Estimación: la regla es horaria y la factura solo trae el total del mes']
      : [];
  return ok(calc, avisos);
}

/** Resuelve M y D de una factura. D se deduce del cobro si no viene. */
export function factorMyCargoD(
  f: Factura,
  kvarhPenalizada: number,
): Resultado<{ m: number; d: number | null }> {
  const avisos: string[] = [];
  let m = f.factorM ?? null;
  if (m == null) {
    m = 1;
    avisos.push('La factura no trae el factor M: se usó M = 1');
  }
  if (m < 1) return falla('El factor M no puede ser menor que 1');
  let d = f.cargoD ?? null;
  if (d == null && kvarhPenalizada > 0) {
    d = f.valorReactiva / (kvarhPenalizada * m);
    avisos.push('La factura no trae el cargo D: se dedujo del cobro por reactiva');
  }
  return ok({ m, d }, avisos);
}

/** B-03. Cobro = kVArh penalizados × M × D. */
export function cobroReactiva(kvarhPenalizada: number, m: number, d: number): number {
  return kvarhPenalizada * m * d;
}

/** Fecha local de Colombia (UTC−5, sin horario de verano) de un instante ISO. */
export function fechaLocal(iso: string): string {
  return new Date(Date.parse(iso) - 5 * 3600_000).toISOString().slice(0, 10);
}

/** B-04. Días del mes con al menos una hora con exceso. */
export function diasConExceso(horas: { hora: string; kvarhPenalizada: number }[]): number {
  const dias = new Set<string>();
  for (const h of horas) if (h.kvarhPenalizada > 0) dias.add(fechaLocal(h.hora));
  return dias.size;
}
