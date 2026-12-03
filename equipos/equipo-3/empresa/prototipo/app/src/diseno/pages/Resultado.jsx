'use client';
import { Link, Navigate } from '@/diseno/enrutador';
import { useDiagnostico } from '../context/DiagnosticoContext.jsx';
import Planes from '../components/Planes.jsx';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import { pesos, numero } from '../lib/formato.js';

const TITULO_VEREDICTO = {
  si: 'Sí necesita corrección',
  leve: 'Cobro leve',
  no: 'No necesita corrección',
};

// Resultado del diagnóstico y, si le conviene, el plan con sus cifras.
export default function Resultado() {
  const { empresa, resultado } = useDiagnostico();
  if (!resultado) return <Navigate to="/diagnostico" replace />;

  const { veredicto, frase, perdidaAnual, ahorroMensual, meses, deuda, viabilidad } = resultado;
  const mesPagado = viabilidad?.ok ? viabilidad.valor.mesBancoPagado : null;

  return (
    <>
      <section className="pagina">
        <div className="contenedor">
          {/* Lo primero que ve: el veredicto como título y, si conviene, el botón para pedir la visita. */}
          <div className="resultado__cabeza">
            <Etiqueta>
              Su diagnóstico{empresa?.razonSocial ? ` · ${empresa.razonSocial}` : ''}
            </Etiqueta>
            <h1 className={`veredicto-titulo veredicto-titulo--${veredicto}`}>
              <span className="veredicto-titulo__punto" aria-hidden="true" />
              {TITULO_VEREDICTO[veredicto]}
            </h1>
            <p className="veredicto__frase">{frase}</p>
            {veredicto !== 'no' && (
              <div className="resultado__accion">
                <Boton to="/registro">Quiero la visita del ingeniero</Boton>
                <p className="texto-suave">
                  El ingeniero mide en su planta y le presenta la propuesta: banco, costo y plan de 36 meses. La
                  visita cuesta $1,5 M y, si firma, entra en el plan.
                </p>
              </div>
            )}
          </div>

          <div className="resultado__cifras">
            <article className="cifra">
              <p className="mono">Ahorro posible</p>
              <div>
                <p className="cifra__valor">{pesos(ahorroMensual)}</p>
                <p className="cifra__nota">al mes, una vez instalado el banco</p>
              </div>
            </article>
            <article className="cifra">
              <p className="mono">Pagó por reactiva</p>
              <div>
                <p className="cifra__valor">{pesos(perdidaAnual)}</p>
                <p className="cifra__nota">en sus últimas {meses.length} facturas</p>
              </div>
            </article>
          </div>

          {/* TODO: gráfica del cobro mes a mes */}
          <div className="tabla-envoltura">
            <table className="tabla">
              <thead>
                <tr>
                  <th>Mes</th>
                  <th>Factor de potencia</th>
                  <th>kVArh penalizados</th>
                  <th>Cobro por reactiva</th>
                </tr>
              </thead>
              <tbody>
                {meses.map((m) => (
                  <tr key={m.periodoInicio}>
                    <td>{m.periodoInicio.slice(0, 7)}</td>
                    <td>{m.fp != null ? m.fp.toFixed(2).replace('.', ',') : '—'}</td>
                    <td>{numero(m.kvarhPenalizada)}</td>
                    <td>{pesos(m.valorReactiva)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {veredicto === 'si' && (
        <section className="seccion seccion--alterna">
          <div className="contenedor">
            <div className="plan__encabezado">
              <div>
                <Etiqueta>Su plan</Etiqueta>
                <h2 className="titulo-medio">
                  Así lo paga <em className="resalte">con su ahorro.</em>
                </h2>
              </div>
              <p className="texto-suave">
                Cifras aproximadas con el ahorro de su diagnóstico. El ingeniero las confirma en la visita.
                {deuda > 0 && mesPagado && (
                  <>
                    {' '}
                    La instalación (banco, medidor e ingeniero, unos {pesos(deuda)}) quedaría pagada hacia el mes{' '}
                    {mesPagado}, aun calculando con menos ahorro del estimado.
                  </>
                )}
              </p>
            </div>
            <Planes ahorroMensual={ahorroMensual} />
            <div className="formulario__acciones">
              <Boton to="/registro" variante="oscuro">
                Quiero la visita del ingeniero
              </Boton>
            </div>
          </div>
        </section>
      )}

      <div className="contenedor">
        <Link to="/diagnostico" className="volver">
          ← Volver a mis facturas
        </Link>
      </div>
    </>
  );
}
