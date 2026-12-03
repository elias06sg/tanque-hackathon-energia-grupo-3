'use client';
import { Link } from '@/diseno/enrutador';
import Icono from './Icono.jsx';

// Botón con la esquina inferior derecha recortada y flecha. variante: 'lima' | 'oscuro' | 'gris' | 'vidrio'
export default function Boton({ to, href, onClick, type = 'button', variante = 'lima', children }) {
  const clase = `boton boton--${variante}`;
  const contenido = (
    <>
      <span>{children}</span>
      <Icono nombre="flecha" tamano={18} />
    </>
  );
  if (to)
    return (
      <Link to={to} className={clase}>
        {contenido}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={clase}>
        {contenido}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={clase}>
      {contenido}
    </button>
  );
}
