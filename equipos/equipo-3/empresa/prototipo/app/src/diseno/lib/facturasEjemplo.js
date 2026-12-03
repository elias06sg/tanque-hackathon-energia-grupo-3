// 5 facturas de ejemplo para la demo. Misma planta que el simulador del prototipo:
// 250 kW en turnos de lunes a sábado de 6 a 22, 40 kW el resto, FP de la carga 0,78.
const CARGO_D = 180; // $/kWh
const ESTACION = [0.94, 0.97, 1.02, 1.0, 1.05, 1.03, 0.98, 1.0, 1.04, 1.06, 1.01, 0.92];
const MES_CON_M = new Map([[2, 2]]); // un mes con falla del banco anterior

/** Las 5 facturas de los meses calendario anteriores a `hoy`, en el formato del formulario. */
export function facturasEjemplo(hoy = new Date()) {
  const lista = [];
  for (let i = 5; i >= 1; i--) {
    const ini = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth() - i, 1));
    const fin = new Date(Date.UTC(ini.getUTCFullYear(), ini.getUTCMonth() + 1, 0));
    const dias = fin.getUTCDate();
    const k = ESTACION[ini.getUTCMonth()];
    const horasTurno = Math.round(dias * (26 / 30) * 16);
    const horasBajas = dias * 24 - horasTurno;
    const kwh = Math.round((250 * horasTurno + 40 * horasBajas) * k);
    const pen = Math.round(((200 - 125) * horasTurno + (32 - 20) * horasBajas) * k);
    const m = MES_CON_M.get(5 - i) ?? 1;
    lista.push({
      periodoInicio: ini.toISOString().slice(0, 10),
      periodoFin: fin.toISOString().slice(0, 10),
      kwh,
      kvarhInd: Math.round(kwh * 0.802),
      kvarhPenalizada: pen,
      factorM: m,
      cargoD: CARGO_D,
      valorReactiva: Math.round(pen * m * CARGO_D),
    });
  }
  return lista;
}
