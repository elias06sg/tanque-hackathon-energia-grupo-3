# Prototipo

Si el código está en la carpeta `prototipo/`, dígalo aquí. Si está en otro lugar, pongan el enlace.

**Factor Uno:** diagnóstico gratis con 12 facturas, propuesta del plan, tablero en vivo con alertas y estado de cuenta mes a mes.

- **Dónde está el código o el enlace:** en [prototipo/](prototipo/). La documentación técnica está en [prototipo/docs/](prototipo/docs/README.md). Enlace público: (por confirmar, si se publica en Vercel).
- **Cómo se abre o se ejecuta, paso a paso:** detalle en [prototipo/README.md](prototipo/README.md).
  1. Crear un proyecto en Supabase y correr en el SQL Editor, en orden, `supabase/migrations/0001_esquema.sql`, `0002_el_80_paga_todo.sql` y `supabase/seed.sql`.
  2. En `app/`, copiar `.env.example` a `.env.local` con las claves de Supabase, y correr `npm install` y `npm run dev`. La app abre en `http://localhost:3000`.
  3. Registrarse como cliente, crear la empresa y la planta, y cargar las 12 facturas de ejemplo con el botón de la demo.
  4. Volver ingeniero a un segundo usuario (instrucción SQL en el README), agendar la visita, armar la propuesta y aprobarla. La app muestra una vez el token del medidor.
  5. En `simulador/`, pegar ese token en `.env` y correr `npm run precargar`. En su consola, `falla` simula un condensador dañado y hace saltar la alerta en el tablero.
- **Qué funciona de verdad:**
  - **El motor de cálculo** (`app/src/lib/energia`): la regla de cobro de la CREG 015 de 2018 hora a hora, el factor de potencia, el dimensionamiento del banco, el veredicto del diagnóstico, la simulación del plan (80 %, luego 25 %), la viabilidad y la liquidación de cada mes. Tiene **34 pruebas automáticas que pasan** (`npm test`), varias calculadas a mano en [motor-de-calculo.md](prototipo/docs/motor-de-calculo.md).
  - **La app completa, de punta a punta:** cuentas de cliente e ingeniero, registro de la empresa y la planta, facturas, estimación, visita, propuesta, aprobación, tablero y estado de cuenta.
  - **La base de datos** en Supabase, con reglas de seguridad por rol, y la **API que recibe las lecturas del medidor**, con su token.
  - **Las alertas:** factor de potencia bajo, capacitancia baja (condensador que empieza a fallar), días con exceso hacia el factor M y sobrecompensación (reactiva capacitiva).
- **Qué está simulado:**
  - **El medidor y los pasos del banco:** un simulador manda las lecturas cada pocos segundos. En operación sería un Shelly Pro 3EM o un analizador industrial, más el regulador del banco leído por Modbus o RS-485.
  - **Las 12 facturas de la demo:** son de ejemplo. Todavía no tenemos facturas de una planta que pague reactiva.
  - **El catálogo de bancos de la app:** es de ejemplo. Los precios reales de Tablesa, Nova Grid y CELCO están en [cotizaciones.md](../investigacion/cotizaciones.md), pero todavía no se cargaron en la app.
  - **El acuerdo con el aliado:** la app supone que financia banco, medidor e ingeniero a ~1,3 % mensual. Está por confirmar.
  - **El cobro de la reactiva capacitiva** después de la CREG 101 035 de 2024: está por confirmar.
- **Video de respaldo** (máximo 90 segundos): (por grabar)
