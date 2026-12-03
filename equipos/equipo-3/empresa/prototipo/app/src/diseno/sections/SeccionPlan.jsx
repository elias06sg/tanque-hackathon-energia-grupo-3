'use client';
import Etiqueta from '../components/Etiqueta.jsx';
import Planes from '../components/Planes.jsx';
import Revelar from '../components/Revelar.jsx';

export default function SeccionPlan() {
  return (
    <section id="plan" className="seccion">
      <div className="contenedor">
        <Revelar className="plan__encabezado">
          <div>
            <Etiqueta>El plan</Etiqueta>
            <h2 className="titulo-medio">
              Un solo plan. <span className="resalte">Se paga con su ahorro.</span>
            </h2>
          </div>
          <p className="texto-suave">
            Sin inversión inicial. El 80 % del ahorro paga la instalación hasta saldarla; luego paga el
            25 % hasta el mes 36 y después renueva con el 10 %. Desde el primer mes de ahorro su empresa
            se queda con dinero que antes perdía.
          </p>
        </Revelar>
        <Planes />
      </div>
    </section>
  );
}
