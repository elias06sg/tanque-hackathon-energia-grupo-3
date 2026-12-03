// Crea (o actualiza) los dos usuarios de la demo:
//   admin@factoruno.test   → rol admin: ve el panel de clientes en /admin
//   cliente@factoruno.test → rol cliente: queda ligado al cliente de prueba cuando el admin lo crea
//
// Uso (desde la carpeta app):
//   node --env-file=.env.local scripts/crear-usuarios-demo.mjs "<contraseña de la demo>"
// La contraseña la comparte el equipo por chat: no se guarda en el repositorio.
import { createClient } from '@supabase/supabase-js';

const USUARIOS = [
  { correo: 'admin@factoruno.test', nombre: 'Administrador', rol: 'admin' },
  { correo: 'cliente@factoruno.test', nombre: 'Cliente de prueba', rol: 'cliente' },
];

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const servicio = process.env.SUPABASE_SERVICE_ROLE_KEY;
const clave = process.argv[2];
if (!clave) {
  console.error('Pase la contraseña de la demo como primer argumento.');
  process.exit(1);
}
if (!url || !servicio) {
  console.error('Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY: corra con --env-file=.env.local');
  process.exit(1);
}

const db = createClient(url, servicio, { auth: { persistSession: false } });
const { data: lista, error: errLista } = await db.auth.admin.listUsers({ perPage: 1000 });
if (errLista) {
  console.error('No se pudo leer los usuarios:', errLista.message);
  process.exit(1);
}

for (const u of USUARIOS) {
  const existente = lista.users.find((x) => x.email === u.correo);
  let id = existente?.id;
  if (existente) {
    const { error } = await db.auth.admin.updateUserById(existente.id, { password: clave, email_confirm: true });
    if (error) {
      console.error(`${u.correo}: ${error.message}`);
      process.exit(1);
    }
  } else {
    const { data, error } = await db.auth.admin.createUser({
      email: u.correo,
      password: clave,
      email_confirm: true,
      user_metadata: { nombre: u.nombre },
    });
    if (error) {
      console.error(`${u.correo}: ${error.message}`);
      process.exit(1);
    }
    id = data.user.id;
  }
  // El disparador crear_perfil crea el perfil como cliente; aquí se fija el rol y el nombre.
  const { error: errPerfil } = await db.from('perfiles').upsert({ id, nombre: u.nombre, rol: u.rol });
  if (errPerfil) {
    console.error(`${u.correo}: perfil → ${errPerfil.message}`);
    process.exit(1);
  }
  console.log(`${existente ? 'Actualizado' : 'Creado'}: ${u.correo} (${u.rol})`);
}
console.log('Listo. Entre con admin@factoruno.test y use «Crear cliente de prueba» en /admin.');
