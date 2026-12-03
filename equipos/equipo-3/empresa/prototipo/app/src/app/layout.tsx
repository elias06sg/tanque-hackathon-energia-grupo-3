import type { Metadata } from 'next';
import Link from 'next/link';
import { salir } from '@/lib/acciones/cuenta';
import { usuarioActual } from '@/lib/servidor/supabase';
import './globals.css';

export const metadata: Metadata = {
  title: 'Energía reactiva · Equipo 3',
  description: 'Diagnóstico y monitoreo del factor de potencia',
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const usuario = await usuarioActual().catch(() => null);
  return (
    <html lang="es">
      <body>
        <header>
          <Link href="/">Energía reactiva</Link>
          {usuario && (
            <nav>
              <span>
                {usuario.nombre || 'Usuario'} ({usuario.rol})
              </span>
              <form action={salir}>
                <button type="submit">Salir</button>
              </form>
            </nav>
          )}
        </header>
        {children}
      </body>
    </html>
  );
}
