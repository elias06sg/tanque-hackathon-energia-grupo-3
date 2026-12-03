// Simulador de medidor. Se comporta como el medidor de un sitio y envía lecturas a /api/ingesta.
// Uso:  node --env-file=.env simulador.mjs [--precargar] [--intervalo 5] [--sin-envio]
// Comandos en la consola mientras corre: degradar, falla, sobre, reparar, estado, salir.
// Ver docs/arquitectura.md, sección 6.

import readline from 'node:readline';

const args = process.argv.slice(2);
const opcion = (nombre, porDefecto) => {
  const i = args.indexOf(nombre);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : porDefecto;
};

const URL_INGESTA = process.env.INGESTA_URL ?? 'http://localhost:3000/api/ingesta';
const TOKEN = process.env.DISPOSITIVO_TOKEN ?? '';
const INTERVALO_S = Number(opcion('--intervalo', 5));
const SIN_ENVIO = args.includes('--sin-envio');

// ── Planta y banco (supuestos de la demo) ──
const PLANTA = {
  pTurno: 250, // kW en turno
  pNoche: 40, // kW fuera de turno
  fpCarga: 0.78, // factor de potencia propio de la carga
  turno: { desde: 6, hasta: 22, dias: [1, 2, 3, 4, 5, 6] }, // lunes a sábado
};
const BANCO = { pasos: 6, kvarPorPaso: 25, fpMeta: 0.95 };

// Estado de cada paso: capacidad (1 = nominal) y si está disponible.
let pasos = Array.from({ length: BANCO.pasos }, () => ({ capacidad: 1, disponible: true }));
let forzarTodos = false;

const EVENTOS = {
  degradar() {
    pasos[0].capacidad = 0.5;
    pasos[1].capacidad = 0.5;
    return 'Dos condensadores perdieron la mitad de su capacidad';
  },
  falla() {
    for (let i = 0; i < 4; i++) pasos[i].disponible = false;
    return 'Cuatro pasos del banco quedaron fuera de servicio';
  },
  sobre() {
    forzarTodos = true;
    return 'La planta bajó su carga y el regulador dejó todos los pasos conectados (sobrecompensación)';
  },
  reparar() {
    pasos = pasos.map(() => ({ capacidad: 1, disponible: true }));
    forzarTodos = false;
    return 'Banco reparado';
  },
};

