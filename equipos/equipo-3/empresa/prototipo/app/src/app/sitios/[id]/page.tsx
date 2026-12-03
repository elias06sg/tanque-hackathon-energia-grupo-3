import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CamposFactura } from '@/componentes/CamposSitio';
import { Campo, Formulario } from '@/componentes/Formulario';
import { aprobar, guardarRecomendacionFinal, nuevoToken } from '@/lib/acciones/contrato';
import {
  calcularEstimacion,
  cargarFacturasEjemplo,
  confirmarVisita,
  eliminarFactura,
  guardarFactura,
  registrarEvaluacion,
  solicitarVisita,
} from '@/lib/acciones/diagnostico';
import { evaluarViabilidad, type Parametros } from '@/lib/energia';
import { ESTADO_DIAGNOSTICO, ETAPA_PLAN, TIPO_BANCO, VEREDICTO, fecha, fechaHora, numero, pesos, porcentaje } from '@/lib/formato';
import { exigirUsuario, sitioVisible } from '@/lib/servidor/acceso';
import {
  catalogo,
  contratoDelSitio,
  diagnosticoDelSitio,
  facturasDelSitio,
  recomendacionVigente,
  visitaDe,
  type Fila,
} from '@/lib/servidor/datos';
import { esEquipo, supabaseAdmin } from '@/lib/servidor/supabase';

// Un sitio de principio a fin: facturas → estimación → visita → propuesta → contrato.
// El cliente y el ingeniero ven la misma página; cada uno con sus acciones.
export default async function PaginaSitio({ params }: PageProps<'/sitios/[id]'>) {
  const { id } = await params;
  const u = await exigirUsuario();
  const sitio = await sitioVisible(u, id);
  if (!sitio) notFound();
  const equipo = esEquipo(u);

  const [facturas, diag, contrato] = await Promise.all([facturasDelSitio(id), diagnosticoDelSitio(id), contratoDelSitio(id)]);
  const [visita, rec] = diag ? await Promise.all([visitaDe(diag.id), recomendacionVigente(diag.id)]) : [null, null];
  const editable = !diag || ['borrador', 'estimado'].includes(diag.estado);
  const facturasDiagnostico = facturas.filter((f) => !f.liquidada);

  return (
    <main>
      <p>
        <Link href={equipo ? '/equipo' : '/cliente'}>← Volver</Link>
      </p>
      <h1>{sitio.nombre}</h1>
      <p>
        {sitio.clientes.razon_social} · NIT {sitio.clientes.nit} · Nivel de tensión {sitio.nivel_tension} · {sitio.horas_operacion_mes ?? '—'} h de
        operación al mes
      </p>
      {diag && <p>Estado: {ESTADO_DIAGNOSTICO[diag.estado]}</p>}

      {contrato && <SeccionContrato sitioId={id} contrato={contrato} equipo={equipo} />}

      <SeccionFacturas sitioId={id} facturas={facturasDiagnostico} editable={editable} />

      <SeccionEstimacion sitioId={id} diag={diag} equipo={equipo} editable={editable} hayFacturas={facturasDiagnostico.length > 0} />

      {diag && diag.estado !== 'borrador' && <SeccionVisita diag={diag} visita={visita} equipo={equipo} />}

      {diag && (equipo || rec?.etapa === 'final') && ['en_evaluacion', 'aprobado'].includes(diag.estado) && (
        <SeccionPropuesta diag={diag} visita={visita} rec={rec} equipo={equipo} />
      )}
    </main>
  );
}

