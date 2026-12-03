'use client';
import { FOTOS } from '../lib/fotos.js';
import Icono from '../components/Icono.jsx';
import Revelar from '../components/Revelar.jsx';

const BENEFICIOS = [
  { icono: 'moneda', titulo: 'Sin inversión inicial', texto: 'El 80 % del ahorro paga el banco, el medidor y el ingeniero. Usted se queda con el 20 % desde el primer mes de ahorro.' },
  { icono: 'llave', titulo: 'Dueño desde el día 1', texto: 'El banco es suyo. Puede deducir hasta el 50 % de su costo en renta (Ley 1715).' },
  { icono: 'pulso', titulo: 'Monitoreo en vivo', texto: 'Medimos hora a hora con la regla de la CREG y le avisamos antes del día 3 con exceso, lejos del factor M.' },
  { icono: 'escudo', titulo: 'Garantía con dinero', texto: 'Si vuelve el cobro, ese mes no nos paga y le devolvemos lo que le cobró el operador, hasta el tope pactado.' },
];

export default function Beneficios() {
  return (
    <section id="beneficios" className="seccion seccion--sin-arriba">
      <div className="contenedor">
        <Revelar as="h2" className="titulo-medio beneficios__titulo">
          Hecho para empresas que <em className="resalte">cuidan cada peso.</em>
        </Revelar>
        <div className="bento">
          <Revelar as="article" className="bento__destacada">
            <img src={FOTOS.tableroControl} alt="" />
            <p>
              El banco es suyo. <em className="resalte">El riesgo de que vuelva el cobro, no.</em>
            </p>
          </Revelar>
          {BENEFICIOS.map((b, i) => (
            <Revelar as="article" key={b.titulo} className="bento__tarjeta" retraso={0.08 * (i + 1)}>
              <span className="chip-icono chip-icono--blanco">
                <Icono nombre={b.icono} />
              </span>
              <div>
                <h3>{b.titulo}</h3>
                <p>{b.texto}</p>
              </div>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  );
}
