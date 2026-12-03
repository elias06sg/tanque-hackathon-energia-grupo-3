// Maqueta digital de la estación solar Lumbre.
// Se construye con el kit de anatomy (https://github.com/wheresryan22/anatomy, licencia MIT).
// Uso: node build.mjs          -> escribe estacion.html (tema oscuro)
//      node build.mjs --light  -> escribe estacion-light.html
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "./anatomy/kit/iso-kit.mjs";
import { kitScript } from "./anatomy/scripts/inline-kit.mjs";
import { powerbankFigure } from "./powerbank-fig.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const theme = process.argv.includes("--light") ? "light" : "dark";

// ---------- Modelo (los números que muestra la figura salen de aquí; ver costeo.md) ----------
const PB_WH = 8 * 3.7 * 2.55; // power bank: 8 celdas 18650 de 2.550 mAh ≈ 75,5 Wh
const PB_IN_W = 5 * 2.1; // entrada de cada power bank: 5 V × 2,1 A ≈ 10,5 W (MH-CD42)
const PB_HOME_W = 6; // consumo promedio en la casa: celular, bombillo, radio (supuesto)
const PANEL_W = 4 * 165; // 4 paneles Sylvania de 165 W
const LOSSES = 0.7; // pérdidas por calor, suciedad, cables y carga (supuesto)
const BATT_WH = 2 * 150 * 12; // 2 baterías de 150 Ah y 12 V

// ---------- Mundo (1 unidad ≈ 1 cm) ----------
const WIDTH = 640;
const HEIGHT = 560;
const HEADROOM = 70; // espacio arriba para el sol
const PAD = { x: -140, y: -88, w: 280, d: 268, r: 6 };
const POST_R = 5;
const ROOF_Z = 200;
const ROOF = { x: -132, y: -74, w: 264, d: 140, r: 2 };
const POSTS = [[-118, -66], [118, -66]];
const PANELS = [
  { x: -128, y: -70, w: 124, d: 64, r: 1.5 },
  { x: 4, y: -70, w: 124, d: 64, r: 1.5 },
  { x: -128, y: -2, w: 124, d: 64, r: 1.5 },
  { x: 4, y: -2, w: 124, d: 64, r: 1.5 },
];
const BANK_XS = [-87, -53, -19, 15, 49, 83];
const BANK = 30; // power bank cuadrada: 30 × 30
const BANK_H = 8;
const CTRL = { x: 106, y: -74, w: 24, d: 6, r: 1 };
const CTRL_Z = 96;
const BATTS = [{ x: 104, y: -64, w: 15, d: 30, r: 1.5 }, { x: 121, y: -64, w: 15, d: 30, r: 1.5 }];
const BATT_H = 24;

const P = k.fitProjection(
  [...k.boxCorners(PAD, -6, 0), ...k.boxCorners(ROOF, ROOF_Z, ROOF_Z + 6)],
  WIDTH,
  HEIGHT,
  { pad: 22, headroom: HEADROOM, azimuth: 36 },
);

const at = (point) => k.iso(point, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const path = (points) => "M" + points.map((p) => at(p).map((v) => v.toFixed(1)).join(" ")).join(" L");
const wire = (route, color, size = 1) => `<g class="wire" style="--w:${color}">${k.wireSvg(at(route[0]), at(route[route.length - 1]), { via: route.slice(1, -1).map(at), tone: "mid", size })}</g>`;
const part = (id, name, info, color, inner, extra = "") =>
  `<g data-part="${id}" data-name="${name}" data-info="${info}" data-c style="--c:${color}"${extra}>${inner}</g>`;

// ---------- Base y estructura ----------
function base() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PAD, -6, 6, P)}"/>`];
  out.push(S(k.slabOf(PAD, -6, 6, P, 4, 1), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PAD, 6), 0, P, 4), { tone: "faint" }));
  // Zona de entrega: aquí flotan las power banks que se retiran.
  const zone = { x: -110, y: 70, w: 220, d: 104, r: 4 };
  out.push(L(k.planOutline(zone, 0.2, P, 4), { tone: "lo", dashed: true }));
  out.push(k.faceTextSvg(k.topMatrix([-104, 168], 0.2, P, "x"), "ENTREGA A LOS HOGARES", { size: 6, tone: "lo" }));
  out.push(k.faceTextSvg(k.topMatrix([-130, -76], 0.2, P, "x"), "ESTACIÓN LUMBRE · ARUSÍ", { size: 6, tone: "lo" }));
  return out.join("");
}

const post = ([x, y]) => S(k.cylinder(x, y, POST_R + 3, 0, 4, P, 16), { tone: "lo" }) + S(k.cylinder(x, y, POST_R, 4, ROOF_Z - 4, P, 16), { tone: "mid" });

function braces() {
  return POSTS.map(([x, y]) => S(k.slabOf({ x: x - 2.5, y: y, w: 5, d: 120, r: 0.5 }, ROOF_Z - 8, 8, P, 2), { tone: "mid" })).join("") +
    POSTS.map(([x, y]) => wire([[x, y + 2, ROOF_Z - 70], [x, y + 70, ROOF_Z - 8]], "#8a93a6", 1.4)).join("");
}

