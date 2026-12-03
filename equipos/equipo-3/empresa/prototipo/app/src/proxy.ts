// Refresca la sesión de Supabase en cada petición y manda al login a quien no ha entrado.
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const PUBLICAS = ['/ingresar', '/registro', '/diagnostico', '/resultado'];

export async function proxy(request: NextRequest) {
  let respuesta = NextResponse.next({ request });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (lista, encabezados) => {
        for (const { name, value } of lista) request.cookies.set(name, value);
        respuesta = NextResponse.next({ request });
        for (const { name, value, options } of lista) respuesta.cookies.set(name, value, options);
        for (const [k, v] of Object.entries(encabezados ?? {})) respuesta.headers.set(k, v);
      },
    },
  });
  const { data } = await supabase.auth.getUser();
  const ruta = request.nextUrl.pathname;
  const esPublica = ruta === '/' || PUBLICAS.some((p) => ruta.startsWith(p)); // '/' es la landing
  if (!data.user && !esPublica) {
    const url = request.nextUrl.clone();
    url.pathname = '/ingresar';
    url.search = '';
    return NextResponse.redirect(url);
  }
  return respuesta;
}

export const config = {
  // La API de ingesta usa su propio token; los archivos estáticos no necesitan sesión.
  matcher: ['/((?!api/|_next/static|_next/image|img/|fonts/|favicon).*)'],
};
