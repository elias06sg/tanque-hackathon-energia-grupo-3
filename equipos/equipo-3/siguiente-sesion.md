# Para la siguiente sesión de Claude Code · Equipo 3

Resumen del estado al 3 dic 2026, 2:45 p. m.

- **Entrega:** se congela el **jueves 3 dic 2026 a las 4:00 p. m.**, en el repo oficial `Diegojbt/tanque-hackathon-energia`, carpeta `equipos/equipo-3/`.
- **Penalidad:** si se entrega tarde, se pierde el 10 % de la nota.
- **Plan B:** si Git falla dos veces, comprimir `equipo-3` en un `.zip` y entregárselo a Samuel antes de las 4:00 p. m.

**Productos:**

- **Ciudadano (B2C): Lumbre.** Estaciones solares comunitarias en Arusí (Nuquí, Chocó) para 20 hogares. Los hogares cambian power banks cargadas por $2.000 cada vez. Es sin ánimo de lucro y tiene un custodio, un líder comunitario.
- **Empresa (B2B): Factor Uno.** Elimina el cobro por energía reactiva en plantas del Valle. Desde el año 2 dona a Lumbre el 5 % de sus utilidades.

**Reglas que no se rompen:**

- Todo dato lleva fuente.
- Nadie inventa una entrevista.
- Solo nombres de pila, sin apellidos, correos ni celulares.
- No presentar Lumbre como adaptación de otro modelo.

---

## Lo que ya está hecho

### Ciudadano · Lumbre (`ciudadano/`)

- [x] `idea.md`: los 9 puntos. El punto 5 tiene la entrevista con Luisa.
- [x] `evidencia.md`: la entrevista con Luisa (3 dic, 12:30 a 1:00 p. m., con Daniel) y las 8 respuestas que ella validó.
- [x] `costeo.md`: estación de $15.030.633 (≈ $752.000 por hogar); operación mensual de $1.200.000 de ingresos contra $804.200 de gastos.
- [x] `prototipo.md` y `prototipo/estacion.html`: maqueta digital interactiva hecha con anatomy.
  - Fig 1 muestra la estación.
  - Fig 2 muestra la power bank por dentro.
  - Se regenera con `node build.mjs` dentro de `prototipo/`.
- [x] `lumbre-completo.md`: todo Lumbre en un solo documento, que sirve de base para el pitch.

### Pitch conjunto en Remotion (`pitch-remotion/`)

- [x] 22 escenas animadas, 7 minutos, sin voz. Usan el estilo de Factor Uno: fuente Satoshi, color lima y fondos negro y hueso.
  - Factor Uno va de 0:30 a 3:30.
  - El puente entre las dos empresas va de 3:30 a 3:46.
  - Lumbre va de 3:46 a 6:40.
- [x] `guion.md`: lo que dice cada uno de los 3 oradores en cada escena.
- **Para verlo:** correr `npm install` y luego `npx remotion studio` dentro de `pitch-remotion/`, y abrir la composición **Pitch**.
- **Código:**
  - las escenas están en `src/escenas/` (`Apertura.tsx`, `FactorUno.tsx`, `Lumbre.tsx`);
  - el orden y la duración de cada una, en `src/Pitch.tsx`;
  - los componentes, en `src/ui.tsx`;
  - los colores y la fuente, en `src/theme.ts`.

### Empresa · Factor Uno (lo subieron los compañeros, está en el remoto)

- [x] `empresa/pitch.html`, `idea.md`, `evidencia.md` (entrevista y tres cotizaciones), `costeo.md` y `prototipo/` (Next.js y Supabase).

---

## Lo que falta (en orden)

### 1. Video de respaldo de la maqueta de Lumbre (90 s)

Lo pide la regla de entrega. Está casi listo.

