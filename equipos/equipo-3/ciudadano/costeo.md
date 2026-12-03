# Costeo

Cada supuesto lleva fuente o prueba. Si usan una hoja de cálculo, súbanla como `costeo.xlsx` y dejen aquí un resumen.

**Lumbre: primera estación en Arusí (Nuquí, Chocó), 20 hogares, solo power banks básicas.** Los precios se consultaron el 3 dic 2026 en tiendas colombianas. El detalle de cada componente está en el punto 7 de [idea.md](idea.md).

## Cuánto cuesta conseguir un cliente

El cliente es un hogar de Arusí. Lo conseguimos con una reunión comunitaria en el corregimiento y con el voz a voz del custodio (un líder de la comunidad).

| Concepto | Costo | Marca |
| --- | --- | --- |
| Viaje en lancha de dos personas desde la base en Nuquí hasta Arusí, reunión comunitaria y refrigerios | $400.000 | Supuesto |
| Formación del custodio (manejo de la estación, cobro y cuidado de las power banks) | $300.000 | Supuesto |
| **Total para conseguir los 20 hogares** | **$700.000** | |
| **Costo por hogar** | **$35.000** | Cálculo propio |

El depósito reembolsable que deja cada hogar no es un costo: se le devuelve si deja el servicio.

## Cuánto cuesta atenderlo

**Inversión inicial (una sola vez):** $15.030.633 por la estación completa, unos **$752.000 por hogar**.

| Concepto | Costo |
| --- | --- |
| 22 power banks fabricadas por nosotros ($353.577 cada una, con módulo USB-C PD para portátiles) | $7.778.694 |
| 4 paneles solares de 165 W | $1.243.600 |
| 2 baterías de 150 Ah y 12 V para la estación | $2.091.800 |
| Controlador de carga solar PWM 60 A | $123.900 |
| 4 cargadores USB ×6 de 12 V | $359.600 |
| 22 cables USB-A a USB-C (uno por compuerta del banco) | $94.600 |
| Estructura, cableado, protecciones y mano de obra (20 % de los equipos) | $2.338.439 |
| Transporte de Buenaventura a Nuquí y Arusí | $1.000.000 |
| **Total** | **$15.030.633** |

**Operación mensual:**

| Concepto | Al mes | Por hogar al mes | Cómo se calculó |
| --- | --- | --- | --- |
| Pago al custodio (20 % de lo recaudado) | $240.000 | $12.000 | 20 % de $1.200.000 |
| Reposición de las celdas de las power banks | $320.600 | $16.030 | 22 × $262.280 cada 18 meses (≈ 500 ciclos) |
| Reposición de las baterías de la estación | $43.600 | $2.180 | $2.091.800 cada 48 meses (1.500 ciclos) |
| Mantenimiento y visitas desde la base en Nuquí | $200.000 | $10.000 | Supuesto |
| **Total** | **$804.200** | **$40.210** | |

## Quién paga y cuánto

| Quién | Qué paga | Cuánto |
| --- | --- | --- |
| **Hogar** | Cada cambio de power bank, en efectivo al custodio (líder comunitario), que se queda con el 20 % y nos transfiere el resto | $2.000 por cambio; unos $60.000 al mes con un cambio diario |
| **Empresa B2B de energía reactiva** (la nuestra) | Donación a Lumbre desde el segundo año, cuando tenga utilidades | 5 % de sus utilidades (decisión del equipo) |
| **Donantes** (empresas y personas) | Inversión inicial de la estación durante los dos primeros años | Si Lumbre está calificada en el Régimen Tributario Especial de la DIAN, descuentan el 25 % de lo donado en su renta |
| **Aliados públicos** (Alcaldía de Nuquí, OCAD Paz, recursos PDET) | Parte de la inversión inicial | Por definir |

**La operación se paga sola con las tarifas.** Cada mes entran $1.200.000 (20 hogares × 30 días × $2.000) y salen $804.200. Sobran unos **$395.800 al mes** para imprevistos, reposición de paneles y para ahorrar hacia la siguiente estación.

**La inversión inicial no la paga el hogar.** Lumbre es una entidad sin ánimo de lucro: las tarifas cubren la operación, y la estación se financia con donaciones, aliados y, desde el segundo año, con el 5 % de las utilidades de la empresa B2B.

## Cómo escala

1. **Más corregimientos de Nuquí:** cada estación nueva de 20 hogares cuesta unos $15 millones con los precios de hoy. Los siguientes serían Boca de Jagua, Jurubirá, El Morro y Joví, que se quedaron sin diésel en octubre de 2023 (Semana, fuente en el punto 2 de `idea.md`). Cuatro estaciones más costarían unos **$60 millones** (cálculo simple, sin descuentos por volumen).
2. **Más hogares por estación:** se agregan paneles y power banks; la base logística en Nuquí y el custodio ya existen.
3. **Bajar el costo de las power banks:** el 74 % de su costo son las celdas ($262.280 de $353.577). Comprándolas por volumen al fabricante, el costo por unidad debería bajar.
4. **Power bank avanzada (~300 Wh)** para usar el portátil más horas (la básica le da ≈ 1 hora a 65 W) y para aparatos pequeños: fabricarla cuesta unos $1.228.000 en componentes, contra $969.900 de una estación portátil comprada hecha. Queda para una segunda fase.
5. **Si Lumbre crece mucho,** se evaluará crear una empresa con ánimo de lucro para escalarla.

