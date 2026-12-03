'use client';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import Revelar from '../components/Revelar.jsx';

const PASOS = [
  { n: '01', titulo: 'Escriba sus últimas 5 facturas', texto: 'Periodo, kWh, kVArh y lo que le cobraron por reactiva. O pruebe con datos de ejemplo.' },
  { n: '02', titulo: 'Aplicamos la regla CREG 015', texto: 'El umbral del 50 % y el factor M, igual que su comercializador.' },
  { n: '03', titulo: 'Reciba su veredicto y su plan', texto: 'Cuánto pagó, cuánto ahorraría y cómo se paga con ese ahorro.' },
];

// Maqueta del resultado: lo que el cliente ve al terminar.
function Maqueta() {
  const meses = [62, 66, 100, 70, 61];
  return (
    <div className="maqueta">
      <p className="mono maqueta__titulo">Diagnóstico · Metalmecánica de ejemplo S.A.S.</p>
      <p className="maqueta__veredicto">
        Sí necesita <span className="resalte">corrección</span>
      </p>
      <div className="maqueta__cifras">
        <div>
          <span className="mono">[Pagó en 5 meses]</span>
          <strong>$39,1 M</strong>
        </div>
        <div>
          <span className="mono">[Ahorro al mes]</span>
          <strong className="lima">$6,5 M</strong>
        </div>
      </div>
      <div className="barras" aria-hidden="true">
        {meses.map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

export default function SeccionDiagnostico() {
  return (
    <section id="diagnostico" className="seccion seccion--sin-arriba">
      <div className="contenedor">
        <Revelar className="diag__cabeza">
          <div>
            <Etiqueta>Diagnóstico gratis</Etiqueta>
            <h2 className="titulo-grande">
              Diagnostique <span className="resalte">su empresa</span>
            </h2>
          </div>
          <p className="texto-suave">
            En 5 minutos sabe cuánto le cobran por energía reactiva y cuánto ahorraría. Si el cobro es
            leve, se lo decimos.
          </p>
        </Revelar>
      </div>
      <div className="fila">
        <Revelar className="visual visual--oscuro">
          <Maqueta />
        </Revelar>
        <Revelar className="fila__texto" retraso={0.15}>
          <p className="mono">Cómo funciona:</p>
          <ol className="diag__pasos">
            {PASOS.map((p) => (
              <li key={p.n}>
                <span className="chip-icono mono">{p.n}</span>
                <div>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="fila__cierre">Sin compromiso. Solo seguimos si el ahorro alcanza para pagar la solución.</p>
          <Boton to="/diagnostico">Empezar mi diagnóstico</Boton>
        </Revelar>
      </div>
    </section>
  );
}
