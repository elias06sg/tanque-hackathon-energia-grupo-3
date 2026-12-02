# Hoja de entrada

## Título
Pyme industrial expuesta al precio de bolsa

## Situación
Soy gerente de una planta de empaques con cuarenta empleados. Los hornos y los motores trabajan casi todo el día. Mi comercializador (la empresa que me vende la energía) me dice que parte de lo que consumo tiene precio pactado, un contrato, y que el resto va al precio de bolsa: el que se fija hora a hora en el mercado mayorista, como la gasolina que se paga al precio del día. Producción me pide no parar. Finanzas me pide un presupuesto que no puedo prometer. No sé cuánta de mi energía está fija y cuánta flota.
*(Caso ilustrativo, no es una empresa real.)*

## A quién le duele
A pymes industriales de proceso continuo (frío, motores, hornos, bombeo): al gerente, al área financiera y al jefe de planta. Por debajo de 0,1 MW de potencia (un MW son mil kW) o de 55 MWh al mes, el usuario es «regulado» y paga una tarifa fijada por norma; por encima puede negociar contrato. Cuántas pymes hay de cada lado: no lo encontré.

## Cifra ancla
**$125 a $947 por kWh.** En 2026 el precio de bolsa pasó de $125 por kWh (promedio de febrero) a $947 (promedio de agosto). El precio promedio de los contratos pasó de $303 a $332.
Fuente: XM (la empresa que opera el mercado de energía), API abierta; promedio simple de valores diarios, cálculo propio. https://servapibi.xm.com.co. Corte: consulta del 2 de dic de 2026. Marca: abierta.

## Por qué ahora
- Hay El Niño: llueve menos y bajan los embalses. El 11 de nov el embalse estaba en 78,74 % con meta de superar 80 % al 30 de nov (Minenergía, abierta). Al 30 de nov, 74,71 % (de prensa).
- Los meses más críticos serían diciembre de 2026 y enero de 2027 (IDEAM, según Minenergía, abierta).

## Qué trae el dataset
- Contexto ampliado: contrato frente a bolsa, explicado paso a paso.
- `fuentes.csv`: cada cifra con enlace, fecha de corte y marca.
- Cómo consultar la serie de XM (solo el método; los datos no se copian).
- Lo que no se sabe: costo mensual de una pyme típica, contrato que le ofrecen, parte que compra a bolsa.
