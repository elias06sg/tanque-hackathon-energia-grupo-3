# Energía reactiva: escenarios de los planes A y B

> **Nota (3 de diciembre de 2026):** este documento es un registro de la investigación y usa cifras de una versión anterior del plan. **El plan vigente es uno solo:** el 80 % del ahorro paga el banco, el medidor y el ingeniero (72 puntos al aliado y 8 a nosotros, hasta ~el mes 11); después, 25 % del ahorro hasta el mes 36, y renovación opcional al 10 % (mínimo $400.000). El cliente es dueño del banco desde el día 1. Los números vigentes están en [costeo.md](../empresa/costeo.md) y el plan en [idea.md](../empresa/idea.md).

Análisis del 2 de diciembre de 2026. Prueba la propuesta de [costeo.md](../empresa/costeo.md) con varios tamaños de cliente y con tiempos reales. Los cálculos salen de [escenarios_planes.py](escenarios_planes.py) (`python escenarios_planes.py`).

Todo está en millones de pesos y en un horizonte de 36 meses desde la firma. **Todos los valores son supuestos o cálculo propio**, salvo donde se cita una fuente.

## Supuestos

| Supuesto | Valor | Fuente o razón | Marca |
| --- | --- | --- | --- |
| Ahorro mensual del cliente | $1,5 M, $3 M, $5 M y $8,25 M | Rango típico de $0,8 a $5 M al mes ([Nova Grid](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/)) más el ejemplo del costeo | supuesto |
| Costo del banco instalado | $15 M (clientes de $1,5 M y $3 M), $25 M ($5 M), $30 M ($8,25 M) | Rangos de 150 y 300 kVAr de [Nova Grid, 2026](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/) | supuesto |
| Cuándo empieza el ahorro | Mes 3 (mes 1 diagnóstico y firma, mes 2 instalación, mes 3 primera factura con el cambio) | Estimación propia; el caso "ideal" usa el mes 1 | supuesto |
| Costo financiero del aliado (Plan B) | 1,5 % al mes | Estimación propia | supuesto |
| Referencia de alquiler | unos $1,7 M al mes | Contrato de alquiler y mantenimiento de 84 días en [SECOP II](https://www.datos.gov.co/resource/p6dx-8zbt.json?$q=banco%20de%20condensadores&$limit=50); no indica kVAr | abierta |

"Nos queda" es lo que recibimos del cliente: **no es ganancia**. No descuenta monitoreo ni soporte (por cotizar), y en el Plan B incluye lo que se devuelve del banco y unos $2 M de intereses del aliado.

## 1. Propuesta actual con tiempos reales

Plan A: 15 % del ahorro durante 24 meses. Plan B: 65 % hasta pagar el banco y luego 25 %.

| Cliente (ahorro al mes, banco) | Si compra el banco por su cuenta | Plan A: le queda al cliente | Plan A: nos queda | Plan B: le queda al cliente | Plan B: nos queda | Plan B: banco pagado en |
| --- | --- | --- | --- | --- | --- | --- |
| Pequeño ($1,5 M, $15 M) | 36,0 | 30,6 | 5,4 | 26,9 | 24,1 | mes 21 |
| Mediano ($3 M, $15 M) | 87,0 | 76,2 | 10,8 | 65,7 | 36,3 | mes 11 |
| Grande ($5 M, $25 M) | 145,0 | 127,0 | 18,0 | 109,5 | 60,5 | mes 11 |
| Ejemplo ($8,25 M, $30 M) | 250,5 | 220,8 | 29,7 | 187,3 | 93,2 | mes 9 |

Con el ahorro desde el mes 1, el ejemplo da los mismos valores del costeo: $237 M en el Plan A y $203 M en el Plan B, con el banco pagado en el mes 6.

### Lo que muestran los tiempos

- Empezar en el mes 3 le quita al cliente del ejemplo unos $16 M de ahorro y retrasa el pago del banco del mes 6 al mes 9.
- En el cliente pequeño, el Plan B tarda **21 meses** en pagar el banco. Es mucho riesgo: el cliente puede cancelar antes.
- **Propuesta:** ofrecer el Plan B solo a clientes que ahorren unos $3 M al mes o más.

### Lo que muestran los valores

- **Plan A:** en el ejemplo, el 15 % suma $29,7 M, casi lo mismo que el banco ($30 M). El cliente pagaría el banco dos veces, y un instalador se lo vende con recuperación en pocos meses.
- **Plan B:** en el ejemplo, recibimos $93 M. Alquilar un banco al precio del contrato de SECOP saldría en unos $58 M en el mismo plazo.
- **Plan B frente a comprar solo:** el cliente del ejemplo deja $63 M, unas 2 veces el valor del banco, por no invertir.

## 2. Variantes

**Ajustada:** Plan A con 6 % durante 24 meses; Plan B con 60 % hasta pagar el banco y luego 15 %.

| Cliente | Plan A: le queda al cliente | Plan A: nos queda | Plan B: le queda al cliente | Plan B: nos queda | Plan B: banco pagado en |
| --- | --- | --- | --- | --- | --- |
| Pequeño $1,5 M | 33,8 | 2,2 | 29,2 | 21,8 | mes 23 |
| Mediano $3 M | 82,7 | 4,3 | 73,2 | 28,8 | mes 12 |
| Grande $5 M | 137,8 | 7,2 | 122,0 | 48,0 | mes 12 |
| Ejemplo $8,25 M | 238,6 | 11,9 | 212,4 | 68,1 | mes 9 |

**Plan B que paga rápido:** 80 % hasta pagar el banco y luego 12 %.

| Cliente | Plan B: le queda al cliente | Plan B: nos queda | Plan B: banco pagado en |
| --- | --- | --- | --- |
| Pequeño $1,5 M | 29,6 | 21,4 | mes 17 |
| Mediano $3 M | 75,5 | 26,5 | mes 9 |
| Grande $5 M | 125,8 | 44,2 | mes 9 |
| Ejemplo $8,25 M | 218,8 | 61,7 | mes 7 |

Recibimos menos, pero recuperamos el banco más rápido, y eso baja el riesgo si el cliente cancela.

## 3. Propuesta para ajustar los planes

1. **Plan B:** entre 60 % y 80 % del ahorro hasta pagar el banco, y luego entre 12 % y 15 %. Queda cerca del precio de un alquiler y el banco se paga en menos de un año. Solo para clientes con ahorro de unos $3 M al mes o más.
2. **Plan A:** cuota de 5 % a 8 % del ahorro, con un **mínimo fijo al mes**. Con el 6 %, el cliente pequeño dejaría unos $92.000 al mes, que probablemente no cubre el monitoreo. Respaldar el cobro con una garantía: si vuelve el cobro de reactiva, lo pagamos nosotros.
3. **Definir en el contrato contra qué se mide el ahorro.** Si el cliente tenía el factor M por encima de 1, su ahorro real es mucho mayor (ver [energia-reactiva-validacion.md](energia-reactiva-validacion.md)). Pero al corregir el problema, M vuelve a 1. Hay que fijar si el ahorro se calcula contra el cobro base (M = 1) o contra el cobro histórico.

## 4. Pendiente para cambiar supuestos por datos

| Dato | Cómo conseguirlo |
| --- | --- |
| Tamaño y precio del banco por cliente | Cotización con el aliado |
| Costo mensual de monitoreo y soporte | Cotización del medidor y de la plataforma |
| Costo financiero del aliado | Preguntar al aliado |
| Tiempo real de instalación | Preguntar al aliado y a EMCALI |
| Porcentaje que aceptarían las empresas | Entrevistas a 3–5 empresas |
