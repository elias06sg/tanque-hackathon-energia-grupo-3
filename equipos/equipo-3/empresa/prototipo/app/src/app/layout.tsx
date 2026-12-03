import type { Metadata } from 'next';
import Encabezado from '@/diseno/components/Encabezado.jsx';
import PieDePagina from '@/diseno/components/PieDePagina.jsx';
import Proveedores from '@/diseno/Proveedores.jsx';
import { perfilPortal } from '@/lib/servidor/portal';
import './globals.css';

export const metadata: Metadata = {
  title: 'FactorUno · energía reactiva',
  description: 'Diagnóstico y monitoreo del factor de potencia: el banco se paga con su propio ahorro',
  icons: { icon: '/favicon.svg' },
};

// Diseño de Laura (rama landing-diagnostico): encabezado y pie en todas las pantallas.
export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const usuario = await perfilPortal();
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body>
        <Proveedores usuario={usuario}>
          <Encabezado />
          {children}
          <PieDePagina />
        </Proveedores>
      </body>
    </html>
  );
}
