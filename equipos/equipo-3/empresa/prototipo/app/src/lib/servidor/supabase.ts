// Clientes de Supabase para el servidor. La clave de servicio nunca llega al navegador.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Parametros } from '@/lib/energia';

function variable(nombre: string): string {
  const v = process.env[nombre];
  if (!v) throw new Error(`Falta la variable de entorno ${nombre} (ver .env.example)`);
  return v;
}

let admin: SupabaseClient | null = null;

/** Cliente con la clave de servicio: salta RLS. Solo para la API, después de revisar permisos. */
export function supabaseAdmin(): SupabaseClient {
  admin ??= createClient(variable('NEXT_PUBLIC_SUPABASE_URL'), variable('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return admin;
}

/** Cliente con la sesión del usuario (cookies). Sirve para saber quién es. */
export async function supabaseSesion(): Promise<SupabaseClient> {
  const almacen = await cookies();
  return createServerClient(variable('NEXT_PUBLIC_SUPABASE_URL'), variable('NEXT_PUBLIC_SUPABASE_ANON_KEY'), {
    cookies: {
      getAll: () => almacen.getAll(),
      setAll: (lista) => {
        try {
          for (const { name, value, options } of lista) almacen.set(name, value, options);
        } catch {
          // En un componente de servidor no se pueden escribir cookies; el proxy las refresca.
        }
      },
    },
  });
}

export type Usuario = { id: string; rol: 'admin' | 'ingeniero' | 'cliente'; clienteId: string | null; nombre: string };

/** Usuario de la sesión con su rol, o null si no ha iniciado sesión. */
export async function usuarioActual(): Promise<Usuario | null> {
  const { data } = await (await supabaseSesion()).auth.getUser();
  if (!data.user) return null;
  const { data: perfil } = await supabaseAdmin()
    .from('perfiles')
    .select('rol, cliente_id, nombre')
    .eq('id', data.user.id)
    .single();
  if (!perfil) return null;
  return { id: data.user.id, rol: perfil.rol, clienteId: perfil.cliente_id, nombre: perfil.nombre };
}

export const esEquipo = (u: Usuario | null) => !!u && (u.rol === 'admin' || u.rol === 'ingeniero');

/** Versión activa de los parámetros. */
export async function parametrosActivos(): Promise<{ id: string; datos: Parametros }> {
  const { data, error } = await supabaseAdmin().from('parametros').select('id, datos').eq('activo', true).single();
  if (error || !data) throw new Error('No hay una versión activa de parámetros (cargue supabase/seed.sql)');
  return data as { id: string; datos: Parametros };
}

/** Lee todas las filas de una consulta, en páginas de 1.000 (el límite de Supabase). */
export async function leerTodo<T>(
  consulta: (desde: number, hasta: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>,
): Promise<T[]> {
  const filas: T[] = [];
  for (let desde = 0; ; desde += 1000) {
    const { data, error } = await consulta(desde, desde + 999);
    if (error) throw new Error(error.message);
    filas.push(...(data ?? []));
    if (!data || data.length < 1000) return filas;
  }
}

export const respuestaError = (status: number, error: string) => Response.json({ error }, { status });
