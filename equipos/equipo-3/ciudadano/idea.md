# Ficha del producto o servicio

> Respondan cada punto. Cada dato lleva fuente, enlace, fecha y marca (fuente abierta o de prensa). Si no lo encuentran, escriban «no lo encontré».

## 1. ¿Qué problema escogieron y cuál es el dolor en una frase?

Puede ser una de las ocho problemáticas u otro que ustedes sustenten.

Partimos de la problemática del repositorio «Vivir sin red» (`problematicas/ciudadano/04-vivir-sin-red`).

**Dolor:** los hogares de las comunidades costeras del Chocó que no tienen red eléctrica solo reciben energía de plantas diésel durante unas pocas horas en la noche; el resto del día no tienen luz, y cuando falla el combustible tampoco la tienen de noche.

## 2. ¿A quién le duele y cuánto?

Un dato, su fuente y su marca.

**A quién:** a los hogares de los corregimientos rurales de Nuquí (Chocó) que dependen de plantas diésel, como Arusí, Boca de Jagua, Jurubirá, El Morro y Joví. Allí las plantas funcionan solo unas seis horas al día.

**Dato principal:** en 2023, de 123 localidades de zonas no interconectadas con medición, solo 19 tuvieron más de 20 horas de servicio al día. Esas 19 reúnen cerca de 101.000 suscriptores, el 52 % de los que usan diésel o sistemas híbridos.
- Fuente: Superservicios, *Informe sectorial de la prestación del servicio de energía eléctrica, vigencia 2023, ZNI*.
- Enlace: https://www.superservicios.gov.co/sites/default/files/inline-files/Informe-sectorial-de-la-prestacion-del-servicio-de-energia-electrica-vigencia2023-ZNI.pdf
- Fecha del dato: 2023. Marca: abierta (leída el 1 dic 2026; no se pudo reabrir el 2 dic).

**Cuánta gente:** la proyección del DANE para 2026 es de 18.970 habitantes en Nuquí. El último conteo real es el censo de 2018: 16.203 habitantes.
- Fuente: Telencuestas, con base en las proyecciones del DANE (censo 2018).
- Enlace: https://telencuestas.com/censos-de-poblacion/colombia/2026/choco/nuqui
- Fecha del dato: proyección 2026. Marca: de prensa (no se abrió la tabla del DANE).

**Cuántas horas:** «En los demás corregimientos (nueve) cada uno tiene su planta propia y ellas funcionan solo seis horas al día».
- Fuente: Semana, «Nuquí no tuvo energía eléctrica durante 24 días».
- Enlace: https://www.semana.com/web/articulo/nuqui-en-choco-lleva-24-dias-sin-energia-electrica/998/
- Fecha: 20 de junio de 2019. Marca: abierta (leída el 3 dic 2026).
- En esa ocasión, Nuquí pasó 24 días sin energía porque se dañó la planta.

**Cuando falla el combustible:** en octubre de 2023, Nuquí, Bahía Solano, Juradó y Bajo Baudó quedaron en «racionamiento total de energía» porque el diésel no pudo llegar por río desde Buenaventura. Hubo un paro de transportadores de combustible, y según la Defensoría del Pueblo, a esos transportadores los extorsionaba el Clan del Golfo. En Nuquí, la nota nombra a Arusí, Boca de Jagua, Jurubirá, El Morro, Coquí y Joví.
- Fuente: Semana, «Cuatro municipios de Chocó están a oscuras por falta de energía eléctrica: hay riesgo de crisis humanitaria».
- Enlace: https://www.semana.com/nacion/articulo/cuatro-municipios-de-choco-estan-a-oscuras-por-falta-de-energia-electrica-hay-riesgo-de-crisis-humanitaria/202349/
- Fecha: 21 de octubre de 2023. Marca: abierta (leída el 3 dic 2026).

## 3. ¿Cuál es la solución y cómo funciona?

**Lumbre** es energía como servicio para hogares sin red. En vez de comprar un panel solar o esperar la planta diésel, el hogar alquila una power bank ya cargada, la usa en casa y la devuelve o la cambia por otra llena.