function roof() {
  return S(k.slabOf(ROOF, ROOF_Z, 3, P, 2), { tone: "mid" });
}

function panels() {
  return PANELS.map((pl) => {
    const z = ROOF_Z + 3;
    let grid = "";
    for (let i = 1; i < 6; i++) grid += k.lineOnTop([pl.x + (pl.w * i) / 6, pl.y + 2], [pl.x + (pl.w * i) / 6, pl.y + pl.d - 2], z + 2.5, P);
    grid += k.lineOnTop([pl.x + 2, pl.y + pl.d / 2], [pl.x + pl.w - 2, pl.y + pl.d / 2], z + 2.5, P);
    return S(k.slabOf(pl, z, 2.5, P, 2), { tone: "hi" }) + L(grid, { tone: "faint" }) + L(k.planOutline(k.insetPlan(pl, 1.5), z + 2.5, P, 2), { tone: "lo" });
  }).join("");
}

// ---------- Controlador y baterías ----------
function board() {
  const plan = { x: 102, y: -79, w: 32, d: 4, r: 0.6 };
  return S(k.slabOf(plan, 30, 120, P, 2), { tone: "lo" });
}
function controller() {
  const out = [S(k.slabOf(CTRL, CTRL_Z, 30, P, 2, 0.5), { tone: "hi" })];
  const [cx, cy] = at([CTRL.x + 19, CTRL.y + CTRL.d, CTRL_Z + 24]);
  out.push(`<circle class="ctrl-led" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.6"/>`);
  return out.join("");
}
function batteries() {
  return BATTS.map((b) => {
    const top = BATT_H;
    return (
      S(k.slabOf(b, 0, BATT_H, P, 2, 0.6), { tone: "hi" }) +
      S(k.cylinder(b.x + 4, b.y + 5, 1.8, top, 2.5, P, 12), { tone: "mid" }) +
      S(k.cylinder(b.x + 4, b.y + b.d - 5, 1.8, top, 2.5, P, 12), { tone: "mid" })
    );
  }).join("");
}

// ---------- Banco de carga: gabinete cerrado con una compuerta por power bank ----------
const CAB = { x: -110, y: -24, w: 212, d: 48, r: 2 };
const CAB_H = 104;
const FRONT = CAB.y + CAB.d; // cara de las compuertas
const DOOR_Z = [14, 62]; // base de las compuertas de cada fila
const DOOR_W = 28;
const DOOR_H = 32;
function cabinet() {
  let out = S(k.slabOf(CAB, 0, CAB_H, P, 2, 0.8), { tone: "mid" });
  for (let i = 0; i < 9; i++) out += L(k.lineOnTop([CAB.x + 14 + i * 5, CAB.y + 8], [CAB.x + 14 + i * 5, CAB.y + 22], CAB_H, P), { tone: "lo" });
  out += k.faceTextSvg(k.topMatrix([CAB.x + 64, CAB.y + 30], CAB_H, P, "x"), "LUMBRE · BANCO DE CARGA", { size: 7, tone: "lo" });
  return out;
}
const facePath = (x0, x1, z0, z1) => path([[x0, FRONT + 0.05, z0], [x1, FRONT + 0.05, z0], [x1, FRONT + 0.05, z1], [x0, FRONT + 0.05, z1]]) + "Z";
function hole(x, zb) {
  return `<path class="hole" d="${facePath(x - DOOR_W / 2 - 1, x + DOOR_W / 2 + 1, zb - 1, zb + DOOR_H + 1)}"/>`;
}
function door(x, zb) {
  const plan = { x: x - DOOR_W / 2, y: FRONT, w: DOOR_W, d: 1.6, r: 0.4 };
  let out = S(k.slabOf(plan, zb, DOOR_H, P, 1), { tone: "hi" });
  out += S(k.slabOf({ x: x - 6, y: FRONT + 1.6, w: 12, d: 1.6, r: 0.4 }, zb + 5, 2.4, P, 1), { tone: "mid" });
  out += [-9, -3, 3, 9].map((dx) => {
    const [cx, cy] = at([x + dx, FRONT + 1.7, zb + DOOR_H - 7]);
    return `<circle class="pled" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2"/>`;
  }).join("");
  return out;
}
// Power bank cuadrada (sale por la compuerta)
function bank(x, z) {
  const plan = { x: x - BANK / 2, y: FRONT + 2, w: BANK, d: BANK, r: 3 };
  const top = z + BANK_H;
  let out = S(k.slabOf(plan, z, BANK_H, P, 4, 0.8), { tone: "hi" });
  out += L(k.planOutline(k.insetPlan(plan, 2), top, P, 4), { tone: "faint" });
  out += k.faceTextSvg(k.topMatrix([x - 11, FRONT + 18], top, P, "x"), "LUMBRE", { size: 5, tone: "lo" });
  out += [-9, -3, 3, 9].map((dx) => {
    const [cx, cy] = at([x + dx, FRONT + BANK - 2, top]);
    return `<circle class="pled" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2"/>`;
  }).join("");
  return out;
}

