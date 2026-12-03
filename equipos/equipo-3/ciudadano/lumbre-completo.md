# Lumbre · todo en un solo documento

Resumen completo del producto ciudadano (B2C) del equipo 3 para el hackathon «Tanque de Pensamiento en Energía» (Universidad Icesi, entrega el jueves 3 de diciembre de 2026 a las 4:00 p. m.). Junta lo que está en `idea.md`, `costeo.md`, `prototipo.md`, las entrevistas y el pitch. Las fuentes completas, con enlace y marca, están en `idea.md` y `costeo.md`.

---

## 1. En una frase

**Lumbre presta energía solar a los hogares sin red de Nuquí (Chocó): el hogar recoge una power bank cargada en una estación solar comunitaria, la usa durante el día y la devuelve para cambiarla por otra llena.**

Es un proyecto **sin ánimo de lucro**, el brazo social de **Factor Uno**, nuestra empresa B2B que elimina el cobro por energía reactiva en las plantas del Valle.

---

## 2. El problema

Partimos de la problemática del repositorio «Vivir sin red» (`problematicas/ciudadano/04-vivir-sin-red`).

**El dolor:** los hogares de las comunidades costeras del Chocó que no tienen red eléctrica solo reciben energía de plantas diésel unas pocas horas en la noche. El resto del día no tienen luz, y cuando falla el combustible tampoco la tienen de noche.

**Los datos:**

| Dato | Valor | Fuente | Marca |
|---|---|---|---|
| Localidades de zonas no interconectadas (ZNI) con más de 20 h de servicio al día | 19 de 123 (2023) | Superservicios, Informe sectorial ZNI, vigencia 2023 | Abierta |
| Horas de servicio en los corregimientos de Nuquí con planta propia | «solo seis horas al día» | Semana, 20 jun 2019 | Abierta |
| Habitantes de Nuquí | 18.970 (proyección DANE 2026); 16.203 en el censo de 2018 | Telencuestas, con base en el DANE | De prensa |
| Qué pasa cuando no llega el diésel | Octubre de 2023: Nuquí, Bahía Solano, Juradó y Bajo Baudó en «racionamiento total de energía». Corregimientos nombrados: Arusí, Boca de Jagua, Jurubirá, El Morro, Coquí y Joví | Semana, 21 oct 2023 | Abierta |

**A quién le duele:** a los hogares de los corregimientos rurales de Nuquí que dependen de plantas diésel: Arusí, Boca de Jagua, Jurubirá, El Morro y Joví.

---

## 3. La entrevista

Regla del hackathon: solo nombre de pila, sin apellidos, correos ni celulares. Nadie inventa una entrevista.

**Con quién:** Luisa, defensora de familia del ICBF en Cali. Vivió en Nuquí desde niña y vuelve en cada vacación, así que conoce cómo funciona hoy la zona.

**Cuándo:** 3 de diciembre de 2026, de 12:30 a 1:00 p. m. La entrevistó Daniel, del equipo.

**Lo que dijo en la entrevista:**
- La energía efectivamente llega solo en la noche.
- Cada municipio se divide en corregimientos y veredas, así que hay que hablar de uno en concreto.
- Había mucha pobreza, pero la zona ha progresado bastante. Es una zona muy linda.
- Viaja en avión desde Quibdó.

**Las 8 respuestas que validó:** nos pidió que escribiéramos cómo creemos que respondería a 8 preguntas. Se las mandamos y nos dijo que concuerdan con lo que piensa. El texto está completo en `evidencia.md`. Lo principal:

| Tema | Lo que confirmó |
|---|---|
| Horario de la luz | Más o menos de 6 p. m. a 12 de la noche, unas 6 horas. De día no hay, y si falla la planta o el diésel, tampoco de noche. |
| Cómo se las arreglan | Cargan el celular de noche o donde un vecino con planta o panel. Se alumbran con velas, pilas o lámparas recargables. |
| Cuánto pagan | Cargar un celular donde un vecino cuesta unos $1.000. |
| Qué más falta | El celular para emergencias, y luz para estudiar, cocinar y la seguridad. |
| Si usarían la power bank | Sí. Da confianza que la maneje alguien de la comunidad y que sea sin ánimo de lucro. |
| Tarifa de $2.000 | La mayoría la puede pagar. Las familias más pobres necesitarían apoyo. |
| Quién puede ser custodio | El presidente de la Junta de Acción Comunal, el consejo comunitario o un profesor. |

