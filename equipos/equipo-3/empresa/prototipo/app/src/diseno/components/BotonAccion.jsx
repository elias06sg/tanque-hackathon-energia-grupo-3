'use client';
import { useActionState } from 'react';
import Boton from './Boton.jsx';

// Botón del diseño que llama a una acción del servidor y muestra su error.
export default function BotonAccion({ accion, children, enviandoTexto = 'Un momento…', variante }) {
  const [estado, enviar, enviando] = useActionState(accion, {});
  return (
    <form action={enviar} className="boton-accion">
      <Boton type="submit" variante={variante}>
        {enviando ? enviandoTexto : children}
      </Boton>
      {estado?.error && (
        <p role="alert" className="mensaje mensaje--error">
          {estado.error}
        </p>
      )}
    </form>
  );
}