// ---------- Rutas de energía (invisibles; las recorren las partículas) ----------
const SOLAR_ROUTE = [[66, -38, ROOF_Z + 3], [118, -66, ROOF_Z], [118, -66, CTRL_Z + 32], [CTRL.x + 4, CTRL.y + 3, CTRL_Z + 30]];
const BATT_ROUTE = [[CTRL.x + 6, CTRL.y + CTRL.d, CTRL_Z], [111, -48, BATT_H]];
const FEED = [[CTRL.x + 2, CTRL.y + CTRL.d, CTRL_Z + 6], [96, CAB.y + 6, CAB_H]];
const bankRoute = (x, zb) => [...FEED, [x, CAB.y + 6, CAB_H], [x, FRONT, CAB_H], [x, FRONT + 1.7, zb + DOOR_H - 4]];

// ---------- Por dentro del banco (se ve con «Ver por dentro») ----------
const HUB = { x: -16, y: CAB.y + 3, w: 32, d: 10, r: 1 };
const HUB_PORT = (col) => HUB.x + 3.5 + col * 5;
const IN_BANK = (x) => ({ x: x - 13, y: -6, w: 26, d: 26, r: 3 });
const inRoute = (x, col, zb) => [...FEED, [96, CAB.y + 6, zb + 8], [HUB.x + HUB.w, CAB.y + 8, zb + 8], [HUB_PORT(col), HUB.y + HUB.d, zb + 6], [(HUB_PORT(col) + x) / 2, -9, zb + 5], [x, -6, zb + 5]];
function inside() {
  let out = "";
  out += part("in-12v", "Cable de 12 V", "Sale del borne LOAD del controlador y baja por dentro del gabinete a los cargadores USB", "#ff5a5a",
    wire([[96, CAB.y + 6, CAB_H], [96, CAB.y + 6, DOOR_Z[0] + 8]], "#ff5a5a") + wire([[99, CAB.y + 6, CAB_H], [99, CAB.y + 6, DOOR_Z[0] + 6]], "#5aa9ff"));
  DOOR_Z.forEach((zb, row) => {
    out += part(`in-shelf-${row}`, "Repisa interna", "Sostiene las power banks y su cargador", "#ffb020", S(k.slabOf({ x: CAB.x + 3, y: CAB.y + 3, w: CAB.w - 6, d: CAB.d - 6, r: 1 }, zb - 3, 2, P, 1), { tone: "lo" }));
    out += part(`in-wire-${row}`, "Cable de 12 V", "+ rojo y − azul hasta el cargador USB de esta repisa", "#ff5a5a",
      wire([[96, CAB.y + 6, zb + 8], [HUB.x + HUB.w, CAB.y + 6, zb + 8]], "#ff5a5a") + wire([[99, CAB.y + 9, zb + 6], [HUB.x + HUB.w, CAB.y + 9, zb + 6]], "#5aa9ff"));
    let hub = S(k.slabOf(HUB, zb, 12, P, 1, 0.6), { tone: "hi" });
    for (let c = 0; c < 6; c++) hub += L(k.segment([HUB_PORT(c), HUB.y + HUB.d + 0.05, zb + 3], [HUB_PORT(c), HUB.y + HUB.d + 0.05, zb + 9], P), { tone: "lo" });
    out += part(`in-hub-${row}`, "Cargador USB ×6 de 12 V", "Convierte los 12 V de las baterías en 5 V por 6 puertos USB-A · 100 W · Dairu · $89.900 (Homecenter)", "#4da3ff", hub);
    let cables = "";
    BANK_XS.forEach((x, col) => { cables += wire(inRoute(x, col, zb).slice(-3), "#e8edf5", 0.8); });
    out += part(`in-cables-${row}`, "Cables USB-A a USB-C", "Uno por compuerta: del cargador USB a la entrada USB-C de cada power bank · $4.300 c/u (Electronilab)", "#e8edf5", cables);
    BANK_XS.forEach((x, col) => {
      const i = row * 6 + col;
      out += `<g data-inbank="${i}" data-bank="${i}" data-name="Power bank n.º ${i + 1}" data-info="" data-c style="--c:#2ee66b">${S(k.slabOf(IN_BANK(x), zb + 1, 8, P, 3, 0.6), { tone: "hi" })}</g>`;
    });
  });
  return `<g data-inside>${out}</g>`;
}
const hidden = (route, name) => `<path data-route="${name}" d="${path(route)}" style="fill:none;stroke:none"/>`;

// ---------- Escena, de atrás hacia adelante ----------
const banks = [];
const doors = [];
const bodies = [];
DOOR_Z.forEach((zb, row) =>
  BANK_XS.forEach((x, col) => {
    const i = row * 6 + col;
    const z = zb + 8;
    // Al retirarla, sale por la compuerta y flota hacia la zona de entrega.
    const move = row === 0 ? [x * 0.15 - 20, 104 - (FRONT + 17), 8 - z] : [x * 0.15 + 24, 150 - (FRONT + 17), 8 - z];
    banks.push({ x, y: FRONT + 17, move });
    doors.push(hole(x, zb) + `<g data-door="${i}" data-bank="${i}" data-name="Compuerta ${i + 1}" data-info="" data-c style="--c:#2ee66b" tabindex="0" role="button" aria-label="Compuerta ${i + 1}: retirar o devolver la power bank">${door(x, zb)}</g>`);
    bodies.push(part(`pb-${i}`, `Power bank n.º ${i + 1}`, "Hecha por nosotros · 75 Wh · $312.280", "#2ee66b", bank(x, z), ` data-bank="${i}" data-body style="opacity:0"`));
  }),
);

