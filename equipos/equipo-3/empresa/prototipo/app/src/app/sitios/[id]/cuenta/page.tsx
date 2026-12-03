import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CamposFactura } from '@/componentes/CamposSitio';
import { Campo, Formulario } from '@/componentes/Formulario';
import { liquidar } from '@/lib/acciones/contrato';
import type { Parametros } from '@/lib/energia';
import { ALERTA, ETAPA_PLAN, fecha, fechaHora, pesos } from '@/lib/formato';
import { exigirUsuario, sitioVisible } from '@/lib/servidor/acceso';
import { contratoDelSitio, liquidacionesDe } from '@/lib/servidor/datos';
import { esEquipo, supabaseAdmin } from '@/lib/servidor/supabase';

// RF-21 y RF-22. Estado de cuenta del contrato y registro de la factura de cada mes.
export default async function Cuenta({ params }: PageProps<'/sitios/[id]/cuenta'>) {
  const { id } = await params;
  const u = await exigirUsuario();
  const sitio = await sitioVisible(u, id);
  if (!sitio) notFound();
  const contrato = await contratoDelSitio(id);
  if (!contrato)
    return (
      <main>
        <h1>{sitio.nombre}</h1>
        <p>El estado de cuenta aparece cuando el sitio tiene contrato.</p>
      </main>
    );
  const equipo = esEquipo(u);
  const db = supabaseAdmin();
  const [liqs, { data: param }, { data: alertas }] = await Promise.all([
    liquidacionesDe(contrato.id),
    db.from('parametros').select('datos').eq('id', contrato.parametros_id).single(),
    db.from('alertas').select('tipo, mensaje, inicio, fin').eq('sitio_id', id).eq('estado', 'cerrada').order('inicio', { ascending: false }).limit(30),
  ]);
  const plan = (param?.datos as Parametros).plan;
  const ultimo = liqs.at(-1)?.mes_contrato ?? 0;
  const suma = (k: string) => liqs.reduce((s, l) => s + Number(l[k]), 0);

  return (
    <main>
      <p>
        <Link href={`/sitios/${id}`}>← {sitio.nombre}</Link> · <Link href={`/sitios/${id}/tablero`}>Tablero</Link>
      </p>
      <h1>Estado de cuenta · {sitio.nombre}</h1>

      <section>
        <h2>Resumen</h2>
        <dl>
          <dt>Deuda del banco</dt>
          <dd>
            {pesos(contrato.deuda_actual)} de {pesos(contrato.deuda_inicial)}
          </dd>
          <dt>Mes del contrato</dt>
          <dd>
            {ultimo} de {plan.plazoMeses} (firmado el {fecha(contrato.fecha_firma)})
          </dd>
          <dt>Mes estimado de pago del banco</dt>
          <dd>
            {contrato.mes_pago_estimado ?? '—'}
            {contrato.mes_pago_estimado && contrato.deuda_actual > 0 ? ` (faltan unos ${Math.max(0, contrato.mes_pago_estimado - ultimo)} meses)` : ''}
          </dd>
          <dt>Crédito de la visita por aplicar</dt>
          <dd>{pesos(contrato.credito_visita_pendiente)}</dd>
          <dt>Ahorro acumulado</dt>
          <dd>{pesos(suma('ahorro'))}</dd>
          <dt>Lo que se ha quedado el cliente</dt>
          <dd>{pesos(suma('cliente_se_queda'))}</dd>
        </dl>
      </section>

      <section>
        <h2>Mes a mes</h2>
        {liqs.length === 0 ? (
          <p>Aún no hay meses liquidados.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Mes</th>
                <th>Periodo</th>
                <th>Etapa</th>
                <th>Ahorro</th>
                <th>Interés</th>
                <th>Pago al aliado</th>
                <th>Pago al servicio</th>
                <th>Crédito aplicado</th>
                <th>Se queda el cliente</th>
                <th>Deuda después</th>
              </tr>
            </thead>
            <tbody>
              {liqs.map((l) => {
                const f = Array.isArray(l.facturas) ? l.facturas[0] : l.facturas;
                return (
                  <tr key={l.id}>
                    <td>{l.mes_contrato}</td>
                    <td>
                      {fecha(f?.periodo_inicio)} – {fecha(f?.periodo_fin)}
                    </td>
                    <td>{ETAPA_PLAN[l.etapa]}</td>
                    <td>{pesos(l.ahorro)}</td>
                    <td>{pesos(l.interes)}</td>
                    <td>{pesos(l.pago_aliado)}</td>
                    <td>{pesos(l.pago_nuestro)}</td>
                    <td>{pesos(l.credito_aplicado)}</td>
                    <td>{pesos(l.cliente_se_queda)}</td>
                    <td>{pesos(l.deuda_despues)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>

      <section>
        <h2>Alertas atendidas</h2>
        {(alertas ?? []).length === 0 ? (
          <p>Ninguna.</p>
        ) : (
          <ul>
            {(alertas ?? []).map((a) => (
              <li key={a.inicio + a.tipo}>
                {ALERTA[a.tipo] ?? a.tipo}: {fechaHora(a.inicio)} – {fechaHora(a.fin)}
              </li>
            ))}
          </ul>
        )}
      </section>

      {equipo && contrato.estado !== 'terminado' && (
        <section>
          <h2>Registrar la factura del mes</h2>
          <p>Ahorro oficial = exceso por kWh de la línea base × kWh del mes × M × D − cobro de reactiva facturado.</p>
          <Formulario accion={liquidar.bind(null, contrato.id)} boton="Liquidar el mes">
            <Campo etiqueta="Mes del contrato" name="mes_contrato" type="number" min={ultimo + 1} max={plan.plazoMeses} defaultValue={ultimo + 1} required />
            <CamposFactura />
          </Formulario>
        </section>
      )}
    </main>
  );
}
