// Generado desde el prototipo del Equipo 3 (TypeScript → JavaScript). No editar la lógica sin revisar con el líder técnico.
// Tipos del motor de cálculo. Ver docs/motor-de-calculo.md.
// Unidades: energía en kWh y kVArh, potencia en kW y kVAr, dinero en COP.
export function ok(valor, avisos = []) {
    return { ok: true, valor, avisos };
}
export function falla(error) {
    return { ok: false, error };
}
