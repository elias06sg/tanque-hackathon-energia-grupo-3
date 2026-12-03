'use client';
import { pesos } from '../lib/formato.js';
import Revelar from './Revelar.jsx';

// Las tres etapas del plan vigente (empresa/idea.md del repo de la hackathon).
// Si recibe `ahorroMensual`, muestra cuánto se queda el cliente en cada etapa.
const MINIMO_RENOVACION = 400_000; // la renovación cobra el 10 % del ahorro o $400.000, lo que sea mayor
const ETAPAS = [
  {
    numero: '01',
    nombre: 'Pago de la instalación',
    cuando: 'Mes 3 a ~8 · hasta saldar',
    paga: 0.8,
    detalle: 'El 80 % del ahorro paga el banco, el medidor y el ingeniero hasta que la deuda llega a cero. Usted no pone un peso.',
  },
  {
    numero: '02',
    nombre: 'Servicio',
    cuando: 'Mes ~9 al 36',
    paga: 0.25,
    detalle: 'El banco ya es suyo. Monitoreo en vivo, mantenimiento y la garantía de que el cobro no vuelve.',
  },
  {
    numero: '03',
    nombre: 'Renovación del 10 %',
    cuando: 'Desde el mes 37 · cada año',
    paga: 0.1,
    minimo: MINIMO_RENOVACION,
    detalle: 'La continuación del servicio: monitoreo, soporte y garantía. 10 % del ahorro, mínimo $400.000 al mes.',
  },
];

export default function Planes({ ahorroMensual }) {
  return (
    <div className="planes">
      {ETAPAS.map((e, i) => (
        <Revelar as="article" key={e.nombre} className="plan" retraso={i * 0.1}>
          <div className="plan__cabeza">
            <span className="mono">{e.numero}</span>
            <span className="mono">{e.cuando}</span>
          </div>
          <h3>{e.nombre}</h3>
          <p className="plan__cifra">
            {Math.round(e.paga * 100)}
            <span>%</span>
          </p>
          <p className="plan__leyenda">
            del ahorro {e.minimo ? `paga (mínimo ${pesos(e.minimo)} al mes)` : 'paga'}; su empresa se queda con el{' '}
            {Math.round((1 - e.paga) * 100)} %
          </p>
          {ahorroMensual > 0 && (
            <p className="plan__cliente">
              Le quedan ≈ {pesos(ahorroMensual - Math.max(e.paga * ahorroMensual, e.minimo ?? 0))} al mes
            </p>
          )}
          <p className="plan__detalle">{e.detalle}</p>
        </Revelar>
      ))}
    </div>
  );
}