- **Script:** `ciudadano/prototipo/grabar-video.mjs` (sin probar del todo).
  - Abre `estacion.html` en Edge sin ventana y hace el recorrido completo.
  - Graba cuadros con CDP y los une con ffmpeg.
  - Uso: `node grabar-video.mjs "<ruta>/estacion.html" "<ruta>/video-respaldo.mp4" "<carpeta temporal de cuadros>"`.
- **Recorrido:**
  1. el sol cargando la estación;
  2. el cursor pasa por los paneles, el controlador, las baterías y el banco;
  3. abrir una compuerta llena;
  4. intentar abrir una vacía, que no abre;
  5. «Ver por dentro»;
  6. bajar a la Fig 2 y pulsar Celular, Computador y Cargar en la estación.
- **Problema:** en la primera prueba se pasó de 4 minutos y no terminó. Sacó 152 cuadros, así que la captura de pantalla fue lenta. Arreglos posibles:
  - capturar a 960×540;
  - usar `Page.startScreencast` en vez de `captureScreenshot`;
  - o grabar la pantalla a mano con OBS o con la barra de juegos de Windows (Win + Alt + R), siguiendo los 6 pasos de arriba.
- **Al terminar:**
  - guardar el video como `ciudadano/prototipo/video-respaldo.mp4`;
  - en `ciudadano/prototipo.md`, cambiar «(por grabar)» por el enlace al video.

### 2. Pitch del ciudadano (`ciudadano/pitch.pdf` o `pitch.html`)

La regla pide uno por producto, y no existe todavía.

- **Opción rápida, recomendada:** un `ciudadano/pitch.html` de una sola página.
  - Que siga el estilo de `empresa/pitch.html`.
  - El contenido sale de `ciudadano/lumbre-completo.md`: problema, entrevista, solución, prototipo, dinero, costeo, escala y pendientes.
- **Opción video:** renderizar el pitch de Remotion.
  - En 1080p tarda demasiado (12.600 cuadros con desenfoque).
  - Para 720p: `npx remotion render Pitch out/pitch.mp4 --scale=0.6667`.
  - Para sacar solo la parte de Lumbre, renderizar los cuadros 6780–12600 con `--frames=6780-12599`.

### 3. Video de respaldo de Factor Uno (90 s)

- En `empresa/prototipo.md` sigue diciendo «(por grabar)».

### 4. `README.md` del equipo

- Sigue vacío.
- **Integrantes:** nombre de pila, carrera y qué hizo cada uno.
- **Consumo de tokens:** por herramienta, con el total del equipo y cómo se midió (norma 11). Si una herramienta no lo muestra, escribir «no lo pude medir» y por qué.
- Hay que pedirle esos datos al equipo.

### 5. Git: cambios locales que no se subieron

En el computador de Daniel hay trabajo de empresa que **no va en este pull request** porque choca con lo que los compañeros subieron después:

- **2 commits locales** sin subir: `153e69b` (nuevo modelo de cobro y reglas de cancelación) y `63bc085` (proceso con el cliente y visita descontable).
- **8 archivos modificados sin commit**:
  - `empresa/costeo.md`, `empresa/idea.md`, `empresa/modelo-canvas.html` y `empresa/modelo-canvas.md`;
  - `investigacion/energia-reactiva-escenarios.md`, `energia-reactiva-mercado.md`, `energia-reactiva-validacion.md` y `escenarios_planes.py`.
- **1 archivo nuevo** sin subir: `investigacion/validacion-del-modelo.md`.

El remoto tiene versiones más nuevas de esos archivos. Hay que revisar con el equipo si algo de eso falta en el remoto. Si no falta nada, se descarta.

### 6. Subir al repo oficial antes de las 4:00 p. m.

- Este pull request va al repo del equipo (`elias06sg/tanque-hackathon-energia-grupo-3`).
- La entrega cuenta en `Diegojbt/tanque-hackathon-energia`. Una sola persona copia `equipos/equipo-3` allá y hace push. Los pasos están en `como-entregar.md` en la raíz.
- Después hay que abrir el repo oficial en el navegador y comprobar que se ven los archivos.
