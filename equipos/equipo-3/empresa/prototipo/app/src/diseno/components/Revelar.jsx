'use client';
import { motion } from 'motion/react';

// Hace aparecer su contenido al entrar en pantalla (sube un poco, se desenfoca y aparece).
// `retraso` en segundos sirve para escalonar tarjetas de una misma fila.
export default function Revelar({ as = 'div', retraso = 0, className, children, ...resto }) {
  const Etiqueta = motion[as];
  return (
    <Etiqueta
      className={className}
      initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: retraso, ease: [0.22, 1, 0.36, 1] }}
      {...resto}
    >
      {children}
    </Etiqueta>
  );
}
