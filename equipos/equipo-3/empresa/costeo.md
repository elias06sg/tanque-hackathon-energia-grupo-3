# Costeo

Cada supuesto lleva fuente o prueba. Si usan una hoja de cálculo, súbanla como `costeo.xlsx` y dejen aquí un resumen.

Detalle en [../investigacion/energia-reactiva-mercado.md](../investigacion/energia-reactiva-mercado.md).

## Cuánto cuesta conseguir un cliente

- Revisión de las 12 facturas: trabajo interno, gratis para el cliente.
- Visita del ingeniero con analizador de red: **por cotizar**. Se incluye en el plan si el cliente firma y se cobra si no firma.
- Canales: venta directa a gerentes de energía, mantenimiento y finanzas; gremios industriales; referidos de comercializadores y consultores.

## Cuánto cuesta atenderlo

- Banco de capacitores e instalación: entre $12 y $18 millones (150 kVAr) y entre $25 y $40 millones (300 kVAr), instalado ([Nova Grid, 2026](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/)). Precio real con el aliado: **por cotizar**.
- Monitoreo (medidor conectado y plataforma), soporte y mantenimiento anual: **por cotizar**.
- Plan B: costo financiero de los equipos del aliado mientras se recupera la inversión.

## Quién paga y cuánto

Paga la empresa, con parte del ahorro que genera la solución.

- **Plan A:** compra el banco (instalación e ingeniero en 4 a 6 cuotas) y luego paga el 20 %, 15 % o 12 % del ahorro (según su nivel) durante 24 meses.
- **Plan B:** paga el 65 % del ahorro hasta cubrir la inversión y luego el 25 % hasta el mes 36.
- **Al terminar:** tarifa fija de soporte de alrededor del 5 % del ahorro promedio.

**Ejemplo a 36 meses** (supuesto: ahorro de $8,25 millones al mes, banco de $30 millones, nivel Medio):

| | Plan A | Plan B |
| --- | --- | --- |
| Inversión del cliente | $30 M | $0 |
| Nuestro ingreso mensual | $1,24 M durante 24 meses | $5,4 M durante unos 6 meses (cubre el banco), luego $2,06 M |
| Ahorro neto del cliente en 36 meses | unos $237 M (sin renovar soporte) | unos $203 M |

Este ejemplo supone que el ahorro empieza el mes 1. Con tiempos reales (ahorro desde el mes 3) y con clientes más pequeños, los números cambian: ver [../investigacion/energia-reactiva-escenarios.md](../investigacion/energia-reactiva-escenarios.md). Allí también hay una propuesta para ajustar los porcentajes.

## Cómo escala

- Los bancos los pone el aliado, así que crecer no exige comprar inventario propio en el Plan A.
- Cada cliente deja ingreso recurrente durante 24 a 36 meses, y después la tarifa fija de soporte.
- El software de monitoreo atiende muchos clientes con el mismo equipo de soporte.
- Se empieza en Cali y el Valle (EMCALI y Celsia) y se replica en otras zonas industriales, porque la regla de la CREG es nacional.

## Supuestos y su fuente

| Supuesto | Valor | Fuente o prueba | Marca |
| --- | --- | --- | --- |
| Umbral de cobro de reactiva inductiva | 50 % de la energía activa, por hora | [CREG 015 de 2018](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_0015_2018.htm) | abierta |
| Cargo de distribución EMCALI nivel 2 | $152–165 por kWh (ene–abr 2026) | [Tarifas EMCALI 2026](https://www.emcali.com.co/documents/d/guest/tarifas-enero-junio) | abierta |
| Consumo y factor de potencia del cliente ejemplo | 200.000 kWh al mes; 0,80 | supuesto | — |
| Cobro por reactiva del cliente ejemplo | $8,25 M al mes con M = 1 | cálculo propio | — |
| Costo del banco instalado | $30 M (dentro del rango de $25–40 M para 300 kVAr) | [Nova Grid, 2026](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/) | de proveedor |
| Porcentajes de los planes A y B | 12–25 % y 65 % | propuesta del equipo; validar en entrevistas | — |
| Duración típica de contratos de ahorro compartido | 3 a 5 años | [TSD](https://tsd.com.co/esco) | de proveedor |
| Deducción en renta por la inversión | hasta 50 %, en 15 años, con certificación UPME | [Ley 1715, art. 11](http://www.secretariasenado.gov.co/senado/basedoc/ley_1715_2014.html) | abierta |
| Visita del ingeniero, monitoreo y mantenimiento | no lo encontré | por cotizar | — |
| Número de clientes potenciales en el Valle | no lo encontré | Sinergox (XM) | — |
