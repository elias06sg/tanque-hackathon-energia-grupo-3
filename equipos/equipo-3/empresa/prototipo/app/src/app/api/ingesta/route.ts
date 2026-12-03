// POST /api/ingesta: recibe lecturas del medidor o del simulador. Ver docs/arquitectura.md, sección 5.
import { huellaToken, procesarLote, validarLote } from '@/lib/servidor/ingesta';
import { respuestaError, supabaseAdmin } from '@/lib/servidor/supabase';

export async function POST(request: Request) {
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '').trim();
  if (!token) return respuestaError(401, 'Falta el token del dispositivo');
  const { data: dispositivo, error } = await supabaseAdmin()
    .from('dispositivos')
    .select('id, sitio_id')
    .eq('token_hash', huellaToken(token))
    .eq('activo', true)
    .maybeSingle();
  // Un fallo de la base de datos no es un token malo: el simulador debe reintentar.
  if (error) return respuestaError(500, 'No se pudo validar el token');
  if (!dispositivo) return respuestaError(401, 'Token no válido');

  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return respuestaError(400, 'El cuerpo no es JSON');
  }
  const v = validarLote(cuerpo, Date.now());
  if ('error' in v) return respuestaError(400, v.error);
  if (v.lecturas.length === 0) return Response.json({ aceptadas: 0, rechazadas: v.rechazadas });

  try {
    await procesarLote(dispositivo, v.lecturas);
  } catch (e) {
    return respuestaError(500, `No se pudo guardar el lote: ${(e as Error).message}`);
  }
  return Response.json({ aceptadas: v.lecturas.length, rechazadas: v.rechazadas });
}
