# Ficha del producto o servicio

> Respondan cada punto. Cada dato lleva fuente, enlace, fecha y marca (fuente abierta o de prensa). Si no lo encuentran, escriban «no lo encontré».

Detalle de las fuentes en [../investigacion/energia-reactiva-mercado.md](../investigacion/energia-reactiva-mercado.md) y [../investigacion/energia-reactiva-validacion.md](../investigacion/energia-reactiva-validacion.md). Canvas en [modelo-canvas.md](modelo-canvas.md).

## 1. ¿Qué problema escogieron y cuál es el dolor en una frase?

Puede ser una de las ocho problemáticas u otro que ustedes sustenten.

Problema propio, no es una de las ocho: **las empresas grandes pagan cada mes un cobro por energía reactiva en su factura, y muchas no saben qué es, cuánto les cuesta ni cómo eliminarlo.**

La energía reactiva la generan las cargas inductivas de la planta (motores, compresores, transformadores, hornos). No hace trabajo útil, pero la Resolución CREG 015 de 2018 obliga a pagar la reactiva inductiva que supera el 50 % de la energía activa, hora a hora, y toda la reactiva capacitiva. Si el exceso se repite más de un año, el cobro se multiplica hasta por 12.

## 2. ¿A quién le duele y cuánto?

Un dato, su fuente y su marca.

- **A quién:** empresas grandes, preferiblemente usuarios no regulados (más de 0,1 MW o 55 MWh al mes, CREG 131 de 1998), que buscan reducir cada costo para mantener sus márgenes. Le duele al gerente financiero y al jefe de mantenimiento.
- **Cuánto (ejemplo):** una empresa de nivel 2 en Cali que consume 200.000 kWh al mes con factor de potencia 0,80 paga **unos $8,25 millones al mes** por reactiva. Cálculo propio con el cargo de distribución de EMCALI de 2026 (unos $165 por kWh en nivel 2). Fuente: [tarifas EMCALI 2026](https://www.emcali.com.co/documents/d/guest/tarifas-enero-junio). Marca: abierta. El consumo y el factor de potencia son supuestos.
- **Tamaño del mercado:** el mercado no regulado consumió 2.194,9 GWh en septiembre de 2026, cerca del 29 % de la demanda del país (XM, vía [Infobae](https://www.infobae.com/colombia/2026/10/28/demanda-de-energia-en-colombia-subio-616-en-septiembre-y-hogares-impulsaron-el-consumo/)). Marca: de prensa.
- **En el Valle:** 1.010 usuarios no regulados en septiembre de 2022 (694 en nivel 2 y 246 en nivel 3; 407 en Cali, 160 en Yumbo y 132 en Palmira). Conteo propio sobre el archivo «UNR_3er_Trimestre2022.xlsx» de XM en [Sinergox](https://sinergox.xm.com.co/reports/creg-res-135/Usuarios%20No%20Regulados%20por%20Nivel%20de%20Tensi%C3%B3n). Marca: abierta. Consumieron 2.731 GWh en el último año, el 10,6 % de la demanda no regulada del país (XM).
- Cuántos de ellos pagan reactiva: **no lo encontré**.

## 3. ¿Cuál es la solución y cómo funciona?

Nuestro modelo parte de un diagnóstico del consumo de energía reactiva del cliente: con sus últimas 12 facturas medimos su demanda y cuánto paga hoy por reactiva, y un ingeniero confirma la necesidad en planta. Con eso definimos el banco de capacitores que requiere y lo ubicamos en un plan según su nivel de consumo reactivo. Los bancos los provee un aliado.

El cliente elige entre dos formas de pago:

- **Plan A:** compra el banco de capacitores y paga en cuotas la instalación y la visita del ingeniero; luego paga un porcentaje del ahorro.
- **Plan B:** no paga nada al inicio. Durante un tiempo paga un porcentaje mayor del ahorro, hasta cubrir el costo del banco y de la instalación, y después baja al porcentaje de su plan.

El ahorro se mide comparando el cobro por reactiva de cada mes con el promedio de las 12 facturas iniciales. En ambos planes, el porcentaje hace parte de un contrato a plazo fijo que incluye el software, el monitoreo del factor de potencia y el soporte técnico, para garantizar que el cobro no vuelva. Al terminar el contrato, si el cliente no lo renueva, puede seguir pagando una tarifa fija mensual que cubre solo el soporte.

## 4. ¿Qué funciona de verdad en el prototipo y qué está simulado?

(Por responder)

## 5. ¿Con quién se probó y qué cambió por eso?

(Por responder)

Pendiente: entrevistas a 3–5 empresas con el guion de [energia-reactiva-mercado.md](../investigacion/energia-reactiva-mercado.md#5-disposición-a-pagar).

## 6. ¿Quién paga, cuánto y por qué?

Paga la empresa, porque deja de pagar el cobro por reactiva y el ahorro se puede medir en la factura. Valores propuestos (supuestos por validar):

| | Plan A (el cliente compra) | Plan B (el banco es del aliado) |
| --- | --- | --- |
| Pago inicial | Banco + instalación + ingeniero en 4 a 6 cuotas | $0 |
| Mientras se recupera la inversión | — | 65 % del ahorro (en el ejemplo, unos 6 meses) |
| Después | 20 % (Básico), 15 % (Medio) o 12 % (Alto) del ahorro, durante 24 meses | 25 % del ahorro hasta completar 36 meses |
| Al terminar el contrato | Tarifa fija de soporte, alrededor del 5 % del ahorro promedio | Igual |

Niveles según el banco: Básico hasta 150 kVAr, Medio de 150 a 300 kVAr, Alto más de 300 kVAr.

En el Plan A, el cliente puede deducir en renta hasta el 50 % de la inversión si la UPME certifica el proyecto ([Ley 1715 de 2014, art. 11](http://www.secretariasenado.gov.co/senado/basedoc/ley_1715_2014.html)). Marca: abierta.

## 7. ¿Cuál es el costeo y cómo escala?

Ver [costeo.md](costeo.md).

## 8. ¿Qué es lo que todavía no saben?

Ya resuelto (ver [energia-reactiva-validacion.md](../investigacion/energia-reactiva-validacion.md)): los compensadores de energía reactiva están en la lista de incentivos de la UPME (certificado de unos $178.000, hasta 30 días hábiles), los meses del factor M se cuentan acumulados desde enero de 2021, y en el Valle hay 1.010 usuarios no regulados (XM, 2022).

Lo que todavía no sabemos:
- Confirmar en una factura real que la reactiva capacitiva se sigue cobrando completa y en qué valor de M está un cliente.
- Cuántos de los usuarios no regulados del Valle pagan reactiva.
- El precio del banco con el aliado y el costo de la visita del ingeniero.
- Cuánto pagarían las empresas (pendiente de entrevistas).

## 9. ¿Qué hizo la IA y qué traían de antes?

Incluyan también lo que recibieron en un intercambio del mercado de repositorios, si hubo.

- **El equipo decidió:** el problema de la energía reactiva, el cliente (empresas grandes y usuarios no regulados), los planes A y B, el aliado que provee los bancos, el diagnóstico con 12 facturas, el contrato con software, monitoreo y soporte, y la tarifa fija al terminar.
- **La IA (Claude, de Anthropic) hizo:** la búsqueda y verificación de fuentes (CREG, XM, EMCALI, UPME, DIAN, Ley 1715), el cálculo del ejemplo, la propuesta de porcentajes y niveles, la redacción del canvas y de esta ficha a partir de lo que el equipo definió.
- Por completar por el equipo: qué traían de antes y si hubo intercambio en el mercado de repositorios.
