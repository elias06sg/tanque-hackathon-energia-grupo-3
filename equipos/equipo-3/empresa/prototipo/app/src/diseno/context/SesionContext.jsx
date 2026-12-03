'use client';
import { createContext, useCallback, useContext, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { salirPortal } from '@/lib/acciones/portal';

// Sesión del cliente: la real de Supabase. El servidor la lee en cada página (layout)
// y la pasa aquí como `usuario`; entrar o salir solo pide al servidor que vuelva a leerla.
const SesionContext = createContext(null);

export function SesionProvider({ usuario, children }) {
  const router = useRouter();
  const iniciarSesion = useCallback(() => router.refresh(), [router]);
  const cerrarSesion = useCallback(async () => {
    await salirPortal();
    router.push('/');
    router.refresh();
  }, [router]);
  const valor = useMemo(() => ({ usuario, iniciarSesion, cerrarSesion }), [usuario, iniciarSesion, cerrarSesion]);
  return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>;
}

export function useSesion() {
  return useContext(SesionContext);
}
