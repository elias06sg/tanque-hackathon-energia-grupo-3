import Link from 'next/link';
import { notFound } from 'next/navigation';
import Etiqueta from '@/diseno/components/Etiqueta.jsx';
import { ALERTA, ETAPA_PLAN, VEREDICTO, fechaHora, numero, pesos, porcentaje } from '@/lib/formato';
import { exigirAdmin } from '@/lib/servidor/acceso';
import { metricasCliente } from '@/lib/servidor/metricas';

type Liq = { mes_contrato: number; ahorro: number; pago_aliado: number; pago_nuestro: number; cliente_se_queda: number };

// Barras del ahorro de cada mes del contrato, partidas en lo que se queda el cliente, el aliado y nosotros.
function GraficaAhorro({ liquidaciones }: { liquidaciones: Liq[] }) {
  if (liquidaciones.length === 0) return <p className="texto-suave">Aún no hay meses liquidados.</p>;
  const max = Math.max(...liquidaciones.map((l) => Math.max(0, Number(l.ahorro)))) || 1;
  const ancho = 720;
  const alto = 240;
  const abajo = 28;
  const paso = ancho / liquidaciones.length;
  const barra = Math.min(56, paso - 12);
  const y = (v: number) => ((alto - abajo - 10) * v) / max;
  return (
    <figure className="grafica">
      <figcaption className="grafica__leyenda">
        <span className="mono">[Ahorro de cada mes]</span>
        <span>
          <i className="muestra muestra--ok" /> Se queda el cliente
        </span>
        <span>
          <i className="muestra muestra--aliado" /> Aliado
        </span>
        <span>
          <i className="muestra muestra--nuestro" /> Factor Uno
        </span>
      </figcaption>
      <svg viewBox={`0 0 ${ancho} ${alto}`} role="img" aria-label="Ahorro mensual y su reparto">
        {liquidaciones.map((l, i) => {
          const x = i * paso + (paso - barra) / 2;
          const partes = [
            { v: Number(l.cliente_se_queda), clase: 'reparto--cliente' },
            { v: Number(l.pago_aliado), clase: 'reparto--aliado' },
            { v: Number(l.pago_nuestro), clase: 'reparto--nuestro' },
          ];
          let base = alto - abajo;
          return (
            <g key={l.mes_contrato}>
              {partes.map((p) => {
                const h = y(Math.max(0, p.v));
                base -= h;
                return <rect key={p.clase} x={x} y={base} width={barra} height={h} className={p.clase} />;
              })}
              <text x={x + barra / 2} y={alto - 8} textAnchor="middle" className="grafica__eje">
                Mes {l.mes_contrato}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export default async function MetricasCliente({ params }: PageProps<'/admin/clientes/[id]'>) {
  await exigirAdmin();
  const { id } = await params;
  const m = await metricasCliente(id);
  if (!m) notFound();
  const r = m.resumen;
  const pagado = r.deudaInicial > 0 ? 1 - r.deudaActual / r.deudaInicial : 0;
  const op = m.operacion;

  const tarjetas = [
    { etiqueta: 'Ahorro acumulado', valor: pesos(r.ahorroAcumulado), nota: `En ${r.mesContrato} meses de contrato`, destacada: true },
    { etiqueta: 'Su empresa se quedó', valor: pesos(r.clienteSeQueda), nota: 'Sin haber invertido' },
    { etiqueta: 'Ingreso Factor Uno', valor: pesos(r.ingresoNuestro), nota: 'Nuestra parte del ahorro' },
    { etiqueta: 'Pagado al aliado', valor: pesos(r.pagadoAliado), nota: 'Banco, medidor, ingeniero e intereses' },
  ];

  return (
    <main className="diseno">
      <section className="pagina">
        <div className="contenedor">
          <Link href="/admin" className="volver">
            ← Panel de clientes
          </Link>
          <div className="pagina__cabeza">
            <div>
              <Etiqueta>
                {r.ciudad ?? 'Sin ciudad'} · NIT {r.nit}
              </Etiqueta>
              <h1>{r.razonSocial}</h1>
            </div>
            <p className="texto-suave">
              {r.estado}.{' '}
              {r.ahorroEsperado > 0 && `Ahorro esperado en el diagnóstico: ${pesos(r.ahorroEsperado)} al mes. `}
              {r.perdidaAntes > 0 && `Antes pagaba ${pesos(r.perdidaAntes)} por reactiva en sus facturas del diagnóstico.`}
            </p>
          </div>

          {r.conContrato ? (
            <>
              <div className="medidas">
                {tarjetas.map((t) => (
                  <article key={t.etiqueta} className={`medida ${t.destacada ? 'medida--destacada' : ''}`}>
                    <p className="mono">[{t.etiqueta}]</p>
                    <p className="medida__valor">{t.valor}</p>
                    <p className="medida__nota">{t.nota}</p>
                  </article>
                ))}
              </div>

              <h2 className="tablero__titulo">Pago de la instalación</h2>
              <div className="medidas">
                <article className="medida">
                  <p className="mono">[Deuda con el aliado]</p>
                  <p className="medida__valor">{pesos(r.deudaActual)}</p>
                  <div className="barra-meta" role="img" aria-label={`${porcentaje(pagado, 0)} de la instalación pagada`}>
                    <span style={{ width: `${Math.min(100, pagado * 100)}%` }} />
                  </div>
                  <p className="medida__nota">
                    {porcentaje(pagado, 0)} pagado de {pesos(r.deudaInicial)}
                    {r.mesPagoEstimado ? ` · se estimó pagar en el mes ${r.mesPagoEstimado}` : ''}
                  </p>
                </article>
                <article className="medida">
                  <p className="mono">[Factor de potencia · 24 h]</p>
                  <p className="medida__valor">{op.fpPromedio != null ? numero(op.fpPromedio, 2) : '—'}</p>
                  <p className="medida__nota">Promedio de las últimas 24 horas con lecturas</p>
                </article>
                <article className="medida">
                  <p className="mono">[Horas sin exceso · 24 h]</p>
                  <p className="medida__valor">{op.horas ? porcentaje(op.horasSinExceso / op.horas, 0) : '—'}</p>
                  <p className="medida__nota">
                    {op.horasSinExceso} de {op.horas} horas con datos · meta 98 %
                  </p>
                </article>
                <article className="medida">
                  <p className="mono">[Alertas activas]</p>
                  <p className="medida__valor">{r.alertasActivas}</p>
                  <p className="medida__nota">{m.alertas[0] ? `Última: ${ALERTA[m.alertas[0].tipo] ?? m.alertas[0].tipo}` : 'Sin alertas'}</p>
                </article>
              </div>
            </>
          ) : (
            <p className="aviso">Este cliente aún no tiene contrato: las métricas de ahorro aparecen cuando se aprueba el plan.</p>
          )}

          {m.sitios.map((s) => (
            <div key={s.id}>
              <h2 className="tablero__titulo">
                {s.nombre} <span className="resalte">· nivel {s.nivelTension}</span>
              </h2>
              <p className="texto-suave admin__enlaces">
                {s.diagnostico?.veredicto ? `Veredicto: ${VEREDICTO[s.diagnostico.veredicto]}. ` : ''}
                <Link href={`/sitios/${s.id}`}>Diagnóstico y facturas</Link>
                {s.contrato && (
                  <>
                    {' · '}
                    <Link href={`/sitios/${s.id}/tablero`}>Tablero en vivo</Link>
                    {' · '}
                    <Link href={`/sitios/${s.id}/cuenta`}>Estado de cuenta</Link>
                  </>
                )}
              </p>
              {s.contrato && (
                <>
                  <GraficaAhorro liquidaciones={s.liquidaciones} />
                  <div className="tabla-envoltura">
                    <table className="tabla">
                      <thead>
                        <tr>
                          <th>Mes</th>
                          <th>Etapa</th>
                          <th>Ahorro</th>
                          <th>Aliado</th>
                          <th>Factor Uno</th>
                          <th>Se queda el cliente</th>
                          <th>Deuda después</th>
                        </tr>
                      </thead>
                      <tbody>
                        {s.liquidaciones.map((l) => (
                          <tr key={l.mes_contrato}>
                            <td>{l.mes_contrato}</td>
                            <td>{ETAPA_PLAN[l.etapa] ?? l.etapa}</td>
                            <td>{pesos(l.ahorro)}</td>
                            <td>{pesos(l.pago_aliado)}</td>
                            <td>{pesos(l.pago_nuestro)}</td>
                            <td>{pesos(l.cliente_se_queda)}</td>
                            <td>{pesos(l.deuda_despues)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          ))}

          <h2 className="tablero__titulo">Alertas recientes</h2>
          {m.alertas.length === 0 ? (
            <p className="texto-suave">Sin alertas.</p>
          ) : (
            <ul className="historial">
              {m.alertas.map((a) => (
                <li key={a.id}>
                  <span className="mono">{fechaHora(a.inicio)}</span>
                  <p>{ALERTA[a.tipo] ?? a.tipo}</p>
                  <p className="texto-suave">{a.mensaje}</p>
                  <p className="historial__estado">{a.estado === 'activa' ? 'Activa' : 'Cerrada'}</p>
                </li>
              ))}
            </ul>
          )}

          <h2 className="tablero__titulo">Usuarios de la empresa</h2>
          {m.usuarios.length === 0 ? (
            <p className="texto-suave">Nadie de esta empresa tiene cuenta todavía.</p>
          ) : (
            <ul className="admin__usuarios">
              {m.usuarios.map((x, i) => (
                <li key={i}>
                  {x.nombre || 'Sin nombre'} <span className="texto-suave">· {x.rol}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
