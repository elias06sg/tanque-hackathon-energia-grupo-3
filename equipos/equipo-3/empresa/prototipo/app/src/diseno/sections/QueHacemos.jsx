'use client';
import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';
import Revelar from '../components/Revelar.jsx';

export default function QueHacemos() {
  return (
    <section id="que-hacemos" className="seccion">
      <div className="contenedor">
        <Revelar>
          <Etiqueta>Qué hacemos</Etiqueta>
          <p className="declaracion">
            Encontramos el cobro escondido en su factura, instalamos el banco de condensadores que lo
            elimina y vigilamos su planta hora a hora para que{' '}
            <span className="resalte">no vuelva.</span>
          </p>
        </Revelar>
        <div className="que-hacemos__pie">
          <div className="enlaces-tarjeta">
            <Revelar retraso={0.1}>
              <a href="#diagnostico" className="enlace-tarjeta">
                Su diagnóstico <Icono nombre="flecha" />
              </a>
            </Revelar>
            <Revelar retraso={0.2}>
              <a href="#solucion" className="enlace-tarjeta">
                Nuestra solución <Icono nombre="flecha" />
              </a>
            </Revelar>
          </div>
          <Revelar as="p" className="texto-suave" retraso={0.3}>
            Un solo equipo de la factura al tablero: diagnóstico, ingeniería, instalación y monitoreo.
            Lo que medimos es lo que usted deja de pagar.
          </Revelar>
        </div>
      </div>
    </section>
  );
}
