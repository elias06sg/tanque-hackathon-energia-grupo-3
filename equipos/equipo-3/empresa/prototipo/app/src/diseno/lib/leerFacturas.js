import { facturasEjemplo } from './facturasEjemplo.js';

// DEMO: todavía no leemos las imágenes. Devolvemos las 5 facturas de ejemplo tras una espera,
// como si una IA las hubiera leído. Para la versión real, esta función debe enviar los archivos
// a un servidor que los pase a un modelo con visión (p. ej. Claude) y devuelva, por factura:
// periodoInicio, periodoFin, kwh, kvarhInd, valorReactiva y, si aparecen, kvarhPenalizada, factorM y cargoD.
// La clave de la IA nunca debe ir en el navegador.
export async function leerFacturas(archivos, { duracionMs = 6500 } = {}) {
  await new Promise((r) => setTimeout(r, duracionMs));
  return facturasEjemplo().slice(0, Math.max(archivos.length, 5));
}