**Cómo funciona:**
1. **Estación solar comunitaria:** en el corregimiento hay una estación con paneles solares y una batería que guarda la energía del día.
2. **Custodio (líder comunitario):** es la pieza fundamental del servicio. Un líder de la comunidad atiende la estación, entrega las power banks cargadas, recibe las descargadas y **cobra en efectivo a los hogares**. Luego nos pasa el dinero por transferencia y se queda con su parte como ingreso por esa labor.
3. **Hogar:** paga por cada cambio de power bank y la usa en casa.
4. **Base logística en la cabecera de Nuquí:** desde allí se hace el mantenimiento, se reponen equipos y se apoya a los custodios.

**El ciclo de cada día:**
- **Mañana:** el hogar recoge una power bank cargada y la usa durante el día, cuando no hay energía del diésel.
- **Noche:** el hogar usa la luz de la planta diésel durante sus horas de servicio y devuelve la power bank a la estación.
- **Mientras tanto:** la batería de la estación guarda el sol del día y de noche recarga las power banks para la mañana siguiente.

**Las power banks las fabricamos nosotros** con celdas de litio 18650, un módulo de protección y un módulo de carga y salida USB (ver puntos 4 y 7). Los paneles solares y la batería de la estación los compramos.

**Qué cubre y qué no:** una power bank básica (~75 Wh) alcanza para cargar celulares, prender bombillos LED y una radio. No alcanza para una nevera, que necesita entre 1.000 y 1.500 Wh al día (estimación del equipo), ni para electrodomésticos grandes.

**Zona piloto (hipótesis): Arusí.** La escogimos porque:
- Tiene planta diésel propia. Según Semana (2019), solo Tribugá y Panguí reciben energía de la planta principal de la cabecera; los demás corregimientos tienen planta propia que funciona seis horas al día (fuente en el punto 2).
- En octubre de 2023 quedó en racionamiento total cuando no llegó el diésel (Semana, 2023; fuente en el punto 2).

Es una propuesta del equipo; no se ha validado con la comunidad de Arusí.

## 4. ¿Qué funciona de verdad en el prototipo y qué está simulado?

**El prototipo es una maqueta digital de la estación solar de Lumbre.** Es una ilustración interactiva que muestra cómo funciona la estación: arriba, en un techo alto sobre postes, los paneles reciben el sol; abajo, la energía pasa por el controlador y las baterías y llega al banco de carga, un gabinete cerrado donde cada power bank se carga detrás de su compuerta. Cuando una power bank está llena, su compuerta se abre y sale para ir a una casa; cuando vuelve casi vacía, entra otra vez a cargar.

Está en `prototipo/estacion.html` (se abre con doble clic; ver `prototipo.md`) y tiene dos figuras:
- **Fig 1, la estación:** con el botón «Ver por dentro» el gabinete se vuelve transparente y se ve el cableado interno: los 12 V salen del controlador (borne LOAD), bajan a un cargador USB ×6 en cada repisa, que los convierte en 5 V, y de ahí un cable USB-A a USB-C llega a cada power bank.
- **Fig 2, la power bank por dentro y sus enchufes:** las 8 celdas acostadas en 2S4P, el BMS 2S, el módulo USB-C PD y su único puerto USB-C. Con botones se conecta un celular (cable USB-C a USB-C o a Lightning, 9 V × 2 A ≈ 18 W), un computador portátil (cable USB-C a USB-C de 100 W, 20 V × 3,25 A = 65 W, solo portátiles que cargan por USB-C), un bombillo USB (adaptador USB-C a USB-A, 5 V × 1 A) o el cargador de la estación (cable USB-A a USB-C, 5 V × 2,1 A ≈ 10,5 W). La hicimos con **anatomy**, una herramienta de código abierto (licencia MIT, autor Ryan, @wheresryan22) que, junto con Claude, genera ilustraciones interactivas de máquinas reales.
- Enlace: https://github.com/wheresryan22/anatomy (consultado el 3 dic 2026). Marca: abierta.

**Partes que muestra la maqueta** (son componentes reales, con precio en el punto 7):
- 4 paneles solares de 165 W (660 W) sobre un techo alto, sostenido por postes.
- Controlador de carga solar PWM 60 A.
- 2 baterías de 150 Ah y 12 V, que guardan el sol del día y cargan las power banks de noche.
- Banco de carga: gabinete cerrado con 12 compuertas, una por power bank (la estación completa tiene 22; la figura muestra 12). El diseño del gabinete es una propuesta nuestra y su costo está dentro de «estructura, cableado, protecciones y mano de obra».
- Power banks cuadradas, del tamaño para llevar a la casa, fabricadas por nosotros: 8 celdas 18650 de 3,7 V y 2.550 mAh en 2 grupos de 4 en paralelo unidos en serie (2S4P: 7,4 V, ≈ 75 Wh), módulo de protección BMS 2S y módulo USB-C PD de 100 W (chip IP5389) con un solo puerto USB-C para cargarla y para sacar la energía.

