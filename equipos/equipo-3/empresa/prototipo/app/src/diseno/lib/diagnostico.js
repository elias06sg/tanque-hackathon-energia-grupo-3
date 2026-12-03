// Puente entre el formulario y el motor de cálculo (src/lib/energia).
import { CATALOGO_EJEMPLO, PARAMETROS_V1, diagnosticar, evaluarViabilidad, deudaConAliado } from './energia/index.js';

const num = (v) => (v === '' || v == null ? null : Number(v));

// Costo de referencia del banco cotizado ($15 M) e instalación, mientras el ingeniero no visita.
const COSTO_BANCO_REFERENCIA = 15_000_000;
const COSTO_INSTALACION_REFERENCIA = 0;

/** Convierte las facturas del formulario y corre el diagnóstico. Devuelve { ok, valor | error }. */
export function calcularDiagnostico(facturasForm, horasOperacion) {
  const facturas = facturasForm.map((f) => {
    const ini = new Date(f.periodoInicio);
    const fin = new Date(f.periodoFin);
    return {
      periodoInicio: f.periodoInicio,
      periodoFin: f.periodoFin,
      dias: Math.round((fin - ini) / 86_400_000) + 1,
      kwh: Number(f.kwh),
      kvarhInd: Number(f.kvarhInd),
      kvarhCap: 0,
      kvarhPenalizada: num(f.kvarhPenalizada),
      factorM: num(f.factorM),
      cargoD: num(f.cargoD),
      valorReactiva: Number(f.valorReactiva),
    };
  });

  const r = diagnosticar(facturas, num(horasOperacion), PARAMETROS_V1, CATALOGO_EJEMPLO);
  if (!r.ok) return r;

  // Plan con el costo de referencia, para mostrarle al cliente cómo se pagaría.
  const deuda = deudaConAliado(COSTO_BANCO_REFERENCIA, COSTO_INSTALACION_REFERENCIA, PARAMETROS_V1.plan);
  const viabilidad = evaluarViabilidad(deuda, r.valor.ahorroMensual, PARAMETROS_V1.plan);

  // El motor habla de "el último año" (pensado para 12 facturas); aquí son las que subió el cliente.
  const frase = r.valor.frase
    .replace('En el último año', `En sus últimas ${facturas.length} facturas`)
    .replace('sin invertir: el banco se paga con el mismo ahorro', 'sin inversión inicial: el banco se paga con el mismo ahorro');

  return { ok: true, valor: { ...r.valor, frase, deuda, viabilidad }, avisos: r.avisos };
}
