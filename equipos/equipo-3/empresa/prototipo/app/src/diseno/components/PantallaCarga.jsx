'use client';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import Icono from './Icono.jsx';

// Pantalla "Ejecutando diagnóstico…": avanza por los pasos mientras se leen las facturas.
const PASOS = [
  'Leyendo sus 5 facturas',
  'Extrayendo kWh, kVArh y el cobro por reactiva',
  'Aplicando la regla CREG 015, hora a hora',
  'Revisando el factor M de cada mes',
  'Calculando su ahorro y su plan',
];

export default function PantallaCarga({ duracionMs = 6500 }) {
  const [paso, setPaso] = useState(0);
  useEffect(() => {
    const cada = duracionMs / PASOS.length;
    const t = setInterval(() => setPaso((p) => Math.min(p + 1, PASOS.length - 1)), cada);
    return () => clearInterval(t);
  }, [duracionMs]);

  return (
    <div className="carga" role="status" aria-live="polite">
      <div className="carga__caja">
        <div className="carga__medidor" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" className="carga__pista" />
            <motion.circle
              cx="60"
              cy="60"
              r="52"
              className="carga__arco"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: duracionMs / 1000, ease: 'easeInOut' }}
            />
          </svg>
          <span className="carga__porcentaje">{Math.round(((paso + 1) / PASOS.length) * 100)}%</span>
        </div>
        <p className="mono">FactorUno · diagnóstico</p>
        <h1 className="carga__titulo">
          Ejecutando diagnóstico<span className="carga__puntos">...</span>
        </h1>
        <ol className="carga__pasos">
          {PASOS.map((texto, i) => (
            <li key={texto} className={i < paso ? 'hecho' : i === paso ? 'actual' : ''}>
              <span className="carga__marca">{i < paso ? <Icono nombre="check" tamano={14} /> : null}</span>
              {texto}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