function SeccionFacturas({ sitioId, facturas, editable }: { sitioId: string; facturas: Fila[]; editable: boolean }) {
  return (
    <section>
      <h2>Facturas ({facturas.length} de 12)</h2>
      {facturas.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Periodo</th>
              <th>Días</th>
              <th>kWh</th>
              <th>kVArh inductiva</th>
              <th>kVArh capacitiva</th>
              <th>kVArh penalizada</th>
              <th>M</th>
              <th>D ($/kWh)</th>
              <th>Cobro por reactiva</th>
              {editable && <th></th>}
            </tr>
          </thead>
          <tbody>
            {facturas.map((f) => (
              <tr key={f.id}>
                <td>
                  {fecha(f.periodo_inicio)} – {fecha(f.periodo_fin)}
                </td>
                <td>{f.dias}</td>
                <td>{numero(f.kwh_activa)}</td>
                <td>{numero(f.kvarh_inductiva)}</td>
                <td>{numero(f.kvarh_capacitiva)}</td>
                <td>{numero(f.kvarh_penalizada)}</td>
                <td>{f.factor_m ?? '—'}</td>
                <td>{numero(f.cargo_d, 2)}</td>
                <td>{pesos(f.valor_reactiva)}</td>
                {editable && (
                  <td>
                    <Formulario accion={eliminarFactura.bind(null, sitioId, f.id)} boton="Eliminar" />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {editable && (
        <>
          <h3>Agregar o corregir una factura</h3>
          <p>Si ya existe una factura con la misma fecha de inicio, se reemplaza.</p>
          <Formulario accion={guardarFactura.bind(null, sitioId)} boton="Guardar factura">
            <CamposFactura />
          </Formulario>
          {facturas.length === 0 && (
            <Formulario accion={cargarFacturasEjemplo.bind(null, sitioId)} boton="Cargar 12 facturas de ejemplo (demo)" />
          )}
        </>
      )}
    </section>
  );
}

function SeccionEstimacion({
  sitioId,
  diag,
  equipo,
  editable,
  hayFacturas,
}: {
  sitioId: string;
  diag: Fila | null;
  equipo: boolean;
  editable: boolean;
  hayFacturas: boolean;
}) {
  const r = diag?.resultado;
  const vigente = diag && diag.estado !== 'borrador' && r;
  return (
    <section>
      <h2>Estimación</h2>
      {editable && hayFacturas && (
        <Formulario accion={calcularEstimacion.bind(null, sitioId)} boton={vigente ? 'Recalcular estimación' : 'Calcular estimación'} />
      )}
      {diag?.estado === 'borrador' && r && <p>Las facturas cambiaron: vuelva a calcular la estimación.</p>}
      {vigente && (
        <>
          <p>Es una estimación con sus facturas. El ingeniero la confirma en la visita.</p>
          <h3>{VEREDICTO[r.veredicto]}</h3>
          <p>{r.frase}</p>
          <dl>
            <dt>Pagó por reactiva en el último año</dt>
            <dd>{pesos(r.perdidaAnual)}</dd>
            <dt>Ahorro mensual esperado</dt>
            <dd>{pesos(r.ahorroMensual)}</dd>
            <dt>Factor M más alto en sus facturas</dt>
            <dd>{r.mMaximo}</dd>
            <dt>Lo que pagaría en un mes con falla (M = {r.mMaximo})</dt>
            <dd>{pesos(r.costoMesConFalla)}</dd>
          </dl>
          {!r.validacion?.completo && (
            <>
              <h4>Revise sus facturas</h4>
              <ul>
                {r.validacion?.problemas.map((p: string) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </>
          )}
          <h4>Cobro mes a mes</h4>
          <table>
            <thead>
              <tr>
                <th>Mes</th>
                <th>Factor de potencia</th>
                <th>kVArh penalizada</th>
                <th>M</th>
                <th>Cobro</th>
              </tr>
            </thead>
            <tbody>
              {r.meses.map((m: Fila) => (
                <tr key={m.periodoInicio}>
                  <td>{m.periodoInicio.slice(0, 7)}</td>
                  <td>{numero(m.fp, 3)}</td>
                  <td>{numero(m.kvarhPenalizada)}</td>
                  <td>{m.m}</td>
                  <td>{pesos(m.valorReactiva)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {equipo && (
            <>
              <h4>Banco estimado (solo equipo)</h4>
              <dl>
                <dt>Qc de diseño con margen</dt>
                <dd>{numero(r.banco?.qcConMargen, 1)} kVAr</dd>
                <dt>Tipo</dt>
                <dd>
                  {TIPO_BANCO[r.banco?.tipo]}: {r.banco?.razonTipo}
                </dd>
                <dt>Del catálogo</dt>
                <dd>{r.banco?.banco?.referencia ?? 'Ninguno'}</dd>
                <dt>Exceso por kWh (línea base)</dt>
                <dd>{numero(r.lineaBase?.excesoPorKwh, 4)}</dd>
              </dl>
              {r.avisos?.length > 0 && (
                <ul>
                  {r.avisos.map((a: string) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}

function SeccionVisita({ diag, visita, equipo }: { diag: Fila; visita: Fila | null; equipo: boolean }) {
  return (
    <section>
      <h2>Visita del ingeniero</h2>
      {!visita && diag.estado === 'estimado' && diag.veredicto === 'si' && !equipo && (
        <>
          <p>
            Un ingeniero mide su planta, incluidos los armónicos, y define el banco. La visita cuesta $1.500.000 si no firma. Si firma, no la
            paga aparte: se suma a lo que financia el aliado y se paga con el 80 % del ahorro.
          </p>
          <Formulario accion={solicitarVisita.bind(null, diag.id)} boton="Solicitar visita">
            <Campo etiqueta="Horarios preferidos" name="horarios_preferidos" required placeholder="Martes o jueves en la mañana" />
            <Campo etiqueta="Contacto (nombre y teléfono)" name="contacto" required />
          </Formulario>
        </>
      )}
      {!visita && diag.veredicto !== 'si' && <p>La visita se ofrece cuando el ahorro alcanza el mínimo del plan.</p>}
      {visita && (
        <dl>
          <dt>Estado</dt>
          <dd>{visita.estado}</dd>
          <dt>Horarios preferidos</dt>
          <dd>{visita.horarios_preferidos}</dd>
          <dt>Contacto</dt>
          <dd>{visita.contacto}</dd>
          <dt>Fecha</dt>
          <dd>{fechaHora(visita.fecha_programada)}</dd>
          {visita.estado === 'realizada' && (
            <>
              <dt>Potencia medida</dt>
              <dd>{numero(visita.p_medida_kw, 1)} kW</dd>
              <dt>THD de corriente</dt>
              <dd>{numero(visita.thd_corriente, 1)} %</dd>
              <dt>Ya tenía banco</dt>
              <dd>{visita.banco_existente ? 'Sí' : 'No'}</dd>
              <dt>Observaciones</dt>
              <dd>{visita.observaciones ?? '—'}</dd>
            </>
          )}
        </dl>
      )}
      {equipo && diag.estado === 'visita_solicitada' && (
        <Formulario accion={confirmarVisita.bind(null, diag.id)} boton="Confirmar visita">
          <Campo etiqueta="Fecha y hora" name="fecha_programada" type="datetime-local" required />
        </Formulario>
      )}
      {equipo && diag.estado === 'en_evaluacion' && (
        <>
          <h3>Evaluación en planta</h3>
          <Formulario accion={registrarEvaluacion.bind(null, diag.id)} boton="Guardar evaluación y recalcular el banco">
            <Campo etiqueta="Potencia medida (kW)" name="p_medida_kw" type="number" step="any" min="0" defaultValue={visita?.p_medida_kw ?? ''} />
            <Campo etiqueta="THD de corriente (%)" name="thd_corriente" type="number" step="any" min="0" defaultValue={visita?.thd_corriente ?? ''} />
            <label>
              <input type="checkbox" name="banco_existente" defaultChecked={visita?.banco_existente} />
              <span>Ya tiene un banco</span>
            </label>
            <label>
              <span>Observaciones (cargas principales, estado de la instalación)</span>
              <textarea name="observaciones" defaultValue={visita?.observaciones ?? ''} />
            </label>
          </Formulario>
        </>
      )}
    </section>
  );
}

async function SeccionPropuesta({ diag, visita, rec, equipo }: { diag: Fila; visita: Fila | null; rec: Fila | null; equipo: boolean }) {
  const { data: param } = await supabaseAdmin().from('parametros').select('datos').eq('id', diag.parametros_id).single();
  const params = param?.datos as Parametros;
  const final = rec?.etapa === 'final';
  const viab = final ? evaluarViabilidad(Number(rec.costo_total), Number(diag.ahorro_mensual_esperado), params.plan) : null;
  const bancos = equipo ? await catalogo() : [];
  return (
    <section>
      <h2>Propuesta</h2>
      {rec && (
        <dl>
          <dt>Banco</dt>
          <dd>
            {numero(rec.kvar_recomendado, 1)} kVAr · {TIPO_BANCO[rec.tipo_banco]} · {rec.num_pasos ?? '—'} pasos
            {rec.catalogo_bancos?.referencia ? ` · ${rec.catalogo_bancos.referencia}` : ''}
          </dd>
          {equipo && (
            <>
              <dt>Origen</dt>
              <dd>{rec.etapa === 'final' ? 'Ingeniero' : 'Sistema (preliminar)'}</dd>
            </>
          )}
          {rec.justificacion && (
            <>
              <dt>Justificación</dt>
              <dd>{rec.justificacion}</dd>
            </>
          )}
          {final && (
            <>
              <dt>Costo del banco</dt>
              <dd>{pesos(rec.costo_banco)}</dd>
              <dt>Instalación</dt>
              <dd>{pesos(rec.costo_instalacion)}</dd>
              <dt>Medidor con 4G</dt>
              <dd>{pesos(params.plan.costoMedidor)}</dd>
              <dt>Ingeniero (visita y diseño)</dt>
              <dd>{pesos(params.plan.costoVisita)}</dd>
              <dt>Total (deuda inicial con el aliado, se paga con el 80 % del ahorro)</dt>
              <dd>{pesos(rec.costo_total)}</dd>
            </>
          )}
        </dl>
      )}

      {equipo && diag.estado === 'en_evaluacion' && visita?.estado === 'realizada' && (
        <>
          <h3>Banco y costos finales</h3>
          <Formulario accion={guardarRecomendacionFinal.bind(null, diag.id)} boton="Guardar propuesta">
            <Campo etiqueta="kVAr del banco" name="kvar_recomendado" type="number" step="any" min="0" required defaultValue={rec?.kvar_recomendado ?? ''} />
            <label>
              <span>Tipo</span>
              <select name="tipo_banco" defaultValue={rec?.tipo_banco ?? 'automatico'}>
                {Object.entries(TIPO_BANCO).map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <Campo etiqueta="Número de pasos" name="num_pasos" type="number" min="1" defaultValue={rec?.num_pasos ?? ''} />
            <label>
              <span>Referencia del catálogo</span>
              <select name="catalogo_banco_id" defaultValue={rec?.catalogo_banco_id ?? ''}>
                <option value="">Ninguna</option>
                {bancos.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.referencia}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Justificación</span>
              <textarea name="justificacion" required defaultValue={rec?.justificacion ?? ''} />
            </label>
            <Campo etiqueta="Costo del banco ($)" name="costo_banco" type="number" step="any" min="0" required defaultValue={rec?.costo_banco ?? ''} />
            <Campo etiqueta="Costo de instalación ($)" name="costo_instalacion" type="number" step="any" min="0" required defaultValue={rec?.costo_instalacion ?? ''} />
          </Formulario>
        </>
      )}

      {viab && !viab.ok && <p role="alert">El plan no es viable: {viab.error}</p>}
      {viab?.ok && (
        <>
          <h3>Plan mes a mes</h3>
          <p>
            Calculado con el {porcentaje(params.plan.factorPrudencia, 0)} del ahorro esperado ({pesos(diag.ahorro_mensual_esperado * params.plan.factorPrudencia)} al mes)
            para no prometer de más.
          </p>
          <dl>
            <dt>Mes en que termina de pagar la instalación</dt>
            <dd>{viab.valor.mesBancoPagado}</dd>
            <dt>Lo que se queda el cliente en {params.plan.plazoMeses} meses</dt>
            <dd>{pesos(viab.valor.totales.cliente)}</dd>
            <dt>Intereses del aliado</dt>
            <dd>{pesos(viab.valor.totales.intereses)}</dd>
          </dl>
          <table>
            <thead>
              <tr>
                <th>Mes</th>
                <th>Etapa</th>
                <th>Ahorro</th>
                <th>Interés</th>
                <th>Pago al aliado</th>
                <th>Pago al servicio</th>
                <th>Se queda el cliente</th>
                <th>Deuda</th>
              </tr>
            </thead>
            <tbody>
              {viab.valor.filas.map((f) => (
                <tr key={f.mes}>
                  <td>{f.mes}</td>
                  <td>{ETAPA_PLAN[f.etapa]}</td>
                  <td>{pesos(f.ahorro)}</td>
                  <td>{pesos(f.interes)}</td>
                  <td>{pesos(f.pagoAliado)}</td>
                  <td>{pesos(f.pagoNuestro)}</td>
                  <td>{pesos(f.clienteSeQueda)}</td>
                  <td>{pesos(f.deudaDespues)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {equipo && diag.estado === 'en_evaluacion' && (
            <>
              <h3>Aprobar</h3>
              <p>Cuando el cliente firme: congela la línea base, crea el contrato y el dispositivo de monitoreo.</p>
              <Formulario accion={aprobar.bind(null, diag.id)} boton="El cliente firmó: aprobar" />
            </>
          )}
        </>
      )}
    </section>
  );
}

function SeccionContrato({ sitioId, contrato, equipo }: { sitioId: string; contrato: Fila; equipo: boolean }) {
  return (
    <section>
      <h2>Contrato</h2>
      <dl>
        <dt>Estado</dt>
        <dd>{contrato.estado}</dd>
        <dt>Firmado</dt>
        <dd>{fecha(contrato.fecha_firma)}</dd>
        <dt>Deuda del banco</dt>
        <dd>
          {pesos(contrato.deuda_actual)} de {pesos(contrato.deuda_inicial)}
        </dd>
        <dt>Mes estimado de pago del banco</dt>
        <dd>{contrato.mes_pago_estimado ?? '—'}</dd>
      </dl>
      <p>
        <Link href={`/sitios/${sitioId}/tablero`}>Tablero en vivo</Link> · <Link href={`/sitios/${sitioId}/cuenta`}>Estado de cuenta</Link>
      </p>
      {equipo && <Formulario accion={nuevoToken.bind(null, sitioId)} boton="Generar un token nuevo para el dispositivo" />}
    </section>
  );
}
