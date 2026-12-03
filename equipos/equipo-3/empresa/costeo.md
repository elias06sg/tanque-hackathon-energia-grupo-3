# Costeo

Cada supuesto lleva fuente o prueba. Si usan una hoja de cálculo, súbanla como `costeo.xlsx` y dejen aquí un resumen.

Detalle en:
- [../investigacion/plan-consenso.md](../investigacion/plan-consenso.md): el plan y sus fuentes;
- [../investigacion/evaluacion-plan.md](../investigacion/evaluacion-plan.md): la empresa a 5 años.

Cálculos en [plan_consenso.py](../investigacion/plan_consenso.py) y [evaluacion_plan.py](../investigacion/evaluacion_plan.py).

## Cuánto cuesta conseguir un cliente

- **Unos $3,3 M por cliente:** el tiempo del comercial, que cierra ~1,5 clientes al mes, más la visita técnica de ~$0,5 M. Supuesto de finanzas.
- Revisión de las 12 facturas: trabajo interno, gratis para el cliente.
- Diagnóstico en planta: si el cliente no firma, lo paga ($1,5 M); si firma, se le descuenta.
- Canales: venta directa a gerentes financieros y jefes de mantenimiento, gremios industriales, y referidos de comercializadores y consultores.

## Cuánto cuesta atenderlo

