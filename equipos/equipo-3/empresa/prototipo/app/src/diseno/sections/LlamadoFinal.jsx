'use client';
import Boton from '../components/Boton.jsx';
import Revelar from '../components/Revelar.jsx';

// Anillos con marcas, como un medidor, detrás del llamado final.
function Anillos() {
  const marcas = Array.from({ length: 120 }, (_, i) => i * 3);
  return (
    <svg className="anillos" viewBox="-500 -500 1000 1000" aria-hidden="true">
      <circle r="470" />
      <circle r="360" />
      <g>
        {marcas.map((a) => (
          <line key={a} x1="0" y1={a % 15 === 0 ? -300 : -312} x2="0" y2="-324" transform={`rotate(${a})`} />
        ))}
      </g>
      <circle r="250" />
    </svg>
  );
}

export default function LlamadoFinal() {
  return (
    <section className="llamado">
      <Anillos />
      <span className="esquina esquina--a" />
      <span className="esquina esquina--b" />
      <span className="esquina esquina--c" />
      <span className="esquina esquina--d" />
      <Revelar className="llamado__contenido">
        <h2>
          ¿Cuánto está <span className="resalte">perdiendo?</span>
        </h2>
        <p>Tenga a mano sus últimas 5 facturas y en minutos lo sabrá. Es gratis.</p>
        <Boton to="/diagnostico">Empezar diagnóstico</Boton>
      </Revelar>
    </section>
  );
}
