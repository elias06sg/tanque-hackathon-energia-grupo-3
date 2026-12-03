import Link from 'next/link';
import { Campo, Formulario } from '@/componentes/Formulario';
import { registrarse } from '@/lib/acciones/cuenta';

export default function Registro() {
  return (
    <main>
      <h1>Crear cuenta</h1>
      <p>Calcule gratis cuánto pierde su empresa por energía reactiva.</p>
      <Formulario accion={registrarse} boton="Crear cuenta">
        <Campo etiqueta="Nombre" name="nombre" required autoComplete="name" />
        <Campo etiqueta="Correo" name="correo" type="email" required autoComplete="email" />
        <Campo etiqueta="Contraseña" name="clave" type="password" required minLength={8} autoComplete="new-password" />
      </Formulario>
      <p>
        ¿Ya tiene cuenta? <Link href="/ingresar">Ingrese</Link>
      </p>
    </main>
  );
}
