// Graba el video de respaldo de la maqueta de Lumbre (90 s) con Edge sin ventana + CDP + ffmpeg.
// Uso: node grabar.mjs <ruta estacion.html> <salida.mp4> <carpeta de cuadros>
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [, , HTML, OUT, FRAMES] = process.argv;
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const W = 1280, H = 720, PORT = 9333;
fs.rmSync(FRAMES, { recursive: true, force: true });
fs.mkdirSync(FRAMES, { recursive: true });

const prof = path.join(FRAMES, "..", "perfil");
const edge = spawn(EDGE, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`,
  `--window-size=${W},${H}`, "--hide-scrollbars", "--mute-audio", "--no-first-run", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0;
const pending = new Map();
async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) { ws = new WebSocket(page.webSocketDebuggerUrl); break; }
    } catch {}
    await sleep(200);
  }
  await new Promise((r) => ws.addEventListener("open", r));
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  });
}
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;

// Centro de un elemento (en coordenadas de la ventana) por su data-name o por el texto del botón.
const center = (js) => evalJs(`(()=>{const e=${js}; if(!e) return null; e.scrollIntoView({block:'nearest'}); const r=e.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2};})()`);
const byName = (n) => `document.querySelector('[data-name="${n}"]')`;
const byBtn = (t) => `[...document.querySelectorAll('button')].find(b=>b.textContent.includes(${JSON.stringify(t)}))`;
let mouse = { x: W / 2, y: H / 2 };
async function moveTo(p, ms = 700) {
  if (!p) return;
  const steps = Math.max(1, Math.round(ms / 30));
  const a = { ...mouse };
  for (let i = 1; i <= steps; i++) {
    const t = i / steps, e = 1 - Math.pow(1 - t, 3);
    mouse = { x: a.x + (p.x - a.x) * e, y: a.y + (p.y - a.y) * e };
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: mouse.x, y: mouse.y });
    await sleep(30);
  }
}
async function click(p) {
  if (!p) return;
  await moveTo(p);
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: p.x, y: p.y, button: "left", clickCount: 1 });
  await sleep(60);
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: p.x, y: p.y, button: "left", clickCount: 1 });
}
async function scrollTo(y, ms = 1500) {
  await evalJs(`(async()=>{const a=scrollY,b=${y},t0=performance.now();while(true){const t=Math.min(1,(performance.now()-t0)/${ms});const e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;scrollTo(0,a+(b-a)*e);if(t>=1)break;await new Promise(r=>requestAnimationFrame(r));}})()`);
}

// Cursor visible (el modo sin ventana no lo dibuja).
const CURSOR = `(()=>{const c=document.createElement('div');c.id='rec-cursor';c.style.cssText='position:fixed;left:0;top:0;width:22px;height:22px;margin:-3px 0 0 -3px;z-index:99999;pointer-events:none;background:no-repeat url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%2722%27 height=%2722%27><path d=%27M3 2 L3 18 L7.5 14 L10.5 20.5 L13 19.5 L10 13 L16 13 Z%27 fill=%27white%27 stroke=%27black%27 stroke-width=%271.4%27/></svg>")';document.body.appendChild(c);addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'},true);})()`;

let recording = true;
const frames = [];
async function recordLoop() {
  const t0 = Date.now();
  while (recording) {
    const r = await send("Page.captureScreenshot", { format: "jpeg", quality: 85 });
    const f = path.join(FRAMES, `f${String(frames.length).padStart(5, "0")}.jpg`);
    fs.writeFileSync(f, Buffer.from(r.result.data, "base64"));
    frames.push({ f, t: (Date.now() - t0) / 1000 });
  }
}

await connect();
await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: "file:///" + HTML.replace(/\\/g, "/") });
await sleep(2500);
await evalJs(CURSOR);
// Encuadre: la estación arriba, centrada.
const top = await evalJs(`Math.max(0, document.querySelector('[data-fig="station"]').getBoundingClientRect().top + scrollY - 10)`);
await evalJs(`scrollTo(0, ${top})`);
await sleep(500);

// Cuál compuerta está llena (verde) y cuál vacía (roja), por el tono de su power bank.
const hues = await evalJs(`[...document.querySelectorAll('[data-inbank]')].map(e=>+(/hsl\\((\\d+)/.exec(e.getAttribute('style'))||[0,0])[1])`);
const full = hues.indexOf(Math.max(...hues)) + 1;
const empty = hues.indexOf(Math.min(...hues)) + 1;
console.log("tonos", hues.join(","), "llena", full, "vacia", empty);

const rec = recordLoop();
const T0 = Date.now();
const at = async (s) => { const d = s * 1000 - (Date.now() - T0); if (d > 0) await sleep(d); };

// 1. El sol carga la estación (0–10 s).
await at(10);
// 2. Recorrer las partes con el cursor (10–24 s).
await moveTo(await center(byName("Paneles solares")), 900); await at(13.5);
await moveTo(await center(byName("Controlador de carga")), 900); await at(17);
await moveTo(await center(byName("Baterías de la estación")), 900); await at(20.5);
await moveTo(await center(byName("Banco de carga")), 900); await at(24);
// 3. Retirar una power bank llena (24–32 s).
await click(await center(byName(`Compuerta ${full}`))); await at(32);
// 4. Intentar con una vacía: no abre (32–38 s).
await click(await center(byName(`Compuerta ${empty}`))); await at(38);
// 5. Ver por dentro (38–52 s).
await click(await center(byBtn("Ver por dentro"))); await at(42);
await moveTo(await center(byName("Cargador USB ×6 de 12 V")), 900); await at(47);
await moveTo(await center(byName("Cables USB-A a USB-C")), 900); await at(52);
await click(await center(byBtn("Ver por dentro"))); await at(53.5);
// 6. Bajar a la Fig 2: la power bank por dentro (53.5–88 s).
const top2 = await evalJs(`document.querySelector('[data-fig="pb"]').getBoundingClientRect().top + scrollY - 10`);
await scrollTo(top2, 1800); await at(57);
await moveTo(await center(byName("Módulo IP5389 USB-C PD 100 W")), 900); await at(61);
await click(await center(byBtn("Celular"))); await at(69);
await click(await center(byBtn("Computador"))); await at(77);
await click(await center(byBtn("Cargar en la estación"))); await at(86);
await moveTo({ x: W - 40, y: H - 40 }, 800); await at(89);

recording = false;
await rec;
edge.kill();

// Concatenar con la duración real de cada cuadro.
const list = frames.map((fr, i) => {
  const d = (frames[i + 1]?.t ?? fr.t + 0.05) - fr.t;
  return `file '${fr.f.replace(/\\/g, "/")}'\nduration ${d.toFixed(3)}`;
}).join("\n") + `\nfile '${frames.at(-1).f.replace(/\\/g, "/")}'\n`;
const listFile = path.join(FRAMES, "lista.txt");
fs.writeFileSync(listFile, list);
console.log("cuadros", frames.length, "fps medio", (frames.length / frames.at(-1).t).toFixed(1));
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", listFile,
  "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-movflags", "+faststart", OUT], { stdio: "inherit" });
console.log("listo", OUT);
process.exit(0);
