# Dataset: la planta expuesta al precio de bolsa

Fecha de consulta de todo lo de este archivo: 2 de diciembre de 2026. Cada cifra está en `fuentes.csv` con su enlace, su fecha de corte y una marca: **abierta** (se abrió el documento o el dato) o **de prensa** (nota periodística o resumen, no el original). Donde dice «no lo encontré», es que no apareció.

## 1. Cómo se compra la energía, explicado paso a paso

1. **Precio de bolsa.** Es el precio al que se transa la energía en el mercado mayorista, hora por hora, según cuánta oferta y demanda haya. Sube cuando hay poca agua en los embalses o fallan plantas. Analogía: el precio de un pasaje en temporada alta.
2. **Contrato.** Un comercializador y un usuario pactan un precio por adelantado, a veces fijo y a veces atado a un índice. Analogía: el pasaje comprado con meses de anticipación.
3. **Usuario regulado y no regulado.** Por debajo de 0,1 MW de potencia o 55 MWh al mes por instalación, el usuario es regulado y paga una tarifa que fija la norma. Por encima, puede negociar. Fuente: CREG, Resolución 131 de 1998, artículo 2 (abierta).
4. **Qué se negocia.** El usuario no regulado negocia con un comercializador la generación y la comercialización; el resto de la factura (redes, por ejemplo) sigue regulado. (Superservicios, boletín tarifario del 3.er trimestre de 2025; en la verificación de anoche se leyó, hoy el sitio bloqueó la descarga y no lo reabrí.)
5. **Quiénes participan.** XM (administra la bolsa y los contratos), CREG (regula), Superservicios (vigila y publica tarifas), UPME (planea), los comercializadores.

## 2. Qué dicen los números

- **Bolsa frente a contratos, mes a mes.** Promedios simples de los valores diarios, en $/kWh (cálculo propio con la API abierta de XM):
  - febrero de 2026: bolsa 125,0; contratos 302,9
  - octubre de 2025: bolsa 175,6; contratos 297,4
  - octubre de 2026: bolsa 613,0; contratos 337,4
  - agosto de 2026: bolsa 946,7 (el mes más alto de la serie desde enero de 2025); contratos 332,2
  - del 1 al 28 de noviembre de 2026: bolsa 555,1
- **Lo industrial en general (DANE, EAM 2024, abierta).** 6.583 establecimientos que cumplen los parámetros de inclusión de la encuesta; la energía eléctrica fue 2,1 % del consumo intermedio (6,3 de 295,6 billones de pesos). Es un promedio de toda la industria: pesa mucho más en frío o plásticos y mucho menos en confección.
- **Contexto del clima y del agua.** El embalse estaba en 78,74 % el 11 de noviembre con meta de superar 80 % al 30 (Minenergía, abierta) y en 74,71 % al empezar diciembre (de prensa). El IDEAM, según Minenergía, ve diciembre de 2026 y enero de 2027 como los meses más críticos.
- **Reglas que afectan a la industria.** Contribución de solidaridad: la industria con actividad en ciertos códigos CIIU queda exonerada si lo pide por escrito al prestador (Superservicios, Concepto 053 de 2024, abierta). Recargo por exceso de consumo en el plan de ahorro de El Niño: de 70 % a 50 % para comercio e industria regulados (de prensa).
- **Déficit de energía firme.** El proyecto de resolución 701 160 de 2026 (todavía no es norma) calcula déficits de 6,5; 11,6; 8,5 y 27,3 GWh por día para 2025-26, 2026-27, 2027-28 y 2029-30. «Energía firme» es la que el sistema puede garantizar incluso en un año seco.

## 3. Cómo se bajan los datos de XM (solo enlace, sin copias)

Los datos de precios no se copian en este repositorio: los términos de uso de XM no están revisados a fondo y sus textos legales exigen autorización para reproducir y distribuir contenidos «a menos que… resulte legalmente permitido». Por eso los promedios de arriba van marcados como cálculo propio y citan a XM.

- Servicio: https://servapibi.xm.com.co (Swagger con las rutas `/daily`, `/hourly`, `/monthly`).
- Método: `POST /daily` con cuerpo JSON `{"MetricId": "PPPrecBolsNaci", "StartDate": "2026-08-01", "EndDate": "2026-08-31", "Entity": "Sistema", "Filter": []}`. Cada variable tiene un rango máximo por consulta: un mes funcionó para el precio de bolsa diario y tres meses dieron error («Rango de consulta supera el máximo rango permitido»). Si el servicio responde «Formato de Fecha Inicial no válido», revisen que la fecha vaya como año-mes-día y que el cuerpo sea JSON.
- Variables: `PPPrecBolsNaci` (precio de bolsa ponderado diario), `PrecBolsNaci` (precio de bolsa horario), `PrecPromCont` (precio promedio de contratos), `DemaComeReg` y `DemaComeNoReg` (demanda comercial regulada y no regulada).
- También hay copias de precio de bolsa en datos.gov.co: https://www.datos.gov.co/d/i3rn-6xij (diario) y https://www.datos.gov.co/d/9cfc-ys2m (horario). Sus campos de licencia estaban vacíos al 1 de diciembre.

## 4. Ojo con estas cifras

- **Promedio simple no es promedio ponderado.** Una nota de prensa da $653,42 para octubre de 2026; con los datos de XM salen $613,0 (promedio simple de los diarios) y $615,6 (ponderado por demanda horaria, cálculo del 1 de diciembre). No encontré el informe oficial de octubre. La cifra de prensa queda como no verificada.
- **Qué mes se toma como base cambia la historia.** Octubre de 2025 no fue el mes más bajo de 2025: junio de 2025 promedió $113,2.
- **Datos faltantes.** El promedio de contratos de abril y junio de 2026 sale casi en cero en la API; parece dato faltante, no precio.
- **«79 %» se lee de dos maneras.** Minenergía lo usa como probabilidad de que El Niño empiece a debilitarse en el primer trimestre de 2027; otra fuente (NOAA) usa un número parecido para otra cosa. Abran ambas antes de citarlo.
- **Frase de prensa.** Hablar de «crisis» no sale de ninguna fuente abierta; las fuentes dicen «fenómeno de El Niño».

## 5. Lo que no se sabe (no lo encontré)

- Cuántas pymes industriales son usuarias no reguladas.
- Cuánto paga de energía al mes una pyme típica.
- Qué precio de contrato se le ofrece hoy a una pyme.
- Qué parte de su energía compra a bolsa.
- El informe mensual oficial de XM de octubre de 2026.

## 6. Dónde seguir leyendo

- XM: https://www.xm.com.co (informes y datos).
- CREG, gestor normativo: https://gestornormativo.creg.gov.co
- DANE, EAM 2024: https://www.dane.gov.co/files/operaciones/EAM/bol-EAM-2024.pdf
- Superservicios, boletín tarifario: https://superservicios.gov.co
