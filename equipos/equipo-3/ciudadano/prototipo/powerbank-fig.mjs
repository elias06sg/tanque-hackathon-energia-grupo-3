// Figura 2: la power bank Lumbre por dentro y cómo se conecta a celulares, computadores, bombillos y a la estación.
// Se construye con el kit de anatomy (https://github.com/wheresryan22/anatomy, licencia MIT).
// 1 unidad ≈ 1 mm.

export function powerbankFigure(k) {
  // ---------- Modelo (ver costeo.md) ----------
  const WH = 8 * 3.7 * 2.55; // 8 celdas 18650 de 2.550 mAh en 2S4P: 7,4 V × 10,2 Ah ≈ 75,5 Wh
  const USABLE = 0.85; // energía que llega al aparato después de pérdidas (supuesto)
  const DEVICES = {
    phone: { label: "📱 Celular", volts: 9, amps: 2, plug: "USB-C a USB-C (o a Lightning en iPhone)", use: (wh) => "≈ " + Math.floor(wh / 15) + " cargas de celular" },
    laptop: { label: "💻 Computador", volts: 20, amps: 3.25, plug: "USB-C a USB-C de 100 W (portátiles que cargan por USB-C)", use: (wh) => "≈ " + (wh / 65).toFixed(1).replace(".", ",") + " h a 65 W" },
    bulb: { label: "💡 Bombillo", volts: 5, amps: 1, plug: "adaptador USB-C a USB-A + bombillo LED USB", use: (wh) => "≈ " + Math.floor(wh / 5) + " h de luz" },
    station: { label: "☀ Cargar en la estación", volts: 5, amps: 2.1, plug: "cable USB-A a USB-C desde el cargador USB ×6 de la estación", use: () => "" },
  };

  const WIDTH = 640;
  const HEIGHT = 470;
  const CASE = { x: -75, y: -75, w: 150, d: 150, r: 10 };
  const WALL = 3;
  const WALL_H = 26;
  const CUT_H = 8;
  const CELL_R = 9;
  const CELL_Z = 4 + CELL_R; // centro de las celdas, sobre los soportes
  const CELL_Y0 = -70;
  const CELL_Y1 = -5;
  const CELL_XS = Array.from({ length: 8 }, (_, i) => -63 + i * 18);
  const BMS = { x: -64, y: 22, w: 42, d: 26, r: 1.2 };
  const PD = { x: 10, y: 22, w: 58, d: 44, r: 1.2 };
  const BOARD_Z = 5;
  const BOARD_H = 1.6;
  const PORT = { x: 64, y: 38, w: 14, d: 13, r: 2 }; // USB-C que atraviesa la pared derecha
  const PORT_Z = BOARD_Z + BOARD_H;
  const PORT_TIP = [CASE.x + CASE.w + 3, PORT.y + PORT.d / 2, PORT_Z + 3];
  const LID_Z = WALL_H;

  const P = k.fitProjection(
    [...k.boxCorners(CASE, -4, LID_Z + 60), ...k.boxCorners({ x: 140, y: -80, w: 122, d: 130 }, 0, 70)],
    WIDTH,
    HEIGHT,
    { pad: 20, azimuth: 36 },
  );
  const at = (p) => k.iso(p, P);
  const S = (paths, style) => k.solidSvg(paths, style);
  const L = (d, style) => k.lineSvg(d, style);
  const path = (points) => "M" + points.map((p) => at(p).map((v) => v.toFixed(1)).join(" ")).join(" L");
  const wire = (route, color, size = 0.9) => `<g class="wire" style="--w:${color}">${k.wireSvg(at(route[0]), at(route[route.length - 1]), { via: route.slice(1, -1).map(at), tone: "mid", size })}</g>`;
  const part = (id, name, info, color, inner, extra = "") => `<g data-part="${id}" data-name="${name}" data-info="${info}" data-c style="--c:${color}"${extra}>${inner}</g>`;

  // Cilindro acostado a lo largo de y (las celdas van acostadas).
  function hullOf(pts) {
    const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], hi = [];
    for (const q of p) { while (lo.length > 1 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of p.reverse()) { while (hi.length > 1 && cross(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
    return [...lo.slice(0, -1), ...hi.slice(0, -1)];
  }
  const d2 = (pts) => "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L") + "Z";
  function hcyl(x, y0, y1, zc, r, nub) {
    const ring = (y) => Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2; return at([x + r * Math.cos(a), y, zc + r * Math.sin(a)]); });
    const body = d2(hullOf([...ring(y0), ...ring(y1)]));
    const cap = d2(ring(y1));
    let out = `<g class="iso-solid"><path class="iso-fill cellbody" d="${body}"/><path class="iso-line iso-edge" data-tone="hi" d="${body}"/>`;
    out += `<path class="iso-line" data-tone="faint" d="${path([[x, y0 + 4, zc + r], [x, y1 - 4, zc + r]])}"/>`;
    out += `<path class="iso-top" d="${cap}"/><path class="iso-line" data-tone="lo" d="${cap}"/>`;
    if (nub) out += `<path class="iso-shade" data-shade="3" d="${d2(Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return at([x + 3.5 * Math.cos(a), y1 + 0.6, zc + 3.5 * Math.sin(a)]); }))}"/>`;
    return out + `</g>`;
  }

  // ---------- Carcasa ----------
  function caseBack() {
    let out = `<path class="iso-halo" d="${k.haloOf(CASE, -4, 4, P)}"/>`;
    out += S(k.slabOf(CASE, -4, 4, P, 8, 1), { tone: "mid" });
    out += S(k.slabOf({ x: CASE.x, y: CASE.y, w: WALL, d: CASE.d, r: 1 }, 0, WALL_H, P, 2), { tone: "mid" });
    out += S(k.slabOf({ x: CASE.x, y: CASE.y, w: CASE.w, d: WALL, r: 1 }, 0, WALL_H, P, 2), { tone: "mid" });
    return out;
  }
  function nearWalls() {
    let out = S(k.slabOf({ x: CASE.x, y: CASE.y + CASE.d - WALL, w: CASE.w, d: WALL, r: 1 }, 0, CUT_H, P, 2), { tone: "mid" });
    out += S(k.slabOf({ x: CASE.x + CASE.w - WALL, y: CASE.y, w: WALL, d: CASE.d - WALL, r: 1 }, 0, CUT_H, P, 2), { tone: "mid" });
    out += k.faceTextSvg(k.sideMatrix([CASE.x + 8, CASE.y + CASE.d], CUT_H - 2, P, "left"), "LUMBRE · 75 Wh · 2S4P", { size: 4.5, tone: "lo" });
    return out;
  }
  function lid() {
    const plan = k.insetPlan(CASE, 0.5);
    let out = S(k.slabOf(plan, LID_Z, 3, P, 8, 1), { tone: "mid" });
    out += k.faceTextSvg(k.topMatrix([-50, 10], LID_Z + 3, P, "x"), "LUMBRE", { size: 16, tone: "lo" });
    out += [-18, -6, 6, 18].map((dx) => { const [cx, cy] = at([dx, 40, LID_Z + 3]); return `<circle class="pled lidled" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.6"/>`; }).join("");
    return out;
  }

  // ---------- Celdas y cintas ----------
  function holders() {
    return [{ x: -73, y: -71, w: 72, d: 67, r: 2 }, { x: 1, y: -71, w: 72, d: 67, r: 2 }].map((pl) => S(k.slabOf(pl, 0, 4, P, 2), { tone: "lo" })).join("");
  }
  const strip = (x0, x1, y) => S(k.slabOf({ x: x0, y, w: x1 - x0, d: 1, r: 0.3 }, CELL_Z - 7, 14, P, 1), { tone: "mid", crease: "none" });

  // ---------- Electrónica ----------
  function board(plan, label) {
    let out = "";
    for (const [x, y] of k.corners(plan, 2.4)) out += S(k.cylinder(x, y, 1.4, 0, BOARD_Z, P, 12), { tone: "lo" });
    out += S(k.slabOf(plan, BOARD_Z, BOARD_H, P, 2, 0.4), { tone: "mid" });
    out += k.faceTextSvg(k.topMatrix([plan.x + 3, plan.y + plan.d - 3], BOARD_Z + BOARD_H, P, "x"), label, { size: 3.6, tone: "lo" });
    return out;
  }
  function bms() {
    const top = BOARD_Z + BOARD_H;
    let out = board(BMS, "BMS 2S 20 A");
    out += S(k.slabOf({ x: BMS.x + 6, y: BMS.y + 4, w: 8, d: 7, r: 0.4 }, top, 1.4, P, 1), { tone: "hi", crease: "lo" });
    out += S(k.slabOf({ x: BMS.x + 18, y: BMS.y + 4, w: 8, d: 7, r: 0.4 }, top, 1.4, P, 1), { tone: "hi", crease: "lo" });
    for (const [x, y] of [[BMS.x + 4, BMS.y + 18], [BMS.x + 10, BMS.y + 18], [BMS.x + 16, BMS.y + 18], [BMS.x + 34, BMS.y + 6], [BMS.x + 34, BMS.y + 14]]) out += S(k.cylinder(x, y, 1.6, top, 0.6, P, 12), { tone: "hi", crease: "none" });
    return out;
  }
  function pd() {
    const top = BOARD_Z + BOARD_H;
    let out = board(PD, "IP5389 · USB-C PD 100 W");
    out += S(k.slabOf({ x: PD.x + 8, y: PD.y + 6, w: 9, d: 9, r: 0.4 }, top, 1.2, P, 1), { tone: "lo", crease: "none" });
    out += S(k.cylinder(PD.x + 30, PD.y + 12, 6, top, 5, P, 24), { tone: "mid" });
    out += L(k.ring(PD.x + 30, PD.y + 12, 3, top + 5, P, 16), { tone: "lo" });
    out += S(k.cylinder(PD.x + 44, PD.y + 10, 3, top, 6, P, 16), { tone: "mid" });
    // Pantalla de potencia del módulo
    out += S(k.slabOf({ x: PD.x + 6, y: PD.y + 22, w: 20, d: 12, r: 0.6 }, top, 2, P, 1), { tone: "lo" });
    out += `<text class="pd-display" transform="${k.topMatrix([PD.x + 8, PD.y + 31], top + 2, P, "x")}" font-size="7">75%</text>`;
    return out;
  }
  function port() {
    let out = S(k.slabOf(PORT, PORT_Z, 6, P, 4, 0.3), { tone: "hi" });
    out += L(k.planOutline(k.insetPlan(PORT, 1.6), PORT_Z + 6, P, 4), { tone: "lo" });
    return out;
  }

  // Rutas internas (de las celdas al puerto)
  const B_MINUS = [[-70, CELL_Y0 - 1, CELL_Z], [-72, CELL_Y0 - 1, CELL_Z + 6], [-70, BMS.y + 4, CELL_Z + 6], [BMS.x + 4, BMS.y + 18, BOARD_Z + BOARD_H]];
  const B_MID = [[-20, CELL_Y1 + 1, CELL_Z + 5], [BMS.x + 10, BMS.y + 18, BOARD_Z + BOARD_H]];
  const B_PLUS = [[70, CELL_Y0 - 1, CELL_Z], [72 - WALL - 2, CELL_Y0 - 1, CELL_Z + 6], [72 - WALL - 2, 10, CELL_Z + 6], [BMS.x + 16, BMS.y + 18, BOARD_Z + BOARD_H]];
  const P_OUT = [[BMS.x + 34, BMS.y + 6, BOARD_Z + BOARD_H], [0, BMS.y + 6, 12], [PD.x + 3, PD.y + 6, BOARD_Z + BOARD_H]];
  const N_OUT = [[BMS.x + 34, BMS.y + 14, BOARD_Z + BOARD_H], [0, BMS.y + 14, 12], [PD.x + 3, PD.y + 14, BOARD_Z + BOARD_H]];
  const TRACE = [[PD.x + 12, PD.y + 10, BOARD_Z + BOARD_H], [PD.x + 40, PD.y + 22, BOARD_Z + BOARD_H], [PORT.x, PORT.y + PORT.d / 2, PORT_Z + 3]];
  const INNER = [[0, CELL_Y1 + 1, CELL_Z + 5], ...B_MID.slice(1), ...P_OUT, ...TRACE, PORT_TIP];

  // ---------- Aparatos (a la derecha, frente al puerto USB-C) ----------
  const devices = {};
  const cableTo = (end, via) => [PORT_TIP, [PORT_TIP[0] + 8, PORT_TIP[1], 4], ...via, end];
  {
    const ph = { x: 150, y: 0, w: 80, d: 40, r: 6 };
    const route = cableTo([ph.x, ph.y + 20, 4], [[112, 32, 2]]);
    devices.phone = {
      route,
      svg:
        wire(route, "#e8edf5", 1.2) +
        S(k.slabOf(ph, 0, 8, P, 6, 1), { tone: "hi" }) +
        `<path class="screen" d="${k.slabOf(k.insetPlan(ph, 3.5), 8, 0.4, P, 4).top}"/>`,
    };
  }
  {
    const base = { x: 160, y: -78, w: 96, d: 68, r: 3 };
    const route = cableTo([base.x, base.y + 52, 3], [[118, 20, 2]]);
    let kb = "";
    for (let r = 0; r < 4; r++) kb += k.lineOnTop([base.x + 8, base.y + 12 + r * 8], [base.x + base.w - 8, base.y + 12 + r * 8], 5, P);
    devices.laptop = {
      route,
      svg:
        wire(route, "#e8edf5", 1.2) +
        S(k.slabOf({ x: base.x, y: base.y, w: base.w, d: 3, r: 1 }, 5, 62, P, 2), { tone: "hi" }) +
        `<path class="screen" d="${path([[base.x + 4, base.y + 3.05, 10], [base.x + base.w - 4, base.y + 3.05, 10], [base.x + base.w - 4, base.y + 3.05, 63], [base.x + 4, base.y + 3.05, 63]])}Z"/>` +
        S(k.slabOf(base, 0, 5, P, 2, 0.8), { tone: "hi" }) +
        L(kb, { tone: "lo" }) +
        L(k.planOutline({ x: base.x + 36, y: base.y + 46, w: 24, d: 14, r: 2 }, 5, P, 2), { tone: "lo" }),
    };
  }
  {
    const route = cableTo([150, 18, 4], [[112, 32, 2]]);
    devices.bulb = {
      route,
      svg:
        wire(route, "#e8edf5", 1.2) +
        S(k.slabOf({ x: 150, y: 12, w: 16, d: 12, r: 1 }, 0, 8, P, 1), { tone: "mid" }) +
        S(k.slabOf({ x: 166, y: 14, w: 10, d: 8, r: 0.6 }, 2, 4, P, 1), { tone: "lo" }) +
        S(k.cylinder(186, 18, 7, 0, 10, P, 20), { tone: "mid" }) +
        `<g class="glass">${S(k.cylinder(186, 18, 12, 10, 20, P, 28, 6), { tone: "hi" })}</g>`,
    };
  }
  {
    const box = { x: 152, y: -16, w: 64, d: 52, r: 3 };
    const route = cableTo([box.x, box.y + 34, 10], [[112, 32, 6]]);
    let ports = "";
    for (let i = 0; i < 6; i++) ports += L(k.segment([box.x, box.y + 8 + i * 7, 6], [box.x, box.y + 8 + i * 7, 14], P), { tone: "lo" });
    devices.station = {
      route: [...route].reverse(),
      svg:
        wire(route, "#e8edf5", 1.2) +
        S(k.slabOf(box, 0, 26, P, 2, 1), { tone: "hi" }) +
        ports +
        k.faceTextSvg(k.topMatrix([box.x + 6, box.y + 30], 26, P, "x"), "USB ×6 · 12 V", { size: 6, tone: "lo" }),
    };
  }
  const DEV_INFO = {
    phone: ["Celular", "Se conecta con cable USB-C a USB-C (o USB-C a Lightning). Carga rápida PD hasta ≈ 18–20 W, según el celular", "#ff6fb5"],
    laptop: ["Computador portátil", "Se conecta con cable USB-C a USB-C de 100 W. El módulo IP5389 negocia 20 V × 3,25 A = 65 W. Solo portátiles que cargan por USB-C", "#4de1c1"],
    bulb: ["Bombillo LED USB", "Adaptador USB-C a USB-A + bombillo USB de 5 V · ≈ 5 W", "#ffd23f"],
    station: ["Cargador USB ×6 de la estación", "Sale de la batería de 12 V de la estación y da 5 V por USB-A · cable USB-A a USB-C hasta la power bank · $89.900 (Homecenter)", "#c77dff"],
  };
  const devSvg = Object.entries(devices).map(([id, d]) => `<g data-part="dev-${id}" data-name="${DEV_INFO[id][0]}" data-info="${DEV_INFO[id][1]}" data-c data-dev="${id}" style="--c:${DEV_INFO[id][2]};opacity:0">${d.svg}</g>`).join("");

  const cells = CELL_XS.map((x, i) => {
    const groupA = i < 4;
    return part(`cell-${i}`, `Celda 18650 n.º ${i + 1}`, `3,7 V · 2.550 mAh · grupo ${groupA ? "A" : "B"} (4 en paralelo) · EVE · $32.785 (Vistronica)`, "#2ee66b", hcyl(x, CELL_Y0, CELL_Y1, CELL_Z, CELL_R, groupA), " data-cell");
  }).join("");

  const body = [
    part("case", "Carcasa", "Caja cuadrada de 15 × 15 cm impresa en 3D · ≈ $20.000 (supuesto)", "#9aa7bd", caseBack()),
    part("holders", "Soportes porta baterías", "2 soportes 18650 x4 · $9.900 c/u (Electronilab)", "#ffb020", holders()),
    part("strips-back", "Cintas de níquel (atrás)", "Grupo A: polo negativo (−) del paquete · Grupo B: polo positivo (+) del paquete", "#e8edf5", strip(-72, -1, CELL_Y0 - 1.5) + strip(1, 72, CELL_Y0 - 1.5)),
    cells,
    part("strip-mid", "Cinta de níquel (adelante)", "Une el + del grupo A con el − del grupo B: así quedan 2 grupos en serie (2S) = 7,4 V", "#e8edf5", strip(-72, 72, CELL_Y1 + 0.5)),
    part("bms", "Módulo BMS 2S 20 A", "Protege las celdas: sobrecarga, descarga profunda, cortos; balancea los 2 grupos por el cable amarillo · $8.500 (Electronilab)", "#c77dff", bms()),
    part("pd", "Módulo IP5389 USB-C PD 100 W", "Carga y descarga por el mismo USB-C: recibe 5 V de la estación y entrega 5, 9, 12, 15 o 20 V según el aparato · ≈ $42.997 (AliExpress, importado)", "#4da3ff", pd()),
    `<g data-part="wires" data-name="Cables internos" data-info="Rojo: + · Azul: − · Amarillo: punto medio para balancear (BM)">${wire(B_MINUS, "#5aa9ff")}${wire(B_MID, "#ffd23f")}${wire(B_PLUS, "#ff5a5a")}${wire(P_OUT, "#ff5a5a")}${wire(N_OUT, "#5aa9ff")}</g>`,
    `<path data-route="inner" d="${path(INNER)}" style="fill:none;stroke:none"/>`,
    part("walls", "Carcasa (paredes cortadas)", "La maqueta corta las paredes para ver por dentro", "#9aa7bd", nearWalls()),
    part("port", "Puerto USB-C", "Uno solo para todo: entra la carga de la estación y sale la energía al celular, al computador o al bombillo", "#ffd23f", port()),
    devSvg,
    Object.entries(devices).map(([id, d]) => `<path data-route="dev-${id}" d="${path(d.route)}" style="fill:none;stroke:none"/>`).join(""),
    part("lid", "Tapa", "Tapa con 4 LEDs de carga · clic en «Tapa» para ponerla o quitarla", "#9aa7bd", lid(), " data-lid"),
    `<g data-particles></g>`,
  ];

  const svg = k.figureSvg({
    width: WIDTH,
    height: HEIGHT,
    label:
      "La power bank Lumbre abierta: ocho celdas 18650 acostadas en dos grupos de cuatro en paralelo, unidos en serie (2S4P, 7,4 V, 75 Wh); un módulo BMS 2S; un módulo IP5389 USB-C PD de 100 W y un puerto USB-C en la pared. A la derecha se conecta un celular, un computador portátil, un bombillo USB o el cargador USB de la estación.",
    body,
  });

  const CSS = `
<style>
.iso [data-fig="pb"] .cellbody{fill:color-mix(in srgb,var(--c) 70%,#0b3)}
.iso [data-fig="pb"] [data-cell] .iso-top{fill:color-mix(in srgb,var(--c) 60%,#fff)}
.iso [data-fig="pb"] .screen{fill:#0d1626}
.iso [data-fig="pb"] [data-dev].on .screen{fill:#2b6cff}
.iso [data-fig="pb"] [data-dev="bulb"].on .glass{filter:drop-shadow(0 0 10px #ffd23f) brightness(1.4)}
.iso [data-fig="pb"] .pd-display{fill:#ff4d4d;font-family:var(--anatomy-mono);font-weight:700}
.iso [data-fig="pb"] [data-dev]{transition:opacity .5s}
.lb-dev button[aria-pressed="true"]{background:color-mix(in srgb,var(--b) 50%,transparent)}
</style>`;

  const CONTROLS = `
<div class="lb-controls lb-dev">
  <button type="button" data-dev-btn="phone" style="--b:#ff6fb5" aria-pressed="true">📱 Celular</button>
  <button type="button" data-dev-btn="laptop" style="--b:#4de1c1" aria-pressed="false">💻 Computador</button>
  <button type="button" data-dev-btn="bulb" style="--b:#ffd23f" aria-pressed="false">💡 Bombillo</button>
  <button type="button" data-dev-btn="station" style="--b:#c77dff" aria-pressed="false">☀ Cargar en la estación</button>
  <button type="button" data-lid-btn style="--b:#9aa7bd">Tapa</button>
</div>
<div class="lb-legend">
  <span><i style="--c:#2ee66b"></i>Celdas (2S4P)</span><span><i style="--c:#e8edf5"></i>Cintas de níquel</span><span><i style="--c:#c77dff"></i>BMS 2S</span><span><i style="--c:#4da3ff"></i>Módulo USB-C PD</span><span><i style="--c:#ffd23f"></i>Puerto USB-C</span><span><i style="--c:#ff5a5a"></i>+</span><span><i style="--c:#5aa9ff"></i>−</span><span><i style="--c:#ffe14d"></i>Energía</span>
</div>`;

  const plate = k.plateHtml({
    fig: "Fig 2",
    title: "Power bank Lumbre por dentro",
    hint: "Elija qué conectar",
    readout: "Celular",
    keys: [],
    caption:
      "Maqueta digital, no un equipo físico. Adentro: 8 celdas 18650 acostadas en dos grupos de 4 en paralelo (A y B), unidos en serie con la cinta de adelante (2S4P: 7,4 V, ≈ 75 Wh). El BMS 2S protege y balancea los dos grupos. El módulo IP5389 sube o baja el voltaje y maneja un solo puerto USB-C en los dos sentidos: entra la carga de la estación (5 V por un cable USB-A a USB-C) y sale hacia el aparato con el voltaje que este pida (celular 9 V, computador 20 V, bombillo 5 V con adaptador). Tiempo acelerado.",
    body: `${CSS}<div class="iso-stage" data-fig="pb" tabindex="0" role="group" aria-label="Power bank Lumbre por dentro: maqueta interactiva">${svg}</div>${CONTROLS}`,
  });

  const script = `
{
const WH = ${WH}, USABLE = ${USABLE};
const P = ${JSON.stringify(P)};
const DEV = ${JSON.stringify(Object.fromEntries(Object.entries(DEVICES).map(([id, d]) => [id, { volts: d.volts, amps: d.amps, plug: d.plug }])))};
const stage = document.querySelector('[data-fig="pb"]');
const fig = stage.closest("figure");
const svg = stage.querySelector("svg");
const readout = fig.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const NS = "http://www.w3.org/2000/svg";
const layer = svg.querySelector("[data-particles]");
const inner = svg.querySelector('[data-route="inner"]');
const lidEl = svg.querySelector("[data-lid]");
const lidLeds = [...lidEl.querySelectorAll(".lidled")];
const display = svg.querySelector(".pd-display");
const cellsEl = [...svg.querySelectorAll("[data-cell]")];
const devs = Object.fromEntries([...svg.querySelectorAll("[data-dev]")].map((el) => [el.dataset.dev, { el, route: svg.querySelector('[data-route="dev-' + el.dataset.dev + '"]'), a: 0 }]));
const btns = [...fig.querySelectorAll("[data-dev-btn]")];
const dots = Array.from({ length: 14 }, () => { const c = document.createElementNS(NS, "circle"); c.setAttribute("r", "1.8"); c.style.opacity = 0; layer.appendChild(c); return c; });
const USE = { phone: (wh) => "≈ " + Math.floor(wh / 15) + " cargas de celular", laptop: (wh) => "≈ " + (wh / 65).toFixed(1).replace(".", ",") + " h a 65 W", bulb: (wh) => "≈ " + Math.floor(wh / 5) + " h de luz" };
let dev = "phone", soc = 0.9, t = 0, last = 0, frame = 0, visible = false, lidOpen = 1, lidA = 1, lidV = 0, auto = true, idle = 0, info = null, infoUntil = 0, tour = 0;
const fmt = (n, d = 0) => n.toLocaleString("es-CO", { maximumFractionDigits: d });
const say = (text) => { if (readout.textContent !== text) readout.textContent = text; };
const colorOf = (s) => "hsl(" + (4 + 126 * s).toFixed(0) + " 85% 55%)";
function pick(id) { dev = id; btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.devBtn === id))); }
function step(dt) {
  t += dt;
  const d = DEV[dev], w = d.volts * d.amps;
  const hours = dt * (dev === "laptop" ? 0.12 : 0.5);
  if (devs[dev].a > 0.9) {
    if (dev === "station") soc = Math.min(1, soc + (w * 0.85 * hours) / WH);
    else soc = Math.max(0.05, soc - (w / USABLE) * hours / WH);
  }
  for (const [id, x] of Object.entries(devs)) x.a += ((id === dev ? 1 : 0) - x.a) * Math.min(1, dt * 5);
  lidV += ((lidOpen ? 1 : 0) - lidA) * 80 * dt - lidV * 2 * Math.sqrt(80) * 0.8 * dt; lidA += lidV * dt;
  if (auto) { tour += dt; const order = ["phone", "laptop", "bulb", "station"]; const next = order[Math.floor(tour / 6) % 4]; if (next !== dev) pick(next); if (soc < 0.12 && dev !== "station") pick("station"); }
}
function draw() {
  const d = DEV[dev], w = d.volts * d.amps;
  for (const el of cellsEl) el.style.setProperty("--c", colorOf(soc));
  display.textContent = Math.round(soc * 100) + "%";
  const lit = Math.ceil(soc * 4 - 1e-6);
  lidLeds.forEach((l, i) => l.classList.toggle("on", i < lit));
  lidEl.setAttribute("transform", translateAlong(P, [0, 0, lidA * 48 + Math.sin(t * 1.6) * 3 * lidA]));
  lidEl.style.opacity = (1 - 0.6 * lidA).toFixed(2);
  for (const [id, x] of Object.entries(devs)) {
    x.el.style.opacity = x.a.toFixed(2);
    x.el.setAttribute("transform", translateAlong(P, [0, 0, (1 - x.a) * 30]));
    x.el.classList.toggle("on", id === dev && x.a > 0.9 && (id === "station" ? soc < 0.999 : soc > 0.051));
  }
  const flowing = devs[dev].a > 0.9 && (dev === "station" ? soc < 0.999 : soc > 0.051);
  const charge = dev === "station";
  dots.forEach((c, j) => {
    if (!flowing) return (c.style.opacity = 0);
    const insidePart = j < 7;
    const el = insidePart ? inner : devs[dev].route;
    let u = (t * 0.5 + (j % 7) / 7) % 1;
    if (charge) u = 1 - u;
    const pt = el.getPointAtLength(u * el.getTotalLength());
    c.setAttribute("cx", pt.x.toFixed(1)); c.setAttribute("cy", pt.y.toFixed(1));
    c.style.opacity = Math.min(1, Math.sin(u * Math.PI) * 2).toFixed(2);
  });
  if (info && t < infoUntil) return say(info);
  info = null;
  const wh = soc * WH * USABLE;
  const power = d.volts + " V × " + fmt(d.amps, 2) + " A ≈ " + fmt(w, 1) + " W";
  if (charge) say("Estación → power bank · " + power + " · " + d.plug + " · " + fmt(soc * 100) + " %" + (soc >= 0.999 ? " · llena" : " · se llena en ≈ " + fmt((1 - soc) * WH / (w * 0.85), 1) + " h"));
  else say((dev === "phone" ? "Celular" : dev === "laptop" ? "Computador" : "Bombillo") + " · " + power + " · " + d.plug + " · " + fmt(soc * 100) + " % · " + (soc <= 0.051 ? "descargada: llevarla a la estación" : USE[dev](wh)));
}
function tick(now) { const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now; step(dt); draw(); frame = visible ? requestAnimationFrame(tick) : 0; }
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const takeOver = () => { auto = false; clearTimeout(idle); idle = setTimeout(() => { auto = !still.matches; tour = 0; }, 45000); run(); };
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" }).observe(stage);
btns.forEach((b) => b.addEventListener("click", () => { takeOver(); pick(b.dataset.devBtn); }));
fig.querySelector("[data-lid-btn]").addEventListener("click", () => { takeOver(); lidOpen = lidOpen ? 0 : 1; });
svg.addEventListener("pointerover", (event) => { const g = event.target.closest("[data-name]"); if (!g) return; info = g.dataset.name + " · " + g.dataset.info; infoUntil = t + 3; });
if (still.matches) auto = false;
step(0); draw();
}
`;
  return { plate, script };
}