**Qué cambió por eso:**
- **Ciclo diario:** confirmamos power bank de día y diésel de noche.
- **Piloto:** empezamos en un solo corregimiento, Arusí.
- **Tarifa:** mantuvimos los $2.000 y agregamos a lo pendiente cómo apoyar a las familias más pobres.
- **Custodio:** mantuvimos que sea un líder comunitario.

**Límite:** es una sola persona, que conoce la zona pero no vive allí todo el año. Falta hablar con hogares y líderes de Arusí.

---

## 4. La solución

**Lumbre es energía como servicio para hogares sin red.** En vez de comprar un panel solar o esperar la planta diésel, el hogar alquila una power bank ya cargada, la usa en casa y la cambia por otra llena.

### Las cuatro piezas

1. **Estación solar comunitaria:** paneles solares y una batería que guarda la energía del día, en el corregimiento.
2. **Custodio (líder comunitario):** es la pieza fundamental. Atiende la estación, entrega las power banks cargadas, recibe las descargadas y cobra en efectivo. Se queda con su parte y nos transfiere el resto.
3. **Hogar:** paga por cada cambio de power bank y la usa en casa.
4. **Base logística en la cabecera de Nuquí:** mantenimiento, reposición de equipos y apoyo a los custodios.

### El ciclo de cada día

| Momento | Qué pasa |
|---|---|
| Mañana | El hogar recoge una power bank cargada. |
| Día | La usa para luz LED, celular, radio o portátil, cuando no hay diésel. |
| Noche | Usa la luz de la planta diésel y devuelve la power bank. |
| Madrugada | La batería de la estación, cargada con el sol del día, recarga las power banks para la mañana siguiente. |

### Qué cubre y qué no

- **Sí:** celulares, bombillos LED, radio y portátiles que cargan por USB-C. Un portátil a 65 W funciona unos 60 minutos.
- **No:** una nevera, que necesita entre 1.000 y 1.500 Wh al día (estimación del equipo), ni electrodomésticos grandes.

### Zona piloto: Arusí, 20 hogares

Es una hipótesis: no se ha validado con la comunidad de Arusí. La escogimos porque:

- tiene planta diésel propia, de las que funcionan unas seis horas al día (Semana, 2019);
- quedó en racionamiento total en octubre de 2023, cuando no llegó el diésel (Semana, 2023).

---

## 5. El prototipo

**Una maqueta digital interactiva** en `prototipo/estacion.html` (se abre con doble clic, sin internet). La hicimos con **anatomy**, una herramienta de código abierto (licencia MIT, autor Ryan, @wheresryan22).

### Fig 1 · La estación

- Techo alto sobre postes con **4 paneles Sylvania de 165 W** (660 W).
- **Controlador de carga PWM de 60 A.**
- **2 baterías de 150 Ah y 12 V** (3.600 Wh).
- **Banco de carga:** un gabinete cerrado con 12 compuertas, una por power bank.
  - El color de cada compuerta va de rojo (vacía) a verde (llena).
  - Clic en una compuerta verde: la power bank sale a la zona de entrega.
  - Clic en la power bank: vuelve a entrar a cargar.
- **«Ver por dentro»:** muestra el camino de la energía: 12 V del controlador → cargador USB ×6 de 12 V en cada repisa (entrega 5 V) → cable USB-A a USB-C → la power bank.

### Fig 2 · La power bank por dentro

- **8 celdas 18650** de 3,7 V y 2.550 mAh, en **2S4P** (7,4 V, unos 75 Wh).
- **BMS 2S de 20 A** para protegerla.
- **Módulo USB-C PD de 100 W** (chip IP5389): carga y descarga por un solo puerto USB-C.

**Qué se puede conectar:**

| Aparato | Cable | Potencia |
|---|---|---|
| Celular | USB-C a USB-C (o a Lightning) | 9 V × 2 A ≈ 18 W |
| Portátil | USB-C a USB-C de 100 W | 20 V × 3,25 A = 65 W |
| Bombillo | Adaptador USB-C a USB-A | 5 V × 1 A |
| Estación (para cargarla) | USB-A a USB-C | 5 V × 2,1 A ≈ 10,5 W |

### Qué es real y qué es simulado

**Real:**

- la maqueta: abre y responde al clic, al cursor y al teclado;
- los componentes: existen y se venden en Colombia, con precio y tienda;
- los datos del problema, cada uno con su fuente.

**Simulado:**

