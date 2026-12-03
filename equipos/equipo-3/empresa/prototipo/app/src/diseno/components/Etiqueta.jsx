'use client';
// Etiqueta de sección con el cuadrito lima: ■ Qué hacemos
export default function Etiqueta({ children, claro = false }) {
  return <p className={`etiqueta ${claro ? 'etiqueta--claro' : ''}`}>{children}</p>;
}