const body = [
  `<g data-sky></g>`,
  part("base", "Base de concreto", "Piso de la estación · la zona punteada es donde se entregan las power banks", "#9aa7bd", base()),
  part("posts-back", "Postes", "Estructura alta: los paneles quedan arriba, al sol, sin sombra de casas ni árboles", "#9aa7bd", post(POSTS[0]) + post(POSTS[1])),
  part("board", "Tablero", "Sostiene el controlador", "#9aa7bd", board()),
  part("batt", "Baterías de la estación", "2 × Sylvania 150 Ah 12 V · guardan el sol del día y cargan las power banks de noche · $1.045.900 c/u (Homecenter)", "#ff8a3d", batteries()),
  part("ctrl", "Controlador de carga", "PWM 60 A 12/24 V · bornes PV ← paneles, BAT ↔ baterías, LOAD → banco de carga (12 V) · $123.900 (Electronilab)", "#c77dff", controller()),
  `<g data-part="wires" data-name="Cables" data-info="Rojo: positivo (+) · Azul: negativo (−)">${wire(SOLAR_ROUTE, "#ff5a5a")}${wire(BATT_ROUTE, "#ff5a5a")}${wire([[CTRL.x + 14, CTRL.y + CTRL.d, CTRL_Z], [128, -48, BATT_H]], "#5aa9ff")}${wire(FEED, "#ff5a5a")}</g>`,
  inside(),
  part("cabinet", "Banco de carga", "Gabinete cerrado con 12 compuertas · adentro, cada power bank está conectada y se carga sola · protege del agua y de robos", "#ffb020", cabinet()),
  `<g data-doors>${doors.join("")}</g>`,
  part("braces", "Brazos del techo", "El techo sale en voladizo desde los postes de atrás: el frente queda libre para entregar las power banks", "#9aa7bd", braces()),
  part("roof", "Techo", "Sostiene los paneles y protege el banco del sol y la lluvia", "#9aa7bd", roof()),
  part("panels", "Paneles solares", "4 × Sylvania 165 W = 660 W · $310.900 c/u (Homecenter)", "#3d7bff", panels(), " data-panels"),
  `<g data-bodies>${bodies.join("")}</g>`,
  hidden(SOLAR_ROUTE, "solar") + hidden(BATT_ROUTE, "batt") + DOOR_Z.map((zb) => BANK_XS.map((x) => hidden(bankRoute(x, zb), "bank")).join("")).join("") + DOOR_Z.map((zb) => BANK_XS.map((x, col) => hidden(inRoute(x, col, zb), "bankin")).join("")).join(""),
  `<g data-particles></g>`,
];

const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "Maqueta interactiva de la estación solar Lumbre: cuatro paneles solares en un techo alto sobre postes; abajo, un controlador de carga, dos baterías y un banco de carga cerrado con doce compuertas; detrás de cada una se carga una power bank cuadrada. Con un clic, la compuerta de una power bank llena se abre y la power bank sale flotando hacia la zona de entrega a los hogares.",
  body,
});

const PANEL_CENTERS = PANELS.map((pl) => at([pl.x + pl.w / 2, pl.y + pl.d / 2, ROOF_Z + 5]));

