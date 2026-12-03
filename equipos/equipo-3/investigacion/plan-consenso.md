# Plan de consenso: energía reactiva (B2B)

> **Nota (3 de diciembre de 2026):** este documento es un registro de la investigación y usa cifras de una versión anterior del plan. **El plan vigente es uno solo:** el 80 % del ahorro paga el banco, el medidor y el ingeniero (72 puntos al aliado y 8 a nosotros, hasta ~el mes 11); después, 25 % del ahorro hasta el mes 36, y renovación opcional al 10 % (mínimo $400.000). El cliente es dueño del banco desde el día 1. Los números vigentes están en [costeo.md](../empresa/costeo.md) y el plan en [idea.md](../empresa/idea.md).

3 de diciembre de 2026. Resultado de un consejo de 4 roles simulados con IA (Claude): gerente financiero del cliente, socio de finanzas del negocio, aliado que provee y financia los bancos, e ingeniero electricista que hace de jurado. Cada rol investigó fuentes en una primera ronda y negoció en una segunda. Los números salen de [plan_consenso.py](plan_consenso.py) (`python plan_consenso.py`).

**Los roles son simulaciones, no entrevistas.** Sirven para preparar las entrevistas reales, no las reemplazan.

## 1. El plan en una frase

**El cliente no pone un peso. Paga el banco con el 80 % de su ahorro (en unos 10 meses) y después paga el 25 % del ahorro hasta el mes 36, a cambio de monitoreo, soporte y la garantía de que el cobro no vuelve. El banco es suyo desde el día 1: lo compra a plazos y el aliado guarda el título como garantía hasta que se paga (reserva de dominio).**

## 2. Condiciones acordadas

| Punto | Acuerdo | Quién cedió |
| --- | --- | --- |
| Fase de recuperación | 80 % del ahorro. La fiducia paga primero 72 puntos al aliado y luego 8 al negocio | El aliado aceptó compartir; finanzas bajó de 10 a 8 puntos |
| Si en el mes 12 queda saldo | Vuelve el 80 % completo al aliado hasta pagar | Condición del aliado |
| Cuota mínima | 50 % de la cuota esperada, aunque el ahorro baje | Condición del aliado |
| Después de pagar el banco | **25 % del ahorro** hasta el mes 36 | El cliente subió de 20 %; finanzas bajó de 30 % |
| Tasa del aliado | **1,4 % mensual** con certificado UPME; **1,3 %** si el ahorro es de $5 M al mes o más; 1,7 % sin certificado | El aliado bajó de 1,8 % |
| Certificado UPME | Lo radica y paga el aliado (unos $178.000); el negocio prepara la parte técnica | — |
| Cliente mínimo | Ahorro de **$4 M al mes** o más y banco de máximo **5 veces** el ahorro mensual | Finanzas bajó de $5 M; el cliente subió de $3 M |
| Comisión al negocio | 5 % del banco: 2 % al entregarlo y 3 % cuando se termina de pagar | Oferta del aliado |
| Diagnóstico | $1,5 M si el cliente no firma; se descuenta si firma | Propuesta de finanzas |
| Duración | 36 meses. El banco es del aliado hasta pagarse y del cliente en el mes 36 | Condición del cliente |
| Salida anticipada | El cliente paga el saldo del banco más 2 meses de tarifa y se queda el equipo | El aliado bajó de 3 cuotas |

## 3. Cómo se mide el ahorro

Se usa la factura del operador de red (EMCALI o Celsia), nunca el monitor del negocio, normalizada por producción.

- **Línea base** (12 facturas iniciales):
  - i₀ = kVArh en exceso ÷ kWh: cuánta reactiva cobrable genera cada kWh.
  - M₀ = el factor M que tenía el cliente.
- **Cada mes:**
  - **Ahorro = (i₀ × kWh del mes × M₀ × D del mes) − cobro de reactiva facturado del mes.**
  - D es el cargo de distribución vigente ese mes.
