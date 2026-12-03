// Datos de una planta de ejemplo para el tablero. DEMO: no hay medidor conectado.
// TODO: reemplazar por las lecturas reales del medidor (cada 5 min) cuando exista el backend.

// Desde aquí cobran reactiva: kVArh inductiva mayor que el 50 % de la activa, o sea FP < 0,894.
export const LIMITE_RELACION = 0.5;
export const LIMITE_FP = 1 / Math.sqrt(1 + LIMITE_RELACION ** 2); // 0,894
export const PASOS_BANCO = 8;
export const PASO_FUERA = 3; // el paso con capacitancia baja, fuera de servicio

const redondear = (n, d = 0) => Math.round(n * 10 ** d) / 10 ** d;

// Arma una lectura a partir de la potencia activa y el factor de potencia.
export function lectura(hora, kw, fp) {
  const kvar = kw * Math.tan(Math.acos(fp));
  return {
    hora,
    kw: redondear(kw),
    kvar: redondear(kvar),
    fp: redondear(fp, 3),
    relacion: kvar / kw,
    exceso: kvar / kw > LIMITE_RELACION,
  };
}

// Lectura de "ahora": varía un poco cada vez que se llama.
export function lecturaAhora() {
  const kw = 410 + (Math.random() - 0.5) * 50;
  const fp = 0.968 + Math.random() * 0.016;
  return { ...lectura(new Date(), kw, fp), pasosActivos: 6 };
}

// Patrón fijo de la última hora: a los 20 min arrancó el compresor y hubo 5 min con exceso.
const PATRON = [
  [402, 0.972], [415, 0.978], [398, 0.969], [431, 0.961], [468, 0.878], [452, 0.934],
  [437, 0.971], [421, 0.977], [409, 0.981], [418, 0.974], [426, 0.979], [411, 0.973],
];

// 12 lecturas, una cada 5 minutos, que terminan en la más reciente.
export function ultimaHora(ahora = new Date()) {
  const fin = new Date(ahora);
  fin.setSeconds(0, 0);
  fin.setMinutes(fin.getMinutes() - (fin.getMinutes() % 5));
  return PATRON.map(([kw, fp], i) => lectura(new Date(fin.getTime() - (PATRON.length - 1 - i) * 5 * 60000), kw, fp));
}

export const ALERTA_ACTIVA = {
  titulo: `Capacitancia baja en el paso ${PASO_FUERA}`,
  detalle:
    'Rinde el 72 % de su valor nominal. Lo sacamos de servicio y el banco sigue compensando con los otros pasos. Su factor de potencia no se ve afectado.',
  accion: 'Revisión agendada: jueves, 8:00 a. m.',
};

export const HISTORIAL = [
  { cuando: 'Hoy', que: 'Exceso de reactiva durante 5 min (FP 0,88)', causa: 'Arranque del compresor', estado: 'Resuelto solo' },
  { cuando: 'Ayer', que: `Capacitancia baja en el paso ${PASO_FUERA}`, causa: 'Desgaste normal del condensador', estado: 'Revisión agendada' },
  { cuando: 'Hace 6 días', que: 'Mantenimiento preventivo del banco', causa: 'Visita programada', estado: 'Hecho' },
  { cuando: 'Hace 13 días', que: 'Corte de energía de la red', causa: 'Falla externa', estado: 'El banco se reconectó solo' },
];

// Cumplimiento del mes en curso (cifras de ejemplo).
export const CUMPLIMIENTO = {
  horasSinExceso: 0.992,
  metaHoras: 0.98,
  diasConExceso: 1,
  diasPermitidos: 10,
  cobroAcumulado: 21400,
  cobroProyectado: 29800,
  ahorroEjemplo: 6850000,
};