## Supuestos y su fuente

| Supuesto | Valor | Fuente o prueba | Marca |
| --- | --- | --- | --- |
| Hogares atendidos en el piloto | 20 | Decisión del equipo | Supuesto |
| Power banks por estación | 22 (20 en uso + 2 de repuesto) | Cálculo propio: la batería de la estación las recarga de noche | Supuesto |
| Cambios por hogar | 1 al día | Decisión del equipo | Supuesto |
| Capacidad de una power bank | ≈ 75 Wh (8 celdas × 3,7 V × 2,55 Ah, en 2S4P: 7,4 V × 10,2 Ah) | Cálculo propio con la ficha de la celda | Cálculo |
| Horas de sol pico en Nuquí | 3,5 h (rango 3,5–4,0 kWh/m²/día) | [UPME, PERS Chocó, Tabla 4, pp. 31–32, 2015](https://docs.upme.gov.co/SIMEC/PERS/Choco/Informe_Oferta_Choco.pdf) | Abierta |
| Pérdidas del sistema solar | factor 0,7 | Supuesto del equipo (calor, suciedad, cables, carga) | Supuesto |
| Paneles necesarios | 1.480 Wh ÷ (3,5 × 0,7) ≈ 604 W → 4 × 165 W | Cálculo propio | Cálculo |
| Celda EVE 18650 2.550 mAh | $32.785 | [Vistronica](https://www.vistronica.com/busqueda?query=bateria+18650) | Abierta |
| Soporte 18650 x4 PCB | $9.900 | [Electronilab](https://electronilab.co/categoria-producto/fuentes/baterias-lipo/) | Abierta |
| Módulo USB-C PD 100 W (IP5389, 2S) | $42.997 | [AliExpress](https://es.aliexpress.com/item/1005009393333434.html); importado, figuraba no disponible y sin envío a Colombia al consultarlo: precio de referencia | Abierta |
| BMS 2S 20 A | $8.500 | [Electronilab](https://electronilab.co/?s=BMS+2S&post_type=product) | Abierta |
| Cable USB-A a USB-C de 30 cm | $4.300 | [Electronilab](https://electronilab.co/?s=carga+rapida+tipo+c&post_type=product) | Abierta |
| Controlador PWM 60 A | $123.900 | [Electronilab](https://electronilab.co/categoria-producto/fuentes/cargadores-lipo/) | Abierta |
| Carcasa (impresión 3D) | $20.000 | Sin fuente | Supuesto |
| Panel solar Sylvania 165 W | $310.900 | [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=panel+solar) | Abierta |
| Batería Sylvania 150 Ah 12 V, 1.500 ciclos | $1.045.900 | [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=bateria+litio+12v+100ah) | Abierta |
| Cargador USB ×6 de 12 V, 100 W | $89.900 | [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=cargador+usb+6+puertos) | Abierta |
| Power bank comprada hecha (comparación) | $199.900 (VTA 20.000 mAh, IP65) | [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=panel+solar) | Abierta |
| Estación portátil comprada (comparación) | $969.900 (VTA Siros, 297 Wh) | [Homecenter](https://www.homecenter.com.co/homecenter-co/search?Ntt=estacion+de+energia+portatil) | Abierta |
| Instalación | 20 % del costo de los equipos | Sin fuente | Supuesto |
| Transporte hasta Arusí | $1.000.000 | Sin fuente | Supuesto |
| Socialización y formación del custodio | $700.000 | Sin fuente | Supuesto |
| Mantenimiento mensual | $200.000 | Sin fuente | Supuesto |
| Vida útil de las celdas 18650 | ≈ 500 ciclos (≈ 18 meses) | Sin fuente | Supuesto |
| Tarifa al hogar | $2.000 por cambio | No validada con hogares | Supuesto |
| Pago al custodio | 20 % de lo recaudado | Decisión del equipo | Supuesto |
| Donación de la empresa B2B | 5 % de sus utilidades desde el año 2 | Decisión del equipo | Supuesto |
| Descuento en renta por donar | 25 % de lo donado (art. 257 del Estatuto Tributario) | [DIAN, Concepto 020527 de 2026](https://www.dian.gov.co/Contribuyentes-Plus/Documents/7_CONCEPTO_020527_int_2188_DE_2026_NOVIEMBRE_6.pdf) | De prensa |
