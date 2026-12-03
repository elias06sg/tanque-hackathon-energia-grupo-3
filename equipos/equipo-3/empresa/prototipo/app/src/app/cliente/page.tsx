import Link from 'next/link';
import { redirect } from 'next/navigation';
import { CamposSitio } from '@/componentes/CamposSitio';
import { Campo, Formulario } from '@/componentes/Formulario';
import { crearSitio, registrarEmpresa } from '@/lib/acciones/diagnostico';
import { ESTADO_DIAGNOSTICO } from '@/lib/formato';
import { exigirUsuario } from '@/lib/servidor/acceso';
import { esEquipo, supabaseAdmin } from '@/lib/servidor/supabase';

// Inicio del cliente: registrar la empresa o ver sus sitios.
export default async function InicioCliente() {
  const u = await exigirUsuario();
  if (esEquipo(u)) redirect('/equipo');

  if (!u.clienteId)
    return (
      <main>
        <h1>Registre su empresa</h1>
        <p>Con sus datos y sus últimas 12 facturas le decimos cuánto pierde por energía reactiva.</p>
        <Formulario accion={registrarEmpresa} boton="Registrar">
          <fieldset>
            <legend>Empresa</legend>
            <Campo etiqueta="Razón social" name="razon_social" required />
            <Campo etiqueta="NIT" name="nit" required />
            <Campo etiqueta="Ciudad" name="ciudad" defaultValue="Cali" />
          </fieldset>
          <CamposSitio />
        </Formulario>
      </main>
    );

  const db = supabaseAdmin();
  const [{ data: cliente }, { data: sitios }] = await Promise.all([
    db.from('clientes').select('razon_social, nit, ciudad').eq('id', u.clienteId).single(),
    db
      .from('sitios')
      .select('id, nombre, nivel_tension, diagnosticos(estado, veredicto, creado_en), contratos(estado)')
      .eq('cliente_id', u.clienteId)
      .order('creado_en'),
  ]);

  return (
    <main>
      <h1>{cliente?.razon_social}</h1>
      <p>
        NIT {cliente?.nit} · {cliente?.ciudad}
      </p>

      <section>
        <h2>Sus sitios</h2>
        <ul>
          {(sitios ?? []).map((s) => {
            const diag = [...(s.diagnosticos ?? [])].sort((a, b) => b.creado_en.localeCompare(a.creado_en))[0];
            const contrato = (s.contratos ?? [])[0];
            return (
              <li key={s.id}>
                <Link href={`/sitios/${s.id}`}>{s.nombre}</Link>{' '}
                <span>{contrato ? 'Con contrato' : diag ? ESTADO_DIAGNOSTICO[diag.estado] : 'Sin facturas'}</span>
                {contrato && (
                  <>
                    {' · '}
                    <Link href={`/sitios/${s.id}/tablero`}>Tablero</Link>
                    {' · '}
                    <Link href={`/sitios/${s.id}/cuenta`}>Estado de cuenta</Link>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2>Agregar otro sitio</h2>
        <Formulario accion={crearSitio} boton="Agregar sitio">
          <CamposSitio />
        </Formulario>
      </section>
    </main>
  );
}
