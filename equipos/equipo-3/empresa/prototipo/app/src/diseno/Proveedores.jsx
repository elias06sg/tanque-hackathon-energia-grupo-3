'use client';
import { MotionConfig } from 'motion/react';
import { DiagnosticoProvider } from './context/DiagnosticoContext.jsx';
import { SesionProvider } from './context/SesionContext.jsx';

// Lo que en la versión de Vite estaba en main.jsx: movimiento reducido, sesión y diagnóstico.
export default function Proveedores({ usuario, children }) {
  return (
    <MotionConfig reducedMotion="user">
      <SesionProvider usuario={usuario}>
        <DiagnosticoProvider>{children}</DiagnosticoProvider>
      </SesionProvider>
    </MotionConfig>
  );
}
