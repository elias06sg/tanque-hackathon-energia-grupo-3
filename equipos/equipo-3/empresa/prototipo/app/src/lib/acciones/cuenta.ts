'use server';
// Registro, ingreso y salida (Supabase Auth con correo y contraseña).
import { redirect } from 'next/navigation';
import { supabaseSesion } from '@/lib/servidor/supabase';
import { error, texto, type Estado } from './estado';

export async function ingresar(_: Estado, d: FormData): Promise<Estado> {
  const correo = texto(d, 'correo');
  const clave = texto(d, 'clave');
  if (!correo || !clave) return error('Escriba el correo y la contraseña');
  const { error: e } = await (await supabaseSesion()).auth.signInWithPassword({ email: correo, password: clave });
  if (e) return error('Correo o contraseña incorrectos');
  redirect('/');
}

export async function registrarse(_: Estado, d: FormData): Promise<Estado> {
  const nombre = texto(d, 'nombre');
  const correo = texto(d, 'correo');
  const clave = texto(d, 'clave');
  if (!nombre || !correo || !clave) return error('Complete todos los campos');
  if (clave.length < 8) return error('La contraseña debe tener al menos 8 caracteres');
  const { data, error: e } = await (await supabaseSesion()).auth.signUp({
    email: correo,
    password: clave,
    options: { data: { nombre } },
  });
  if (e) return error(e.message);
  if (!data.session) return { mensaje: 'Revise su correo para confirmar la cuenta y después ingrese.' };
  redirect('/');
}

export async function salir() {
  await (await supabaseSesion()).auth.signOut();
  redirect('/ingresar');
}