- **Topes:** el ahorro no es menor que 0 ni mayor que el cobro base.

Si la producción baja, la base baja sola. Esto resuelve el reclamo del cliente (no pagar por un ahorro que no tuvo) y el del aliado (que no se mida con el equipo del negocio). Fórmula basada en la regla de cobro de la [CREG 015 de 2018](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_0015_2018.htm): kVArh en exceso × M × D.

## 4. Garantía y nivel de servicio

- Inductiva por debajo del 50 % de la activa en al menos el 98 % de las horas del mes.
- Cero cobro por reactiva capacitiva.
- Alerta antes de acumular 3 días con exceso en el mes (el factor M se activa con más de 10).
- Respuesta remota en 4 horas hábiles; visita en Cali en 24 a 48 horas.
- **Si vuelve el cobro por una falla del equipo:** ese mes el cliente no paga la tarifa del negocio, y el negocio le reembolsa el cobro con tope de 3 cuotas. La cuota del aliado se paga igual.
- **Exclusiones:** aumento de carga de más de 20 % en kVA sin aviso, armónicos (THD) fuera de lo pactado, o manipulación del tablero.
- Termografía y medición de capacitancia una vez al año; se cambia el condensador que pierda más del 10 %.
- Antes de instalar se mide el THD; si la distorsión de corriente pasa del 15 %, se usan reactancias de desintonía.

## 5. Números (36 meses, ahorro desde el mes 3)

| Cliente (ahorro al mes, banco) | Banco pagado | El cliente se queda con | Si comprara solo | El negocio gana al mes | Clientes para cubrir costos (año 1 / ingeniero en nómina / equipo completo) |
| --- | --- | --- | --- | --- | --- |
| $4 M, $20 M | mes 10 | $84 M | $116 M | $519 mil | 12 / 16 / 24 |
| $5 M, $25 M | mes 10 | $106 M | $145 M | $715 mil | 9 / 12 / 18 |
| $8,25 M, $30 M | mes 8 | $183 M | $250 M | $1,44 M | 4 / 6 / 9 |

- **Costo de atender un cliente:** unos $300.000–400.000 al mes. Incluye medidor, datos, nube, soporte, 2 mantenimientos al año, repuestos (2 % del banco al año) y reserva de garantía (1,5 % del ahorro).
- **Costos fijos:**
  - año 1: $6,2 M al mes (fundadores sin sueldo que venden, ingeniero por prestación de servicios a $5 M y $1,2 M de otros gastos);
  - con el ingeniero en nómina: $8,34 M;
  - con el equipo completo: $12,6 M.
- **Meta del año 1:** unos 10 clientes de $5 M de ahorro.

## 6. Qué es diferencia y qué no

