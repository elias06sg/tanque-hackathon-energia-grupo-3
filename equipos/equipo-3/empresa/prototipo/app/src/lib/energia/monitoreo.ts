// Grupo D: monitoreo.
import { factorPotencia } from './electrica';
import { diasConExceso, kvarhPenalizados } from './cobro';
import type { Lectura, ReglaCobro, ResumenHora, TipoAlerta, UmbralesAlerta } from './tipos';

const HORA_MS = 3600_000;

/**
 * D-02 y D-03. Energía y penalización de una hora.
 * Cada lectura vale hasta la siguiente (o hasta el fin de la hora). Un tramo más largo
 * que el hueco máximo no se integra.
 */
export function resumirHora(
  horaInicio: string,
  lecturas: Lectura[],
  regla: ReglaCobro,
  huecoMaxMin: number,
): ResumenHora {
  const inicio = Date.parse(horaInicio);
  const fin = inicio + HORA_MS;
  const hueco = huecoMaxMin * 60_000;
  const ls = lecturas
    .filter((l) => {
      const t = Date.parse(l.ts);
      return t >= inicio && t < fin;
    })
    .sort((a, b) => Date.parse(a.ts) - Date.parse(b.ts));
  let kwh = 0;
  let kvarhInd = 0;
  let kvarhCap = 0;
  for (let i = 0; i < ls.length; i++) {
    const t = Date.parse(ls[i].ts);
    const hasta = i + 1 < ls.length ? Date.parse(ls[i + 1].ts) : fin;
    const dt = hasta - t;
    if (dt <= 0 || dt > hueco) continue;
    const h = dt / HORA_MS;
    kwh += ls[i].pKw * h;
    kvarhInd += ls[i].qIndKvar * h;
    kvarhCap += ls[i].qCapKvar * h;
  }
  const fp = factorPotencia(kwh, kvarhInd, kvarhCap);
  return {
    hora: new Date(inicio).toISOString(),
    kwh,
    kvarhInd,
    kvarhCap,
    kvarhPenalizada: kvarhPenalizados(kwh, kvarhInd, kvarhCap, regla).total,
    fpPromedio: fp.ok ? fp.valor.fp : null,
    nLecturas: ls.length,
  };
}

/** D-04. Cumplimiento del mes con los resúmenes por hora. El cobro usa M = 1. */
export function cumplimientoMes(horas: ResumenHora[], meta: number, cargoD: number) {
  const conDatos = horas.filter((h) => h.nLecturas > 0);
  const sinExceso = conDatos.filter((h) => h.kvarhPenalizada <= 0).length;
  const kvarhPenalizada = conDatos.reduce((s, h) => s + h.kvarhPenalizada, 0);
  const pct = conDatos.length ? sinExceso / conDatos.length : 1;
  return {
    horasConDatos: conDatos.length,
    horasSinExceso: sinExceso,
    pctCumplimiento: pct,
    cumpleMeta: pct >= meta,
    diasConExceso: diasConExceso(conDatos),
    kvarhPenalizada,
    cobroAcumulado: kvarhPenalizada * cargoD,
  };
}

/** D-05. Proyección de la penalización a fin de mes. */
export function proyectarMes(
  acumulado: number,
  penalizacionDiaria: number[],
  diaDelMes: number,
  diasDelMes: number,
  nDias: number,
) {
  const avisos: string[] = [];
  const ultimos = penalizacionDiaria.slice(-nDias);
  if (ultimos.length < nDias) avisos.push('Proyección con pocos datos');
  const promedio = ultimos.length ? ultimos.reduce((s, x) => s + x, 0) / ultimos.length : 0;
  const restantes = Math.max(0, diasDelMes - diaDelMes);
  return { proyectado: acumulado + promedio * restantes, promedioDiario: promedio, avisos };
}

/** D-05. Ahorro del mes frente a la línea base (estimado). */
export function ahorroEstimadoMes(lineaBaseKvarh: number, mesKvarh: number, precio: number) {
  const kvarh = lineaBaseKvarh - mesKvarh;
  return {
    kvarh,
    cop: kvarh * precio,
    porcentaje: lineaBaseKvarh > 0 ? kvarh / lineaBaseKvarh : 0,
  };
}

export type AlertaNueva = { tipo: TipoAlerta; mensaje: string; valor: number; umbral: number };