**Qué es real:**
- La ilustración interactiva y la lista de componentes, que existen y se venden en Colombia.
- Los datos del problema (punto 2) y los precios (punto 7), cada uno con su fuente.

**Qué está simulado (estimaciones con supuestos declarados, no datos inventados):**
- La maqueta no genera ni guarda energía: representa el funcionamiento. No hemos armado una estación ni una power bank física.
- El tiempo está acelerado (1 segundo ≈ 40 minutos), el sol sale a las 6 a. m. y se pone a las 6 p. m., y en la casa cada power bank gasta unos 6 W en promedio (supuesto).
- El tamaño de la estación solar se calculó con esta fórmula: potencia del panel (W) ≈ energía diaria (Wh) ÷ (horas de sol pico × 0,7). El 0,7 descuenta pérdidas por calor, suciedad, cables y carga de las baterías.
  - Energía diaria: 20 power banks × 74 Wh ≈ 1.480 Wh (supuesto: cada hogar descarga una power bank completa al día).
  - Horas de sol pico en Nuquí: 3,5 (el valor más bajo del rango 3,5–4,0 kWh/m²/día del Atlas Nacional UPME-IDEAM). Fuente: UPME y Universidad Tecnológica del Chocó, *Oferta energética de recursos renovables, PERS Chocó*, Tabla 4, pp. 31–32. Enlace: https://docs.upme.gov.co/SIMEC/PERS/Choco/Informe_Oferta_Choco.pdf Fecha: 2015. Marca: abierta (leído el 3 dic 2026).
  - Resultado: 1.480 ÷ (3,5 × 0,7) ≈ 604 W → 4 paneles de 165 W (660 W).
- La cantidad de hogares (20), el precio al hogar y los costos de instalación y transporte (puntos 6 y 7).

Lo que se muestra aquí coincide con `prototipo.md`.

## 5. ¿Con quién se probó y qué cambió por eso?

**No hemos probado la estación ni la power bank con usuarios:** no existen físicamente (punto 4). Lo que sí hicimos fue validar el problema y la propuesta con una persona que conoce Nuquí. El detalle está en `evidencia.md`.

**Luisa, defensora de familia del ICBF en Cali.** Vivió en Nuquí desde niña y vuelve en cada vacación. La entrevistó Daniel, del equipo, el 3 de diciembre de 2026, de 12:30 a 1:00 p. m.

**En la entrevista nos contó:**
- La energía efectivamente llega solo en la noche.
- Cada municipio se divide en corregimientos y veredas, así que hay que hablar de uno en concreto.
- Había mucha pobreza, pero la zona ha progresado.

**Después validó 8 respuestas.** Nos pidió que escribiéramos cómo creemos que respondería a 8 preguntas. Se las mandamos y nos dijo que concuerdan con lo que piensa. Lo más importante que confirmó:
- La luz llega más o menos de 6 p. m. a 12 de la noche, unas 6 horas. De día no hay.
- Cargar un celular donde un vecino cuesta unos $1.000.
- La gente usaría la power bank si la maneja alguien de la comunidad y es sin ánimo de lucro.
- $2.000 por cambio lo puede pagar la mayoría, pero las familias más pobres necesitarían apoyo.
- Hay líderes que pueden ser custodios: el presidente de la Junta de Acción Comunal, el consejo comunitario o un profesor.

**Qué cambió por eso:**
- **El ciclo diario:** confirmamos power bank de día y diésel de noche. Si la luz llegara de día, el modelo no tendría sentido.
- **El piloto:** decidimos empezar en un solo corregimiento, Arusí, en vez de hablar de «Nuquí» en general.
- **La tarifa:** mantuvimos los $2.000 y agregamos al punto 8 cómo apoyar a las familias más pobres.
- **El custodio:** mantuvimos que sea un líder comunitario, porque eso da confianza.

**Límite:** es una sola persona, que conoce la zona pero no vive allí todo el año. Antes del piloto falta hablar con hogares y líderes de Arusí.

## 6. ¿Quién paga, cuánto y por qué?

