# Hoja de entrada

## Título
Flota de reparto urbano que se electrifica

## Situación
Soy jefa de logística de una empresa que reparte en la ciudad con camiones y furgones. La gerencia me pregunta cada semana por vehículos eléctricos. Cada uno cuesta más, casi no hay camiones eléctricos para comprar y no sé si mi patio aguanta cargadores con la red que tiene. Le pedí información al operador de red, la empresa dueña de los cables de la zona, y no responde. Tampoco sé qué pasa con la factura si todos cargan a la misma hora de la noche.
*(Caso ilustrativo, no es una empresa real.)*

## A quién le duele
A empresas de logística, de distribución de alimentos y bebidas y de mensajería con flota urbana propia, y a quien responde por la flota y su presupuesto. Cuántas empresas hay y qué tarifa pagaría una flota por cargar: no lo encontré.

## Cifra ancla
**21.301 frente a 19.724.** Dos fuentes cuentan distinto los eléctricos nuevos de 2025. El RUNT (registro nacional de vehículos) reporta 21.301 matrículas iniciales, +88 % frente a 11.322 en 2024. Fenalco y ANDI (gremios) reportan 19.724 eléctricos nuevos, +115 %, y dicen usar datos del RUNT. Ninguna explica la diferencia.
Fuente: RUNT, boletín del 27 de feb de 2026, https://www.runt.gov.co/sites/default/files/Bolet%C3%ADn%20001%20de%202026.pdf; Fenalco y ANDI, enero de 2026, https://www.fenalco.com.co/blog/gremial-4/informe-vehiculos-electricos-e-hibridos-diciembre-2025-8593. Corte: cierre de 2025. Marca: abierta ambas.

## Por qué ahora
- El Ministerio de Minas y Energía anunció el 28 de julio de 2026 la Resolución 40334: la CREG (la comisión que regula la energía) debe definir cómo se conectan a la red los operadores de puntos de carga (nota del ministerio, abierta). Sin plazos.
- Los puntos de carga públicos también se cuentan distinto: 229 estaciones frente a unos 520 puntos (de prensa).

## Qué trae el dataset
- El listado de vehículos eléctricos e híbridos matriculados (11.223 filas) en `datos/`.
- Las cifras de camiones eléctricos de tres fuentes que tampoco coinciden.
- `fuentes.csv`: cada cifra con enlace, fecha de corte y marca.
- Lo que no se sabe: kW que pide un patio, tarifa de carga, costo frente a un diésel.
