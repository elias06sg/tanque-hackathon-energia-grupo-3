import { redirect } from 'next/navigation';
import Tablero from '@/diseno/pages/Tablero.jsx';
import { perfilPortal } from '@/lib/servidor/portal';

// Tablero del cliente con el diseño de Laura. El equipo de ingeniería tiene su propio panel.
export default async function Pagina() {
  const u = await perfilPortal();
  if (!u) redirect('/ingresar');
  if (u.esEquipo) redirect('/equipo');
  return (
    <main className="diseno">
      <Tablero />
    </main>
  );
}
