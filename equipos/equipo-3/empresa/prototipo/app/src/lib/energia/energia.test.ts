// Casos de prueba de docs/motor-de-calculo.md, sección 8.
import { describe, expect, it } from 'vitest';
import {
  CATALOGO_EJEMPLO,
  PARAMETROS_V1,
  ahorroMensualEsperado,
  bancoRequerido,
  cobroReactiva,
  cumplimientoMes,
  deudaConAliado,
  diagnosticar,
  diasConExceso,
  evaluarAlertas,
  evaluarViabilidad,
  factorPotencia,
  fpDesdeTan,
  kvarhPenalizados,
  lineaBase,
  liquidarMes,
  potenciaOperacion,
  proyectarMes,
  resumenMensual,
  resumirHora,
  seleccionarBanco,
  simularPlan,
  tanDesdeFp,
  veredicto,
  type Factura,
  type Lectura,
  type ResumenHora,
} from './index';

const P = PARAMETROS_V1;
const regla = P.reglaCobro;
const valor = <T,>(r: { ok: true; valor: T } | { ok: false; error: string }): T => {
  if (!r.ok) throw new Error(r.error);
  return r.valor;
};

const factura = (mes: number, extra: Partial<Factura> = {}): Factura => ({
  periodoInicio: `2025-${String(mes).padStart(2, '0')}-01`,
  periodoFin: `2025-${String(mes).padStart(2, '0')}-28`,
  dias: 30,
  kwh: 100_000,
  kvarhInd: 80_000,
  valorReactiva: 3_000_000,
  cargoD: 100,
  ...extra,
});
const doceMeses = (extra: Partial<Factura> = {}) => Array.from({ length: 12 }, (_, i) => factura(i + 1, extra));

describe('Grupo A', () => {
  it('CP-01 FP desde energía', () => {
    const r = valor(factorPotencia(100_000, 80_000));
    expect(r.fp).toBeCloseTo(0.781, 3);
    expect(r.caracter).toBe('inductivo');
  });
  it('CP-02 tan φ de 0,95', () => expect(valor(tanDesdeFp(0.95))).toBeCloseTo(0.3287, 4));
  it('CP-03 potencia en operación', () => expect(valor(potenciaOperacion(100_000, 400, 30))).toBe(250));
  it('CP-04 sin horas: subestimada con aviso', () => {
    const r = potenciaOperacion(100_000, null, 30);
    expect(r.ok && r.valor).toBeCloseTo(138.9, 1);
    expect(r.ok && r.avisos[0]).toMatch(/subestimada/);
  });
  it('CP-05 banco requerido', () =>
    expect(valor(bancoRequerido(250, fpDesdeTan(0.8), 0.95))).toBeCloseTo(117.8, 1));
  it('CP-06 FP ya sobre el objetivo', () => expect(valor(bancoRequerido(250, 0.97, 0.95))).toBe(0));
});

describe('Grupo B', () => {
  it('CP-09 kVArh penalizados', () => expect(kvarhPenalizados(100_000, 80_000, 0, regla).total).toBe(30_000));
  it('CP-10 cobro con M = 1', () => expect(cobroReactiva(30_000, 1, 100)).toBe(3_000_000));
  it('CP-11 cobro con M = 6', () => expect(cobroReactiva(30_000, 6, 100)).toBe(18_000_000));
  it('CP-12 días con exceso', () => {
    const h = (dia: number, hora: number) => ({
      hora: `2026-12-${String(dia).padStart(2, '0')}T${String(hora).padStart(2, '0')}:00:00-05:00`,
      kvarhPenalizada: 5,
    });
    const horas = [h(2, 8), h(2, 9), h(2, 10), h(2, 23), h(5, 1), h(9, 7), h(9, 8), { hora: '2026-12-10T08:00:00-05:00', kvarhPenalizada: 0 }];
    expect(diasConExceso(horas)).toBe(3);
  });
});

describe('Grupo C', () => {
  const meses = doceMeses().map((f) => valor(resumenMensual(f, 400, regla)));
  const lb = valor(lineaBase(meses));

  it('CP-07 y CP-08 dimensionamiento y catálogo', () => {
    const d = diagnosticar(doceMeses(), 400, P, CATALOGO_EJEMPLO);
    expect(d.ok && d.valor.banco.qcConMargen).toBeCloseTo(123.7, 1);
    const b = valor(seleccionarBanco(123.7, 'automatico', CATALOGO_EJEMPLO));
    expect(b?.kvarTotal).toBe(125);
  });
  it('CP-13 línea base', () => expect(lb.excesoPorKwh).toBeCloseTo(0.3, 6));
  it('CP-14 ahorro mensual esperado', () => expect(ahorroMensualEsperado(lb)).toBeCloseTo(3_000_000, 0));
  it('CP-15 veredicto sí', () => expect(veredicto(meses, 6_000_000, 5_000_000, lb).veredicto).toBe('si'));
  it('CP-16 veredicto leve', () => expect(veredicto(meses, 3_000_000, 5_000_000, lb).veredicto).toBe('leve'));
  it('CP-17 veredicto no', () => {
    const sin = doceMeses({ kvarhInd: 30_000, valorReactiva: 0 }).map((f) => valor(resumenMensual(f, 400, regla)));
    expect(veredicto(sin, 0, 5_000_000, valor(lineaBase(sin))).veredicto).toBe('no');
  });
});