// Aleatorio con semilla, para que la precarga salga igual cada vez.
function aleatorio(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ruidoVivo = aleatorio(Date.now());

// Hora local de Colombia (UTC−5).
const local = (ms) => new Date(ms - 5 * 3600_000);

function carga(ms, r, cargaBaja = false) {
  const d = local(ms);
  const enTurno =
    !cargaBaja &&
    PLANTA.turno.dias.includes(d.getUTCDay()) &&
    d.getUTCHours() >= PLANTA.turno.desde &&
    d.getUTCHours() < PLANTA.turno.hasta;
  const p = (enTurno ? PLANTA.pTurno : PLANTA.pNoche) * (0.92 + 0.16 * r());
  const qInd = p * Math.tan(Math.acos(PLANTA.fpCarga)) * (0.95 + 0.1 * r());
  return { p, qInd };
}

/** Regulador: conecta los pasos disponibles necesarios para acercarse al FP meta sin pasarse. */
function regular(p, qInd, estadoPasos, todos) {
  const disponibles = estadoPasos.filter((x) => x.disponible);
  let n;
  if (todos) n = disponibles.length;
  else {
    const objetivo = qInd - p * Math.tan(Math.acos(BANCO.fpMeta));
    n = 0;
    let q = 0;
    // El regulador ve la reactiva real entregada, así que suma pasos hasta cubrir el objetivo.
    while (n < disponibles.length && q + disponibles[n].capacidad * BANCO.kvarPorPaso <= objetivo + BANCO.kvarPorPaso / 2) {
      q += disponibles[n].capacidad * BANCO.kvarPorPaso;
      n++;
    }
  }
  const qCap = disponibles.slice(0, n).reduce((s, x) => s + x.capacidad * BANCO.kvarPorPaso, 0);
  return { n, qCap };
}

function lectura(ms, r, estadoPasos = pasos, todos = forzarTodos) {
  const { p, qInd } = carga(ms, r, todos); // la sobrecompensación de la demo ocurre con carga baja
  const { n, qCap } = regular(p, qInd, estadoPasos, todos);
  const red = (x) => Math.round(x * 100) / 100;
  return { ts: new Date(ms).toISOString(), p_kw: red(p), q_ind_kvar: red(qInd), q_cap_kvar: red(qCap), pasos_activos: n };
}

async function enviar(lecturas, intentos = 3) {
  if (SIN_ENVIO) return { aceptadas: lecturas.length, rechazadas: [] };
  for (let i = 1; i <= intentos; i++) {
    try {
      const res = await fetch(URL_INGESTA, {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${TOKEN}` },
        body: JSON.stringify({ lecturas }),
      });
      const cuerpo = await res.json().catch(() => ({}));
      if (res.ok) return cuerpo;
      if (res.status === 401 || res.status === 400) throw new Error(`${res.status}: ${JSON.stringify(cuerpo)}`);
      console.error(`Intento ${i}: respuesta ${res.status}`);
    } catch (e) {
      if (String(e.message).startsWith('401') || String(e.message).startsWith('400')) throw e;
      console.error(`Intento ${i}: ${e.message}`);
    }
    await new Promise((r) => setTimeout(r, 1000 * i));
  }
  throw new Error('No se pudo enviar el lote');
}

/** Precarga desde el día 1 del mes (hora de Colombia) hasta ahora, una lectura por minuto. */
async function precargar() {
  const ahora = Date.now();
  const d = local(ahora);
  const inicio = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) + 5 * 3600_000;
  const r = aleatorio(20261203);
  const lote = [];
  let total = 0;
  for (let ms = inicio; ms < ahora - 60_000; ms += 60_000) {
    const l = local(ms);
    // Historia: fallas de 9:00 a 12:00 los días 2 y 5, para que el contador de días tenga algo.
    const fallaHistorica = [2, 5].includes(l.getUTCDate()) && l.getUTCHours() >= 9 && l.getUTCHours() < 12;
    const estado = fallaHistorica
      ? pasos.map((x, i) => ({ ...x, disponible: i >= 4 }))
      : pasos.map(() => ({ capacidad: 1, disponible: true }));
    lote.push(lectura(ms, r, estado, false));
    if (lote.length === 1000) {
      const res = await enviar(lote.splice(0));
      total += res.aceptadas ?? 0;
      process.stdout.write(`\rPrecarga: ${total} lecturas`);
    }
  }
  if (lote.length) total += (await enviar(lote)).aceptadas ?? 0;
  console.log(`\rPrecarga lista: ${total} lecturas desde el día 1 del mes`);
}

async function enVivo() {
  console.log(`En vivo cada ${INTERVALO_S} s → ${SIN_ENVIO ? '(sin envío)' : URL_INGESTA}`);
  console.log('Comandos: degradar, falla, sobre, reparar, estado, salir');
  let ultima = null;
  setInterval(async () => {
    const l = lectura(Date.now(), ruidoVivo);
    ultima = l;
    try {
      const res = await enviar([l]);
      if (res.rechazadas?.length) console.error('Rechazada:', res.rechazadas[0].motivo);
    } catch (e) {
      console.error(e.message);
    }
  }, INTERVALO_S * 1000);

  const rl = readline.createInterface({ input: process.stdin });
  rl.on('line', (cmd) => {
    const c = cmd.trim().toLowerCase();
    if (c === 'salir') process.exit(0);
    if (c === 'estado') {
      const fp = ultima ? ultima.p_kw / Math.hypot(ultima.p_kw, ultima.q_ind_kvar - ultima.q_cap_kvar) : null;
      console.log({ ultima, fp: fp && Number(fp.toFixed(3)), pasos });
    } else if (EVENTOS[c]) console.log('→', EVENTOS[c]());
    else if (c) console.log('Comando desconocido. Use: degradar, falla, sobre, reparar, estado, salir');
  });
}

if (!TOKEN && !SIN_ENVIO) {
  console.error('Falta DISPOSITIVO_TOKEN (ver simulador/.env.example)');
  process.exit(1);
}
if (args.includes('--precargar')) await precargar();
await enVivo();
