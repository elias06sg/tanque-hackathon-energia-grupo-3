'use client';
import { useState } from 'react';
import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';
import Revelar from '../components/Revelar.jsx';

const PREGUNTAS = [
  {
    p: '¿Qué es la energía reactiva?',
    r: 'Es la energía que usan motores, compresores y transformadores para crear sus campos magnéticos. No hace trabajo útil, pero la red la transporta, y por eso se cobra cuando supera el 50 % de la energía activa (Resolución CREG 015 de 2018).',
  },
  {
    p: '¿Tengo que invertir para instalar el banco?',
    r: 'No. Nuestro aliado pone la plata del banco, el medidor y el ingeniero. Usted lo paga con el 80 % del ahorro hasta que la deuda llegue a cero (unos 6 pagos, del mes 3 al 8) y se queda con el 20 % desde el primer mes de ahorro. Después paga el 25 % hasta el mes 36.',
  },
  {
    p: '¿Cuánto cuesta la visita del ingeniero?',
    r: 'El diagnóstico es gratis. La visita, donde el ingeniero mide en su planta (incluidos los armónicos) y dimensiona el banco, cuesta $1,5 M. Si firma, va dentro de lo que paga con el ahorro; solo la paga si decide no seguir.',
  },
  {
    p: '¿Qué necesito para el diagnóstico?',
    r: 'Sus últimas 5 facturas de energía. De cada una escribe el periodo, los kWh, los kVArh de reactiva inductiva y lo que le cobraron por reactiva. Si la factura trae el factor M o el cargo D, también; si no, los calculamos.',
  },
  {
    p: '¿De quién es el banco de condensadores?',
    r: 'Suyo desde el día 1. Por eso recibe los beneficios de la Ley 1715: deducción de hasta el 50 % de su costo en renta, exclusión de IVA y depreciación acelerada. Con un banco de $15 M son hasta unos $2,6 M menos de impuesto.',
  },
  {
    p: '¿Qué pasa si el cobro vuelve?',
    r: 'Le avisamos antes del día 3 con exceso, respondemos en 4 horas hábiles y vamos a su planta en 24 a 48 horas. Si aun así vuelve el cobro, ese mes no nos paga y le devolvemos lo que le cobró el operador, hasta 2 cuotas por falla. Mientras se paga el banco, las fallas del equipo las cubre la garantía del fabricante.',
  },
  {
    p: '¿Qué pasa después del mes 36?',
    r: 'Sigue con la renovación del 10 %: paga el 10 % del ahorro, con un mínimo de $400.000 al mes, y conserva el monitoreo, el soporte y la garantía. Si no renueva, se queda con su banco, el medidor y sus datos, pero pierde la vigilancia y la devolución del cobro.',
  },
];

export default function Preguntas() {
  const [abierta, setAbierta] = useState(0);

  return (
    <section id="preguntas" className="seccion seccion--alterna">
      <div className="contenedor preguntas__rejilla">
        <Revelar>
          <Etiqueta>Preguntas frecuentes</Etiqueta>
          <h2 className="titulo-medio">
            Lo que suelen <span className="resalte">preguntarnos</span>
          </h2>
        </Revelar>
        <div className="preguntas">
          {PREGUNTAS.map((q, i) => {
            const abierto = abierta === i;
            return (
              <Revelar key={q.p} className={`pregunta ${abierto ? 'pregunta--abierta' : ''}`} retraso={i * 0.06}>
                <button type="button" aria-expanded={abierto} onClick={() => setAbierta(abierto ? -1 : i)}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pregunta__texto">{q.p}</span>
                  <span className="pregunta__icono">
                    <Icono nombre="mas" tamano={18} />
                  </span>
                </button>
                {abierto && <p>{q.r}</p>}
              </Revelar>
            );
          })}
        </div>
      </div>
    </section>
  );
}
