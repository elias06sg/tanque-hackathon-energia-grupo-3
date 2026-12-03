// Quién puede ver y hacer qué. Toda acción y pantalla pasa por aquí.
import { redirect } from 'next/navigation';
import { esEquipo, supabaseAdmin, usuarioActual, type Usuario } from './supabase';

export async function exigirUsuario(): Promise<Usuario> {
  const u = await usuarioActual();
  if (!u) redirect('/ingresar');
  return u;
}

export async function exigirEquipo(): Promise<Usuario> {
  const u = await exigirUsuario();
  if (!esEquipo(u)) redirect('/');
  return u;
}

export async function exigirAdmin(): Promise<Usuario> {
  const u = await exigirUsuario();
  if (u.rol !== 'admin') redirect(esEquipo(u) ? '/equipo' : '/tablero');
  return u;
}

export type Sitio = {
  id: string;
  cliente_id: string;
  nombre: string;
  nivel_tension: number;
  horas_operacion_mes: number | null;
  clientes: { razon_social: string; nit: string; ciudad: string | null };
};

/** El sitio, si el usuario es del equipo o el sitio es de su empresa. */
export async function sitioVisible(u: Usuario, sitioId: string): Promise<Sitio | null> {
  if (!/^[0-9a-f-]{36}$/i.test(sitioId)) return null;
  const { data } = await supabaseAdmin()
    .from('sitios')
    .select('id, cliente_id, nombre, nivel_tension, horas_operacion_mes, clientes(razon_social, nit, ciudad)')
    .eq('id', sitioId)
    .maybeSingle();
  if (!data) return null;
  if (!esEquipo(u) && data.cliente_id !== u.clienteId) return null;
  return data as unknown as Sitio;
}
