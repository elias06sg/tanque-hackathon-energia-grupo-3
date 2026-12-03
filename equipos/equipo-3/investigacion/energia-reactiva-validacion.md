# Energía reactiva: validación de riesgos e incentivos

> **Nota (3 de diciembre de 2026):** este documento es un registro de la investigación y usa cifras de una versión anterior del plan. **El plan vigente es uno solo:** el 80 % del ahorro paga el banco, el medidor y el ingeniero (72 puntos al aliado y 8 a nosotros, hasta ~el mes 11); después, 25 % del ahorro hasta el mes 36, y renovación opcional al 10 % (mínimo $400.000). El cliente es dueño del banco desde el día 1. Los números vigentes están en [costeo.md](../empresa/costeo.md) y el plan en [idea.md](../empresa/idea.md).

Validado el 2 de diciembre de 2026 en los textos oficiales.

## Cómo se cobra la reactiva (texto vigente de la CREG 015 de 2018)

Fuente: [CREG 015 de 2018, texto compilado](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_0015_2018.htm), capítulo 12 y artículo 16. Marca: abierta.

- **Reactiva inductiva:** se cobra la que supere el 50 % de la energía activa, en cada periodo horario.
- **Reactiva capacitiva:** se cobra toda, "independientemente del valor de energía activa".
- **Fórmula:** costo = kVArh en exceso × M × D.
- **D:** el cargo por uso del nivel de tensión del usuario, hora a hora.

### Factor M (modificado por el artículo 7 de la CREG 199 de 2019)

- Si el exceso ocurre en 10 días o menos del mes: M = 1.
- Si ocurre en más de 10 días: M = 1 durante los primeros 12 meses.
- Desde el mes 13: M sube 1 por mes hasta llegar a 6.
- Se queda en 6 durante 12 meses. Si el exceso sigue, sube 1 por mes hasta 12.
- Si el exceso desaparece más de 3 meses seguidos, M vuelve a 1.

**Para el pitch:** el cobro solo se multiplica para la empresa que lleva más de un año ignorando el problema. El ejemplo de $8,25 millones al mes usa M = 1.

## Riesgo regulatorio: CREG 101 035 de 2024

Fuente: [CREG 101 035 de 2024](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_101-35_2024.htm). Marca: abierta.

- Es la versión aprobada, con cambios, del [proyecto CREG 701 017 de 2023](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_701-17_2023.htm).
- Expedida el 30 de enero de 2024; vigente desde el 13 de febrero de 2024.
- Modifica el numeral 4.2.4 ("Compensación de energía reactiva") de la Resolución CREG 070 de 1998, no la 015 de 2018.
- Fija límites de factor de potencia capacitivo: **0,90 en niveles I y II, 0,95 en nivel III y 0,98 en nivel IV**.
- El texto compilado de la 015 de 2018 sigue diciendo que la capacitiva se cobra completa.

**Para el pitch:** no basar la venta en la reactiva capacitiva hasta resolver la duda 1. El cobro por inductiva está confirmado y es el argumento principal.

Otra norma relacionada: la [CREG 101 072 de 2025](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_101-72_2025.htm) fija M = 1 durante 24 meses para usuarios de autogeneración colectiva. Es un caso aparte.

## Incentivos tributarios (Ley 1715 de 2014, modificada por la Ley 2099 de 2021)

