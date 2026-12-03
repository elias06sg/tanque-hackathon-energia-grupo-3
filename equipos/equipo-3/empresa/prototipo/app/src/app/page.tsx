import { redirect } from 'next/navigation';
import { esEquipo } from '@/lib/servidor/supabase';
import { exigirUsuario } from '@/lib/servidor/acceso';

// Inicio: cada rol va a su pantalla.
export default async function Inicio() {
  const u = await exigirUsuario();
  redirect(esEquipo(u) ? '/equipo' : '/cliente');
}