describe('Grupo E', () => {
  it('CP-18 simulación del plan', () => {
    const s = simularPlan(25_000_000, 5_000_000, P.plan);
    expect(s.filas[1].deudaDespues).toBeCloseTo(25_654_225, 0);
    expect(s.filas[2].deudaDespues / 1e6).toBeCloseTo(22.388, 3);
    expect(s.filas[8].deudaDespues / 1e6).toBeCloseTo(1.877, 3);
    expect(s.mesBancoPagado).toBe(10);
    expect(s.filas[9].pagoAliado / 1e6).toBeCloseTo(1.902, 3);
    for (const f of s.filas.slice(2, 9)) expect(f.pagoNuestro).toBeCloseTo(400_000, 2);
    expect(s.filas[10].etapa).toBe('servicio');
    expect(s.filas[10].pagoNuestro).toBeCloseTo(1_250_000, 2);
  });
  it('CP-18b el 80 % paga banco, medidor e ingeniero', () => {
    const deuda = deudaConAliado(25_000_000, 0, P.plan);
    expect(deuda).toBe(29_000_000);
    const s = simularPlan(deuda, 5_000_000, P.plan);
    expect(s.mesBancoPagado).toBe(11);
    expect(s.filas[2].pagoNuestro).toBeCloseTo(400_000, 2);
    expect(s.filas[11].pagoNuestro).toBeCloseTo(1_250_000, 2);
  });
  it('CP-19 viabilidad: deuda demasiado grande', () => {
    const r = evaluarViabilidad(40_000_000, 5_000_000, P.plan);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/8\.0 veces/);
  });
  it('CP-20 liquidación de un mes', () => {
    const r = valor(
      liquidarMes({
        mesContrato: 5,
        excesoPorKwh: 0.3,
        factura: { kwh: 90_000, m: 1, d: 165, cobroFacturado: 200_000 },
        estado: { deuda: 10_000_000 },
        condiciones: P.plan,
      }),
    );
    expect(r.fila.ahorro).toBeCloseTo(4_255_000, 2);
    expect(r.fila.pagoAliado).toBeCloseTo(3_063_600, 2);
    expect(r.fila.pagoNuestro).toBeCloseTo(340_400, 2);
    expect(r.fila.clienteSeQueda).toBeCloseTo(851_000, 2);
  });
});

describe('Grupo D', () => {
  it('CP-21 FP con banco conectado', () => {
    const r = valor(factorPotencia(250, 200, 125));
    expect(r.fp).toBeCloseTo(0.958, 3);
    expect(r.caracter).toBe('inductivo');
  });
  it('CP-22 FP capacitivo', () => {
    const r = valor(factorPotencia(100, 20, 60));
    expect(r.fp).toBeCloseTo(0.928, 3);
    expect(r.caracter).toBe('capacitivo');
  });
  it('CP-23 energía de una hora', () => {
    const inicio = Date.parse('2026-12-03T10:00:00-05:00');
    const ls: Lectura[] = Array.from({ length: 720 }, (_, i) => ({
      ts: new Date(inicio + i * 5000).toISOString(),
      pKw: 250,
      qIndKvar: 0,
      qCapKvar: 0,
    }));
    expect(resumirHora(new Date(inicio).toISOString(), ls, regla, 5).kwh).toBeCloseTo(250, 6);
  });
  it('CP-24 penalización de una hora', () => expect(kvarhPenalizados(250, 200, 0, regla).total).toBe(75));
  it('CP-25 cumplimiento del mes', () => {
    const horas: ResumenHora[] = Array.from({ length: 720 }, (_, i) => ({
      hora: new Date(Date.parse('2026-11-01T05:00:00Z') + i * 3600_000).toISOString(),
      kwh: 250,
      kvarhInd: 100,
      kvarhCap: 0,
      kvarhPenalizada: i < 10 ? 5 : 0,
      fpPromedio: 0.93,
      nLecturas: 720,
    }));
    expect(cumplimientoMes(horas, 0.98, 100).pctCumplimiento).toBeCloseTo(0.986, 3);
  });
  it('CP-26 proyección del mes', () =>
    expect(proyectarMes(4000, Array(7).fill(450), 10, 30, 7).proyectado).toBe(13_000));

  const ahora = '2026-12-03T10:10:00-05:00';
  const ventana = (f: (i: number) => Partial<Lectura>): Lectura[] =>
    Array.from({ length: 20 }, (_, i) => ({
      ts: new Date(Date.parse(ahora) - (19 - i) * 30_000).toISOString(),
      pKw: 250,
      qIndKvar: 200,
      qCapKvar: 0,
      ...f(i),
    }));
  const base = { ahora, fpObjetivo: 0.95, diasConExceso: 0, kvarPorPaso: 25, umbrales: P.umbralesAlerta };
  // FP entre 0,80 y 0,85: Q = P × tan(acos(fp)).
  const bajas = ventana((i) => ({ qIndKvar: 250 * Math.tan(Math.acos(0.8 + (i % 6) * 0.01)) }));

  it('CP-27 abre fp_bajo', () => {
    const r = evaluarAlertas({ ...base, lecturas: bajas, activas: [] });
    expect(r.abrir.map((a) => a.tipo)).toContain('fp_bajo');
  });
  it('CP-28 abre capacitancia_baja', () => {
    const ls = ventana(() => ({ qIndKvar: 200, qCapKvar: 85, pasosActivos: 4 }));
    const r = evaluarAlertas({ ...base, lecturas: ls, activas: [] });
    expect(r.abrir.map((a) => a.tipo)).toContain('capacitancia_baja');
  });
  it('CP-29 no duplica fp_bajo', () => {
    const r = evaluarAlertas({ ...base, lecturas: bajas, activas: ['fp_bajo'] });
    expect(r.abrir.map((a) => a.tipo)).not.toContain('fp_bajo');
  });
});
