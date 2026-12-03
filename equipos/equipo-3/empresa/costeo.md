# Costeo

Cada supuesto lleva fuente o prueba. Si usan una hoja de cálculo, súbanla como `costeo.xlsx` y dejen aquí un resumen.

Detalle en:
- [../investigacion/plan-consenso.md](../investigacion/plan-consenso.md): el plan y sus fuentes;
- [../investigacion/evaluacion-plan.md](../investigacion/evaluacion-plan.md): la empresa a 5 años.

Cálculos en:
- [plan_consenso.py](../investigacion/plan_consenso.py) y [evaluacion_plan.py](../investigacion/evaluacion_plan.py): el plan y la empresa a 5 años;
- [costeo_fijos.py](../investigacion/costeo_fijos.py): costos fijos;
- [costeo_caja.py](../investigacion/costeo_caja.py): margen, utilidad y caja mes a mes.

## Cuánto cuesta conseguir un cliente

- **Unos $3,3 M por cliente:** el tiempo del comercial, que cierra ~1,5 clientes al mes, más la visita técnica de ~$0,5 M. Supuesto de finanzas.
- Revisión de las 12 facturas: trabajo interno, gratis para el cliente.
- Diagnóstico en planta: si el cliente no firma, lo paga ($1,5 M); si firma, se suma a lo que financia el aliado y se paga con el 80 %.
- Canales: venta directa a gerentes financieros y jefes de mantenimiento, gremios industriales, y referidos de comercializadores y consultores.

## Cuánto cuesta atenderlo