Fuente: [Ley 1715 de 2014, texto vigente, Secretaría del Senado](http://www.secretariasenado.gov.co/senado/basedoc/ley_1715_2014.html), artículos 11 a 14-1. Marca: abierta.

| Incentivo | Qué da | Artículo |
| --- | --- | --- |
| Renta | Quien haga la inversión directamente deduce el 50 % de lo invertido, en un plazo de hasta 15 años. No puede superar el 50 % de su renta líquida | 11 |
| IVA | Equipos y servicios de gestión eficiente de la energía que estén en el PROURE quedan excluidos de IVA | 12 |
| Aranceles | Exención solo para equipos que no se fabrican en Colombia. Se pide a la DIAN mínimo 15 días hábiles antes de importar | 13 |
| Depreciación acelerada | Hasta 33,33 % al año | 14 |
| Vigencia | 30 años, desde el 1 de julio de 2021 | 14-1 |

- **Requisito de todos:** certificación de la UPME, y la acción debe aportar a las metas del Plan de Acción Indicativo del PROURE.
- La DIAN confirmó que sin certificación de la UPME no hay exclusión de IVA. Si la certificación llega después de la compra, se puede pedir la devolución del IVA. Fuente: [DIAN, Concepto 3086 del 2 de marzo de 2026](https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_3086_2026.htm).
- Los "compensadores de energía reactiva" están en la lista de bienes de gestión eficiente de la energía de la UPME. Confirmado en el PDF oficial; ver la duda 2 abajo.

**Qué cambia en el modelo:**
- **Plan A:** el cliente compra el banco y se puede deducir hasta el 50 % de la inversión. Es un argumento de venta.
- **Plan B:** el banco es del aliado, así que el beneficio lo toma el aliado. Eso le baja el costo real y permite ofrecer un porcentaje menor.

## Resultado de la investigación de las dudas (2 de diciembre de 2026)

### Duda 1. ¿Se sigue cobrando toda la reactiva capacitiva? Probablemente sí

- La CREG 101 035 de 2024 solo cambia el límite de factor de potencia del numeral 4.2.4 de la CREG 070 de 1998. No menciona la 015 de 2018 ni su capítulo 12. Si el usuario supera el límite, el operador "podrá exigir" que instale equipos; no dice que quien esté dentro del límite deje de pagar.
- El [Concepto Superservicios 345 de 2025](https://gestornormativo.creg.gov.co/gestor/entorno/docs/concepto_superservicios_0000345_2025.htm), posterior a la 101 035, sigue transcribiendo que con transporte de capacitiva se cobra "la totalidad de energía reactiva registrada", "independientemente del valor de energía activa". Marca: abierta.
- **Conclusión:** la mejor evidencia es que el cobro total de la capacitiva sigue vigente. Ningún documento concilia las dos normas. **Pendiente:** confirmarlo con EMCALI o con una factura reciente.

### Duda 2. ¿El banco de condensadores califica para los incentivos? Sí

- La lista de bienes de gestión eficiente de la energía (Anexo 2 de la [Resolución UPME 736 de 2025](https://docs.upme.gov.co/Normatividad/736_2025.pdf)) incluye, en "Adquisición de equipos de control, monitoreo y automatización de procesos en cualquier sector": **"Compensadores de energía reactiva"**, "Filtros armónicos" y "Reguladores de tensión". Requisito: especificar marca y modelo o referencia. Texto extraído del PDF oficial. Marca: abierta.
- La [Resolución UPME 563 de 2026](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_upme_0563_2026.htm) (5 de agosto de 2026) reemplazó a la 135 y la 736 de 2025, pero **mantuvo el Anexo 2 sin cambios**: "no se realizaron inclusiones, exclusiones ni modificaciones". Marca: abierta.
- **Tarifa del certificado** (art. 10), según el valor de la inversión: menos de 275 UVT, 1,2 UVT; de 275 a 826 UVT, 3,4 UVT; de 826 a 1.652 UVT, 6,7 UVT; de 1.652 a 3.305 UVT, 13,4 UVT.
  - Con la UVT de 2026 ($52.374, [DIAN, Resolución 238 de 2025](https://normograma.dian.gov.co/dian/compilacion/docs/resolucion_dian_0238_2025.htm)): un banco de $30 millones son unas 573 UVT, así que el certificado cuesta 3,4 UVT, **unos $178.000**. Cálculo propio.
- **Plazo:** la UPME tiene hasta 30 días hábiles para resolver, más hasta 10 si pide aclaraciones (art. 6). Las solicitudes se radican entre el 1 de febrero y el 15 de diciembre. Máximo 70 ítems por solicitud.
- Según la Ley 1715, la acción debe aportar a las metas del Plan de Acción Indicativo del PROURE.

### Duda 3. ¿Cómo se cuentan los meses del factor M? Resuelta en parte

- El [artículo 7 de la CREG 199 de 2019](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_0199_2019.htm) dice "los primeros 12 meses en los que se presente esta condición". **No exige que sean consecutivos**: se cuentan acumulados.
- Solo hay reinicio a 1 si el exceso "desaparece durante más de tres meses consecutivos".
- Un mes con 10 días o menos de exceso tiene M = 1 ese mes. La norma no dice si corta la cuenta; lo más razonable es que no la reinicia.
- La [CREG 195 de 2020](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_0195_2020.htm) fijó M = 1 hasta diciembre de 2021 y dispuso que la cuenta de los 12 meses empezara en enero de 2021.
- **Para el pitch (cálculo propio según la norma):** una empresa con exceso permanente desde enero de 2021 habría llegado a M = 6 a mediados de 2022 y a M = 12 hacia finales de 2023. **Hoy podría estar pagando 12 veces el cobro base.** Ninguno de los conceptos revisados trata el factor M; conviene confirmarlo con una factura real.

### Duda 4. ¿Cuántos usuarios no regulados hay en el Valle? Resuelta

- **1.010 usuarios no regulados en el Valle en septiembre de 2022**, el 17 % de los 6.066 del país. Conteo propio sobre el archivo «UNR_3er_Trimestre2022.xlsx» de XM ([Sinergox](https://sinergox.xm.com.co/reports/creg-res-135/Usuarios%20No%20Regulados%20por%20Nivel%20de%20Tensi%C3%B3n)), el más reciente publicado. Marca: abierta.
- Por nivel de tensión: 61 en nivel 1, **694 en nivel 2**, **246 en nivel 3** y 9 en nivel 4. El nivel 2 tiene el cargo D más alto, así que es donde la reactiva sale más cara.
- Por ciudad: Cali 407, Yumbo 160, Palmira 132, Candelaria 69, Buga 40, Cartago 38, Buenaventura 33, Tuluá 29.
- Las actividades con más usuarios son comercio al por menor (96), cultivo de caña de azúcar (79), plásticos (38), estaciones de combustible (36), avicultura (31), hospitales y clínicas (26) y hoteles (20). Sirve para escoger a quién entrevistar primero.
- **Demanda:** el Valle consumió 2.740 GWh no regulados entre el 4 de diciembre de 2025 y el 27 de noviembre de 2026, el 10,6 % del país (25.828 GWh). Fuentes: tablero «Demanda Real por Departamento de los UNR» de [Sinergox](https://sinergox.xm.com.co/demand/real-demand/real-demand-department) y API de XM (DemaRealNoReg). Marca: abierta.
- **Límite:** el conteo es de 2022. Un nombre puede repetirse si la empresa tiene varias sedes (881 nombres distintos). Cuántos de ellos pagan reactiva sigue sin dato público.

### Duda 5. Precios y disposición a pagar. Resuelta en parte

Precios reales de contratos públicos (SECOP II, datos abiertos, [contratos](https://www.datos.gov.co/resource/jbjy-vk9h.json?$q=banco%20de%20condensadores&$limit=50) y [procesos](https://www.datos.gov.co/resource/p6dx-8zbt.json?$q=banco%20de%20condensadores&$limit=50)). Ninguno indica los kVAr:

| Contrato | Valor | Fecha |
| --- | --- | --- |
| Suministro e instalación a todo costo de un banco de condensadores (entidad de salud en Antioquia) | $29,2 M | 2020 |
| Adquisición e instalación de un banco de condensadores (Ministerio de Salud, Bogotá) | $10,0 M | 2019 |
| Arrendamiento y mantenimiento de un banco de condensadores, 84 días (hospital en Madrid, Cundinamarca) | $4,7 M (unos $1,7 M al mes) | 2025 |
| Reparación del banco de condensadores de un pozo | $3,0 M | 2023 |

- **Hallazgo útil:** hay entidades que ya **alquilan** bancos de condensadores con mantenimiento. Eso respalda que el Plan B (el banco no es del cliente) es un modelo que el mercado conoce.
- El precio por kVAr y el costo de la visita del ingeniero siguen **por cotizar con el aliado**.
- Cuánto pagaría una empresa grande del Valle: **sigue sin respuesta pública**. Solo se resuelve con las entrevistas.

## Dudas que siguen abiertas

| Duda | Cómo cerrarla |
| --- | --- |
| Confirmar el cobro de la capacitiva y el valor de M en la práctica | Una factura reciente de una empresa con cobro de reactiva, o una llamada a EMCALI |
| Cuántos usuarios no regulados del Valle pagan reactiva | Preguntarlo en las entrevistas y pedir la factura |
| Precio del banco por kVAr y de la visita del ingeniero | Cotización con el aliado |
| Cuánto pagarían las empresas | Entrevistas a 3–5 empresas |
