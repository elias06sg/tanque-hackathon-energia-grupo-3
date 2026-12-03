// Tipos del motor de cálculo. Ver docs/motor-de-calculo.md.
// Unidades: energía en kWh y kVArh, potencia en kW y kVAr, dinero en COP.

export type Resultado<T> =
  | { ok: true; valor: T; avisos: string[] }
  | { ok: false; error: string };

export function ok<T>(valor: T, avisos: string[] = []): Resultado<T> {
  return { ok: true, valor, avisos };
}

export function falla<T = never>(error: string): Resultado<T> {
  return { ok: false, error };
}

export type ReglaCobro = {
  periodo: 'hora' | 'mes';
  umbralInductiva: number; // 0,5 según la CREG 015 de 2018
  cobraCapacitiva: boolean; // por confirmar tras la CREG 101 035 de 2024
  diasParaM: number; // 10
};

export type CondicionesPlan = {
  mesInicioAhorro: number; // 3
  pctPagoBanco: number; // 0,80
  pctAliado: number; // 0,72
  pctServicio: number; // 0,25
  plazoMeses: number; // 36
  tasaMensual: number; // 0,013, desde la firma
  costoVisita: number; // 1.500.000: visita e ingeniería. Si firma, va en la deuda con el aliado
  costoMedidor: number; // 2.500.000: medidor con 4G e instalación. Va en la deuda con el aliado
  factorPrudencia: number; // 0,80
  maxBancoSobreAhorro: number; // 6
  ahorroMensualMinimo: number; // 5.000.000
};

export type UmbralesAlerta = {
  ventanaMin: number; // 10
  diasExceso: number; // 3
  capacitanciaMin: number; // 0,90
  metaCumplimiento: number; // 0,98
  huecoMaxMin: number; // 5
  diasProyeccion: number; // 7
};

export type Parametros = {
  version: number;
  reglaCobro: ReglaCobro;
  fpObjetivo: number;
  margenDiseno: number;
  percentilDiseno: number; // 100 = el peor mes
  umbralThd: number; // % de distorsión de corriente
  variacionCargaAutomatico: number; // (máx − mín) / promedio de kWh mensual
  umbralesAlerta: UmbralesAlerta;
  plan: CondicionesPlan;
};

export type Factura = {
  periodoInicio: string; // AAAA-MM-DD
  periodoFin: string;
  dias: number;
  kwh: number;
  kvarhInd: number;
  kvarhCap?: number | null;
  kvarhPenalizada?: number | null;
  factorM?: number | null;
  cargoD?: number | null; // $/kWh
  valorReactiva: number;
};

export type TipoBanco = 'fijo' | 'automatico' | 'automatico_con_filtro';

export type BancoCatalogo = {
  id: string;
  referencia: string;
  kvarTotal: number;
  numPasos: number;
  tipo: TipoBanco;
  precioReferencia?: number | null;
};

export type Lectura = {
  ts: string; // ISO 8601
  pKw: number;
  qIndKvar: number;
  qCapKvar: number;
  pasosActivos?: number | null;
};

export type ResumenHora = {
  hora: string; // ISO del inicio de la hora
  kwh: number;
  kvarhInd: number;
  kvarhCap: number;
  kvarhPenalizada: number;
  fpPromedio: number | null;
  nLecturas: number;
};

export type TipoAlerta = 'fp_bajo' | 'dias_exceso' | 'capacitancia_baja' | 'sobrecompensacion';
