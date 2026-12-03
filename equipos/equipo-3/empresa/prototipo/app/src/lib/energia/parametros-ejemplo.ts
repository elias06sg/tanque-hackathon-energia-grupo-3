// Parámetros de la versión 1. Regla: CREG 015 de 2018. Plan: idea.md.
// FP objetivo, margen, THD y umbrales de alerta son supuestos del ingeniero.
import type { BancoCatalogo, Parametros } from './tipos';

export const PARAMETROS_V1: Parametros = {
  version: 1,
  reglaCobro: { periodo: 'hora', umbralInductiva: 0.5, cobraCapacitiva: true, diasParaM: 10 },
  fpObjetivo: 0.95,
  margenDiseno: 0.05,
  percentilDiseno: 100,
  umbralThd: 8,
  variacionCargaAutomatico: 0.3,
  umbralesAlerta: {
    ventanaMin: 10,
    diasExceso: 3,
    capacitanciaMin: 0.9,
    metaCumplimiento: 0.98,
    huecoMaxMin: 5,
    diasProyeccion: 7,
  },
  plan: {
    mesInicioAhorro: 3,
    pctPagoBanco: 0.8,
    pctAliado: 0.72,
    pctServicio: 0.25,
    plazoMeses: 36,
    tasaMensual: 0.013,
    costoVisita: 1_500_000,
    costoMedidor: 2_500_000,
    factorPrudencia: 0.8,
    maxBancoSobreAhorro: 6,
    ahorroMensualMinimo: 5_000_000,
  },
};

// Catálogo de ejemplo (no es del aliado). Pasos de 25 kVAr.
export const CATALOGO_EJEMPLO: BancoCatalogo[] = [50, 75, 100, 125, 150, 200, 250, 300].flatMap((kvar) => [
  { id: `auto-${kvar}`, referencia: `Automático ${kvar} kVAr`, kvarTotal: kvar, numPasos: kvar / 25, tipo: 'automatico' as const },
  { id: `filtro-${kvar}`, referencia: `Automático con filtro ${kvar} kVAr`, kvarTotal: kvar, numPasos: kvar / 25, tipo: 'automatico_con_filtro' as const },
  { id: `fijo-${kvar}`, referencia: `Fijo ${kvar} kVAr`, kvarTotal: kvar, numPasos: 1, tipo: 'fijo' as const },
]);