**Lumbre es una entidad sin ánimo de lucro.** Nace como el brazo social de nuestra empresa B2B de corrección de energía reactiva (ver `../empresa/idea.md`).

**Quién pone la inversión inicial** (la estación y las power banks, unos $15 millones; ver punto 7):
1. **La empresa B2B de energía reactiva** dona a Lumbre el **5 % de sus utilidades** a partir del **segundo año**, cuando empiece a generar utilidades (decisión del equipo). Ese porcentaje puede subir después.
2. **Mientras tanto (los dos primeros años), la primera estación se financia con donaciones y aliados.** Cualquier empresa o persona puede donar. Si Lumbre está calificada en el Régimen Tributario Especial (RTE) de la DIAN, quien dona puede descontar el 25 % de lo donado en su impuesto de renta (art. 257 del Estatuto Tributario). La entidad debe estar calificada en el RTE antes de recibir la donación.
   - Fuente: DIAN, Concepto 020527 de 2026. Enlace: https://www.dian.gov.co/Contribuyentes-Plus/Documents/7_CONCEPTO_020527_int_2188_DE_2026_NOVIEMBRE_6.pdf Fecha: 6 nov 2026. Marca: de prensa (solo se leyó el resumen del buscador).
   - Fuente: Gerencie, «Descuento tributario por donaciones». Enlace: https://www.gerencie.com/guia-renta/conceptos/descuento-tributario-por-donaciones Marca: de prensa.
3. **Aliados públicos** (Alcaldía de Nuquí, OCAD Paz o recursos PDET) pueden aportar a la inversión inicial.

**El hogar paga una tarifa baja por uso:** **$2.000 por cada cambio de power bank** (supuesto, no validado). Un hogar que cambia una al día paga unos $60.000 al mes. La tarifa no busca ganancia: cubre el pago al custodio, el mantenimiento y la reposición de equipos.

**El custodio (líder comunitario)** se queda con el **20 %** de lo recaudado (supuesto). Con 20 hogares y un cambio diario: 20 × 30 × $2.000 = $1.200.000 al mes; $240.000 para el custodio y $960.000 para mantenimiento y reposición.

**Cómo se paga sin banco:** el hogar paga **en efectivo al custodio** (líder comunitario), así no necesita cuenta bancaria ni celular. El custodio se queda con su 20 % y nos transfiere el resto (por ejemplo, por Nequi, Daviplata o corresponsal bancario). Por eso el custodio es una pieza fundamental: es la persona de confianza de la comunidad que maneja el dinero. Al afiliarse, el hogar deja un depósito reembolsable por la power bank; se le devuelve si deja el servicio y la entrega en buen estado.

**Por qué pagaría el hogar:** hoy las plantas de los corregimientos funcionan unas seis horas al día, y cuando no llega el diésel se queda sin nada (punto 2). Con la power bank tiene luz, celular cargado y radio durante el día.

**Si crece:** si Lumbre funciona y se expande a otros corregimientos, se evaluará crear una empresa con ánimo de lucro para escalarla. Esa decisión queda para después.

## 7. ¿Cuál es el costeo y cómo escala?

**Primera estación: Arusí, 20 hogares, solo power banks básicas.** Precios consultados el 3 dic 2026 en tiendas colombianas (marca: abierta, salvo donde se indica).

**Cuántas power banks:** 22 (20 en uso + 2 de repuesto). Como la estación tiene batería, las power banks devueltas en la noche se recargan esa misma noche y están listas en la mañana. Sin batería harían falta 42.

**Costo de fabricar una power bank básica (~75 Wh, carga celulares, bombillos, radios y portátiles por USB-C):**

