'use server';
// Acciones del portal con el diseño de Laura: ingresar, crear la cuenta con la visita y salir.
// Reciben objetos (no FormData) porque sus formularios son controlados en el navegador.
import { esEquipo, supabaseAdmin, supabaseSesion } from '@/lib/servidor/supabase';
import { estimarSitio } from '@/lib/servidor/estimar';

type Resultado = { ok: true; destino: string; aviso?: string } | { ok: false; error: string };

const limpio = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const MAX_FACTURAS = 12;

export async function entrarPortal(datos: { correo?: unknown; clave?: unknown }): Promise<Resultado> {
  const correo = limpio(datos.correo);
  const clave = typeof datos.clave === 'string' ? datos.clave : '';
  if (!correo || !clave) return { ok: false, error: 'Escriba el correo y la contraseña' };
  const { data, error } = await (await supabaseSesion()).auth.signInWithPassword({ email: correo, password: clave });
  if (error || !data.user) return { ok: false, error: 'Correo o contraseña incorrectos' };
  const { data: perfil } = await supabaseAdmin().from('perfiles').select('rol').eq('id', data.user.id).single();
  const equipo = esEquipo(perfil ? { id: data.user.id, rol: perfil.rol, clienteId: null, nombre: '' } : null);
  const destino = perfil?.rol === 'admin' ? '/admin' : equipo ? '/equipo' : '/tablero';
  return { ok: true, destino };
}

export async function salirPortal(): Promise<void> {
  await (await supabaseSesion()).auth.signOut();
}

/** Factura tal como la deja el diagnóstico del navegador (lib/facturasEjemplo y leerFacturas). */
type FacturaPortal = Record<string, unknown>;

function aFilaFactura(f: FacturaPortal, sitioId: string) {
  const ini = limpio(f.periodoInicio, 10);
  const fin = limpio(f.periodoFin, 10);
  if (!FECHA.test(ini) || !FECHA.test(fin)) return null;
  const dias = Math.round((Date.parse(fin) - Date.parse(ini)) / 86_400_000) + 1;
  const n = (v: unknown) => (v == null || v === '' ? null : Number(v));
  const fila = {
    sitio_id: sitioId,
    periodo_inicio: ini,
    periodo_fin: fin,
    dias,
    kwh_activa: n(f.kwh),
    kvarh_inductiva: n(f.kvarhInd),
    kvarh_capacitiva: 0,
    kvarh_penalizada: n(f.kvarhPenalizada),
    factor_m: n(f.factorM),
    cargo_d: n(f.cargoD),
    valor_reactiva: n(f.valorReactiva),
    origen: 'manual',
    revisada: true,
  };
  const numeros = [fila.kwh_activa, fila.kvarh_inductiva, fila.valor_reactiva];
  if (!(dias > 0) || numeros.some((x) => x == null || !Number.isFinite(x) || x < 0)) return null;
  return fila;
}

export type RegistroPortal = {
  nombre?: unknown;
  cargo?: unknown;
  correo?: unknown;
  telefono?: unknown;
  empresa?: unknown;
  nit?: unknown;
  ciudad?: unknown;
  nivelTension?: unknown;
  franja?: unknown;
  clave?: unknown;
  facturas?: unknown;
};

/**
 * Registro del cliente que pide la visita: crea la cuenta, la empresa y su planta,
 * guarda las facturas del diagnóstico, calcula la estimación y, si conviene, solicita la visita.
 */
export async function registrarPortal(datos: RegistroPortal): Promise<Resultado> {
  const nombre = limpio(datos.nombre);
  const correo = limpio(datos.correo);
  const telefono = limpio(datos.telefono, 40);
  const empresa = limpio(datos.empresa);
  const nit = limpio(datos.nit, 30);
  const ciudad = limpio(datos.ciudad, 80);
  const cargo = limpio(datos.cargo, 80);
  const franja = limpio(datos.franja, 80);
  const clave = typeof datos.clave === 'string' ? datos.clave : '';
  const nivel = Number(datos.nivelTension);
  if (!nombre || !correo || !telefono || !empresa || !nit || !ciudad) return { ok: false, error: 'Complete todos los campos' };
  if (!CORREO.test(correo)) return { ok: false, error: 'Revise el correo' };
  if (clave.length < 8) return { ok: false, error: 'La contraseña debe tener al menos 8 caracteres' };
  if (![1, 2, 3, 4].includes(nivel)) return { ok: false, error: 'El nivel de tensión va de 1 a 4' };
  const facturas = Array.isArray(datos.facturas) ? (datos.facturas as FacturaPortal[]).slice(0, MAX_FACTURAS) : [];

  const db = supabaseAdmin();
  const { data: previo, error: eNit } = await db.from('clientes').select('id').eq('nit', nit).maybeSingle();
  if (eNit) return { ok: false, error: 'No pudimos conectar con el servidor. Intente de nuevo.' };
  if (previo) return { ok: false, error: 'Ya hay una empresa registrada con ese NIT. Ingrese con su cuenta.' };

  const { data: cuenta, error: eCuenta } = await (await supabaseSesion()).auth.signUp({
    email: correo,
    password: clave,
    options: { data: { nombre } },
  });
  if (eCuenta || !cuenta.user) {
    const sinConexion = !eCuenta || /fetch failed/i.test(eCuenta.message);
    return { ok: false, error: sinConexion ? 'No pudimos conectar con el servidor. Intente de nuevo.' : eCuenta.message };
  }
  const usuarioId = cuenta.user.id;

  const { data: cliente, error: e1 } = await db.from('clientes').insert({ razon_social: empresa, nit, ciudad }).select('id').single();
  if (e1) return { ok: false, error: e1.message };
  await db.from('perfiles').update({ cliente_id: cliente.id, nombre }).eq('id', usuarioId);
  const { data: sitio, error: e2 } = await db
    .from('sitios')
    .insert({ cliente_id: cliente.id, nombre: `Planta ${ciudad}`, nivel_tension: nivel })
    .select('id')
    .single();
  if (e2) return { ok: false, error: e2.message };

  const destino = cuenta.session ? '/tablero' : '/ingresar';
  const avisoCorreo = cuenta.session ? undefined : 'Revise su correo para confirmar la cuenta y después ingrese.';
  if (facturas.length === 0) return { ok: true, destino, aviso: avisoCorreo };
  const filas = facturas.map((f) => aFilaFactura(f, sitio.id)).filter((f) => f != null);
  if (filas.length < facturas.length) return { ok: false, error: 'Alguna factura del diagnóstico está incompleta' };

  const { error: e3 } = await db.from('facturas').insert(filas);
  if (e3) return { ok: false, error: e3.message };
  const est = await estimarSitio(sitio.id, null, null);
  if ('error' in est) return { ok: false, error: est.error };
  if (est.veredicto !== 'si')
    return { ok: true, destino, aviso: avisoCorreo ?? 'Su ahorro aún no alcanza el mínimo del plan; le avisaremos si cambia.' };

  const contacto = [nombre, cargo, telefono, correo].filter(Boolean).join(' · ');
  const { error: e4 } = await db
    .from('visitas')
    .upsert({ diagnostico_id: est.id, estado: 'solicitada', horarios_preferidos: franja || 'cualquier horario', contacto }, { onConflict: 'diagnostico_id' });
  if (e4) return { ok: false, error: e4.message };
  await db.from('diagnosticos').update({ estado: 'visita_solicitada' }).eq('id', est.id);
  return { ok: true, destino, aviso: avisoCorreo };
}
