'use client';
// Íconos de trazo, 24×24. Uso: <Icono nombre="flecha" />
const TRAZOS = {
  flecha: <path d="M5 12h14M13 6l6 6-6 6" />,
  diagonal: <path d="M7 17 17 7M8 7h9v9" />,
  mas: <path d="M12 5v14M5 12h14" />,
  usuario: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  check: <path d="m5 12 5 5 9-10" />,
  planta: (
    <>
      <path d="M3 21V10l5 3V10l5 3V6h4l1 15z" />
      <path d="M3 21h18" />
    </>
  ),
  foco: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
    </>
  ),
  factura: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  regla: (
    <>
      <path d="M4 20 20 4" />
      <path d="M7 17l2 2M10 14l2 2M13 11l2 2M16 8l2 2" />
    </>
  ),
  rayo: <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  casco: (
    <>
      <path d="M4 17h16M6 17a6 6 0 0 1 12 0" />
      <path d="M12 7v4" />
    </>
  ),
  escudo: (
    <>
      <path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  medidor: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 15a4 4 0 0 1 8 0M12 15l2-3" />
    </>
  ),
  pulso: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  alerta: (
    <>
      <path d="M12 4 2 20h20z" />
      <path d="M12 10v4M12 17v.5" />
    </>
  ),
  informe: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  moneda: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5" />
    </>
  ),
  llave: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9M17 6l3 3" />
    </>
  ),
};

export default function Icono({ nombre, tamano = 20 }) {
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {TRAZOS[nombre]}
    </svg>
  );
}
