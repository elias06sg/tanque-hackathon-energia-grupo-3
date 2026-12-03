'use client';
// Puente: el diseño de Laura se escribió con react-router; aquí lo mismo con el enrutador de Next.
import NextLink from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function Link({ to, ...resto }) {
  return <NextLink href={to} {...resto} />;
}

export function useNavigate() {
  const router = useRouter();
  return (destino, opciones) => (opciones?.replace ? router.replace(destino) : router.push(destino));
}

export function useLocation() {
  return { pathname: usePathname() };
}

export function Navigate({ to, replace }) {
  const router = useRouter();
  useEffect(() => {
    if (replace) router.replace(to);
    else router.push(to);
  }, [router, to, replace]);
  return null;
}
