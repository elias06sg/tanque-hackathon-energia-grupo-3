'use client';
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate } from '@/diseno/enrutador';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';
import { useDiagnostico } from '../context/DiagnosticoContext.jsx';
import { useSesion } from '../context/SesionContext.jsx';
import { pesos, numero, porcentaje } from '../lib/formato.js';
import {
  ALERTA_ACTIVA,
  CUMPLIMIENTO,
  HISTORIAL,
  LIMITE_FP,
  PASOS_BANCO,
  PASO_FUERA,
  lecturaAhora,
  ultimaHora,
} from '../lib/plantaDemo.js';

const CADA_MS = 3000; // la demo refresca "Ahora" cada 3 s
const hora = (d, conSegundos = false) =>
  d.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', ...(conSegundos && { second: '2-digit' }) });
const horaCorta = (d) => d.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const fp = (n) => n.toFixed(2).replace('.', ',');

// Tablero de monitoreo del cliente: ahora, alertas, última hora, cumplimiento del mes e historial.
// El usuario, su empresa, la visita y el ahorro vienen de Supabase (perfilPortal).
// Las lecturas son de una planta de ejemplo (lib/plantaDemo.js) hasta que el banco esté instalado;
// con contrato, el enlace lleva al tablero con las lecturas reales del medidor.
export default function Tablero() {
  const { usuario, cerrarSesion } = useSesion();
  const { resultado } = useDiagnostico();
  const [ahora, setAhora] = useState(lecturaAhora);
  const [lecturas] = useState(() => ultimaHora());

  useEffect(() => {
    const id = setInterval(() => setAhora(lecturaAhora()), CADA_MS);
    return () => clearInterval(id);
  }, []);

  if (!usuario) return <Navigate to="/ingresar" replace />;

  const salir = () => cerrarSesion();
  const primerNombre = usuario.nombre?.trim().split(' ')[0] || '';
  const ahorroMes = usuario.ahorroMensual > 0 ? usuario.ahorroMensual : resultado?.ahorroMensual > 0 ? resultado.ahorroMensual : CUMPLIMIENTO.ahorroEjemplo;
  const c = CUMPLIMIENTO;

  return (
    <section className="pagina tablero">
      <div className="contenedor">
        <div className="tablero__cabeza">
          <div>
            <Etiqueta>
              {usuario.empresa || 'Su planta'}
              {usuario.ciudad ? ` · ${usuario.ciudad}` : ''}
            </Etiqueta>
            <h1>
              Hola{primerNombre ? `, ${primerNombre}` : ''}. <span className="resalte">Su planta, en vivo.</span>
            </h1>
          </div>
          <div className="tablero__estado">
            <p className="tablero__vivo">
              <span className="tablero__vivo-punto" aria-hidden="true" />
              En vivo · lectura {hora(ahora.hora, true)}
            </p>
            <Boton variante="gris" onClick={salir}>
              Cerrar sesión
            </Boton>
          </div>
        </div>

        {usuario.visitaSolicitada && (
          <div className="aviso">
            <Icono nombre="casco" tamano={22} />
            <p>
              <strong>Visita solicitada.</strong> Un ingeniero le escribirá
              {usuario.correo ? ` a ${usuario.correo}` : ''} para agendarla en la {usuario.franja || 'fecha que le sirva'}.
              Mientras tanto, así se verá su planta cuando el banco esté instalado.
            </p>
          </div>
        )}

        {usuario.tieneContrato && usuario.sitioId ? (
          <p className="nota-demo tablero__nota">
            Su banco ya está instalado: <Link to={`/sitios/${usuario.sitioId}/tablero`}>vea las lecturas reales de su medidor</Link>.
          </p>
        ) : (
          <p className="nota-demo tablero__nota">
            Lecturas de demostración de una planta de ejemplo: así se verá su planta cuando el banco esté instalado.
            {usuario.sitioId && (
              <>
                {' '}
                <Link to={`/sitios/${usuario.sitioId}`}>Ver su diagnóstico y sus facturas</Link>.
              </>
            )}
          </p>
        )}

        {/* ---------- Ahora ---------- */}
        <h2 className="tablero__titulo">Ahora</h2>
        <div className="medidas">
          <article className="medida medida--destacada">
            <p className="mono">[Factor de potencia]</p>
            <p className="medida__valor">{fp(ahora.fp)}</p>
            <p className="medida__nota">Límite {fp(LIMITE_FP)}. Por encima no le cobran reactiva</p>
          </article>
          <article className="medida">
            <p className="mono">[Potencia activa]</p>
            <p className="medida__valor">
              {numero(ahora.kw)} <span>kW</span>
            </p>
            <p className="medida__nota">Lo que su planta consume y convierte en trabajo</p>
          </article>
          <article className="medida">
            <p className="mono">[Reactiva]</p>
            <p className="medida__valor">
              {numero(ahora.kvar)} <span>kVAr</span>
            </p>
            <p className="medida__nota">Inductiva · {porcentaje(ahora.relacion)} de la activa (máx. 50 %)</p>
          </article>
          <article className="medida">
            <p className="mono">[Banco de condensadores]</p>
            <p className="medida__valor">
              {ahora.pasosActivos} <span>de {PASOS_BANCO} pasos</span>
            </p>
            <ol className="pasos-banco" aria-label="Estado de cada paso del banco">
              {Array.from({ length: PASOS_BANCO }, (_, i) => {
                const n = i + 1;
                const estado = n === PASO_FUERA ? 'fuera' : n <= ahora.pasosActivos + 1 ? 'activo' : 'libre';
                const texto = { fuera: 'fuera de servicio', activo: 'conectado', libre: 'disponible' }[estado];
                return (
                  <li key={n} className={`paso paso--${estado}`} title={`Paso ${n}: ${texto}`}>
                    <span className="sr">
                      Paso {n}: {texto}
                    </span>
                  </li>
                );
              })}
            </ol>
          </article>
        </div>

        {/* ---------- Alertas activas ---------- */}
        <h2 className="tablero__titulo">Alertas activas</h2>
        <article className="alerta">
          <Icono nombre="alerta" tamano={22} />
          <div>
            <p className="alerta__titulo">{ALERTA_ACTIVA.titulo}</p>
            <p className="texto-suave">{ALERTA_ACTIVA.detalle}</p>
            <p className="alerta__accion">{ALERTA_ACTIVA.accion}</p>
          </div>
        </article>

        {/* ---------- Última hora ---------- */}
        <h2 className="tablero__titulo">Última hora</h2>
        <GraficaHora lecturas={lecturas} />
        <div className="tabla-envoltura">
          <table className="tabla">
            <caption className="sr">Lecturas de la última hora, cada 5 minutos</caption>
            <thead>
              <tr>
                <th>Hora</th>
                <th>Factor de potencia</th>
                <th>Activa (kW)</th>
                <th>Reactiva (kVAr)</th>
                <th>Reactiva / activa</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {[...lecturas].reverse().map((l) => (
                <tr key={l.hora.getTime()}>
                  <td>{hora(l.hora)}</td>
                  <td>{fp(l.fp)}</td>
                  <td>{numero(l.kw)}</td>
                  <td>{numero(l.kvar)}</td>
                  <td>{porcentaje(l.relacion)}</td>
                  <td>
                    <span className={`estado estado--${l.exceso ? 'exceso' : 'ok'}`}>
                      <Icono nombre={l.exceso ? 'alerta' : 'check'} tamano={16} />
                      {l.exceso ? 'Exceso' : 'Sin exceso'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ---------- Cumplimiento del mes ---------- */}
        <h2 className="tablero__titulo">Cumplimiento del mes</h2>
        <div className="medidas">
          <article className="medida">
            <p className="mono">[Horas sin exceso]</p>
            <p className="medida__valor">{porcentaje(c.horasSinExceso, 1)}</p>
            <div
              className="barra-meta"
              role="img"
              aria-label={`${porcentaje(c.horasSinExceso, 1)} de las horas sin exceso; la meta es ${porcentaje(c.metaHoras)}`}
            >
              <span style={{ width: `${c.horasSinExceso * 100}%` }} />
              <i style={{ left: `${c.metaHoras * 100}%` }} />
            </div>
            <p className="medida__nota">Meta: {porcentaje(c.metaHoras)} o más</p>
          </article>
          <article className="medida">
            <p className="mono">[Días con exceso]</p>
            <p className="medida__valor">
              {c.diasConExceso} <span>de {c.diasPermitidos}</span>
            </p>
            <p className="medida__nota">Días con exceso que se permiten en el mes</p>
          </article>
          <article className="medida">
            <p className="mono">[Cobro por reactiva]</p>
            <p className="medida__valor">{pesos(c.cobroAcumulado)}</p>
            <p className="medida__nota">Acumulado. Al cierre del mes: unos {pesos(c.cobroProyectado)}</p>
          </article>
          <article className="medida medida--destacada">
            <p className="mono">[Ahorro estimado del mes]</p>
            <p className="medida__valor">{pesos(ahorroMes)}</p>
            <p className="medida__nota">Lo que deja de pagar frente a su factura sin el banco</p>
          </article>
        </div>

        {/* ---------- Historial ---------- */}
        <h2 className="tablero__titulo">Historial de alertas</h2>
        <ul className="historial">
          {HISTORIAL.map((h) => (
            <li key={h.cuando + h.que}>
              <span className="mono">{h.cuando}</span>
              <p>{h.que}</p>
              <p className="texto-suave">{h.causa}</p>
              <p className="historial__estado">{h.estado}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Barras del factor de potencia de la última hora, con la línea del límite.
// Lima: sin exceso. Gris con su cifra encima: exceso. Al pasar el mouse o con el teclado muestra el detalle.
const MIN = 0.8;
const MAX = 1;
function GraficaHora({ lecturas }) {
  const [activa, setActiva] = useState(null);
  // El SVG usa el ancho real del contenedor para que los textos no se agranden ni se encojan.
  const lienzo = useRef(null);
  const [ancho, setAncho] = useState(720);
  useEffect(() => {
    const nodo = lienzo.current;
    if (!nodo || typeof ResizeObserver === 'undefined') return undefined;
    const obs = new ResizeObserver(([e]) => setAncho(Math.max(280, Math.round(e.contentRect.width))));
    obs.observe(nodo);
    return () => obs.disconnect();
  }, []);
  const alto = ancho < 600 ? 220 : 280;
  const izq = 40;
  const abajo = 28;
  const arriba = 16;
  const altoUtil = alto - abajo - arriba;
  const y = (v) => arriba + (1 - (v - MIN) / (MAX - MIN)) * altoUtil;
  const paso = (ancho - izq) / lecturas.length;
  const anchoBarra = paso - (ancho < 600 ? 3 : 6); // aire entre barras
  const cadaHora = ancho < 600 ? 3 : 1; // cada cuántas barras se rotula la hora
  const l = activa != null ? lecturas[activa] : null;

  return (
    <figure className="grafica">
      <figcaption className="grafica__leyenda">
        <span className="mono">[Factor de potencia cada 5 min]</span>
        <span>
          <i className="muestra muestra--ok" /> Sin exceso
        </span>
        <span>
          <i className="muestra muestra--exceso" /> Con exceso
        </span>
        <span>
          <i className="muestra muestra--limite" /> Límite {fp(LIMITE_FP)}
        </span>
      </figcaption>
      <div className="grafica__lienzo" ref={lienzo}>
        <svg viewBox={`0 0 ${ancho} ${alto}`} role="img" aria-label="Factor de potencia cada 5 minutos en la última hora">
          {[0.8, 0.85, 0.9, 0.95, 1].map((v) => (
            <g key={v}>
              <line x1={izq} x2={ancho} y1={y(v)} y2={y(v)} className="grafica__rejilla" />
              <text x={izq - 8} y={y(v) + 4} textAnchor="end" className="grafica__eje">
                {fp(v)}
              </text>
            </g>
          ))}
          {lecturas.map((d, i) => {
            const x = izq + i * paso + (paso - anchoBarra) / 2;
            return (
              <g
                key={d.hora.getTime()}
                tabIndex={0}
                className="grafica__barra"
                onMouseEnter={() => setActiva(i)}
                onMouseLeave={() => setActiva(null)}
                onFocus={() => setActiva(i)}
                onBlur={() => setActiva(null)}
                aria-label={`${hora(d.hora)}: factor de potencia ${fp(d.fp)}${d.exceso ? ', con exceso' : ''}`}
              >
                <rect x={izq + i * paso} y={arriba} width={paso} height={altoUtil} fill="transparent" />
                <rect
                  x={x}
                  y={y(d.fp)}
                  width={anchoBarra}
                  height={y(MIN) - y(d.fp)}
                  className={d.exceso ? 'barra barra--exceso' : 'barra'}
                  opacity={activa == null || activa === i ? 1 : 0.55}
                />
                {d.exceso && anchoBarra > 30 && (
                  <text x={x + anchoBarra / 2} y={y(d.fp) + 18} textAnchor="middle" className="grafica__etiqueta">
                    {fp(d.fp)}
                  </text>
                )}
                {(lecturas.length - 1 - i) % cadaHora === 0 && (
                  <text x={x + anchoBarra / 2} y={alto - 8} textAnchor="middle" className="grafica__eje">
                    {horaCorta(d.hora)}
                  </text>
                )}
              </g>
            );
          })}
          <line x1={izq} x2={ancho} y1={y(LIMITE_FP)} y2={y(LIMITE_FP)} className="grafica__limite" />
        </svg>
        {l && (
          <div
            className="grafica__dato"
            style={{ left: `${((izq + (activa + 0.5) * paso) / ancho) * 100}%`, top: `${(y(l.fp) / alto) * 100}%` }}
          >
            <p className="mono">{hora(l.hora)}</p>
            <p>
              FP <strong>{fp(l.fp)}</strong>
            </p>
            <p>
              {numero(l.kw)} kW · {numero(l.kvar)} kVAr
            </p>
            <p>{l.exceso ? 'Con exceso' : 'Sin exceso'}</p>
          </div>
        )}
      </div>
    </figure>
  );
}
