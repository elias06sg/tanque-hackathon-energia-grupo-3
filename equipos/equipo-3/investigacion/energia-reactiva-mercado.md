# Energía reactiva: investigación de mercado (Cali y Valle)

> **Nota (3 de diciembre de 2026):** este documento es un registro de la investigación y usa cifras de una versión anterior del plan. **El plan vigente es uno solo:** el 80 % del ahorro paga el banco, el medidor y el ingeniero (72 puntos al aliado y 8 a nosotros, hasta ~el mes 11); después, 25 % del ahorro hasta el mes 36, y renovación opcional al 10 % (mínimo $400.000). El cliente es dueño del banco desde el día 1. Los números vigentes están en [costeo.md](../empresa/costeo.md) y el plan en [idea.md](../empresa/idea.md).

Investigación del 2 de diciembre de 2026 para el producto de empresa (B2B). Lo que no se encontró dice «no lo encontré». Las cifras de ejemplo dicen «supuesto».

## 1. Tamaño de mercado

- Demanda del mercado no regulado en Colombia: **2.194,9 GWh en septiembre de 2026**, cerca del 29 % de la demanda nacional (el regulado fue el 70,66 %). Fuente: XM, vía [Infobae](https://www.infobae.com/colombia/2026/10/28/demanda-de-energia-en-colombia-subio-616-en-septiembre-y-hogares-impulsaron-el-consumo/). Marca: de prensa.
- La mayor parte de esa demanda es industria manufacturera (888 GWh) y minería (713 GWh). Fuente: [XM, julio de 2026](https://www.xm.com.co/noticias/9466-en-julio-la-demanda-de-energia-en-colombia-aumento-649-en-comparacion-con-el-mismo). Marca: abierta.
- En 2020 había **5.906 fronteras comerciales** de usuarios no regulados en el país. Una frontera es un punto de medición, no una empresa. Fuente: [XM, informe CREG 051 de 2020](https://www.xm.com.co/sites/default/files/documents/InformeResCREG051-2020_30.09.2020_1.pdf). Marca: abierta.
- Usuario no regulado: demanda promedio de más de 0,1 MW o más de 55 MWh al mes durante seis meses (Resolución CREG 131 de 1998).
- **Usuarios no regulados en el Valle: 1.010 en septiembre de 2022**, el 17 % de los 6.062 del país. Por nivel de tensión: 61 en nivel 1, 694 en nivel 2, 246 en nivel 3 y 9 en nivel 4. Fuente: XM, archivo «UNR_3er_Trimestre2022.xlsx» en [Sinergox, Res. CREG 135 de 1997](https://sinergox.xm.com.co/reports/creg-res-135/Usuarios%20No%20Regulados%20por%20Nivel%20de%20Tensi%C3%B3n), el más reciente publicado. Conteo propio. Marca: abierta.
  - Por ciudad: Cali 407, Yumbo 160, Palmira 132, Candelaria 69, Buga 40, Cartago 38, Buenaventura 33, Tuluá 29.
  - Actividades con más usuarios: comercio al por menor (96), cultivo de caña de azúcar (79), plásticos (38), estaciones de combustible (36), avicultura (31), hospitales y clínicas (26), hoteles (20).
- **Demanda no regulada del Valle: 2.731 GWh** entre el 4 de diciembre de 2025 y el 26 de noviembre de 2026, el **10,6 %** de la del país (25.752 GWh). Cali 898 GWh, Yumbo 801 GWh, Palmira 422 GWh. Fuentes: tablero «Demanda Real por Departamento de los UNR» de [Sinergox](https://sinergox.xm.com.co/demand/real-demand/real-demand-department) y la API de XM (métrica DemaRealNoReg). Marca: abierta.
- Qué porcentaje de ellos paga reactiva: **no lo encontré**.

## 2. Cuánto cuesta la reactiva

Regla y factor M: ver [energia-reactiva-validacion.md](energia-reactiva-validacion.md).

- Fórmula: **costo = kVArh en exceso × M × D** (CREG 015 de 2018).
- D en EMCALI (Cali, Yumbo, Puerto Tejada), 2026: **nivel 2 entre $152 y $165 por kWh**; nivel 3 entre $95 y $101 por kWh (enero a abril). Fuente: [tarifas EMCALI 2026](https://www.emcali.com.co/documents/d/guest/tarifas-enero-junio). Marca: abierta.
  - Es el cargo de distribución mensual; la norma usa el cargo por uso hora a hora, así que es una aproximación.

**Ejemplo de cálculo (supuesto, con el cargo real de EMCALI):**

| Dato | Valor |
| --- | --- |
| Consumo activo | 200.000 kWh al mes (supuesto) |
| Factor de potencia | 0,80 (supuesto) |
| Reactiva consumida | 150.000 kVArh |
| Permitido (50 %) | 100.000 kVArh |
| Exceso | 50.000 kVArh |
| Cobro con M = 1 | 50.000 × $165 = **unos $8,25 millones al mes** |
| Banco necesario | unos 200–300 kVAr |

## 3. Costos de equipos

| Concepto | Valor | Fuente | Marca |
| --- | --- | --- | --- |
| Banco automático 150 kVAr instalado | $12 a $18 millones | [Nova Grid, 2026](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/) | de proveedor |
| Banco automático 300 kVAr instalado | $25 a $40 millones | [Nova Grid, 2026](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/) | de proveedor |
| Precio de lista del equipo solo | no lo encontré | cotizar con el aliado | — |
| Visita del ingeniero | no lo encontré | cotizar | — |
| Monitoreo y mantenimiento anual | no lo encontré | cotizar | — |
| Retorno típico de la inversión | 6 a 18 meses, ahorros de $0,8 a $5 millones al mes en industrias medianas | [Nova Grid](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/) | de proveedor, no verificado |
| Suministro e instalación a todo costo de un banco (contrato público, sin kVAr) | $29,2 M (2020) | [SECOP II](https://www.datos.gov.co/resource/p6dx-8zbt.json?$q=banco%20de%20condensadores&$limit=50) | abierta |
| Arrendamiento y mantenimiento de un banco, 84 días (contrato público) | $4,7 M, unos $1,7 M al mes (2025) | [SECOP II](https://www.datos.gov.co/resource/p6dx-8zbt.json?$q=banco%20de%20condensadores&$limit=50) | abierta |
| Certificado UPME para incentivos (inversión de 275 a 826 UVT) | 3,4 UVT, unos $178.000 | [Resolución UPME 563 de 2026, art. 10](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_upme_0563_2026.htm) | abierta |
| Ahorro por controlar la reactiva | entre 3 % y 7 % | [UPME, guía de eficiencia no residencial](https://docs.upme.gov.co/DemandayEficiencia/Doc_Hemeroteca/Cartilla_Eficiencia_Energetica_no_residencial.pdf) | abierta |

## 4. Competencia

- **Fabricantes de equipos:** [Schneider Electric](https://www.se.com/co/es/product-category/4300-correcci%C3%B3n-de-factor-de-energ%C3%ADa-componentes-y-sistemas/), [WEG](https://static.weg.net/medias/downloadcenter/h6f/h9f/WEG-correcion-del-factor-de-potencia-50034873-catalogo-es.pdf) y Lovato venden bancos y controladores.
- **Instaladores y consultores:** [Ilux](https://ilux.com.co/portfolio/corrector-del-factor-de-potencia/), [Velásquez](https://www.velasquez.com.co/paginas/banco_de_condensadores.php), Nova Grid y otros venden el banco y lo instalan.
- **Comercializadores:** Celsia ofrece opciones para gestionar la reactiva junto con solar y eficiencia ([Procana](https://procana.org/site/entendamos-el-costo-del-servicio-de-energia-y-como-gestionarlo/)).
- En Cali **no encontré** a nadie que ofrezca la corrección como servicio, pagada con el ahorro y con garantía. No encontrarlo no prueba que no exista.
- **Nuestra diferencia:** el cliente no invierte (Plan B), cobramos con el ahorro y garantizamos que el cobro no vuelve.

## 5. Disposición a pagar

- El contrato de ahorros compartidos es la práctica más común en Colombia para proyectos de eficiencia ([CEPAL](https://www.cepal.org/sites/default/files/news/files/blanco.pdf); [BID](https://publications.iadb.org/publications/spanish/document/Gu%C3%ADa-F-El-modelo-de-negocio-ESCO-y-los-contratos-de-servicios-energ%C3%A9ticos-por-desempe%C3%B1o.pdf)).
- Suele durar de 3 a 5 años ([TSD](https://tsd.com.co/esco)). La empresa de servicios financia el equipo, asume el riesgo y el equipo es suyo mientras dura el contrato ([a2s](http://a2s.cl/modelo-esco-un-incentivo-para-la-eficiencia-energetica-en-las-empresas/)).
- Un porcentaje estándar de reparto del ahorro: **no lo encontré**.
- Cuánto pagaría una empresa del Valle: **no lo encontré**. Hay que preguntarlo directamente.

**Guion de entrevista** (3 a 5 gerentes o jefes de mantenimiento):

1. ¿Cuánto pagan al mes por energía reactiva? (pedir ver la factura)
2. ¿Ya tienen banco de condensadores? ¿Cuándo le hicieron mantenimiento por última vez?
3. ¿Prefieren comprar el equipo o pagar con parte del ahorro sin invertir?
4. ¿Qué porcentaje del ahorro les parecería justo pagar? (preguntar por 50 %, 65 % y 80 %)
5. ¿Quién toma esa decisión en la empresa y cuánto se demora?

## 6. Valores propuestos (supuestos por validar)

**Diagnóstico**
- Revisión de las 12 facturas: gratis.
- Visita del ingeniero: incluida en el plan si el cliente firma; si no firma, se cobra (valor por cotizar).

**Niveles según el tamaño del banco**

| Nivel | Tamaño del banco | % del ahorro en Plan A |
| --- | --- | --- |
| Básico | hasta 150 kVAr | 20 % |
| Medio | de 150 a 300 kVAr | 15 % |
| Alto | más de 300 kVAr | 12 % |

**Plan A (el cliente compra)**
- Banco + instalación + ingeniero en 4 a 6 cuotas.
- Después, el % de su nivel durante 24 meses. Cubre software, monitoreo y soporte.

**Plan B (el banco es del aliado)**
- 65 % del ahorro hasta cubrir el banco, la instalación y el costo financiero.
- Después, 25 % del ahorro hasta completar 36 meses.
- El cliente se queda con al menos el 35 % del ahorro desde el primer mes.

**Al terminar el contrato**
- Tarifa fija mensual de soporte: alrededor del 5 % del ahorro promedio, fijada en pesos.

**Ejemplo a 36 meses** (supuesto: ahorro de $8,25 millones al mes, banco de $30 millones, nivel Medio):

| | Plan A | Plan B |
| --- | --- | --- |
| Inversión del cliente | $30 M | $0 |
| Pago mientras se recupera la inversión | — | $5,4 M al mes durante unos 6 meses |
| Pago después | $1,24 M al mes (15 %) durante 24 meses | $2,06 M al mes (25 %) |
| Recupera su inversión en | unos 4 meses | no invierte |
| Ahorro neto del cliente en 36 meses | **unos $237 M** (sin renovar soporte) | **unos $203 M** |

Que el Plan A le deje más al cliente es correcto: él asume la inversión.

## 7. Pendiente para cambiar supuestos por datos

1. Cotización del banco con el aliado.
2. Una factura real con su línea de reactiva.
3. Respuestas de las entrevistas.
