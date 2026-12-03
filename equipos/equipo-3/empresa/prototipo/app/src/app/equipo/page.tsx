import Link from 'next/link';
import { ESTADO_DIAGNOSTICO, VEREDICTO, fechaHora, pesos } from '@/lib/formato';
import { exigirEquipo } from '@/lib/servidor/acceso';
import { supabaseAdmin } from '@/lib/servidor/supabase';

const ORDEN = ['visita_solicitada', 'en_evaluacion', 'estimado', 'borrador', 'aprobado'];

// Bandeja del ingeniero: todos los sitios, primero los que esperan una acción.
export default async function Equipo() {
  await exigirEquipo();
  const { data: sitios } = await supabaseAdmin()
    .from('sitios')
    .select(
      'id, nombre, clientes(razon_social), diagnosticos(estado, veredicto, ahorro_mensual_esperado, creado_en, visitas(estado, fecha_programada)), contratos(estado, deuda_actual), alertas(estado)',
    )
    .order('creado_en', { ascending: false });

  const filas = (sitios ?? []).map((s) => {
    const diag = [...(s.diagnosticos ?? [])].sort((a, b) => b.creado_en.localeCompare(a.creado_en))[0];
    const visita = diag ? (Array.isArray(diag.visitas) ? diag.visitas[0] : diag.visitas) : null;
    const cliente = Array.isArray(s.clientes) ? s.clientes[0] : s.clientes;
    return {
      ...s,
      cliente,
      diag,
      visita,
      contrato: (s.contratos ?? [])[0],
      alertas: (s.alertas ?? []).filter((a: { estado: string }) => a.estado === 'activa').length,
    };
  });
  filas.sort((a, b) => ORDEN.indexOf(a.diag?.estado ?? 'borrador') - ORDEN.indexOf(b.diag?.estado ?? 'borrador'));

  return (
    <main>
      <h1>Sitios</h1>
      <table>
        <thead>
          <tr>
            <th>Empresa</th>
            <th>Sitio</th>
            <th>Estado</th>
            <th>Veredicto</th>
            <th>Ahorro esperado al mes</th>
            <th>Visita</th>
            <th>Contrato</th>
            <th>Alertas activas</th>
          </tr>
        </thead>
        <tbody>
          {filas.map((s) => (
            <tr key={s.id}>
              <td>{s.cliente?.razon_social}</td>
              <td>
                <Link href={`/sitios/${s.id}`}>{s.nombre}</Link>
              </td>
              <td>{s.diag ? ESTADO_DIAGNOSTICO[s.diag.estado] : 'Sin diagnóstico'}</td>
              <td>{s.diag?.veredicto ? VEREDICTO[s.diag.veredicto] : '—'}</td>
              <td>{pesos(s.diag?.ahorro_mensual_esperado)}</td>
              <td>{s.visita ? `${s.visita.estado} ${s.visita.fecha_programada ? fechaHora(s.visita.fecha_programada) : ''}` : '—'}</td>
              <td>
                {s.contrato ? (
                  <>
                    {s.contrato.estado} · debe {pesos(s.contrato.deuda_actual)} ·{' '}
                    <Link href={`/sitios/${s.id}/tablero`}>Tablero</Link> · <Link href={`/sitios/${s.id}/cuenta`}>Cuenta</Link>
                  </>
                ) : (
                  '—'
                )}
              </td>
              <td>{s.alertas}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
