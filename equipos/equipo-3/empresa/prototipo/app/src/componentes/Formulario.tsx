'use client';
// Envuelve un <form> que llama a una acción del servidor y muestra su respuesta.
import { useActionState, type ReactNode } from 'react';
import type { Estado } from '@/lib/acciones/estado';

export function Formulario({
  accion,
  children,
  boton,
}: {
  accion: (previo: Estado, datos: FormData) => Promise<Estado>;
  children?: ReactNode;
  boton: string;
}) {
  const [estado, enviar, enviando] = useActionState(accion, {});
  return (
    <form action={enviar}>
      {children}
      <button type="submit" disabled={enviando}>
        {enviando ? 'Enviando…' : boton}
      </button>
      {estado.error && <p role="alert">{estado.error}</p>}
      {estado.mensaje && <p role="status">{estado.mensaje}</p>}
      {estado.secreto && (
        <div role="status">
          <p>{estado.secreto.etiqueta}. Cópielo ahora: no se vuelve a mostrar.</p>
          <code>{estado.secreto.valor}</code>
        </div>
      )}
    </form>
  );
}

/** Campo con etiqueta. */
export function Campo({
  etiqueta,
  ayuda,
  ...props
}: { etiqueta: string; ayuda?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label>
      <span>{etiqueta}</span>
      <input {...props} />
      {ayuda && <small>{ayuda}</small>}
    </label>
  );
}
