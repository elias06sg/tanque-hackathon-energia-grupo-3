'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
const banner = '/img/banner.jpg';
import Icono from '../components/Icono.jsx';
import Revelar from '../components/Revelar.jsx';

function VisualMonitoreo() {
  const fp = [72, 74, 71, 96, 97, 95, 98, 97, 96, 98, 97, 98];
  return (
    <div className="visual visual--claro">
      <div className="maqueta maqueta--tablero">
        <div className="maqueta__fila">
          <p className="mono">Tablero en vivo</p>
          <span className="en-vivo">● En vivo</span>
        </div>
        <div className="maqueta__cifras">
          <div>
            <span className="mono">[Factor de potencia]</span>
            <strong>0,98</strong>
          </div>
          <div>
            <span className="mono">[Horas sin exceso]</span>
            <strong>99,2 %</strong>
          </div>
        </div>
        <div className="barras barras--fp" aria-hidden="true">
          {fp.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} className={h > 90 ? 'ok' : ''} />
          ))}
        </div>
        <p className="maqueta__alerta">
          <Icono nombre="alerta" tamano={16} /> Capacitancia baja en el paso 3 · revisión agendada
        </p>
      </div>
    </div>
  );
}

const FILAS = [
  {
    numero: '01',
    titulo: 'Instalación',
    bajada: 'Un ingeniero mide en su planta y dimensiona el banco de condensadores exacto.',
    capacidades: [
      { icono: 'casco', texto: 'Visita e ingeniería en planta' },
      { icono: 'escudo', texto: 'Banco certificado RETIE' },
      { icono: 'medidor', texto: 'Medidor inteligente con 4G' },
    ],
    cierre: 'Nuestro aliado financia el banco, el medidor y el ingeniero. Usted es dueño desde el día 1 y puede deducir hasta el 50 % en renta (Ley 1715).',
    visual: (
      <div className="visual">
        <img src={banner} alt="Ingeniero explicando un banco de condensadores en una planta" className="visual__foto" />
      </div>
    ),
  },
  {
    numero: '02',
    titulo: 'Monitoreo',
    bajada: 'Vigilamos su factor de potencia en vivo y le avisamos antes de que vuelva el cobro.',
    capacidades: [
      { icono: 'pulso', texto: 'Factor de potencia en vivo' },
      { icono: 'alerta', texto: 'Alerta antes del día 3 con exceso' },
      { icono: 'informe', texto: 'Conciliación con su factura cada mes' },
    ],
    cierre: 'Detectamos un condensador que se daña antes de que llegue a su factura. Respondemos en 4 horas hábiles y vamos a su planta en 24 a 48 horas.',
    visual: <VisualMonitoreo />,
  },
  {
    numero: '03',
    titulo: 'Garantía',
    bajada: 'Mantenimiento, soporte y un compromiso con dinero: el cobro no vuelve.',
    capacidades: [
      { icono: 'escudo', texto: 'Si vuelve el cobro, no nos paga ese mes y le devolvemos lo cobrado' },
      { icono: 'llave', texto: 'Termografía y medición de capacitancia cada año' },
      { icono: 'moneda', texto: 'Se paga con una parte del ahorro' },
    ],
    cierre: 'Después del mes 36 sigue con la renovación del 10 % del ahorro (mínimo $400.000 al mes), con el mismo monitoreo y la misma garantía.',
    visual: (
      <div className="visual visual--oscuro">
        <img src={banner} alt="" className="visual__foto visual__foto--tenue" style={{ objectPosition: '6% center' }} />
        <p className="visual__frase">
          El banco es suyo. <span className="resalte">El riesgo de que vuelva el cobro, no.</span>
        </p>
      </div>
    ),
  },
];

// Cada fila se queda fija arriba y la siguiente sube y la tapa; la de atrás se encoge un poco.
function FilaApilada({ fila, indice, total, progreso }) {
  const inicio = indice / total;
  const escala = useTransform(progreso, [inicio, 1], [1, 1 - (total - 1 - indice) * 0.05]);
  const brillo = useTransform(progreso, [inicio, 1], [1, 1 - (total - 1 - indice) * 0.25]);
  const filtro = useTransform(brillo, (b) => `brightness(${b})`);
  return (
    <div className="apilado__ranura">
      <motion.article className="fila fila--apilada" style={{ scale: escala, filter: filtro }}>
        <div className="fila__visual">{fila.visual}</div>
        <div className="fila__texto">
          <p className="mono">{fila.numero}</p>
          <h3>{fila.titulo}</h3>
          <p className="fila__bajada">{fila.bajada}</p>
          <p className="mono fila__rotulo">Incluye:</p>
          <ul className="capacidades">
            {fila.capacidades.map((c) => (
              <li key={c.texto}>
                <span className="chip-icono">
                  <Icono nombre={c.icono} />
                </span>
                {c.texto}
              </li>
            ))}
          </ul>
          <p className="fila__cierre">{fila.cierre}</p>
        </div>
      </motion.article>
    </div>
  );
}

export default function Solucion() {
  const contenedor = useRef(null);
  const { scrollYProgress } = useScroll({ target: contenedor, offset: ['start start', 'end end'] });
  return (
    <section id="solucion" className="solucion">
      <div className="contenedor">
        <Revelar as="h2" className="titulo-grande">
          Nuestra <span className="resalte">solución</span>
        </Revelar>
      </div>
      <div className="apilado" ref={contenedor}>
        {FILAS.map((f, i) => (
          <FilaApilada key={f.numero} fila={f} indice={i} total={FILAS.length} progreso={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