| Concepto | Valor | Fuente | Marca |
| --- | --- | --- | --- |
| Banco instalado | $12–18 M (150 kVAr), $25–40 M (300 kVAr) | [Nova Grid, 2026](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/) | de proveedor |
| Medidor con comunicación | Shelly Pro 3EM-400: 272,90 € (~$1,2 M). Con 4G e instalación, ~$2,5 M, unos $70.000 al mes en 36 meses | [Shelly](https://www.shelly.com/es/products/shelly-pro-3em-400) | de proveedor |
| Datos y nube | ~$35.000 al mes | supuesto | — |
| Soporte del ingeniero | 2 horas al mes, ~$72.000 | supuesto | — |
| Mantenimiento | 2 visitas al año (~$600.000 al año) | [Fluke](https://www.fluke.com/es-co/informacion/blog/calidad-electrica/solucion-de-problemas-para-los-capacitores-de-correccion-del-factor-de-potencia) recomienda 2 al año; el costo es supuesto | de proveedor |
| Repuestos | 2 % del banco al año | supuesto, con la vida útil de [TDK](https://www.tdk-electronics.tdk.com/en/530352/products/product-catalog/components-for-power-factor-correction-and-harmonic-filtering/product-overview/phasecap-premium) | — |
| Reserva de garantía | 1,5 % del ahorro | supuesto | — |
| **Total por cliente** | **~$300.000–400.000 al mes** en el contrato; ~$212.000 en la renovación | cálculo propio | — |

El banco lo financia el aliado, no nosotros. El cliente lo **compra a plazos y es dueño desde el día 1**; el aliado guarda el título como garantía (reserva de dominio) hasta que se paga. El cliente paga el costo y los intereses con el 80 % del ahorro. Al ser dueño, el cliente puede deducir hasta el 50 % del banco en renta (Ley 1715): con un banco de $25 M y una tarifa del 35 %, hasta ~$4,4 M menos de impuesto. Por confirmar con un contador.

## Quién paga y cuánto

Paga la empresa, con parte del ahorro. Un solo plan:

| Etapa | Paga | Para quién |
| --- | --- | --- |
| Consulta, cálculo del ahorro y montaje (mes 1–2) | nada | — |
| Visita del ingeniero | $1,5 M solo si no firma | nosotros |
| Mes 3 hasta pagar el banco (~mes 10) | 80 % del ahorro | 72 puntos al aliado, 8 a nosotros |
| Hasta el mes 36 | 25 % del ahorro | nosotros |
| Renovación anual (opcional) | 10 % del ahorro, mínimo $400.000 | nosotros |

**Ejemplo a 36 meses** (ahorro desde el mes 3; tasa del aliado 1,3–1,4 % mensual):

| Cliente (ahorro al mes, banco) | Banco pagado | El cliente se queda con | Si comprara solo | Nos queda al mes, ya descontado el costo de atenderlo |
| --- | --- | --- | --- | --- |
| $5 M, $25 M | mes 10 | $106 M | $145 M | $715.000 |
| $8,25 M, $30 M | mes 8 | $183 M | $250 M | $1,44 M |

### Cuándo nos llega la plata y cómo la protegemos

Con un cliente de $5 M, nos llegan unos $3,2 M entre los meses 3 y 10 (8 puntos del 80 %) y unos $32,5 M entre los meses 11 y 36 (25 %). **Cerca del 90 % del ingreso llega cuando el banco ya está pagado y es del cliente.** Para protegerlo:
- **Multa por retiro anticipado:** el contrato de servicio dura 36 meses. Si el cliente se retira antes, paga el 70 % de las cuotas del 25 % que le faltan, calculadas con el ahorro promedio de los últimos 12 meses sin contar meses con falla: ~$23 M si se va en el mes 11, ~$11 M en el mes 24 y ~$3,5 M en el mes 33 (ahorro de $5 M). El 70 % equivale a la ganancia que perdemos, porque dejamos de gastar en atenderlo. Por confirmar con un abogado.
- **Lo que más lo retiene es ver el valor cada mes:** un informe con las fallas que evitamos, el riesgo del factor M y la garantía. La multa es el último recurso. La garantía del fabricante (1 a 2 años, supuesto) solo ayuda mientras dure.
- **La garantía del fabricante y el mantenimiento van atados a nuestro servicio.**
- **La garantía se reparte:** mientras se paga el banco, las fallas del equipo las cubre la garantía del fabricante (el aliado), porque él recibe 72 de los 80 puntos. Desde el mes 11 la cubrimos nosotros con la reserva del 1,5 % del ahorro. Pendiente de acordar con el aliado.

### Cuánto cuesta la garantía desde el mes 11 y si alcanza la reserva

Desde el mes 11 la garantía es toda nuestra. Ya está dentro del costo de atender a cada cliente (~$340 mil al mes), en dos partes:

| Parte | Cliente de $5 M y banco de $25 M |
| --- | --- |
| Reserva de garantía (1,5 % del ahorro) | ~$75.000 al mes; junta ~$2,5 M en 36 meses. **Paga la devolución al cliente** |
| Repuestos (2 % del banco al año) | ~$42.000 al mes, ~$0,5 M al año, para cambiar condensadores |
| **Lo que cuesta una falla que llega a la factura** | **~$1,85 M en total**, de dos partes: **devolución al cliente** del cobro de reactiva, ~$0,8 M (supuesto), que sale de la reserva; **y el mes que no cobramos**, ~$1,05 M (25 % del ahorro de ese mes, que baja a $4,2 M por el cobro), que **no sale de la reserva**: es ingreso que deja de entrar, y en el modelo se lleva como menor ingreso (ver abajo). La reparación sale de repuestos |
| **Tope de la devolución** | 2 cuotas por falla (~$2,5 M) y 4 al año: igual a lo que junta la reserva de un cliente en 36 meses |
| **Fallas que aguanta la reserva** | ~3 devoluciones normales (~$0,8 M) o 1 devolución con tope (con factor M) por cliente. El mes que no cobramos va aparte, como menor ingreso |

- **Por qué creemos que alcanza:**
  - un condensador dura entre 130.000 y 240.000 horas, y en 36 meses usa entre el 11 % y el 20 % de su vida ([TDK](https://www.tdk-electronics.tdk.com/en/530352/products/product-catalog/components-for-power-factor-correction-and-harmonic-filtering/product-overview/phasecap-premium));
  - el software avisa antes de que la falla llegue a la factura, y en ese caso solo se gasta en repuestos;
  - la reserva es de todos los clientes juntos: si uno tiene dos fallas y otro ninguna, se compensa.
- **La reserva es de todos los clientes juntos.** Hasta el mes 10 las fallas del equipo las cubre el fabricante, así que la reserva se usa poco: solo cuando la falla es de nuestro servicio. Con 5 clientes grandes (~$124.000 al mes cada uno), al mes 11 hay hasta ~$5 M.
- **Fondo inicial de garantía: $2 M** de la caja del piloto, para las fallas de nuestro servicio antes de que la reserva se llene.
- **Falla de un lote completo:** si golpea a varios clientes a la vez, es defecto de fábrica y lo cubre la garantía del fabricante mientras dure (por confirmar con el aliado). **Después, nos toca a nosotros**, con la reserva y el tope por cliente. No instalamos el mismo lote en todos los clientes.
- **Stock inicial de repuestos:** lo ideal es que el aliado lo deje en consignación en Cali. Si no, se compra en el piloto: ~$1,5 M (supuesto, por cotizar), y la caja del piloto subiría a ~$21,5–23,5 M.
- **Si fallan más de lo esperado:** el tope de la garantía (2 cuotas por falla y 4 al año) limita la pérdida, y la diferencia sale de nuestro margen. **Cuántas fallas hay de verdad es un supuesto**, por confirmar con el piloto.

### Cuánto se demora en pagar el banco

El aliado pone la plata del banco y de la instalación. El contrato no fija los meses. Dice: «el 80 % del ahorro va al aliado (72 puntos) **hasta que la deuda llegue a cero**». Antes de firmar lo calculamos como un crédito.

**Ejemplo:** banco de $25 M, interés de 1,3 % mensual y ahorro de $5 M al mes, del que van al aliado $3,6 M.

| Mes | Debe | + Interés | − Pago al aliado | Queda |
| --- | --- | --- | --- | --- |
| 3 | $25,0 M | $0,33 M | $3,60 M | $21,7 M |
| 4 | $21,7 M | $0,28 M | $3,60 M | $18,4 M |
| 5 | $18,4 M | $0,24 M | $3,60 M | $15,0 M |
| 6 | $15,0 M | $0,20 M | $3,60 M | $11,6 M |
| 7 | $11,6 M | $0,15 M | $3,60 M | $8,2 M |
| 8 | $8,2 M | $0,11 M | $3,60 M | $4,7 M |
| 9 | $4,7 M | $0,06 M | $3,60 M | $1,2 M |
| 10 | $1,2 M | $0,02 M | $1,18 M | **$0** |

**Si el ahorro real sale menor:**

| Ahorro real | Pago al aliado al mes | Pagos | Termina en |
| --- | --- | --- | --- |
| 100 % ($5 M) | $3,6 M | 8 | mes 10 |
| 70 % ($3,5 M) | $2,5 M | 11 | mes 13 |
| 50 % ($2,5 M) | $1,8 M | 16 | mes 18 |

En los tres casos se paga antes del mes 36, gracias a dos reglas:
1. El banco no cuesta más de 5–6 veces el ahorro mensual.
2. Prometemos con el 80 % del ahorro del diagnóstico.

Cada mes la cuenta de recaudo le paga al aliado y el informe muestra cuánto falta.

**Pendiente:** acordar con el aliado qué pasa si en el mes 36 no se ha pagado (alargar el plazo, que el cliente pague el saldo o que el aliado asuma la pérdida). También de dónde saca el aliado la plata para cada banco.

Otros ingresos:
- **Comisión del aliado:** 5 % del banco (2 % al entregarlo y 3 % al terminar de pagarse), según su oferta en la simulación. **Pendiente:** negociar 10 % al instalar.
- **Servicios adicionales:** revisión del contrato de energía (20 % del ahorro del primer año) y estudios de calidad de energía.

## Costos fijos mensuales

Son los que se pagan haya o no clientes. Crecen por **etapas**: solo se pasa a la siguiente cuando el 25 % de los clientes alcanza para pagarla. Cálculo en [costeo_fijos.py](../investigacion/costeo_fijos.py).

| Concepto | 1. Piloto | 2. Ingeniero por prestación de servicios | 3. Ingeniero en nómina | 4. Equipo completo |
| --- | --- | --- | --- | --- |
| Otros gastos (detalle abajo) | $1,20 M | $1,20 M | $1,20 M | $1,20 M |
| Transporte de ventas (venden los fundadores) | $0,30 M | — | — | — |
| Ingeniero electricista | por proyecto, ~$1,5 M por cliente (va en el costo de conseguirlo) | $5,00 M | $7,11 M | $7,11 M |
| Comercial | — | — | — | $3,75 M |
| Coworking | — | — | — | $0,50 M |
| **Total al mes** | **$1,5 M** | **$6,2 M** | **$8,3 M** | **$12,6 M** |

**Otros gastos (todas las etapas):**

| Gasto | Al mes |
| --- | --- |
| Contador externo | $500.000 |
| Nube y software base (servidor, base de datos, dominio, correo) | $200.000 |
| Celulares e internet | $150.000 |
| Póliza de responsabilidad civil | $150.000 |
| Cámara de comercio, banco y 4x1000 | $100.000 |
| Imprevistos | $100.000 |
| **Total** | **$1.200.000** |

**Cómo se calculan los sueldos:**
- **Ingeniero:** $5 M de sueldo (el rango en Cali es $3,5–5 M, según [Computrabajo](https://co.computrabajo.com/trabajo-de-ingeniero-electricista-en-valle-del-cauca)).
  - Por prestación de servicios cuesta $5 M.
  - En nómina cuesta $7,11 M: se le suma un 42 % de prestaciones.
- **Las prestaciones (lo que paga el empleador):**
  - pensión 12 %;
  - caja de compensación 4 %;
  - cesantías 8,33 % e intereses de cesantías 1 %;
  - prima 8,33 %;
  - vacaciones 4,17 %;
  - ARL: 4,35 % para el ingeniero, que trabaja con electricidad (riesgo IV), y 0,52 % para el comercial (riesgo I).

  Salud, SENA e ICBF no se pagan por sueldos de menos de 10 salarios mínimos (art. 114-1 del Estatuto Tributario).
- **Comercial:** $2,5 M de sueldo más auxilio de transporte, porque gana menos de 2 salarios mínimos. Con prestaciones cuesta $3,75 M. Sus comisiones van en el costo de conseguir cada cliente.
- Los valores de los otros gastos y del auxilio de transporte de 2026 son **supuestos por cotizar**.

### Cuántos clientes hacen falta para cubrir los costos fijos

Un cliente deja poco mientras paga el banco (8 puntos del 80 %). La plata de verdad llega en la etapa del 25 %:
- **cliente de $5 M:** $1,25 M − $0,34 M de atenderlo − $0,04 M de ingreso perdido por fallas = **$0,87 M al mes**;
- **cliente de $8,25 M:** $2,06 M − $0,40 M de atenderlo − $0,07 M de ingreso perdido por fallas = **$1,60 M al mes**.

El ingreso perdido por fallas es el mes que no cobramos cuando vuelve el cobro: con 1 falla en los 26 meses del 25 %, son ~$1,05 M ÷ 26 ≈ $40.000 al mes (~$67.000 en el cliente grande). Va como **menor ingreso**, no como gasto de la reserva. La reserva solo paga la devolución al cliente.

| Etapa | Costo fijo | Clientes de $5 M en la etapa del 25 % | Clientes de $8,25 M en la etapa del 25 % |
| --- | --- | --- | --- |
| 1. Piloto | $1,5 M | 2 | 1 |
| 2. Ingeniero por prestación de servicios | $6,2 M | 8 | 4 |
| 3. Ingeniero en nómina | $8,3 M | 10 | 6 |
| 4. Equipo completo | $12,6 M | 15 | 8 |

**Regla:** no se pasa a la siguiente etapa hasta tener esos clientes **ya en la etapa del 25 %**, no recién firmados.

**Ejemplo:** con 4 clientes grandes en el 25 % se puede contratar al ingeniero por prestación de servicios. Mientras tanto, el ingeniero se paga por proyecto (~$1,5 M por cliente).

## Costos de arranque (una sola vez)

| Concepto | Valor | Nota |
| --- | --- | --- |
| Constitución de la S.A.S. y registro en la Cámara de Comercio de Cali | ~$0,5 M | supuesto, por cotizar |
| Registro de la marca en la SIC | ~$1,5 M | supuesto, por cotizar |
| Software (panel, alertas, lectura de facturas) | $0 en caja | lo desarrollan los fundadores |
| Analizador de red | lo trae el ingeniero por proyecto (preferimos uno que tenga el suyo) o se alquila; comprarlo cuesta ~$15–40 M | supuesto, por cotizar |
| Medidor de cada cliente | $2,5 M al instalar | se recupera en el costo de atender (~$70.000 al mes) y lo cubre la comisión del aliado |
| **Total antes del primer cliente** | **~$2 M** | se suma a la caja del piloto |

## Resumen: cuánto cuesta un cliente y cuánto deja

| | Cliente de $5 M | Cliente de $8,25 M |
| --- | --- | --- |
| Conseguirlo (una vez) | ~$1,5 M en el piloto (ingeniero por proyecto); $3,3 M con comercial | igual |
| Medidor (una vez) | $2,5 M | $2,5 M |
| Atenderlo (al mes) | ~$0,34 M | ~$0,40 M |
| Nos deja al mes mientras paga el banco | ~$0,06 M (8 puntos del 80 % menos atenderlo) | ~$0,26 M |
| Nos deja al mes en la etapa del 25 % (ya restando el mes de falla) | ~$0,87 M | ~$1,60 M |
| Nos deja al mes en promedio (36 meses) | ~$0,72 M | ~$1,44 M |

## Cómo arranca: piloto

Si se arranca con el equipo completo y clientes de $5 M, hace falta **poner unos $160 M** antes de ganar plata. El negocio recibe poco mientras el cliente paga el banco, y los sueldos corren desde el primer día. Si además el ahorro real sale 30 % menor, se pierde plata.

Por eso se arranca con un **piloto**:

| Piloto (año 1) | Valor |
| --- | --- |
| Clientes | 5 grandes, con ahorro de $8 M al mes o más |
| Equipo | Fundadores sin sueldo que venden; ingeniero externo por proyecto (~$1,5 M por cliente: medir, diseñar para el aliado y revisar la instalación); ~$1,5 M al mes de gastos |
| Comisión del aliado | 10 % del banco al instalar (pendiente de negociar) |
| **Caja que hay que poner** | **~$20–22 M**: ~$11 M del piloto, ~$5 M más por pagar el ingeniero por proyecto, ~$2 M de arranque y $2 M de fondo inicial de garantía (aproximado) |
| **Deja de perder plata** | **alrededor del mes 8–10** |
| Si el ahorro real sale 30 % menor | ~$44 M de caja; deja de perder en el mes 23 |

Después del piloto: ~9 clientes al año, y se contrata personal solo cuando ya esté entrando el 25 %.

| Escenario a 5 años | Caja mínima | Equilibrio | VPN (25 % EA) |
| --- | --- | --- | --- |
| Piloto con clientes de $8,25 M | −$11 M | mes 8 | +$478 M |
| Piloto con clientes de $5 M | −$57 M | mes 24 | +$88 M |
| Equipo completo desde el inicio con clientes de $5 M | −$162 M | mes 23 | +$156 M |
| Lo mismo con ahorro real 30 % menor | −$368 M | mes 40 | −$220 M |

La tabla de 5 años viene de [evaluacion-plan.md](../investigacion/evaluacion-plan.md) y supone una visita de $0,5 M. Con el ingeniero por proyecto, la caja del piloto pasa de −$11 M a unos −$20–22 M.

## Cómo se financia: primero validar, después pedir

El piloto (~$20–22 M) **se pedirá a terceros**, pero no antes de tener evidencia. Va en dos etapas:

| Etapa | Qué se hace | Plata | Quién la pone |
| --- | --- | --- | --- |
| **0. Validar (1–2 meses)** | Facturas de 5 plantas, reunión con el aliado y 1 diagnóstico real | ~$1–2 M (transporte y alquiler del analizador por un día) | Los fundadores |
| **1. Piloto (año 1)** | 5 clientes grandes | ~$20–22 M; podría bajar a ~$12–15 M si el aliado paga el 10 % al instalar y deja los repuestos en consignación (supuesto) | Se pide **solo si la etapa 0 sale bien** |

**Para pedir la plata tiene que haber:**
- facturas de 5 plantas, y en al menos 3 un cobro de reactiva de $5 M al mes o más;
- el aliado aceptando por escrito financiar los bancos;
- cartas de intención firmadas por los gerentes financieros de al menos 1 a 3 plantas.

**A quién se pide:** convocatorias de capital semilla, que no se devuelven ni ceden parte de la empresa (hay que revisar cuáles están abiertas), o inversionistas ángeles, que piden una parte. Un préstamo bancario no conviene: una empresa nueva y sin ventas tendría que dar garantías personales.

**En el pitch:** «Primero validamos con nuestra plata (~$1–2 M): facturas de 5 plantas, respuesta del aliado y cartas de intención. Si se cumple, pediremos entre $12 y $22 M para el piloto, según lo que acepte el aliado.»

## Cómo escala

- Los bancos los pone y financia el aliado, así que crecer no exige comprar equipos.
- Cada cliente deja ingreso durante 36 meses, y después la renovación y los servicios adicionales.
- El software atiende a muchos clientes con el mismo equipo de soporte.
- Se empieza en Cali y el Valle (EMCALI y Celsia), con 1.010 usuarios no regulados (XM, 2022). Hacen falta ~41 clientes en 5 años. Si no alcanzan los del Valle, se sale a otras zonas industriales: la regla de la CREG es nacional y el Valle es el 17 % de los no regulados del país.

## Supuestos y su fuente

| Supuesto | Valor | Fuente o prueba | Marca |
| --- | --- | --- | --- |
| Umbral de cobro de reactiva inductiva | 50 % de la energía activa, por hora | [CREG 015 de 2018](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_0015_2018.htm) | abierta |
| Cargo de distribución EMCALI, nivel 2 | $152–165 por kWh (enero a abril de 2026) | [Tarifas EMCALI 2026](https://www.emcali.com.co/documents/d/guest/tarifas-enero-junio) | abierta |
| Interés bancario corriente | 18,89 % EA (~1,45 % mensual), noviembre de 2026 | [Superfinanciera](https://www.superfinanciera.gov.co/publicaciones/10116308/superfinanciera-certifica-el-interes-bancario-corriente/) | abierta |
| Tasa del aliado | 1,3–1,4 % mensual con certificado UPME | consejo simulado; **validar con el aliado** | — |
| Reparto en contratos de ahorros compartidos | la ESCO recibe 80–85 % del ahorro mientras recupera la inversión | [Hawaii State Energy Office](https://energy.hawaii.gov/wp-content/uploads/2012/06/Pros-and-Cons-of-guaranteed-vs.-shared-energy-savings-2013.pdf) | abierta |
| Porcentajes 80 / 25 / 10 % | — | consejo simulado; validar en entrevistas | — |
| Ingeniero electricista en Cali | $3,5–5 M al mes | [Computrabajo](https://co.computrabajo.com/trabajo-de-ingeniero-electricista-en-valle-del-cauca) | portal de empleo |
| Salario mínimo 2026 | $1.750.905 | [Decreto 0159 de 2026](https://normograma.mintic.gov.co/mintic/compilacion/docs/decreto_0159_2026.htm) | abierta |
| Vida útil de los condensadores | 130.000–240.000 horas | [TDK](https://www.tdk-electronics.tdk.com/en/530352/products/product-catalog/components-for-power-factor-correction-and-harmonic-filtering/product-overview/phasecap-premium) | de proveedor |
| Incentivos de la Ley 1715 para compensadores de reactiva | deducción del 50 % en renta, exclusión de IVA, depreciación acelerada; los toma el cliente porque es el dueño (por confirmar si aplica con compra financiada) | [Ley 1715](http://www.secretariasenado.gov.co/senado/basedoc/ley_1715_2014.html), [UPME 563 de 2026](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_upme_0563_2026.htm) | abierta |
| Clientes con ahorro de $5 M al mes o más en el Valle | no lo encontré | facturas reales | — |
| Precio real del banco con el aliado y comisión | no lo encontré | **pendiente:** llamar al aliado | — |
| Pago del ingeniero por proyecto | ~$1,5 M por cliente | supuesto; **pendiente:** cotizar con 2 o 3 ingenieros | — |
