// Lo que las pantallas del diseño de Laura necesitan saber del usuario que entró.
import { diagnosticoDelSitio, visitaDe } from './datos';
import { esEquipo, supabaseAdmin, supabaseSesion } from './supabase';

export type PerfilPortal = {
  nombre: string;
  correo: string;
  esEquipo: boolean;
  esAdmin: boolean;
  empresa: string | null;
  ciudad: string | null;
  sitioId: string | null;
  tieneContrato: boolean;
  visitaSolicitada: boolean;
  franja: string | null;
  ahorroMensual: number | null;
};

/** El perfil del usuario con sesión, o null. Nunca lanza: sin Supabase la landing igual se ve. */
export async function perfilPortal(): Promise<PerfilPortal | null> {
  try {
    const { data } = await (await supabaseSesion()).auth.getUser();
    if (!data.user) return null;
    const db = supabaseAdmin();
    const { data: perfil } = await db.from('perfiles').select('rol, cliente_id, nombre').eq('id', data.user.id).single();
    if (!perfil) return null;
    const base: PerfilPortal = {
      nombre: perfil.nombre ?? '',
      correo: data.user.email ?? '',
      esEquipo: esEquipo({ id: data.user.id, rol: perfil.rol, clienteId: perfil.cliente_id, nombre: perfil.nombre }),
      esAdmin: perfil.rol === 'admin',
      empresa: null,
      ciudad: null,
      sitioId: null,
      tieneContrato: false,
      visitaSolicitada: false,
      franja: null,
      ahorroMensual: null,
    };
    if (!perfil.cliente_id) return base;
    const [{ data: cliente }, { data: sitio }] = await Promise.all([
      db.from('clientes').select('razon_social, ciudad').eq('id', perfil.cliente_id).single(),
      db.from('sitios').select('id, contratos(id)').eq('cliente_id', perfil.cliente_id).order('creado_en').limit(1).maybeSingle(),
    ]);
    const diag = sitio ? await diagnosticoDelSitio(sitio.id) : null;
    const visita = diag ? await visitaDe(diag.id) : null;
    return {
      ...base,
      empresa: cliente?.razon_social ?? null,
      ciudad: cliente?.ciudad ?? null,
      sitioId: sitio?.id ?? null,
      tieneContrato: Array.isArray(sitio?.contratos) && sitio.contratos.length > 0,
      visitaSolicitada: !!visita,
      franja: visita?.horarios_preferidos ?? null,
      ahorroMensual: diag?.ahorro_mensual_esperado == null ? null : Number(diag.ahorro_mensual_esperado),
    };
  } catch {
    return null;
  }
}
