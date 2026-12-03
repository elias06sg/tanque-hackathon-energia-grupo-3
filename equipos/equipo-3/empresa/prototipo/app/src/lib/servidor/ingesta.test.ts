import { describe, expect, it } from 'vitest';
import { huellaToken, inicioMesLocal, validarLote } from './ingesta';

const ahora = Date.parse('2026-12-03T15:00:00Z');
const buena = { ts: '2026-12-03T09:59:55-05:00', p_kw: 250, q_ind_kvar: 200, q_cap_kvar: 125, pasos_activos: 5 };

describe('validarLote', () => {
  it('acepta una lectura válida', () => {
    const r = validarLote({ lecturas: [buena] }, ahora);
    expect('error' in r).toBe(false);
    if (!('error' in r)) {
      expect(r.lecturas).toHaveLength(1);
      expect(r.lecturas[0].pKw).toBe(250);
    }
  });
  it('rechaza lecturas malas sin tumbar el lote', () => {
    const r = validarLote(
      { lecturas: [buena, { ...buena, ts: '2026-12-04T00:00:00Z' }, { ...buena, p_kw: -1 }, { ...buena, ts: 'ayer' }] },
      ahora,
    );
    if ('error' in r) throw new Error(r.error);
    expect(r.lecturas).toHaveLength(1);
    expect(r.rechazadas.map((x) => x.motivo)).toEqual(['Hora en el futuro', 'Potencias faltantes o negativas', 'Hora no válida']);
  });
  it('exige la forma { lecturas } y un máximo de 1.000', () => {
    expect('error' in validarLote([buena], ahora)).toBe(true);
    expect('error' in validarLote({ lecturas: Array(1001).fill(buena) }, ahora)).toBe(true);
  });
});

describe('utilidades', () => {
  it('el mes empieza a medianoche de Colombia', () =>
    expect(new Date(inicioMesLocal(Date.parse('2026-12-01T03:00:00Z'))).toISOString()).toBe('2026-11-01T05:00:00.000Z'));
  it('la huella del token es sha256 en hexadecimal', () => expect(huellaToken('abc')).toHaveLength(64));
});