| Concepto | Valor | Fuente | Marca |
| --- | --- | --- | --- |
| Banco instalado | **150 kVAr: $13,9–16,2 M; 300 kVAr: $28,8–34,0 M** (Tablesa, Nova Grid y CELCO, detalle en [cotizaciones.md](../investigacion/cotizaciones.md)). Usamos **$15 M** para el cliente de $5 M y **$30 M** para el de $8,25 M | cotizaciones de 3 proveedores; antes, rango de [Nova Grid, 2026](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/) | de proveedor |
| Medidor con comunicación | Shelly Pro 3EM-400: 272,90 € (~$1,2 M). Con 4G e instalación, ~$2,5 M. Lo financia el aliado y se paga con el 80 %; si no acepta, son unos $70.000 al mes en 36 meses | [Shelly](https://www.shelly.com/es/products/shelly-pro-3em-400) | de proveedor |
| Datos y nube | ~$35.000 al mes | supuesto | — |
| Soporte del ingeniero | 2 horas al mes, ~$72.000 | supuesto | — |
| Mantenimiento | 2 visitas al año (~$600.000 al año) | [Fluke](https://www.fluke.com/es-co/informacion/blog/calidad-electrica/solucion-de-problemas-para-los-capacitores-de-correccion-del-factor-de-potencia) recomienda 2 al año; el costo es supuesto | de proveedor |
| Repuestos | 2 % del banco al año | supuesto, con la vida útil de [TDK](https://www.tdk-electronics.tdk.com/en/530352/products/product-catalog/components-for-power-factor-correction-and-harmonic-filtering/product-overview/phasecap-premium) | — |
| Reserva de garantía | 1,5 % del ahorro | supuesto | — |
| **Total por cliente** | **~$330.000–400.000 al mes** en el contrato, contando el medidor por si el aliado no lo financia (~$260.000–330.000 sin él); ~$212.000 en la renovación | cálculo propio | — |

El banco, el medidor y el ingeniero los financia el aliado, no nosotros. El cliente compra el banco **a plazos y es dueño desde el día 1**; el aliado guarda el título como garantía (reserva de dominio) hasta que se paga. El cliente paga todo, con intereses, con el 80 % del ahorro. Al ser dueño, el cliente puede deducir hasta el 50 % del banco en renta (Ley 1715): con un banco de $15 M y una tarifa del 35 %, hasta ~$2,6 M menos de impuesto. Por confirmar con un contador.

## Quién paga y cuánto

Paga la empresa, con parte del ahorro. Un solo plan:

| Etapa | Paga | Para quién |
| --- | --- | --- |
| Consulta, cálculo del ahorro y montaje (mes 1–2) | nada | — |
| Visita del ingeniero | $1,5 M solo si no firma; si firma, se suma a lo que financia el aliado | nosotros |
| Mes 3 hasta pagar todo (~mes 8–9) | 80 % del ahorro | 72 puntos al aliado, 8 a nosotros |
| Hasta el mes 36 | 25 % del ahorro | nosotros |
| Renovación anual (opcional) | 10 % del ahorro, mínimo $400.000 | nosotros |

**El 80 % paga toda la instalación.** El aliado financia, y el cliente paga con 72 de los 80 puntos:
- el banco instalado;
- el medidor con 4G ($2,5 M);
- el trabajo del ingeniero ($1,5 M): medir, diseñar el banco y revisar la instalación.

El aliado paga el medidor y el ingeniero al instalar, y los suma a la deuda. Así nosotros casi no ponemos plata por cada cliente. Con un banco de $15 M (precio cotizado de 150 kVAr), la deuda queda en $19 M, unas 3,8 veces el ahorro mensual: muy por debajo del tope de 5–6 veces. **Pendiente de acordar con el aliado.**

**Ejemplo a 36 meses** (ahorro desde el mes 3; tasa del aliado 1,3 % mensual; cálculo en [costeo_caja.py](../investigacion/costeo_caja.py)):

| Cliente (ahorro al mes, banco) | Deuda con el aliado | Todo pagado | El cliente se queda con | Si comprara solo | Nos queda al mes en la etapa del 25 % |
| --- | --- | --- | --- | --- | --- |
| $5 M, $15 M | $19 M | mes 8 | $112 M | $154 M | ~$0,98 M |
| $8,25 M, $30 M | $34 M | mes 9 | $181 M | $249 M | ~$1,71 M |

«Si comprara solo» es lo que ahorraría en 34 meses menos el banco y el ingeniero, pagados de contado. A cambio de esa diferencia, el cliente no pone plata, tiene el medidor, la vigilancia y la garantía.

### Cuándo nos llega la plata y cómo la protegemos

Con un cliente de $5 M, nos llegan unos $2,4 M entre los meses 3 y 8 (8 puntos del 80 %) y unos $34 M entre los meses 9 y 36 (25 %). **Cerca del 90 % del ingreso llega cuando el banco ya está pagado y es del cliente.** Para protegerlo:
- **Multa por retiro anticipado:** el contrato de servicio dura 36 meses. Si el cliente se retira antes, paga el 70 % de las cuotas del 25 % que le faltan, calculadas con el ahorro promedio de los últimos 12 meses sin contar meses con falla: ~$23 M si se va en el mes 11, ~$11 M en el mes 24 y ~$3,5 M en el mes 33 (ahorro de $5 M). El 70 % equivale a la ganancia que perdemos, porque dejamos de gastar en atenderlo. Por confirmar con un abogado.
- **Lo que más lo retiene es ver el valor cada mes:** un informe con las fallas que evitamos, el riesgo del factor M y la garantía. La multa es el último recurso. La garantía del fabricante (1 a 2 años, supuesto) solo ayuda mientras dure.
- **La garantía del fabricante y el mantenimiento van atados a nuestro servicio.**
- **La garantía se reparte:** mientras se paga el banco, las fallas del equipo las cubre la garantía del fabricante (el aliado), porque él recibe 72 de los 80 puntos. Desde que se termina de pagar (~mes 8–9) la cubrimos nosotros con la reserva del 1,5 % del ahorro. Pendiente de acordar con el aliado.

### Cuánto cuesta la garantía desde el mes 9 y si alcanza la reserva

Desde que se termina de pagar la instalación (~mes 8–9) la garantía es toda nuestra. Ya está dentro del costo de atender a cada cliente (~$330 mil al mes), en dos partes:

| Parte | Cliente de $5 M y banco de $15 M |
| --- | --- |
| Reserva de garantía (1,5 % del ahorro) | ~$75.000 al mes; junta ~$2,5 M en 36 meses. **Paga la devolución al cliente** |
| Repuestos (2 % del banco al año) | ~$25.000 al mes, ~$0,3 M al año, para cambiar condensadores |
| **Lo que cuesta una falla que llega a la factura** | **~$1,85 M en total**, de dos partes: **devolución al cliente** del cobro de reactiva, ~$0,8 M (supuesto), que sale de la reserva; **y el mes que no cobramos**, ~$1,05 M (25 % del ahorro de ese mes, que baja a $4,2 M por el cobro), que **no sale de la reserva**: es ingreso que deja de entrar, y en el modelo se lleva como menor ingreso (ver abajo). La reparación sale de repuestos |
| **Tope de la devolución** | 2 cuotas por falla (~$2,5 M) y 4 al año: igual a lo que junta la reserva de un cliente en 36 meses |
| **Fallas que aguanta la reserva** | ~3 devoluciones normales (~$0,8 M) o 1 devolución con tope (con factor M) por cliente. El mes que no cobramos va aparte, como menor ingreso |

- **Por qué creemos que alcanza:**
  - un condensador dura entre 130.000 y 240.000 horas, y en 36 meses usa entre el 11 % y el 20 % de su vida ([TDK](https://www.tdk-electronics.tdk.com/en/530352/products/product-catalog/components-for-power-factor-correction-and-harmonic-filtering/product-overview/phasecap-premium));
  - el software avisa antes de que la falla llegue a la factura, y en ese caso solo se gasta en repuestos;
  - la reserva es de todos los clientes juntos: si uno tiene dos fallas y otro ninguna, se compensa.
- **La reserva es de todos los clientes juntos.** Mientras se paga la instalación (~mes 8 a 9) las fallas del equipo las cubre el fabricante, así que la reserva se usa poco: solo cuando la falla es de nuestro servicio. Con 5 clientes grandes (~$124.000 al mes cada uno), al mes 11 hay hasta ~$5 M.
- **Fondo inicial de garantía: $2 M** de la caja del piloto, para las fallas de nuestro servicio antes de que la reserva se llene.
- **Falla de un lote completo:** si golpea a varios clientes a la vez, es defecto de fábrica y lo cubre la garantía del fabricante mientras dure (por confirmar con el aliado). **Después, nos toca a nosotros**, con la reserva y el tope por cliente. No instalamos el mismo lote en todos los clientes.
- **Stock inicial de repuestos:** lo ideal es que el aliado lo deje en consignación en Cali. Si no, se compra en el piloto: ~$1,5 M (supuesto, por cotizar), y la caja del piloto subiría de ~$14 M a ~$15,5 M.
- **Si fallan más de lo esperado:** el tope de la garantía (2 cuotas por falla y 4 al año) limita la pérdida, y la diferencia sale de nuestro margen. **Cuántas fallas hay de verdad es un supuesto**, por confirmar con el piloto.

### Cuánto se demora en pagar el banco

El aliado pone la plata del banco, del medidor y del ingeniero. El contrato no fija los meses. Dice: «el 80 % del ahorro va al aliado (72 puntos) **hasta que la deuda llegue a cero**». Antes de firmar lo calculamos como un crédito.

**Ejemplo:** deuda de $19 M (banco cotizado de $15 M + medidor $2,5 M + ingeniero $1,5 M), interés de 1,3 % mensual desde la firma y ahorro de $5 M al mes, del que van al aliado $3,6 M. En los meses 1 y 2 no hay pagos y la deuda sube a $19,5 M.

| Mes | Debe | + Interés | − Pago al aliado | Queda |
| --- | --- | --- | --- | --- |
| 3 | $19,5 M | $0,25 M | $3,60 M | $16,2 M |
| 4 | $16,2 M | $0,21 M | $3,60 M | $12,8 M |
| 5 | $12,8 M | $0,17 M | $3,60 M | $9,3 M |
| 6 | $9,3 M | $0,12 M | $3,60 M | $5,8 M |
| 7 | $5,8 M | $0,08 M | $3,60 M | $2,3 M |
| 8 | $2,3 M | $0,03 M | $2,35 M | **$0** |

**Si el ahorro real sale menor:**

| Ahorro real | Pago al aliado al mes | Pagos | Termina en |
| --- | --- | --- | --- |
| 100 % ($5 M) | $3,6 M | 6 | mes 8 |
| 70 % ($3,5 M) | $2,5 M | 9 | mes 11 |
| 50 % ($2,5 M) | $1,8 M | 12 | mes 14 |

En los tres casos se paga antes del mes 36, gracias a dos reglas:
1. Todo lo financiado (banco, medidor e ingeniero) no cuesta más de 5–6 veces el ahorro mensual.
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
| Ingeniero electricista | por proyecto, ~$1,5 M por cliente (lo paga el aliado al instalar y se cobra con el 80 %) | $5,00 M | $7,11 M | $7,11 M |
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
- **cliente de $5 M:** $1,25 M − $0,33 M de atenderlo − $0,04 M de ingreso perdido por fallas = **$0,88 M al mes**;
- **cliente de $8,25 M:** $2,06 M − $0,40 M de atenderlo − $0,07 M de ingreso perdido por fallas = **$1,60 M al mes**.

El ingreso perdido por fallas es el mes que no cobramos cuando vuelve el cobro: con 1 falla en los 28 meses del 25 %, son ~$1,05 M ÷ 28 ≈ $40.000 al mes (~$67.000 en el cliente grande). Va como **menor ingreso**, no como gasto de la reserva. La reserva solo paga la devolución al cliente.

| Etapa | Costo fijo | Clientes de $5 M en la etapa del 25 % | Clientes de $8,25 M en la etapa del 25 % |
| --- | --- | --- | --- |
| 1. Piloto | $1,5 M | 2 | 1 |
| 2. Ingeniero por prestación de servicios | $6,2 M | 8 | 4 |
| 3. Ingeniero en nómina | $8,3 M | 10 | 6 |
| 4. Equipo completo | $12,6 M | 15 | 8 |

**Regla:** no se pasa a la siguiente etapa hasta tener esos clientes **ya en la etapa del 25 %**, no recién firmados.

**Ejemplo:** con 4 clientes grandes en el 25 % se puede contratar al ingeniero por prestación de servicios. Mientras tanto, el ingeniero se paga por proyecto (~$1,5 M por cliente, que paga el aliado y se cobra con el 80 %). Con el ingeniero fijo, esos $1,5 M por cliente nos los paga el aliado a nosotros y ayudan a cubrir su sueldo.

## Costos de arranque (una sola vez)

| Concepto | Valor | Nota |
| --- | --- | --- |
| Constitución de la S.A.S. y registro en la Cámara de Comercio de Cali | ~$0,5 M | supuesto, por cotizar |
| Registro de la marca en la SIC | ~$1,5 M | supuesto, por cotizar |
| Software (panel, alertas, lectura de facturas) | $0 en caja | lo desarrollan los fundadores |
| Analizador de red | lo trae el ingeniero por proyecto (preferimos uno que tenga el suyo) o se alquila; comprarlo cuesta ~$15–40 M | supuesto, por cotizar |
| Medidor de cada cliente | $0 en caja | lo paga el aliado al instalar y se cobra con el 80 % (pendiente de acordar) |
| **Total antes del primer cliente** | **~$2 M** | se suma a la caja del piloto |

## Resumen: cuánto cuesta un cliente y cuánto deja

| | Cliente de $5 M | Cliente de $8,25 M |
| --- | --- | --- |
| Ingeniero (una vez) | ~$1,5 M: lo paga el aliado y se cobra con el 80 % | igual |
| Medidor (una vez) | $2,5 M: lo paga el aliado y se cobra con el 80 % | igual |
| Atenderlo (al mes) | ~$0,33 M | ~$0,40 M |
| Nos deja al mes mientras paga el banco | ~$0,07 M (8 puntos del 80 % menos atenderlo) | ~$0,26 M |
| Nos deja al mes en la etapa del 25 % (ya restando el mes de falla) | ~$0,88 M | ~$1,60 M |
| Nos deja al mes en promedio (36 meses) | ~$0,79 M ($28,5 M ÷ 36) | ~$1,45 M ($52,2 M ÷ 36) |

## Margen, utilidad y caja

Cálculo mes a mes en [costeo_caja.py](../investigacion/costeo_caja.py). Ya incluye el ICA (1 % de los ingresos, supuesto) y 1 mes de falla por cliente. Los valores van sin IVA.

**El plan:** el 80 % del ahorro paga **toda la instalación**: el banco, el medidor y el ingeniero. El aliado los paga al instalar y los cobra con sus 72 puntos. **Pendiente de acordar con el aliado.** Al final de la sección está qué pasa si no acepta.

### Tres palabras

- **Utilidad (o ganancia):** lo que nos queda al final, cuando se resta todo lo que gastamos de todo lo que entró.
- **Margen:** qué parte de lo que entra nos queda. Un margen del 60 % quiere decir que de cada $100 que entran, nos quedan $60.
- **Caja:** la plata que hay en la cuenta hoy. **Se puede ganar y aun así quedarse sin plata por un tiempo**, porque los gastos llegan antes que los ingresos.

**Ejemplo:** una nevera para vender helados cuesta $1 M y se paga hoy; cada mes deja $100.000. Al final del año ganaste, pero el primer día necesitabas tener $1 M. **La utilidad dice si el negocio es bueno; la caja dice si aguantamos hasta que lo sea.**

### Cuánto nos deja un cliente en 3 años

| | Cliente de $5 M de ahorro (banco $15 M) | Cliente de $8,25 M (banco $30 M) |
| --- | --- | --- |
| Deuda con el aliado (banco + medidor + ingeniero) | $19 M, pagada en el mes 8 | $34 M, pagada en el mes 9 |
| **Lo que entra** | **$39,6 M** | **$66,3 M** |
| — El aliado nos paga el ingeniero al instalar | $1,5 M | $1,5 M |
| — 8 % del ahorro mientras se paga la deuda | $2,4 M (meses 3 a 8) | $4,6 M (meses 3 a 9) |
| — Comisión del aliado (5 % del banco) y lo que sobra del último pago del 80 % | $2,0 M | $6,6 M |
| — 25 % del ahorro hasta el mes 36 (menos 1 mes de falla) | $33,75 M | $53,6 M |
| **Lo que sale** | **$11,1 M** | **$14,1 M** |
| — Ingeniero | $1,5 M | $1,5 M |
| — Atenderlo (datos, soporte, mantenimientos, repuestos y reserva de garantía) | $9,2 M (~$255.000 al mes) | $11,9 M (~$330.000 al mes) |
| — ICA (1 % de lo que entra) | $0,4 M | $0,7 M |
| **Utilidad en 3 años** | **$28,5 M** | **$52,2 M** |
| **Margen** | **72 %** | **79 %** |
| **Nos deja al mes en la etapa del 25 % (en caja)** | **~$0,98 M** | **~$1,71 M** |
| **Plata que ponemos al inicio** | $1,8 M (un mes, hasta que el aliado nos paga el ingeniero) | $1,8 M |
| **Mes en que recuperamos lo que pusimos** | **mes 6** | **mes 5** |

Si el aliado le paga directo al ingeniero, ni siquiera ponemos esos $1,8 M: solo el costo de atenderlo los dos primeros meses.

En caja quedan ~$0,98 M al mes porque el medidor no lo pagamos nosotros. La tabla de clientes para cubrir los fijos usa ~$0,88 M: reparte el medidor en los 36 meses y descuenta el promedio de las fallas. Por eso esa tabla queda del lado seguro.

### Cómo se mueve la caja de un cliente de $5 M

| Mes | Qué pasa | En el mes | Acumulado |
| --- | --- | --- | --- |
| 1 | Pagamos al ingeniero ($1,5 M) y lo empezamos a atender | −$1,8 M | **−$1,8 M** |
| 2 | Instalación: el aliado nos paga el ingeniero | +$1,2 M | −$0,5 M |
| 3 a 7 | El 80 % va casi todo al aliado; nos llegan 8 puntos | +$0,1 M cada mes | +$0,2 M |
| 6 | | +$0,1 M | **$0: recuperamos lo que pusimos** |
| 8 | Se termina de pagar la deuda y llega la comisión del aliado | +$2,1 M | +$2,3 M |
| 9 | Empieza el 25 % | +$1,0 M | +$3,3 M |
| 24 | Mes con falla: no cobramos | −$0,3 M | +$16,7 M |
| 36 | Termina el contrato | +$1,0 M | **+$28,5 M** |

### Qué pasa si sale mal (cliente de $5 M)

| Qué pasa | Lo que entra | Utilidad en 3 años | Margen | Recuperamos lo puesto en |
| --- | --- | --- | --- | --- |
| Todo como lo planeamos | $39,6 M | **$28,5 M** | 72 % | mes 6 |
| Fallan 3 veces en vez de 1 | $37,1 M | $26,0 M | 70 % | mes 6 |
| El banco cuesta $21 M en vez de $15 M, 40 % más (la deuda se paga en el mes 10) | $38,7 M | $27,2 M | 70 % | mes 7 |
| La cuenta de recaudo cobra $100.000 al mes | $39,6 M | $24,9 M | 63 % | mes 8 |
| El 25 % ya incluye el IVA (no se cobra aparte) | $33,3 M | $22,2 M | 67 % | mes 8 |
| El ahorro real es 30 % menor ($3,5 M; la deuda se paga en el mes 11) | $27,8 M | $17,5 M | 63 % | mes 11 |
| Se va en el mes 18 y paga la multa del 70 % | $34,1 M | $27,7 M | 81 % | mes 6 |
| **Se va en el mes 18 y no paga la multa** | $18,4 M | **$12,1 M** | 66 % | mes 6 |
| **Todo lo malo junto** (banco $21 M, ahorro $3,5 M, 3 fallas) | $23,2 M | **$12,6 M** | 55 % | mes 13 |

**Lo que dice esta tabla:**
- ni en el peor caso perdemos plata con un cliente;
- los dos riesgos más grandes son que **el ahorro real sea menor** que el calculado y que **el cliente se vaya sin pagar la multa**;
- el 25 % tiene que ser **más IVA**: si lo incluye, perdemos ~$6 M por cliente.

### La empresa completa: cuánto gana y cuánta caja necesita

Clientes de $5 M. Se contrata personal solo cuando hay suficientes clientes en la etapa del 25 % (ver la regla de las etapas). Incluye los $2 M de arranque y los $2 M del fondo inicial de garantía. **Caja mínima** es lo más abajo que llega la cuenta: es la plata que hay que tener puesta antes de despegar.

| Ritmo de ventas | Clientes en 3 años | Año 1 | Año 2 | Año 3 | Año 3 después de renta (35 %) | Caja mínima | Gana todos los meses desde |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Piloto: 5 clientes y nada más | 5 | −$1 M | +$40 M | +$36 M | +$23 M | **−$15 M** | mes 8 |
| 1 cliente cada 2 meses | 18 | −$10 M | +$59 M | +$59 M | +$39 M | **−$17 M** | mes 12 |
| 1 cliente al mes | 36 | −$4 M | +$99 M | +$145 M | +$94 M | **−$17 M** | mes 8 |
| 1 al mes el año 1 y 2 al mes después | 60 | −$4 M | +$123 M | +$312 M | +$203 M | **−$17 M** | mes 8 |

**Por qué el año 1 todavía da pérdida (pequeña):** mientras se paga la deuda, los 8 puntos casi solo alcanzan para atender al cliente. Los gastos fijos ($1,5 M al mes), el arranque ($2 M) y el fondo de garantía ($2 M) se pagan antes de que llegue el 25 %. **Pero vender más rápido ya no pide más caja:** con 1 o con 2 clientes al mes, la caja mínima es la misma, ~$17 M.

### Si el aliado no acepta financiar el medidor y el ingeniero

Entonces los pagamos nosotros al firmar (~$4,5 M por cliente) y los recuperamos en el mes 9.

| | El plan (el 80 % paga todo) | Si el aliado no acepta |
| --- | --- | --- |
| Utilidad de un cliente de $5 M en 3 años | $28,5 M (72 %) | $25,6 M (65 %) |
| Utilidad de un cliente de $8,25 M | $52,2 M (79 %) | $47,6 M (74 %) |
| Plata que ponemos por cliente | $1,8 M, por un mes | $4,5 M, hasta el mes 9 |
| Caja mínima con 1 cliente al mes | −$17 M | −$45 M |
| Caja mínima con 1 al mes y luego 2 al mes | −$17 M | −$45 M |
| Año 3 con 1 cliente al mes, después de renta | +$94 M | +$71 M |

**Sin el acuerdo, crecer se come la caja:** cada cliente nuevo saca $4,5 M que vuelven unos 9 meses después. Por eso hay que pedírselo al aliado. Si no acepta, se vende al ritmo de la caja: se firma el siguiente cliente cuando entre la plata del anterior.

### Lo que falta confirmar y mueve estos números

1. **Que el aliado financie el medidor y el ingeniero** dentro de la deuda, y si paga la comisión al instalar.
2. **IVA:** el 25 % y el 8 % se cobran **más IVA**. Confirmar con el contador cómo se factura.
3. **ICA de Cali:** usamos 1 % de los ingresos. Confirmar la tarifa con el contador.
4. **Costo de la cuenta de recaudo:** por cotizar con bancos o fiduciarias.
5. **Ahorro real de cada planta:** es lo que más mueve la utilidad. Sale de las facturas.
6. **Si la multa se puede cobrar:** confirmar con el abogado.

### Números para la presentación

| Pregunta | Respuesta |
| --- | --- |
| ¿Quién paga la instalación? | **El 80 % del ahorro paga todo:** banco, medidor e ingeniero. El cliente no pone plata y nosotros casi tampoco |
| ¿Cuánto deja un cliente? | **$28 M en 3 años** si ahorra $5 M al mes; **$52 M** si ahorra $8,25 M |
| ¿Qué margen tiene? | **72 %** (cliente de $5 M) y **79 %** (cliente de $8,25 M) |
| ¿Cuánto deja al mes? | ~$1 M por cliente de $5 M en la etapa del 25 % (desde el mes 9) |
| ¿Cuándo se recupera lo invertido en un cliente? | mes 6 (mes 5 en un cliente grande) |
| ¿Y si sale mal? | En el peor caso, el cliente deja ~$13 M: **no perdemos plata con ningún cliente** |
| ¿Cuánta plata necesita el piloto? | **~$14 M** (5 clientes grandes) |
| ¿Cuándo deja de perder el piloto? | mes 6 |
| ¿Cuánto gana la empresa con 1 cliente nuevo al mes? | año 3: ~$145 M antes de renta y ~$94 M después; necesita ~$17 M de caja |

**En una frase:** «El 80 % del ahorro paga toda la instalación, así que ni el cliente ni nosotros ponemos plata. Cada cliente de $5 M nos deja unos $28 M en 3 años, con un margen del 72 %, y ni en el peor caso perdemos plata.»

## Cómo arranca: piloto

Si se arranca con el equipo completo y clientes de $5 M, hace falta **poner unos $160 M** antes de ganar plata. El negocio recibe poco mientras el cliente paga el banco, y los sueldos corren desde el primer día. Si además el ahorro real sale 30 % menor, se pierde plata.

Por eso se arranca con un **piloto**:

| Piloto (año 1) | Valor |
| --- | --- |
| Clientes | 5 grandes, con ahorro de $8 M al mes o más, uno por mes |
| Equipo | Fundadores sin sueldo que venden; ingeniero externo por proyecto (~$1,5 M por cliente: medir, diseñar para el aliado y revisar la instalación), pagado con el 80 %; ~$1,5 M al mes de gastos |
| Comisión del aliado | 5 % del banco al terminar de pagarse; pedimos 10 % al instalar (pendiente de negociar) |
| **Caja que hay que poner** | **~$14 M**, con el 80 % pagando banco, medidor e ingeniero. Incluye $2 M de arranque y $2 M de fondo inicial de garantía |
| **Deja de perder plata** | **mes 6** (desde ahí gana todos los meses) |
| Utilidad del piloto | año 1: ~$22 M; año 2: ~$88 M; año 3: ~$77 M, antes de renta |
| Si el ahorro real sale 30 % menor | ~$17 M de caja; deja de perder en el mes 11 |

**Caja del piloto según lo que acepte el aliado** (5 clientes, uno por mes, [costeo_caja.py](../investigacion/costeo_caja.py)):

| Condición con el aliado | 5 clientes grandes ($8,25 M) | 5 clientes de $5 M |
| --- | --- | --- |
| **El plan: el 80 % paga banco, medidor e ingeniero** | **−$14 M** | −$15 M |
| El plan y, además, el 10 % de comisión al instalar | −$7 M | −$9 M |
| Si no acepta: pagamos medidor e ingeniero, y la comisión llega al final | −$33 M | −$34 M |

Si el aliado no deja los repuestos en consignación, se suman ~$1,5 M.

Después del piloto: ~9 clientes al año, y se contrata personal solo cuando ya esté entrando el 25 %.

| Escenario a 5 años | Caja mínima | Equilibrio | VPN (25 % EA) |
| --- | --- | --- | --- |
| Piloto con clientes de $8,25 M | −$11 M | mes 8 | +$478 M |
| Piloto con clientes de $5 M | −$57 M | mes 24 | +$88 M |
| Equipo completo desde el inicio con clientes de $5 M | −$162 M | mes 23 | +$156 M |
| Lo mismo con ahorro real 30 % menor | −$368 M | mes 40 | −$220 M |

La tabla de 5 años viene de [evaluacion-plan.md](../investigacion/evaluacion-plan.md) y supone una visita de $0,5 M y no cuenta el ingeniero por proyecto ni el medidor al inicio. La caja del piloto que vale es la de la tabla anterior.

## Cómo se financia: primero validar, después pedir

El piloto (~$14 M, con el 80 % pagando banco, medidor e ingeniero) **se pedirá a terceros**, pero no antes de tener evidencia. Va en dos etapas:

| Etapa | Qué se hace | Plata | Quién la pone |
| --- | --- | --- | --- |
| **0. Validar (1–2 meses)** | Facturas de 5 plantas, reunión con el aliado y 1 diagnóstico real | ~$1–2 M (transporte y alquiler del analizador por un día) | Los fundadores |
| **1. Piloto (año 1)** | 5 clientes grandes | ~$14 M si el aliado financia banco, medidor e ingeniero; ~$7 M si además paga el 10 % al instalar; ~$33 M si no acepta | Se pide **solo si la etapa 0 sale bien** |

**Para pedir la plata tiene que haber:**
- facturas de 5 plantas, y en al menos 3 un cobro de reactiva de $5 M al mes o más;
- el aliado aceptando por escrito financiar los bancos;
- cartas de intención firmadas por los gerentes financieros de al menos 1 a 3 plantas.

**A quién se pide:** convocatorias de capital semilla, que no se devuelven ni ceden parte de la empresa (hay que revisar cuáles están abiertas), o inversionistas ángeles, que piden una parte. Un préstamo bancario no conviene: una empresa nueva y sin ventas tendría que dar garantías personales.

**En el pitch:** «Primero validamos con nuestra plata (~$1–2 M): facturas de 5 plantas, respuesta del aliado y cartas de intención. Si se cumple, pediremos ~$14 M para el piloto (entre $7 y $33 M, según lo que acepte el aliado).»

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
| ICA de Cali | 1 % de los ingresos | supuesto; **pendiente:** confirmar con el contador | — |
| IVA del 8 % y del 25 % | se cobra aparte (19 %) | supuesto; **pendiente:** confirmar con el contador | — |
| Impuesto de renta | 35 % | Estatuto Tributario, art. 240 | abierta |
| El 80 % paga banco, medidor e ingeniero | el aliado los paga al instalar y los cobra con 72 puntos | propuesta; **pendiente:** acordar con el aliado | — |
