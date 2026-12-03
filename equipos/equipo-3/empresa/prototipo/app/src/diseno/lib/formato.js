// Formatos de cifras para toda la app (es-CO).
const fmtPesos = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const fmtNumero = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

export const pesos = (n) => fmtPesos.format(n ?? 0);
export const numero = (n) => fmtNumero.format(n ?? 0);
export const porcentaje = (n, dec = 0) => `${((n ?? 0) * 100).toFixed(dec).replace('.', ',')} %`;
