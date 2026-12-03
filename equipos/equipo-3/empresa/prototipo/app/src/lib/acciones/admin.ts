'use server';
// Acciones del administrador.
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { exigirAdmin } from '@/lib/servidor/acceso';
import { crearClienteDemo } from '@/lib/servidor/demo';
import { error, type Estado } from './estado';

/** Crea una empresa de prueba con diagnóstico, contrato, 7 meses liquidados y lecturas recientes. */
export async function crearClientePrueba(_: Estado): Promise<Estado> {
  const u = await exigirAdmin();
  const r = await crearClienteDemo(u.id);
  if (!r.ok) return error(`No se pudo crear el cliente de prueba: ${r.error}`);
  revalidatePath('/admin');
  redirect(`/admin/clientes/${r.clienteId}`);
}