/** D-06. Alertas a abrir y a cerrar. Nunca abre un tipo que ya está activo. */
export function evaluarAlertas(input: {
  ahora: string;
  lecturas: Lectura[]; // recientes, de cualquier orden
  activas: TipoAlerta[];
  fpObjetivo: number;
  diasConExceso: number;
  kvarPorPaso: number | null;
  umbrales: UmbralesAlerta;
}): { abrir: AlertaNueva[]; cerrar: TipoAlerta[] } {
  const { umbrales } = input;
  const ahora = Date.parse(input.ahora);
  const ventana = input.lecturas
    .filter((l) => Date.parse(l.ts) > ahora - umbrales.ventanaMin * 60_000 && Date.parse(l.ts) <= ahora)
    .sort((a, b) => Date.parse(a.ts) - Date.parse(b.ts));
  const abrir: AlertaNueva[] = [];
  const cerrar: TipoAlerta[] = [];
  const activa = (t: TipoAlerta) => input.activas.includes(t);
  const decidir = (t: TipoAlerta, condicion: boolean, normal: boolean, a: Omit<AlertaNueva, 'tipo'>) => {
    if (condicion && !activa(t)) abrir.push({ tipo: t, ...a });
    else if (normal && activa(t)) cerrar.push(t);
  };

  // La ventana debe estar cubierta en al menos un 80 % para decidir con lecturas.
  const cubierta =
    ventana.length >= 2 &&
    Date.parse(ventana[ventana.length - 1].ts) - Date.parse(ventana[0].ts) >=
      0.8 * umbrales.ventanaMin * 60_000;
  const fps = ventana.map((l) => {
    const r = factorPotencia(l.pKw, l.qIndKvar, l.qCapKvar);
    return r.ok ? r.valor : null;
  });
  const sumP = ventana.reduce((s, l) => s + l.pKw, 0);
  const sumQi = ventana.reduce((s, l) => s + l.qIndKvar, 0);
  const sumQc = ventana.reduce((s, l) => s + l.qCapKvar, 0);
  const prom = factorPotencia(sumP, sumQi, sumQc);

  if (cubierta) {
    const todasBajas = fps.every((f) => f && f.caracter === 'inductivo' && f.fp < input.fpObjetivo);
    const promFp = prom.ok ? prom.valor.fp : 1;
    decidir('fp_bajo', todasBajas, prom.ok && (prom.valor.caracter !== 'inductivo' || promFp >= input.fpObjetivo), {
      mensaje: `El factor de potencia lleva ${umbrales.ventanaMin} minutos por debajo de ${input.fpObjetivo}. Si sigue así, habrá horas con cobro de reactiva.`,
      valor: promFp,
      umbral: input.fpObjetivo,
    });

    const todasCap = fps.every((f) => f && f.caracter === 'capacitivo');
    const ultima = fps[fps.length - 1];
    decidir('sobrecompensacion', todasCap, !!ultima && ultima.caracter !== 'capacitivo', {
      mensaje: 'El banco está entregando más reactiva de la que la planta necesita (factor de potencia capacitivo).',
      valor: prom.ok ? prom.valor.fp : 0,
      umbral: 1,
    });

    if (input.kvarPorPaso && input.kvarPorPaso > 0) {
      const conPasos = ventana.filter((l) => (l.pasosActivos ?? 0) > 0);
      const proporcion = (l: Lectura) => l.qCapKvar / ((l.pasosActivos as number) * (input.kvarPorPaso as number));
      const bajas = conPasos.length > 0 && conPasos.every((l) => proporcion(l) < umbrales.capacitanciaMin);
      const ult = conPasos[conPasos.length - 1];
      decidir('capacitancia_baja', bajas, !!ult && proporcion(ult) >= umbrales.capacitanciaMin, {
        mensaje: `Un condensador del banco está perdiendo capacidad: entrega el ${Math.round((ult ? proporcion(ult) : 0) * 100)} % de lo esperado. Conviene revisarlo antes de que llegue el cobro.`,
        valor: ult ? proporcion(ult) : 0,
        umbral: umbrales.capacitanciaMin,
      });
    }
  }

  decidir('dias_exceso', input.diasConExceso >= umbrales.diasExceso, input.diasConExceso < umbrales.diasExceso, {
    mensaje: `Este mes ya hay ${input.diasConExceso} días con exceso de reactiva. Con más de 10, el cobro se puede multiplicar (factor M).`,
    valor: input.diasConExceso,
    umbral: umbrales.diasExceso,
  });

  return { abrir, cerrar };
}