| Componente | Cant. | Precio unitario | Subtotal | Fuente |
|---|---|---|---|---|
| Celda EVE 18650 3,7 V 2.550 mAh | 8 | $32.785 | $262.280 | [Vistronica](https://www.vistronica.com/busqueda?query=bateria+18650) |
| Soporte porta batería 18650 x4 PCB | 2 | $9.900 | $19.800 | [Electronilab](https://electronilab.co/categoria-producto/fuentes/baterias-lipo/) |
| Módulo de carga y descarga USB-C PD 100 W (chip IP5389, para 2S) | 1 | $42.997 | $42.997 | [AliExpress](https://es.aliexpress.com/item/1005009393333434.html) (importado; al consultarlo figuraba no disponible y sin envío a Colombia: precio de referencia) |
| Módulo BMS de protección 2S 20 A | 1 | $8.500 | $8.500 | [Electronilab](https://electronilab.co/?s=BMS+2S&post_type=product) |
| Carcasa (impresión 3D) | 1 | $20.000 | $20.000 | Supuesto |
| **Total por power bank** | | | **$353.577** | |

**Costo de la estación:**

| Componente | Cant. | Precio unitario | Subtotal | Fuente |
|---|---|---|---|---|
| Power banks fabricadas por nosotros | 22 | $353.577 | $7.778.694 | Tabla anterior |
| Panel solar Sylvania 165 W policristalino | 4 | $310.900 | $1.243.600 | [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=panel+solar) |
| Batería Sylvania 150 Ah 12 V, 1.500 ciclos | 2 | $1.045.900 | $2.091.800 | [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=bateria+litio+12v+100ah) |
| Controlador de carga solar PWM 60 A 12/24 V | 1 | $123.900 | $123.900 | [Electronilab](https://electronilab.co/categoria-producto/fuentes/cargadores-lipo/) |
| Cargador USB ×6 de 12 V, 100 W (Dairu) | 4 | $89.900 | $359.600 | [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=cargador+usb+6+puertos) |
| Cable USB-A a USB-C (uno por compuerta del banco) | 22 | $4.300 | $94.600 | [Electronilab](https://electronilab.co/?s=carga+rapida+tipo+c&post_type=product) |
| **Subtotal de equipos** | | | **$11.692.194** | |
| Estructura, cableado, protecciones y mano de obra | | 20 % de los equipos | $2.338.439 | Supuesto |
| Transporte de Buenaventura a Nuquí y Arusí | | | $1.000.000 | Supuesto |
| **Total de la estación** | | | **$15.030.633** | |

**Costo por hogar: unos $752.000.**

**Por qué fabricarlas si comprarlas sale más barato:** una power bank comprada hecha de la misma capacidad (VTA 20.000 mAh, IP65) cuesta $199.900 en [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=panel+solar). Comprar las 22 ahorraría unos $3,4 millones. Decidimos fabricarlas porque así controlamos el diseño (que aguante el uso diario y el clima del Chocó, y que se pueda reparar y cambiar solo la celda que falla). El 74 % del costo son las celdas: comprándolas por volumen al fabricante, el costo por unidad debería bajar (sin fuente todavía).

**Operación mensual** (supuestos): ingresan $1.200.000 al mes por tarifas; $240.000 son para el custodio y $960.000 para mantenimiento y reposición. Si las celdas duran unos 500 ciclos (supuesto), hay que cambiarlas cada año y medio aproximadamente: 22 × $262.280 ≈ $5,8 millones, unos $320.000 al mes, que cabe dentro de los $960.000.

**Cómo escala:**
1. **Más corregimientos de Nuquí:** cada estación nueva de 20 hogares cuesta unos $15 millones con los precios de hoy. Los otros corregimientos que se quedaron sin diésel en octubre de 2023 (Boca de Jagua, Jurubirá, El Morro y Joví; fuente en el punto 2) serían los siguientes. Cuatro estaciones más costarían unos $60 millones (cálculo simple, sin descuentos por volumen).
2. **Más hogares por estación:** se agregan paneles y power banks; la base logística en Nuquí ya existe.
3. **Power bank avanzada (~300 Wh)** para usar el portátil más horas (la básica le da ≈ 1 hora a 65 W) y para aparatos pequeños: fabricarla cuesta unos $1.228.000 en componentes, contra $969.900 de una estación portátil VTA Siros de 297 Wh comprada en [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=estacion+de+energia+portatil). Queda para una segunda fase, cuando haya celdas compradas por volumen.

## 8. ¿Qué es lo que todavía no saben?

**Sobre la comunidad:**
- Cuántos hogares y personas viven en Arusí y en cada corregimiento de Nuquí. Solo tenemos la población total del municipio (punto 2): no lo encontré.
- Cuántas horas de energía tiene hoy cada corregimiento y en qué horario. El dato más reciente con fuente es de 2019 (seis horas al día): no encontré uno más nuevo.
- Cuánto gasta hoy un hogar en velas, pilas, combustible o en pagar para cargar el celular: no lo encontré.
- Si los hogares de Arusí pagarían $2.000 por cambio. Luisa cree que la mayoría sí (punto 5), pero falta preguntarles a ellos.
- Cómo apoyar a las familias más pobres que no puedan pagar los $2.000, por ejemplo con parte de las donaciones.
- Si un líder comunitario de Arusí quiere y puede ser custodio, y cómo nos transferiría el dinero: si hay señal de celular para Nequi o Daviplata, o si tendría que ir a un corresponsal bancario en la cabecera de Nuquí.
- Cómo controlar el efectivo que recibe el custodio (registro de cambios y recaudo) sin romper la confianza con la comunidad.

**Sobre la técnica:**
- Si nuestra power bank funciona: no hemos armado una física. Falta probar su capacidad real, cuánto tarda en cargar y cuántos ciclos aguanta con el calor y la humedad del Chocó.
- Si la batería Sylvania de la estación es de litio o de plomo: la página no lo dice, y eso cambia cuánta energía se puede usar.
- Las horas de sol pico reales en Nuquí: no hay estación que las mida; usamos 3,5 h del Atlas Nacional (punto 4).
- El costo real de instalación y de transporte hasta Arusí: los dos son supuestos.
- Cuánto bajaría el costo de las celdas comprando por volumen.

**Sobre el modelo:**
- Cuánta plata será el 5 % de las utilidades de la empresa B2B: la empresa aún no tiene utilidades y esperamos que las tenga desde el segundo año.
- Quién pone la plata de la primera estación durante los dos primeros años: todavía no tenemos donantes ni aliados confirmados.
- Cuánto cuesta y cuánto tarda crear la entidad sin ánimo de lucro y calificarla en el Régimen Tributario Especial de la DIAN.
- Si la marca «Lumbre» está libre: falta revisar en la Superintendencia de Industria y Comercio.

## 9. ¿Qué hizo la IA y qué traían de antes?

Incluyan también lo que recibieron en un intercambio del mercado de repositorios, si hubo.

**Lo que traía el equipo:**
- Conocimiento previo del problema. El repositorio planteó la problemática «Vivir sin red», pero el dolor lo formulamos nosotros: los hogares del Chocó sin red solo tienen energía unas horas en la noche y quedan a oscuras cuando falla el diésel.
- La visión de cómo resolverlo. Este problema se ha intentado resolver de forma macro (grandes proyectos de red o de generación) y sigue sin resolverse. Por eso proponemos empezar en una fase micro y escalable: una estación, un corregimiento, 20 hogares.
- La decisión de que Lumbre empiece como entidad sin ánimo de lucro y proyecto social, apoyada por nuestra empresa B2B de energía reactiva con el 5 % de sus utilidades desde el segundo año, con la puerta abierta a volverse empresa con ánimo de lucro si escala.
- La convicción de que este tipo de problemas necesita empatía para empezar a resolverse: entender primero cómo vive la comunidad antes de llevarle tecnología.
- Las decisiones del modelo: el nombre Lumbre, el custodio como líder comunitario, empezar con 20 hogares y solo power banks básicas, fabricar las power banks y comprar los paneles, el ciclo diario (power bank de día, diésel de noche) y hacer la maqueta con anatomy.
- Las correcciones a los borradores de la IA: que la energía del diésel llega en la noche, quitar datos sin fuente verificable, sacar a Coquí de la lista porque hoy ya tiene servicio continuo y no presentar el modelo como adaptación de otra empresa.

**Lo que hizo la IA (Claude, de Anthropic):**
- Buscó, abrió y resumió fuentes: Superservicios, Semana, UPME (PERS Chocó), proyecciones del DANE vía Telencuestas y conceptos de la DIAN. Marcó cada fuente como «abierta» o «de prensa» según si leyó el original.
- Consultó precios en tiendas colombianas (Vistronica, Electronilab y Homecenter) y armó las tablas de costos del punto 7.
- Hizo los cálculos: tamaño de las power banks y de la estación solar, número de paneles, costo por hogar y operación mensual.
- Propuso Arusí como zona piloto con base en las fuentes; el equipo la aprobó.
- Propuso supuestos que el equipo aceptó y quedaron marcados como tales: tarifa de $2.000, 20 % para el custodio, instalación, transporte y carcasa.
- Redactó los borradores de cada punto; el equipo los revisó, corrigió y aprobó uno por uno.
- Construyó la maqueta digital (punto 4) con el kit de anatomy: escribió el script `prototipo/build.mjs` que dibuja la estación y su modelo de energía.

**Intercambio del mercado de repositorios:** no hubo.