const CSS = `
<style>
.iso [data-c] .iso-fill{fill:color-mix(in srgb,var(--c) 38%,var(--anatomy-paper))}
.iso [data-c] .iso-top{fill:color-mix(in srgb,var(--c) 88%,#fff)}
.iso [data-c] .iso-shade[data-shade="0"]{fill:color-mix(in srgb,var(--c) 42%,#000)}
.iso [data-c] .iso-shade[data-shade="1"]{fill:color-mix(in srgb,var(--c) 55%,#000)}
.iso [data-c] .iso-shade[data-shade="2"]{fill:color-mix(in srgb,var(--c) 68%,#000)}
.iso [data-c] .iso-shade[data-shade="3"]{fill:color-mix(in srgb,var(--c) 80%,#000)}
.iso [data-c] .iso-line{stroke:color-mix(in srgb,var(--c) 45%,#fff)}
.iso[data-theme="light"] [data-c] .iso-line{stroke:color-mix(in srgb,var(--c) 55%,#000)}
.iso [data-c] .iso-face-text{fill:color-mix(in srgb,var(--c) 30%,#000)}
.iso [data-part="base"] .iso-face-text{fill:color-mix(in srgb,var(--c) 75%,var(--anatomy-paper))}
.iso [data-panels] .iso-top{fill:color-mix(in srgb,#2f6bff calc(45% + 55% * var(--sun,0)),#0a1430)}
.iso [data-panels] .iso-line{stroke:color-mix(in srgb,#9cc2ff 70%,transparent)}
.iso .wire .iso-line{stroke:var(--w);stroke-width:1.1}
.iso .wire .iso-wire-end{fill:var(--w);stroke:var(--w)}
.iso .pled{fill:#3a4250}
.iso .hole{fill:#07090d}
.iso [data-door]{cursor:pointer}
.iso [data-inside]{opacity:0;pointer-events:none;transition:opacity .6s}
.iso [data-inbank]{cursor:pointer}
.iso [data-part="cabinet"],.iso [data-doors]{transition:opacity .6s}
.cut [data-inside]{opacity:1;pointer-events:auto}
.cut [data-part="cabinet"]{opacity:.16;pointer-events:none}
.cut [data-doors]{opacity:.22;pointer-events:none}
.iso .pled.on{fill:#34e7ff;filter:drop-shadow(0 0 2px #34e7ff)}
.iso .ctrl-led{fill:#2ee66b;filter:drop-shadow(0 0 2px #2ee66b)}
.iso [data-particles] circle{fill:#ffe14d;filter:drop-shadow(0 0 2.5px #ffb300)}
.iso [data-particles] circle.ray{fill:#fff3a0;filter:drop-shadow(0 0 3px #ffd000)}
.iso [data-sky] .sun{fill:#ffd23f;filter:drop-shadow(0 0 14px #ffb300)}
.iso [data-sky] .moon{fill:#dfe7ff;filter:drop-shadow(0 0 8px #9fb4ff)}
.iso [data-name]{transition:filter .25s}
.iso [data-bank]{cursor:pointer}
.iso [data-name]:hover{filter:brightness(1.25) drop-shadow(0 0 3px var(--c,#fff))}
.iso [data-bank][aria-pressed="true"]{filter:drop-shadow(0 8px 6px #0009)}
.iso-stage svg{transition:filter .6s;filter:brightness(calc(1 - .3 * var(--night,0))) saturate(calc(1 - .3 * var(--night,0)))}
.iso-plate-corner[data-corner="readout"]{max-width:68%;text-align:right;white-space:normal}
.iso-plate-corner[data-corner="hint"]{max-width:28%}
.lb-controls{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0 2px}
.lb-controls button{font:600 12px/1 var(--anatomy-mono);letter-spacing:.04em;padding:9px 12px;border-radius:999px;border:1px solid color-mix(in srgb,var(--b) 60%,transparent);background:color-mix(in srgb,var(--b) 18%,transparent);color:var(--anatomy-strong);cursor:pointer}
.lb-legend{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;margin:6px 0 0;font:12px/1.4 var(--anatomy-mono);color:var(--anatomy-text)}
.lb-legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px;background:var(--c)}
</style>`;

const CONTROLS = `
<div class="lb-controls">
  <button type="button" data-act="take" style="--b:#2ee66b">Retirar las llenas</button>
  <button type="button" data-act="return" style="--b:#4da3ff">Devolver todas</button>
  <button type="button" data-act="cut" style="--b:#34e7ff">🔍 Ver por dentro</button>
  <button type="button" data-act="speed" style="--b:#ffd23f">Tiempo ×1</button>
</div>
<div class="lb-legend">
  <span><i style="--c:#3d7bff"></i>Paneles</span><span><i style="--c:#c77dff"></i>Controlador</span><span><i style="--c:#ff8a3d"></i>Baterías</span><span><i style="--c:#ffb020"></i>Banco de carga</span><span><i style="--c:#6b7385"></i>Compuerta abierta</span><span><i style="--c:#4da3ff"></i>Cargador USB ×6 (12 V → 5 V)</span><span><i style="--c:#e8edf5"></i>Cable USB-A a USB-C</span><span><i style="--c:#f2412f"></i>Power bank vacía</span><span><i style="--c:#2ee66b"></i>Power bank llena</span><span><i style="--c:#ffe14d"></i>Energía</span>
</div>`;

