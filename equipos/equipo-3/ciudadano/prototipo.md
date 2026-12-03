# Prototipo

Si el código está en la carpeta `prototipo/`, dígalo aquí. Si está en otro lugar, pongan el enlace.

- **Dónde está el código o el enlace:** en la carpeta [`prototipo/`](prototipo/) de este directorio.
  - [`prototipo/estacion.html`](prototipo/estacion.html): la maqueta digital interactiva (tema oscuro), con dos figuras: Fig 1, la estación solar, y Fig 2, la power bank por dentro y sus enchufes. También está [`estacion-light.html`](prototipo/estacion-light.html) (tema claro).
  - [`prototipo/build.mjs`](prototipo/build.mjs): el script que dibuja la estación (Fig 1), define su modelo de energía y arma la página.
  - [`prototipo/powerbank-fig.mjs`](prototipo/powerbank-fig.mjs): el script de la power bank por dentro (Fig 2).
  - [`prototipo/anatomy/`](prototipo/anatomy/): la parte del kit de **anatomy** que usamos (licencia MIT, autor Ryan, @wheresryan22). Enlace: https://github.com/wheresryan22/anatomy (versión del 18 oct 2026, consultada el 3 dic 2026).

- **Cómo se abre o se ejecuta, paso a paso:**
  1. Abrir `prototipo/estacion.html` con doble clic en cualquier navegador (Chrome, Edge, Firefox). No necesita internet ni instalar nada.
  2. **Mirar la estación funcionando:** el sol cruza el cielo y sus rayos llegan a los 4 paneles del techo. La energía (puntos amarillos) baja por el poste al controlador, entra a las baterías y llega al banco de carga. De noche sale la luna y las baterías siguen cargando las power banks.
  3. **Retirar una power bank:** el banco es un gabinete cerrado con 12 compuertas, una por power bank. El color de cada compuerta va de rojo (vacía) a verde (llena) y sus 4 LEDs muestran la carga. Clic en una compuerta verde: se abre y la power bank sale flotando a la zona de entrega, para ir a una casa. Si todavía no está llena, la compuerta no se abre y el indicador dice cuánto le falta.
  4. **Devolverla:** en la casa la power bank se va descargando. Clic en ella para que vuelva a entrar por su compuerta y se cargue otra vez.
  5. **Ver qué es cada parte:** al pasar el cursor por una parte, abajo a la derecha aparece su nombre, para qué sirve y su precio con la tienda. La leyenda bajo los botones dice qué color es cada parte.
  6. **Botones:** «Retirar las llenas» saca todas las que están llenas, «Devolver todas» las mete de nuevo, «🔍 Ver por dentro» vuelve transparente el gabinete y «Tiempo ×1» cambia la velocidad (×1, ×3, ×0,5).
  7. **Ver por dentro el banco:** se ve cómo llega la energía a cada power bank: 12 V del controlador (borne LOAD) → cargador USB ×6 de 12 V en cada repisa, que entrega 5 V → cable USB-A a USB-C → entrada USB-C de la power bank. Los puntos amarillos siguen ese camino.
  8. Si nadie la toca, la estación funciona sola: las llenas salen hacia las casas y las vacías vuelven a cargar. Después de usarla, espera 45 segundos antes de seguir sola.
  9. Con el teclado: Tab para elegir una compuerta y Enter para abrirla.
  10. **Fig 2, la power bank por dentro (bajar en la página):** la tapa flota para ver el interior. Botones para conectar:
      - **📱 Celular:** cable USB-C a USB-C (o USB-C a Lightning en iPhone); el módulo entrega 9 V × 2 A ≈ 18 W.
      - **💻 Computador:** cable USB-C a USB-C de 100 W; el módulo entrega 20 V × 3,25 A = 65 W. Sirve para portátiles que cargan por USB-C.
      - **💡 Bombillo:** adaptador USB-C a USB-A y bombillo LED USB, 5 V × 1 A.
      - **☀ Cargar en la estación:** cable USB-A a USB-C desde el cargador USB ×6; entra 5 V × 2,1 A ≈ 10,5 W.
      - **Tapa:** pone o quita la tapa.
      El indicador dice el voltaje, la potencia, el cable y cuánto rinde la carga; el color de las celdas va de rojo a verde.
  11. Para volver a generar la página (opcional): instalar Node.js 20 o más nuevo y correr `node build.mjs` dentro de `prototipo/` (o `node build.mjs --light` para el tema claro).

- **Qué funciona de verdad:**
  - La maqueta interactiva abre, responde al clic, al cursor y al teclado, y muestra el ciclo completo: sol → paneles → controlador → baterías → banco de carga → power bank → casa → de vuelta al banco.
  - Muestra las partes reales de la estación, las mismas del costeo: 4 paneles solares Sylvania de 165 W en un techo alto sobre postes, un controlador de carga PWM 60 A, 2 baterías de 150 Ah y 12 V, y el banco de carga con power banks cuadradas fabricadas por nosotros (8 celdas 18650, ≈ 75 Wh cada una).
  - Los números del indicador (hora, vatios del sol, carga de la batería, cuántas power banks se están cargando, cuántas están listas y cuántas están en las casas) salen de un modelo sencillo escrito en `build.mjs`:
    - Sol: 660 W × 0,7 de pérdidas, con una curva de 6 a. m. a 6 p. m.
    - Cada power bank se carga a 10,5 W (5 V × 2,1 A por USB-A desde el cargador USB ×6).
  - La power bank por dentro (Fig 2) muestra el diseño que costeamos: 8 celdas 18650 en 2S4P (7,4 V, ≈ 75 Wh), BMS 2S 20 A y módulo USB-C PD 100 W con chip IP5389, que carga y descarga por el mismo puerto USB-C y da 5, 9, 12, 15 o 20 V según el aparato (ficha del módulo en AliExpress).
    - Baterías de la estación: 2 × 150 Ah × 12 V = 3.600 Wh.

- **Qué está simulado:**
  - **No es un equipo físico.** No hemos armado la estación ni una power bank real: la figura no genera ni guarda energía.
  - El módulo USB-C PD (IP5389) solo lo encontramos importado (AliExpress) y figuraba no disponible al consultarlo: su precio es de referencia y falta probar que funcione con nuestras celdas.
  - Los rendimientos de la Fig 2 son estimados: una carga de celular ≈ 15 Wh, portátil a 65 W, bombillo a 5 W, y se aprovecha el 85 % de la energía.
  - La figura muestra 12 power banks; la estación del costeo tiene 22 (20 en uso + 2 de repuesto).
  - El diseño del banco de carga (gabinete cerrado con compuertas), del techo y de la power bank cuadrada es una propuesta nuestra. Sus medidas en la figura son aproximadas.
  - El tiempo está acelerado: un segundo de la figura equivale a unos 40 minutos reales.
  - Las pérdidas (factor 0,7 en los paneles, 85 % al cargar) y el consumo en la casa (≈ 6 W en promedio) son supuestos del equipo, no medidos.

- **Video de respaldo** (máximo 90 segundos): (por grabar) Grabar la pantalla con la maqueta abierta:
  1. El sol cargando la estación y la energía bajando al banco.
  2. Pasar el cursor por los paneles, el controlador, las baterías y el banco.
  3. Clic en una compuerta verde: la power bank sale hacia la casa.
  4. Clic en una compuerta roja: no se abre porque todavía carga.
  5. «🔍 Ver por dentro»: el camino 12 V → cargador USB ×6 → cable USB-A a USB-C → power bank.
  6. Bajar a la Fig 2: conectar el celular, luego el computador (65 W por USB-C) y luego cargarla en la estación.