El regulador de un banco automático (Circutor computer SMART/MAX, Lovato DCRG8F, Schneider VarPlus Logic) ya mide por etapa, cuenta maniobras, da alarmas y detecta sobrecompensación ([comparativo Circutor](https://circutor.com/docs/ComputersCompara_EN_LR.pdf), [Lovato DCRG8](https://datasheet.lovatoelectric.com/Power_factor_controllers_and_thyristor_modules/ENG/DCRG8.pdf), [Schneider VarPlus Logic](https://eshop.se.com/eg/varplus-logic-controller-12-step-output-vpl12n.html)). **Eso no es diferencia.**

Lo que sí es nuestro:
1. El cálculo hora a hora con la regla de la CREG.
2. El contador de días hacia el factor M.
3. La conciliación con la factura.
4. La financiación sin inversión.
5. La garantía con dinero de por medio.

**Mensajes del pitch:**
1. «Si vuelve el cobro, ese mes no nos paga y le devolvemos lo cobrado.»
2. «El ahorro se mide con su propia factura y una fórmula de una línea.»
3. «El equipo lo vende cualquiera. Nosotros vendemos el resultado.»

## 7. Garantías del aliado

**Innegociables:**
- Banco a su nombre como garantía mobiliaria ([Ley 1676 de 2013](http://www.secretariasenado.gov.co/senado/basedoc/ley_1676_2013.html)), con derecho a retirarlo.
- Pagaré con carta de instrucciones.
- Cuenta de recaudo o fiducia donde el aliado cobra primero.
- Póliza todo riesgo a su favor.
- Consulta en centrales de riesgo.
- Medición de THD antes de instalar.

**Flexibles:**
- Si el cliente tiene menos de 2 años de operación, un codeudor.
- La permanencia con el aliado solo dura hasta que se paga el banco.

## 8. Datos con fuente que sostienen el plan

| Dato | Valor | Fuente | Marca |
| --- | --- | --- | --- |
| Interés bancario corriente, noviembre de 2026 | 18,89 % EA (~1,45 % mensual); usura 28,34 % | [Superfinanciera](https://www.superfinanciera.gov.co/publicaciones/10116308/superfinanciera-certifica-el-interes-bancario-corriente/) | abierta |
| Tasa de política del Banco de la República | 12,25 % (30 de octubre de 2026) | [Superfinanciera](https://www.superfinanciera.gov.co/publicaciones/10116118/altas-tasas-de-interes-afectan-al-sector-productivo-y-a-las-personas-superfinanciero-cesar-ferrari/) | abierta |
| Leasing comercial | DTF + 13,77 EA | [BBVA, enero de 2026](https://www.bbva.com.co/content/dam/public-web/colombia/documents/empresas/productos/leasing/Tasas-leasing.pdf) | de proveedor |
| Reparto ESCO durante la recuperación | la ESCO recibe 80–85 % del ahorro | [Hawaii State Energy Office](https://energy.hawaii.gov/wp-content/uploads/2012/06/Pros-and-Cons-of-guaranteed-vs.-shared-energy-savings-2013.pdf); [AEE CEM](https://open-exam-prep.com/study-guides/aee-cem/espc-mv/14-1-espc-financing-structures) | abierta / guía de estudio |
| Reparto ESCO | no hay un estándar; se negocia caso a caso | [LBNL](https://bedes.lbl.gov/node/18468) | abierta |
| Compensadores de reactiva en la lista UPME de incentivos | sí, sin cambios en 2026 | [Resolución UPME 563 de 2026](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_upme_0563_2026.htm) | abierta |
| Sin certificado UPME no hay exclusión de IVA | — | [DIAN, oficio 3086 de 2026](https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_3086_2026.htm) | abierta |
| Incentivos de la Ley 1715 | deducción del 50 % de la inversión, depreciación acelerada y exclusión de IVA | [Ley 1715 de 2014](http://www.secretariasenado.gov.co/senado/basedoc/ley_1715_2014.html) | abierta |
| RETIE para bancos de condensadores | bancos de 5 kVAr o más necesitan certificado de producto (IEC 60831, IEC 61439/61921) | [Resolución 40284 de 2026, Libro 2, art. 2.3.9](https://www.minenergia.gov.co/documents/15920/Libro-2-Resolucion-40284-23-06-2026.pdf) | abierta |
| Vida útil de los condensadores | 130.000–240.000 horas; en 36 meses se usa el 11–20 % | [TDK PhaseCap](https://www.tdk-electronics.tdk.com/en/530352/products/product-catalog/components-for-power-factor-correction-and-harmonic-filtering/product-overview/phasecap-premium) | de proveedor |
| Se cambia el condensador cuando pierde | más del 10 % de capacitancia | [Schneider](https://download.schneider-electric.com/doc/PFCED111008EN/PFCED111008EN_web.pdf) | de proveedor |
| Vida del contactor para condensadores | 300.000 maniobras | [Schneider LC1DFK](https://eshop.se.com/ae/capacitor-contactor-tesys-d-12-5-kvar-at-400-v-50-hz-coil-230-v-ac-50-60-hz-lc1dfkp7.html) | de proveedor |
| Mantenimiento recomendado | 2 veces al año | [Fluke](https://www.fluke.com/es-co/informacion/blog/calidad-electrica/solucion-de-problemas-para-los-capacitores-de-correccion-del-factor-de-potencia) | de proveedor |
| Medidor de energía con comunicación | Shelly Pro 3EM-400: 272,90 € | [Shelly](https://www.shelly.com/es/products/shelly-pro-3em-400) | de proveedor |
| Salario de ingeniero electricista en Cali | $3,5–5 M | [Computrabajo](https://co.computrabajo.com/trabajo-de-ingeniero-electricista-en-valle-del-cauca) | de prensa / portal |
| Salario mínimo 2026 | $1.750.905 | [Decreto 0159 de 2026](https://normograma.mintic.gov.co/mintic/compilacion/docs/decreto_0159_2026.htm) | abierta |
| Banco instalado | $12–18 M (150 kVAr), $25–40 M (300 kVAr) | [Nova Grid, 2026](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/) | de proveedor |

## 9. Cómo nos volvemos indispensables después del mes 36

Segunda discusión del consejo, en dos rondas. **Los 4 roles eligieron lo mismo:** el banco pasa a ser del cliente y nos ganamos la renovación por el valor del servicio, no con candados.

**Se descartó que el cliente nunca sea dueño del banco** (energía como servicio, como [Atera](https://forbes.co/2025/09/29/negocios/celsia-y-brookfield-crean-atera)):
- el cliente no quiere pagar el banco varias veces;
- el aliado tendría capital inmovilizado durante años, sin beneficio tributario adicional;
- el jurado lo leería como un amarre.

### Por qué el cliente nos sigue necesitando (razones técnicas)

1. **La planta cambia.** Si se instalan variadores, un banco sin reactancia puede entrar en resonancia cerca del 5.º armónico, recalentarse y disparar protecciones ([IIT/IEEE PES](https://www.ece.iit.edu/~flueck/chicago_pes/2014/PES-Dec10-TCI-Harmonics.pdf)). Con más carga, el banco queda corto. Alguien tiene que medir y redimensionar.
2. **La norma cambia.** Las reglas de reactiva cambiaron dos veces en seis años (CREG 015 de 2018, 199 de 2019, [101 035 de 2024](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_101-35_2024.htm)). Cada cambio hay que recalcularlo hora a hora.
3. **Paneles solares, con cuidado.** La solar baja la energía activa comprada y puede hacer volver el cobro. Pero el [Decreto 0929 de 2023](https://www.ambitojuridico.com/sites/default/files/2023-06/Decreto-0929-23.pdf) exime de reactiva a la autogeneración a pequeña escala con renovables (1 MW o menos, registrada como AGPE; [concepto CREG 11437 de 2025](https://gestornormativo.creg.gov.co/gestor/entorno/docs/concepto_creg_0011437_2025.htm)).
   - **Solo aplica** a plantas de más de 1 MW, no registradas o colectivas.
   - Para las demás, el servicio que se vende es **ayudar a registrarse como AGPE**.

### La renovación (se ofrece desde el mes 30)

| Punto | Acuerdo | Rango del debate |
| --- | --- | --- |
| Precio | **$480.000 al mes**, ~$450.000 si paga el año anticipado | cliente $350–500 mil; jurado $450 mil; finanzas $600 mil |
| Permanencia | **12 meses**, renovables | el cliente no acepta más de 12 sin descuento |
| Incluye | Vigilancia del factor M, conciliación con la factura, 1 mantenimiento al año (termografía y capacitancia), redimensionamiento si cambia la carga o se instala solar, actualización por cambios regulatorios, huella de carbono básica (que [MinCIT](https://www.mincit.gov.co/prensa/noticias/industria/calculadora-de-huella-de-carbono-empresarial-2025) calcula gratis) | — |
| Garantía | El mes con cobro no paga tarifa, y se le reembolsa el cobro: **hasta 3 cuotas por evento y 6 al año** | finanzas 3 por evento; cliente 6 al año; jurado 12 al año |
| Si no renueva | El medidor y los datos (CSV hora a hora de 36 meses) quedan del cliente. El panel sigue en modo lectura y el regulador queda accesible. **Solo se apaga el servicio**: alertas, conciliación y garantía. La garantía de fábrica del aliado sigue | los 4 de acuerdo; el aliado se retira si se bloquean el regulador o los datos |

### Ventas adicionales con los datos de la planta

| Servicio | Cobro | Fuente o referencia |
| --- | --- | --- |
| Revisión del contrato de energía del no regulado (el mayor valor) | 20 % del ahorro del primer año, solo si hay ahorro | La intermediación de comercializadores suma ~$59,58 por kWh ([Superservicios, vía Portafolio](https://www.portafolio.co/energia/superservicios-advierte-impacto-de-intermediarios-en-precio-final-de-energia-y-pide-revisar-formacion-tarifaria-492885)) |
| Estudio de calidad de energía (armónicos, desbalance, consumo en vacío) | ~$4 M (supuesto, hay que cotizar) | Consumo en vacío: en un caso de Schneider, el 37 % de la carga base era desperdicio ([Schneider](https://perspectives.se.com/energy-efficiency/industrial-base-load-an-overlooked-opportunity-for-savings)) |
| Ampliación del banco, filtros de armónicos y reemplazo de condensadores | Comisión del aliado: 5 %, 7 % y 5 %, pagada 15 días después de que el cliente le pague | Oferta del aliado |
| Apoyo a ISO 50001, solo si se lo exigen al cliente | ~US$7.500 por planta como referencia | [CEC](https://www.cec.org/files/documents/iso/cec_iso_program_description_sp.pdf) |
| Registro como AGPE cuando instale solar | por cotizar | Decreto 0929 de 2023 |

### Números (cliente de $5 M de ahorro al mes y banco de $25 M, 5 años)

| Opción | Margen por cliente en 5 años | Margen ÷ costo de conseguirlo |
| --- | --- | --- |
| Solo 36 meses | $25,4 M | 7,7 |
| Cliente nunca dueño | $37,2 M (con 30 % menos de clientes) | 7,9 |
| Solo renovación de soporte | $29,0 M | 8,8 |
| **Consenso: renovación + ventas adicionales** | **~$34 M** | **~10** |

Supuestos de finanzas: renueva el 70 % de los clientes en el año 4 y el 85 % de ellos en el año 5; atender un cliente en la renovación cuesta ~$212.000 al mes; las ventas adicionales suman unos $4 M por cliente; conseguir un cliente cuesta $3,3 M.

**Frase del pitch:** «El banco es suyo; el riesgo de que vuelva el cobro, no. Cada vez que cambia su planta o la norma, nosotros lo recalculamos y, si fallamos, lo pagamos.»

## 10. Supuestos que hay que validar

| Supuesto | Cómo validarlo |
| --- | --- |
| Que un aliado acepte 1,4 % mensual, fiducia y 5 % de comisión | Llamar a 2 proveedores (Tablesa en Yumbo, Nova Grid u otro) |
| Que el cliente acepte el 25 % después | Entrevistas a 3–5 empresas: «¿le parece justo el 25 % a cambio de la garantía?» |
| Que haya empresas con ahorro de $4 M al mes o más | Facturas reales |
| Costo real del monitoreo y del ingeniero | Cotizaciones |
| Que el RETIE exija o no un dictamen de inspección para instalar el banco | Leer el libro de instalaciones de la Resolución 40284 de 2026 |
| Contrato (fiducia, garantía mobiliaria, deducción del aliado) | Revisión de un abogado y un contador |