const { sinA, cosA } = k.cameraOf(P);
const live = `
{
const PB_WH = ${PB_WH}, PB_IN_W = ${PB_IN_W}, PB_HOME_W = ${PB_HOME_W}, PANEL_W = ${PANEL_W}, LOSSES = ${LOSSES}, BATT_WH = ${BATT_WH};
const P = ${JSON.stringify(P)};
const COS = ${cosA}, SIN = ${sinA}, W = ${WIDTH}, HEADROOM = ${HEADROOM};
const PANEL_CENTERS = ${JSON.stringify(PANEL_CENTERS.map((p) => p.map((v) => +v.toFixed(1))))};
const BANK_POS = ${JSON.stringify(banks)};
const stage = document.querySelector('[data-fig="station"]');
const svg = stage.querySelector("svg");
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const NS = "http://www.w3.org/2000/svg";
const sky = svg.querySelector("[data-sky]");
const sun = document.createElementNS(NS, "circle"); sun.setAttribute("r", "15"); sun.setAttribute("class", "sun"); sky.appendChild(sun);
const moon = document.createElementNS(NS, "circle"); moon.setAttribute("r", "10"); moon.setAttribute("class", "moon"); sky.appendChild(moon);
const panelsEl = svg.querySelector("[data-panels]");
const bodiesLayer = svg.querySelector("[data-bodies]");
const layer = svg.querySelector("[data-particles]");
const solarRoute = svg.querySelector('[data-route="solar"]');
const battRoute = svg.querySelector('[data-route="batt"]');
const bankRoutes = [...svg.querySelectorAll('[data-route="bank"]')];
const bankInRoutes = [...svg.querySelectorAll('[data-route="bankin"]')];
let cut = false;
const dot = (cls) => { const c = document.createElementNS(NS, "circle"); c.setAttribute("r", cls === "ray" ? "1.6" : "1.7"); if (cls) c.setAttribute("class", cls); c.style.opacity = 0; layer.appendChild(c); return c; };
const START = [1, 0.22, 0.55, 0.92, 0.35, 0.7, 1, 0.12, 0.45, 0.82, 0.6, 0.28];
const banks = [...svg.querySelectorAll("[data-body]")].map((el) => {
  const i = +el.dataset.bank;
  const door = svg.querySelector('[data-door="' + i + '"]');
  return { el, door, i, leds: [...el.querySelectorAll(".pled")], doorLeds: [...door.querySelectorAll(".pled")], move: BANK_POS[i].move, soc: START[i], a: 0, v: 0, target: 0, phase: i * 0.7, dots: [dot(), dot(), dot()], route: bankRoutes[i], inRoute: bankInRoutes[i], inner: svg.querySelector('[data-inbank="' + i + '"]'), nudge: 0 };
});
const solarDots = Array.from({ length: 6 }, () => dot());
const battDots = Array.from({ length: 4 }, () => dot());
const rays = Array.from({ length: 16 }, (_, j) => ({ c: dot("ray"), j, p: j % 4 }));
let hour = 7.5, batt = 0.6, t = 0, last = 0, frame = 0, visible = false, auto = true, idle = 0, info = null, infoUntil = 0, autoClock = 0, speed = 1;
const HOURS_PER_S = 2 / 3; // 1 s de la figura ≈ 40 min reales
const fmt = (n) => n.toLocaleString("es-CO", { maximumFractionDigits: 0 });
const say = (text) => { if (readout.textContent !== text) readout.textContent = text; stage.setAttribute("aria-valuetext", text); };
const clock = (h) => { const m = Math.floor((h % 24) * 60); return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
const sunFactor = (h) => { const x = (h % 24 - 6) / 12; return x > 0 && x < 1 ? Math.sin(Math.PI * x) : 0; };
const colorOf = (s) => "hsl(" + (4 + 126 * s).toFixed(0) + " 85% " + (52 + 4 * s).toFixed(0) + "%)";
const plugged = (b) => b.target < 0.5;
function setTarget(b, to) {
  if (b.target === to) return;
  b.target = to;
  b.el.setAttribute("aria-pressed", String(to > 0.5));
}
let order = "";
function sortBodies() {
  const depth = (b) => (BANK_POS[b.i].x + b.move[0] * b.a) * COS + (BANK_POS[b.i].y + b.move[1] * b.a) * SIN + b.move[2] * b.a * 0.01;
  const list = [...banks].sort((p, q) => depth(p) - depth(q));
  const key = list.map((b) => b.i).join(",");
  if (key !== order) { order = key; list.forEach((b) => bodiesLayer.appendChild(b.el)); }
}
const along = (el, u) => el.getPointAtLength(u * el.getTotalLength());
function place(c, pt, o) { c.setAttribute("cx", pt.x.toFixed(1)); c.setAttribute("cy", pt.y.toFixed(1)); c.style.opacity = o; }
function step(dt) {
  t += dt;
  const hours = dt * HOURS_PER_S * speed;
  hour = (hour + hours) % 24;
  const solar = PANEL_W * LOSSES * sunFactor(hour);
  const charging = banks.filter((b) => plugged(b) && b.a < 0.05 && b.soc < 0.999);
  const need = charging.length * PB_IN_W;
  const fromBatt = Math.max(0, need - solar);
  const powered = solar >= need || batt > 0.2;
  batt = Math.min(1, Math.max(0.2, batt + ((solar - need) * hours) / BATT_WH));
  if (powered) for (const b of charging) b.soc = Math.min(1, b.soc + (PB_IN_W * 0.85 * hours) / PB_WH);
  for (const b of banks) if (!plugged(b) && b.a > 0.9) b.soc = Math.max(0.03, b.soc - (PB_HOME_W * hours) / PB_WH);
  for (const b of banks) {
    const k2 = 70, d2 = 2 * Math.sqrt(70) * 0.75;
    for (let i = 0; i < 4; i++) { b.v += ((b.target - b.a) * k2 - b.v * d2) * dt / 4; b.a += b.v * dt / 4; }
    b.nudge = Math.max(0, b.nudge - dt);
  }
  // Modo automático: los hogares llegan, se llevan las llenas y devuelven las vacías.
  if (auto) {
    autoClock += dt;
    if (autoClock > 2.2) {
      autoClock = 0;
      const back = banks.find((b) => !plugged(b) && b.soc < 0.15);
      if (back) setTarget(back, 0);
      else { const full = banks.filter((b) => plugged(b) && b.soc >= 0.999); if (full.length) setTarget(full[Math.floor(Math.random() * full.length)], 1); }
    }
  }
  return { solar, need, fromBatt, powered, charging };
}
function draw(s) {
  const f = sunFactor(hour);
  const night = f > 0.25 ? 0 : f > 0 ? (0.25 - f) * 4 : 1;
  stage.style.setProperty("--night", night.toFixed(2));
  panelsEl.style.setProperty("--sun", f.toFixed(2));
  // Sol y luna recorren el cielo
  const dayX = (hour - 6) / 12, nightX = ((hour + 6) % 24) / 12;
  if (f > 0) { sun.style.opacity = 1; moon.style.opacity = 0; sun.setAttribute("cx", (40 + (W - 80) * dayX).toFixed(1)); sun.setAttribute("cy", (HEADROOM + 4 - 54 * Math.sin(Math.PI * dayX)).toFixed(1)); }
  else { sun.style.opacity = 0; moon.style.opacity = 0.9; moon.setAttribute("cx", (40 + (W - 80) * nightX).toFixed(1)); moon.setAttribute("cy", (HEADROOM + 4 - 46 * Math.sin(Math.PI * nightX)).toFixed(1)); }
  // Rayos de sol hacia los paneles
  const sx = +sun.getAttribute("cx"), sy = +sun.getAttribute("cy");
  for (const r of rays) {
    if (f <= 0.02) { r.c.style.opacity = 0; continue; }
    const u = (t * 0.7 + r.j / rays.length) % 1;
    const [tx, ty] = PANEL_CENTERS[r.p];
    const jx = Math.sin(r.j * 12.9) * 40, jy = Math.cos(r.j * 7.3) * 12;
    r.c.setAttribute("cx", (sx + (tx + jx - sx) * u).toFixed(1)); r.c.setAttribute("cy", (sy + (ty + jy - sy) * u).toFixed(1));
    r.c.style.opacity = (Math.sin(u * Math.PI) * Math.min(1, f * 2)).toFixed(2);
  }
  // Energía: paneles -> controlador; controlador <-> baterías
  solarDots.forEach((c, j) => { if (f <= 0.02) return (c.style.opacity = 0); const u = (t * 0.45 + j / solarDots.length) % 1; place(c, along(solarRoute, u), Math.min(1, Math.sin(u * Math.PI) * 2)); });
  const battIn = s.solar > s.need + 1 && batt < 0.999, battOut = s.fromBatt > 0.5 && s.powered && s.charging.length > 0;
  battDots.forEach((c, j) => { if (!battIn && !battOut) return (c.style.opacity = 0); let u = (t * 0.5 + j / battDots.length) % 1; if (battOut) u = 1 - u; place(c, along(battRoute, u), Math.min(1, Math.sin(u * Math.PI) * 2)); });
  // Power banks
  for (const b of banks) {
    b.el.style.setProperty("--c", colorOf(b.soc));
    const bob = Math.sin(t * 1.8 + b.phase) * 3 * b.a, sway = Math.cos(t * 1.2 + b.phase) * 1.5 * b.a;
    const shake = b.nudge > 0 ? Math.sin(t * 60) * 4 * b.nudge : 0;
    const lift = Math.sin(Math.PI * Math.min(1, Math.max(0, b.a))) * 18;
    // La power bank sale de frente por la compuerta y luego flota hacia la entrega.
    const out = Math.min(1, b.a * 4), go = Math.max(0, (b.a - 0.15) / 0.85);
    b.el.setAttribute("transform", translateAlong(P, [b.move[0] * go + sway, 8 * out + (b.move[1] - 8) * go, b.move[2] * go + bob + lift * go]));
    b.el.style.opacity = Math.min(1, b.a * 5).toFixed(2);
    b.el.style.pointerEvents = b.a > 0.1 ? "auto" : "none";
    // La compuerta se abre mientras la power bank está afuera o saliendo.
    const open = Math.min(1, b.a * 6);
    b.door.setAttribute("transform", translateAlong(P, [shake, 5 * open, 6 * open]));
    b.door.style.opacity = (1 - 0.75 * open).toFixed(2);
    b.door.style.setProperty("--c", b.a > 0.05 ? "#6b7385" : colorOf(b.soc));
    b.inner.style.setProperty("--c", colorOf(b.soc)); b.inner.style.opacity = b.a > 0.05 ? 0 : 1;
    const lit = Math.ceil(b.soc * 4 - 1e-6), isCharging = plugged(b) && b.a < 0.05 && b.soc < 0.999 && s.powered;
    const ledOn = (i) => i < lit && !(isCharging && i === lit - 1 && Math.sin(t * 7) < 0);
    b.leds.forEach((led, i) => led.classList.toggle("on", ledOn(i)));
    b.doorLeds.forEach((led, i) => led.classList.toggle("on", b.a < 0.05 && ledOn(i)));
    b.dots.forEach((c, j) => { if (!isCharging) return (c.style.opacity = 0); const u = (t * 0.5 + j / 3 + b.i * 0.07) % 1; place(c, along(cut ? b.inRoute : b.route, u), Math.min(1, Math.sin(u * Math.PI) * 2)); });
  }
  sortBodies();
  if (info && t < infoUntil) return say(typeof info === "function" ? info() : info);
  info = null;
  const ready = banks.filter((b) => plugged(b) && b.soc >= 0.999).length;
  const home = banks.filter((b) => !plugged(b)).length;
  const src = f > 0.02 ? "☀ sol " + fmt(s.solar) + " W" : "☾ noche: carga la batería";
  say(clock(hour) + " · " + src + " · batería " + fmt(batt * 100) + " % · cargando " + s.charging.length + " · listas " + ready + " · en casas " + home);
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  draw(step(dt));
  frame = visible ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const takeOver = () => { auto = false; clearTimeout(idle); idle = setTimeout(() => { auto = !still.matches; }, 45000); run(); };
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" }).observe(stage);
const bankInfo = (b) => () => "Power bank n.º " + (b.i + 1) + " · " + fmt(b.soc * 100) + " % · " + (plugged(b) ? (b.soc >= 0.999 ? "llena: clic en la compuerta para retirarla" : "cargando dentro del banco") : (b.soc < 0.15 ? "casi vacía: clic para devolverla" : "en una casa"));
svg.addEventListener("click", (event) => {
  const g = event.target.closest("[data-bank]");
  if (!g) return;
  takeOver();
  const b = banks[+g.dataset.bank];
  if (plugged(b)) {
    if (b.soc >= 0.999) { setTarget(b, 1); info = "Se abre la compuerta " + (b.i + 1) + " · la power bank sale llena y va para una casa"; }
    else { b.nudge = 0.35; info = "Power bank n.º " + (b.i + 1) + " todavía cargando: " + fmt(b.soc * 100) + " % · se retira cuando está llena"; }
  } else { setTarget(b, 0); info = "Devuelta: la power bank n.º " + (b.i + 1) + " entra por su compuerta y vuelve a cargar"; }
  infoUntil = t + 2.5;
});
svg.addEventListener("keydown", (event) => {
  const g = event.target.closest && event.target.closest("[data-bank]");
  if (!g || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault(); g.dispatchEvent(new MouseEvent("click", { bubbles: true }));
});
svg.addEventListener("pointerover", (event) => {
  const g = event.target.closest("[data-name]");
  if (!g) return;
  info = g.dataset.bank !== undefined ? bankInfo(banks[+g.dataset.bank]) : g.dataset.name + " · " + g.dataset.info; infoUntil = t + 3;
});
document.querySelectorAll("[data-act]").forEach((btn) => btn.addEventListener("click", () => {
  takeOver();
  const act = btn.dataset.act;
  if (act === "take") { const full = banks.filter((b) => plugged(b) && b.soc >= 0.999); full.forEach((b) => setTarget(b, 1)); info = full.length ? "Se retiraron " + full.length + " power banks llenas" : "Ninguna está llena todavía"; infoUntil = t + 2.5; }
  if (act === "return") { banks.forEach((b) => setTarget(b, 0)); info = "Todas las power banks vuelven al banco"; infoUntil = t + 2.5; }
  if (act === "cut") { cut = !cut; stage.classList.toggle("cut", cut); btn.textContent = cut ? "Cerrar el banco" : "🔍 Ver por dentro"; info = cut ? "Por dentro: 12 V del controlador → cargador USB ×6 → cable USB-A a USB-C → cada power bank" : null; infoUntil = t + 4; }
  if (act === "speed") { speed = speed === 1 ? 3 : speed === 3 ? 0.5 : 1; btn.textContent = "Tiempo ×" + String(speed).replace(".", ","); }
}));
if (still.matches) auto = false;
draw(step(0));
}
`;

