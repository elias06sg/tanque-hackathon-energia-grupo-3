'use client';
// Cliente de Supabase para el navegador: usa la sesión de las cookies y respeta RLS.
import { createBrowserClient } from '@supabase/ssr';

export const supabaseNavegador = () =>
  createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
