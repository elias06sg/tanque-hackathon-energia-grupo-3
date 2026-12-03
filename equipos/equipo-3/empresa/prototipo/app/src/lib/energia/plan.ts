// Grupo E: plan único y conciliación mensual. Condiciones en idea.md.
import { falla, ok, type CondicionesPlan, type Resultado } from './tipos';

export type Etapa = 'montaje' | 'pago_banco' | 'servicio';

export type FilaPlan = {
  mes: number;
  etapa: Etapa;
  ahorro: number;
  interes: number;
  pagoAliado: number;
  pagoNuestro: number;
  creditoAplicado: number;
  clienteSeQueda: number;
  deudaDespues: number;
};

export type EstadoContrato = { deuda: number; creditoPendiente: number };

/** Un mes del plan: interés desde la firma, pago al aliado, nuestra parte y crédito de la visita. */
export function mesDelPlan(
  mes: number,
  ahorro: number,
  estado: EstadoContrato,
  c: CondicionesPlan,
): { fila: FilaPlan; estado: EstadoContrato } {
  let deuda = estado.deuda;
  let credito = estado.creditoPendiente;
  const interes = deuda > 0 ? deuda * c.tasaMensual : 0;
  deuda += interes;
  if (mes < c.mesInicioAhorro) {
    return {
      fila: { mes, etapa: 'montaje', ahorro: 0, interes, pagoAliado: 0, pagoNuestro: 0, creditoAplicado: 0, clienteSeQueda: 0, deudaDespues: deuda },
      estado: { deuda, creditoPendiente: credito },
    };
  }
  const etapa: Etapa = deuda > 0 ? 'pago_banco' : 'servicio';
  const base = Math.max(0, ahorro); // con ahorro negativo el cliente no paga ese mes
  let pagoAliado = 0;
  let nuestroBruto: number;
  if (etapa === 'pago_banco') {
    pagoAliado = Math.min(c.pctAliado * base, deuda);
    deuda -= pagoAliado;
    nuestroBruto = (c.pctPagoBanco - c.pctAliado) * base;
  } else {
    nuestroBruto = c.pctServicio * base;
  }
  const creditoAplicado = Math.min(credito, nuestroBruto);
  credito -= creditoAplicado;
  const pagoNuestro = nuestroBruto - creditoAplicado;
  return {
    fila: {
      mes,
      etapa,
      ahorro,
      interes,
      pagoAliado,
      pagoNuestro,
      creditoAplicado,
      clienteSeQueda: ahorro - pagoAliado - pagoNuestro,
      deudaDespues: deuda,
    },
    estado: { deuda, creditoPendiente: credito },
  };
}

/** E-01. Simulación del plan mes a mes con un ahorro constante. */
export function simularPlan(deudaInicial: number, ahorroMensual: number, c: CondicionesPlan, creditoVisita = c.costoVisita) {
  let estado: EstadoContrato = { deuda: deudaInicial, creditoPendiente: creditoVisita };
  const filas: FilaPlan[] = [];
  let mesBancoPagado: number | null = null;
  for (let mes = 1; mes <= c.plazoMeses; mes++) {
    const r = mesDelPlan(mes, ahorroMensual, estado, c);
    filas.push(r.fila);
    if (mesBancoPagado == null && r.fila.etapa === 'pago_banco' && r.estado.deuda <= 1e-6) mesBancoPagado = mes;
    estado = r.estado;
  }
  const suma = (k: keyof FilaPlan) => filas.reduce((s, f) => s + (f[k] as number), 0);
  return {
    filas,
    mesBancoPagado,
    deudaFinal: estado.deuda,
    totales: {
      cliente: suma('clienteSeQueda'),
      aliado: suma('pagoAliado'),
      nosotros: suma('pagoNuestro'),
      intereses: suma('interes'),
    },
  };
}

/** E-02. Viabilidad: ahorro mínimo, tamaño del banco y pago antes del plazo. */
export function evaluarViabilidad(deudaInicial: number, ahorroEsperado: number, c: CondicionesPlan) {
  if (ahorroEsperado < c.ahorroMensualMinimo)
    return falla<ReturnType<typeof simularPlan>>(
      `El ahorro esperado ($${Math.round(ahorroEsperado).toLocaleString('es-CO')} al mes) es menor que el mínimo ($${c.ahorroMensualMinimo.toLocaleString('es-CO')})`,
    );
  const veces = deudaInicial / ahorroEsperado;
  if (veces > c.maxBancoSobreAhorro)
    return falla<ReturnType<typeof simularPlan>>(
      `El banco cuesta ${veces.toFixed(1)} veces el ahorro mensual (máximo ${c.maxBancoSobreAhorro})`,
    );
  const sim = simularPlan(deudaInicial, ahorroEsperado * c.factorPrudencia, c);
  if (sim.mesBancoPagado == null)
    return falla<ReturnType<typeof simularPlan>>(`La deuda no se termina de pagar antes del mes ${c.plazoMeses}`);
  return ok(sim);
}

/** E-03. Ahorro oficial de un mes con la factura: base ajustada por producción − cobro facturado. */
export function ahorroOficial(excesoPorKwh: number, kwhMes: number, m: number, d: number, cobroFacturado: number) {
  return excesoPorKwh * kwhMes * m * d - cobroFacturado;
}

/** E-03. Liquidación de un mes del contrato. `mesesDeInteres` cubre meses sin factura. */
export function liquidarMes(input: {
  mesContrato: number;
  excesoPorKwh: number;
  factura: { kwh: number; m: number; d: number; cobroFacturado: number };
  estado: EstadoContrato;
  condiciones: CondicionesPlan;
  mesesDeInteres?: number;
}): Resultado<{ fila: FilaPlan; estado: EstadoContrato }> {
  const { factura: f, condiciones: c } = input;
  if (f.kwh < 0 || f.cobroFacturado < 0 || f.m < 1 || f.d < 0) return falla('Datos de la factura no válidos');
  let estado = input.estado;
  let interesPrevio = 0;
  for (let i = 1; i < (input.mesesDeInteres ?? 1); i++) {
    const extra = estado.deuda > 0 ? estado.deuda * c.tasaMensual : 0;
    interesPrevio += extra;
    estado = { ...estado, deuda: estado.deuda + extra };
  }
  const ahorro = ahorroOficial(input.excesoPorKwh, f.kwh, f.m, f.d, f.cobroFacturado);
  const r = mesDelPlan(input.mesContrato, ahorro, estado, c);
  const avisos = ahorro < 0 ? ['El ahorro del mes salió negativo: el cliente no paga este mes'] : [];
  return ok({ fila: { ...r.fila, interes: r.fila.interes + interesPrevio }, estado: r.estado }, avisos);
}