- **No hay equipo físico.** No hemos armado la estación ni una power bank.
- El tiempo va acelerado: 1 segundo de la figura son unos 40 minutos reales.
- Las pérdidas y el consumo son supuestos del equipo:
  - factor 0,7 en los paneles;
  - se aprovecha el 85 % de la energía de la power bank;
  - el hogar gasta unos 6 W en promedio.
- El módulo USB-C PD solo lo encontramos importado y no disponible: su precio es de referencia.

### Cómo se calculó la estación

- **Fórmula:** potencia del panel ≈ energía diaria ÷ (horas de sol pico × 0,7).
- **Energía diaria:** 20 power banks × 74 Wh ≈ 1.480 Wh.
- **Horas de sol pico en Nuquí:** 3,5 (UPME y Universidad Tecnológica del Chocó, PERS Chocó, Tabla 4, 2015; abierta).
- **Resultado:** 1.480 ÷ (3,5 × 0,7) ≈ 604 W, así que 4 paneles de 165 W (660 W).
- **Power banks:** 22, que son 20 en uso y 2 de repuesto. Como la estación tiene batería, recarga de noche las que vuelven; sin batería harían falta 42.

---

## 6. Cómo se mueve el dinero

**Lumbre es una entidad sin ánimo de lucro.** Las tarifas cubren la operación, y la estación la ponen otros.

### El hogar

- Paga **$2.000 por cada cambio** de power bank. Con un cambio diario son unos $60.000 al mes. Es un supuesto: no lo hemos validado con los hogares.
- Paga **en efectivo al custodio**, así no necesita cuenta bancaria ni celular.
- Al afiliarse deja un **depósito reembolsable** por la power bank. Se le devuelve si deja el servicio y la entrega en buen estado.

### El custodio

- Se queda con el **20 %** de lo recaudado (supuesto).
- Transfiere el resto por Nequi, Daviplata o un corresponsal bancario.

### Quién pone la inversión inicial

| Quién | Qué aporta |
|---|---|
| **Factor Uno** (nuestra empresa B2B) | El 5 % de sus utilidades desde el segundo año (decisión del equipo). |
| **Donantes** (empresas y personas) | Financian la primera estación en los dos primeros años. Si Lumbre está calificada en el Régimen Tributario Especial (RTE) de la DIAN, descuentan el 25 % de lo donado en su renta (art. 257 del Estatuto Tributario; DIAN, Concepto 020527 de 2026; de prensa). |
| **Aliados públicos** | Alcaldía de Nuquí, OCAD Paz o recursos PDET. |

**Si crece:** se evaluará crear una empresa con ánimo de lucro para escalarla.

---

## 7. Costeo

Los precios se consultaron el 3 de diciembre de 2026 en tiendas colombianas.

### Una power bank: $353.577

| Componente | Cant. | Subtotal | Tienda |
|---|---|---|---|
| Celda EVE 18650, 2.550 mAh | 8 | $262.280 | Vistronica |
| Soporte 18650 x4 | 2 | $19.800 | Electronilab |
| Módulo USB-C PD 100 W (IP5389) | 1 | $42.997 | AliExpress (precio de referencia) |
| BMS 2S 20 A | 1 | $8.500 | Electronilab |
| Carcasa (impresión 3D) | 1 | $20.000 | Supuesto |

El 74 % del costo son las celdas.

### La estación completa: $15.030.633 (unos $752.000 por hogar)

| Concepto | Costo |
|---|---|
| 22 power banks | $7.778.694 |
| 4 paneles de 165 W | $1.243.600 |
| 2 baterías de 150 Ah y 12 V | $2.091.800 |
| Controlador PWM de 60 A | $123.900 |
| 4 cargadores USB ×6 de 12 V | $359.600 |
| 22 cables USB-A a USB-C | $94.600 |
| Estructura, cableado, protecciones y mano de obra (20 %, supuesto) | $2.338.439 |
| Transporte desde Buenaventura (supuesto) | $1.000.000 |

**Por qué las fabricamos si comprarlas sale más barato:**

- Una power bank comprada hecha (VTA de 20.000 mAh, Homecenter) cuesta $199.900. Comprar las 22 ahorraría unos $3,4 millones.
- Fabricándolas controlamos el diseño: que aguante el clima del Chocó y que se pueda cambiar solo la celda que falla.

### Conseguir los 20 hogares: $700.000 ($35.000 por hogar)

