import Link from 'next/link';
import BotonAccion from '@/diseno/components/BotonAccion.jsx';
import Etiqueta from '@/diseno/components/Etiqueta.jsx';
import { crearClientePrueba } from '@/lib/acciones/admin';
import { pesos } from '@/lib/formato';
import { exigirAdmin } from '@/lib/servidor/acceso';
import { resumenClientes } from '@/lib/servidor/metricas';

const suma = (xs: number[]) => xs.reduce((s, x) => s + x, 0);

// Panel del administrador: todos los clientes con sus cifras. Cada fila abre las métricas del cliente.
export default async function PanelClientes() {
  const u = await exigirAdmin();
  const clientes = await resumenClientes();
  const totales = [
    { etiqueta: 'Clientes', valor: String(clientes.length), nota: `${clientes.filter((c) => c.conContrato).length} con contrato` },
    { etiqueta: 'Ahorro generado', valor: pesos(suma(clientes.map((c) => c.ahorroAcumulado))), nota: 'Acumulado de todos los contratos' },
    { etiqueta: 'Ingreso Factor Uno', valor: pesos(suma(clientes.map((c) => c.ingresoNuestro))), nota: 'Nuestra parte del ahorro' },
    { etiqueta: 'Deuda con el aliado', valor: pesos(suma(clientes.map((c) => c.deudaActual))), nota: 'Lo que falta por pagar' },
    { etiqueta: 'Alertas activas', valor: String(suma(clientes.map((c) => c.alertasActivas))), nota: 'En todas las plantas' },
  ];

  return (
    <main className="diseno">
      <section className="pagina">
        <div className="contenedor">
          <div className="pagina__cabeza">
            <div>
              <Etiqueta>Administración{u.nombre ? ` · ${u.nombre}` : ''}</Etiqueta>
              <h1>
                Panel de <span className="resalte">clientes</span>
              </h1>
            </div>
            <div className="admin__acciones">
              <p className="texto-suave">Haga clic en un cliente para ver sus métricas.</p>
              <BotonAccion accion={crearClientePrueba} enviandoTexto="Creando cliente de prueba…" variante="gris">
                Crear cliente de prueba
              </BotonAccion>
            </div>
          </div>

          <div className="medidas">
            {totales.map((t, i) => (
              <article key={t.etiqueta} className={`medida ${i === 2 ? 'medida--destacada' : ''}`}>
                <p className="mono">[{t.etiqueta}]</p>
                <p className="medida__valor">{t.valor}</p>
                <p className="medida__nota">{t.nota}</p>
              </article>
            ))}
          </div>

          <h2 className="tablero__titulo">Clientes</h2>
          {clientes.length === 0 ? (
            <p className="texto-suave">Aún no hay clientes. Cree uno de prueba con el botón de arriba.</p>
          ) : (
            <div className="tabla-envoltura">
              <table className="tabla tabla--clientes">
                <thead>
                  <tr>
                    <th>Empresa</th>
                    <th>Ciudad</th>
                    <th>Estado</th>
                    <th>Ahorro esperado / mes</th>
                    <th>Ahorro acumulado</th>
                    <th>Deuda con el aliado</th>
                    <th>Alertas</th>
                  </tr>
                </thead>
                <tbody>
                  {clientes.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <Link href={`/admin/clientes/${c.id}`} className="tabla__enlace">
                          {c.razonSocial}
                        </Link>
                        <span className="texto-suave tabla__sub">NIT {c.nit}</span>
                      </td>
                      <td>{c.ciudad ?? '—'}</td>
                      <td>{c.estado}</td>
                      <td>{c.ahorroEsperado ? pesos(c.ahorroEsperado) : '—'}</td>
                      <td>{c.conContrato ? pesos(c.ahorroAcumulado) : '—'}</td>
                      <td>{c.conContrato ? pesos(c.deudaActual) : '—'}</td>
                      <td>{c.alertasActivas || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="nota-demo admin__nota">
            Los sitios, visitas y contratos se gestionan en el <Link href="/equipo">panel del equipo</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
