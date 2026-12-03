'use client';
import { useState } from 'react';
import { FOTOS } from '../lib/fotos.js';
import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';
import Revelar from '../components/Revelar.jsx';

// Cifras de empresa/idea.md (repo de la hackathon), con sus fuentes allí.
const DIAPOSITIVAS = [
  {
    titulo: 'Una planta típica en Cali',
    imagen: FOTOS.plantaTextil,
    posicion: 'center',
    datos: [
      ['kWh / mes', '200.000'],
      ['Factor de potencia', '0,80'],
      ['Cobro / mes', '$8,25 M'],
    ],
  },
  {
    titulo: 'La regla CREG 015 de 2018',
    imagen: FOTOS.motor,
    posicion: 'center',
    datos: [
      ['Umbral', '50 %'],
      ['Medición', 'Hora a hora'],
      ['Factor M', '×12'],
    ],
  },
  {
    titulo: 'Empresas expuestas en el Valle',
    imagen: FOTOS.lineaFabrica,
    posicion: 'center',
    datos: [
      ['No regulados', '1.010'],
      ['Sabe qué es', 'Casi nadie'],
      ['Llega', 'Cada mes'],
    ],
  },
];

export default function Problema() {
  const [i, setI] = useState(0);
  const d = DIAPOSITIVAS[i];
  const mover = (paso) => setI((i + paso + DIAPOSITIVAS.length) % DIAPOSITIVAS.length);

  return (
    <section id="problema" className="seccion">
      <div className="contenedor">
        <Revelar className="destacado__cabeza">
          <div>
            <Etiqueta>El problema</Etiqueta>
            <h2 className="titulo-grande">
              Un cobro que <span className="resalte">nadie le explicó</span>
            </h2>
          </div>
          <div className="destacado__controles">
            <span className="mono">
              {String(i + 1).padStart(2, '0')}/{String(DIAPOSITIVAS.length).padStart(2, '0')}
            </span>
            <div>
              <button type="button" onClick={() => mover(-1)} aria-label="Anterior">
                <span style={{ transform: 'scaleX(-1)', display: 'grid' }}>
                  <Icono nombre="flecha" />
                </span>
              </button>
              <button type="button" onClick={() => mover(1)} aria-label="Siguiente">
                <Icono nombre="flecha" />
              </button>
            </div>
          </div>
        </Revelar>
        <Revelar as="p" className="texto-suave destacado__texto">
          Motores, compresores, transformadores y hornos generan energía reactiva. No hace trabajo útil,
          pero la Resolución CREG 015 de 2018 obliga a pagarla cuando supera el 50 % de la energía
          activa.
        </Revelar>
      </div>
      <Revelar className="contenedor contenedor--ancho">
        <article className="destacado">
          <img key={d.titulo} src={d.imagen} alt="" style={{ objectPosition: d.posicion }} />
          <p className="destacado__titulo">{d.titulo}</p>
          <div className="destacado__panel">
            {d.datos.map(([etq, valor]) => (
              <div key={etq}>
                <span className="mono">[{etq}]</span>
                <strong>{valor}</strong>
              </div>
            ))}
          </div>
        </article>
      </Revelar>
    </section>
  );
}