| Concepto | Costo |
|---|---|
| Viaje en lancha, reunión comunitaria y refrigerios (supuesto) | $400.000 |
| Formación del custodio (supuesto) | $300.000 |

### Operación mensual: se paga sola

**Entran $1.200.000 al mes:** 20 hogares × 30 días × $2.000.

**Salen $804.200 al mes:**

| Concepto | Al mes |
|---|---|
| Custodio (20 %) | $240.000 |
| Reposición de celdas (cada 18 meses, unos 500 ciclos) | $320.600 |
| Reposición de las baterías de la estación (cada 48 meses) | $43.600 |
| Mantenimiento y visitas desde Nuquí (supuesto) | $200.000 |

**Sobran unos $395.800 al mes** para imprevistos, reposición de paneles y ahorro para la siguiente estación.

---

## 8. Cómo escala

1. **Más corregimientos.** Cada estación nueva de 20 hogares cuesta unos $15 millones. Las siguientes serían Boca de Jagua, Jurubirá, El Morro y Joví, que se quedaron sin diésel en 2023. Las cuatro cuestan unos **$60 millones**.
2. **Más hogares por estación:** se agregan paneles y power banks.
3. **Celdas más baratas:** comprarlas por volumen al fabricante (sin fuente todavía).
4. **Power bank avanzada de unos 300 Wh**, para segunda fase:
   - fabricarla cuesta unos $1.228.000;
   - una comprada hecha cuesta $969.900.

---

## 9. Lo que todavía no sabemos

**De la comunidad:**

- cuántos hogares hay en Arusí;
- cuántas horas de energía tienen hoy y en qué horario (el último dato con fuente es de 2019);
- cuánto gastan hoy en velas, pilas o en cargar el celular;
- si los hogares de Arusí pagarían $2.000 por cambio (Luisa cree que la mayoría sí);
- cómo apoyar a las familias más pobres que no puedan pagarlo;
- si un líder de Arusí quiere ser custodio y cómo transferiría el dinero;
- cómo controlar el efectivo sin romper la confianza con la comunidad.

**De la técnica:**

- si nuestra power bank funciona de verdad: capacidad, tiempo de carga y ciclos con el calor y la humedad;
- si la batería Sylvania es de litio o de plomo;
- las horas de sol reales en Nuquí;
- el costo real de instalación y de transporte;
- si el módulo USB-C PD se consigue en Colombia.

**Del modelo:**

- cuánto será el 5 % de Factor Uno;
- quién pone la primera estación en los dos primeros años (no hay donantes confirmados);
- cuánto cuesta y cuánto tarda calificar a Lumbre en el RTE;
- si la marca «Lumbre» está libre en la Superintendencia de Industria y Comercio.

---

## 10. Cómo se une con Factor Uno (el pitch)

- **Factor Uno** encuentra y elimina el cobro por energía reactiva de las plantas del Valle. Por ejemplo, una planta de 200.000 kWh al mes paga unos $8,25 millones mensuales por ese cobro (planta de ejemplo, cálculo propio). El cliente no hace inversión inicial: paga con parte de su ahorro.
- **Desde el segundo año, el 5 % de sus utilidades va a Lumbre.**
- **Idea central del pitch:** «Lo que una empresa deja de pagar enciende la luz de otra casa».
- **Presentación:** el pitch de 7 minutos está en `../pitch-remotion/`, con el guion por orador en `../pitch-remotion/guion.md`. Lumbre va del minuto 3:46 al 6:40.

---

## 11. Qué hizo la IA y qué traía el equipo

**El equipo:**

- **El problema:** formuló el dolor (energía solo de noche) y la visión de empezar en lo micro: una estación, un corregimiento, 20 hogares.
- **El modelo:** decidió que Lumbre sea sin ánimo de lucro con el 5 % de Factor Uno. Decidió el nombre, el custodio como líder comunitario, el ciclo diario, fabricar las power banks y hacer la maqueta con anatomy.
- **Las entrevistas:** las hizo el equipo (Daniel con Luisa).
- **Las correcciones:** corrigió los borradores, por ejemplo que el diésel llega de noche y sacar a Coquí de la lista.

**La IA (Claude, de Anthropic):**

- buscó y resumió fuentes;
- consultó precios;
- hizo los cálculos;
- propuso supuestos, que el equipo aprobó;
- redactó borradores;
- construyó la maqueta y el video del pitch;
- formuló las preguntas para las entrevistas.

**Intercambio del mercado de repositorios:** no hubo.
