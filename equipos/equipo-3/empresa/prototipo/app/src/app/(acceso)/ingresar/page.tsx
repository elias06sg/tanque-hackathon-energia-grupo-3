import Link from 'next/link';
import { Campo, Formulario } from '@/componentes/Formulario';
import { ingresar } from '@/lib/acciones/cuenta';

export default function Ingresar() {
  return (
    <main>
      <h1>Ingresar</h1>
      <Formulario accion={ingresar} boton="Ingresar">
        <Campo etiqueta="Correo" name="correo" type="email" required autoComplete="email" />
        <Campo etiqueta="Contraseña" name="clave" type="password" required autoComplete="current-password" />
      </Formulario>
      <p>
        ¿No tiene cuenta? <Link href="/registro">Regístrese</Link>
      </p>
    </main>
  );
}