const plate = k.plateHtml({
  fig: "Fig 1",
  title: "Estación solar Lumbre",
  hint: "Clic en una power bank",
  readout: "07:30 · ☀ sol",
  keys: [],
  caption:
    "Maqueta digital, no una estación real. Arriba, en un techo alto sobre postes, 4 paneles de 165 W reciben el sol. La energía baja por el poste al controlador, que la guarda en 2 baterías y la reparte al banco de carga: un gabinete cerrado donde cada power bank está conectada detrás de su compuerta. El color de cada compuerta va de rojo (vacía) a verde (llena). Con un clic en una compuerta llena, esta se abre y la power bank sale flotando hacia la zona de entrega para ir a una casa; cuando vuelve casi vacía, otro clic la mete de nuevo a cargar. De noche, las baterías siguen cargando el banco. La figura muestra 12 de las 22 power banks de la estación. Tiempo acelerado: 1 s ≈ 40 min.",
  body: `${CSS}<div class="iso-stage" data-fig="station" tabindex="0" role="group" aria-label="Estación solar Lumbre: maqueta interactiva">${svg}</div>${CONTROLS}`,
});

const file = theme === "light" ? "estacion-light.html" : "estacion.html";
const fig2 = powerbankFigure(k);
const html = k.pageHtml({ title: "Lumbre · maqueta de la estación y la power bank", theme, body: plate + fig2.plate, script: kitScript() + live + fig2.script, width: 780 }).replace('<html lang="en">', '<html lang="es">');
writeFileSync(join(HERE, file), html);
console.log("escribí", file, "·", PB_WH.toFixed(1), "Wh por power bank");
