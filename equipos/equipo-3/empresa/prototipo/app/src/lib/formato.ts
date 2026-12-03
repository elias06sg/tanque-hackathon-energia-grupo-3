// Formatos para mostrar cifras en pantalla (es-CO).
export const pesos = (v: number | null | undefined) =>
  v == null ? '—' : '$' + Math.round(Number(v)).toLocaleString('es-CO');
export const numero = (v: number | null | undefined, decimales = 0) =>
  v == null ? '—' : Number(v).toLocaleString('es-CO', { maximumFractionDigits: decimales, minimumFractionDigits: decimales });
export const porcentaje = (v: number | null | undefined, decimales = 1) =>
  v == null ? '—' : (Number(v) * 100).toLocaleString('es-CO', { maximumFractionDigits: decimales }) + ' %';
export const fechaHora = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString('es-CO', { timeZone: 'America/Bogota', dateStyle: 'medium', timeStyle: 'short' }) : '—';
export const fecha = (iso: string | null | undefined) =>
  iso ? new Date(iso.length === 10 ? iso + 'T12:00:00Z' : iso).toLocaleDateString('es-CO', { timeZone: 'America/Bogota', dateStyle: 'medium' }) : '—';

export const ESTADO_DIAGNOSTICO: Record<string, string> = {
  borrador: 'Cargando facturas',
  estimado: 'Estimación lista',
  visita_solicitada: 'Visita solicitada',
  en_evaluacion: 'En evaluación',
  aprobado: 'Aprobado',
};
export const VEREDICTO: Record<string, string> = {
  si: 'Sí necesita corrección',
  leve: 'Cobro leve',
  no: 'No necesita corrección',
};
export const TIPO_BANCO: Record<string, string> = {
  fijo: 'Fijo',
  automatico: 'Automático',
  automatico_con_filtro: 'Automático con filtro de armónicos',
};
export const ALERTA: Record<string, string> = {
  fp_bajo: 'Factor de potencia bajo',
  dias_exceso: 'Días con exceso',
  capacitancia_baja: 'Capacitancia baja',
  sobrecompensacion: 'Sobrecompensación',
};
export const ETAPA_PLAN: Record<string, string> = {
  montaje: 'Montaje',
  pago_banco: 'Pago del banco',
  servicio: 'Servicio',
};
