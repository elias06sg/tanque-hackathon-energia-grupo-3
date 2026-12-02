# Dataset: la flota de reparto urbano y el vehículo eléctrico

Fecha de consulta: 2 de diciembre de 2026. Cada cifra está en `fuentes.csv` con enlace, fecha de corte y marca: **abierta** (se abrió el documento o el dato) o **de prensa** (nota o resumen, no el original). «No lo encontré» significa que no apareció. Aquí varias fuentes se contradicen y se muestran todas.

## 1. Conceptos básicos

- **Kilovatio (kW) y kilovatio-hora (kWh).** El kW es qué tanta potencia pide un aparato a la vez (como el caudal de una llave). El kWh es cuánta energía gasta en el tiempo (como los litros que salieron). Un vehículo con batería de 80 kWh que carga a 20 kW tarda unas 4 horas.
- **Punto de conexión.** Es el lugar de la red eléctrica donde se enchufa una instalación, y el operador de red (la empresa dueña de los cables de la zona) decide si aguanta la carga nueva.
- **Operador de punto de carga (CPO).** La empresa que opera cargadores para el público.
- **RUNT.** El registro nacional de vehículos.

## 2. Cuántos vehículos eléctricos hay: las fuentes se contradicen

| Qué se mide | Valor | Fuente | Marca |
| --- | --- | --- | --- |
| Matrículas iniciales de eléctricos en 2025 | 21.301 (+88 % frente a 11.322 en 2024) | RUNT, boletín 001 de 2026 | abierta |
| Eléctricos nuevos matriculados en 2025 | 19.724 (+115 % frente a 2024) | Fenalco, informe de enero de 2026, que dice usar datos del RUNT | abierta |
| Eléctricos de 2024 según prensa sobre Fenalco | 9.178 | Valora Analitik | de prensa |
| Eléctricos con año de registro 2025, sumando el archivo abierto | 21.288 | Ministerio de Transporte, datos.gov.co (cálculo propio, incluye motos y otros) | abierta |

Ninguna explica por qué difieren. Dos pistas que no son respuesta: una dice «iniciales» y la otra «nuevos»; el archivo abierto mezcla clases de vehículo.

## 3. Cuántos camiones eléctricos hay: otra vez, tres cifras

| Qué se mide | Valor | Fuente | Marca |
| --- | --- | --- | --- |
| Camiones eléctricos vendidos | 207 (2024) y 118 (2025) | ICCT (septiembre de 2026), que cita a Andemos | abierta |
| Clase CAMION, combustible eléctrico, con registro en el año | 124 (2024), 22 (2025), 55 (2026 en curso) | datos.gov.co, cálculo propio | abierta |
| Clase CAMIONETA, combustible eléctrico, con registro en el año | 5.798 (2024), 14.283 (2025), 36.728 (2026 en curso) | datos.gov.co, cálculo propio | abierta |

La clase CAMIONETA mezcla uso particular y de carga: en el archivo no hay manera de separarlas. Las tres cifras miden cosas distintas y ninguna fuente lo aclara del todo.

## 4. Puntos de carga: tampoco coinciden

- 229 estaciones, 401 cargadores y 746 conectores (Ministerio de Minas y Energía, según resultado de búsqueda; de prensa).
- Unos 520 puntos, con datos del RUNT al 21 de mayo de 2026, un punto por cada 148 vehículos eléctricos (La República y Portafolio; de prensa).
- Portafolio dice que no hay un dato oficial actualizado. «Estación», «punto», «cargador» y «conector» no son la misma unidad.
- Meta: cerca de 20.000 puntos a 2030 según el Ministerio, citada por Portafolio y Forbes. Forbes aclara que incluye públicos y privados (de prensa).

## 5. Reglas y trámites

- **Resolución 40334 de 2026 (Ministerio de Minas y Energía, nota del 28 de julio de 2026, abierta).** Modifica el artículo 8 de la Resolución 40559 de 2025 y encarga a la CREG definir el procedimiento para que los operadores de puntos de carga accedan a los puntos de conexión. La nota no da plazos. No encontré si la CREG ya lo expidió.
- **Proyecto de decreto de cargadores en parqueaderos de entidades públicas** (18 de junio de 2026): solo vi el enlace; no sé si fue expedido. https://minenergia.gov.co/documents/15842/18062026_Decreto_cargadores_parqueaderos_entidades_p%C3%BAblicas.pdf
- **Interoperabilidad.** Según una búsqueda, los operadores de carga pública reportan a un sistema de la UPME (de prensa, no lo abrí).

## 6. Otros datos

- Parque automotor activo del RUNT al cierre de 2025: 21.345.925 vehículos, 7.585.011 sin contar motos (abierta).
- Edad promedio de la flota de carga del programa de modernización: 21 años, creciendo 1,3 % al año (ICCT, que cita al Ministerio de Transporte; abierta, de un programa específico de carga pesada).
- Ahorro de costos de operación: «hasta 70 %» (un directivo) y «hasta 55 %» (un titular). Son frases de prensa; ninguna es un promedio verificado.

## 7. Archivo incluido

`datos/runt_vehiculos-electricos-e-hibridos.csv`: 11.223 filas del Ministerio de Transporte con datos del RUNT, licencia Creative Commons Atribución 4.0. Cada fila es un grupo de vehículos: para contar hay que sumar `cantidad`. Procedencia en `datos/PROCEDENCIA.md`. El archivo no documenta qué significa «año de registro».

## 8. Lo que no se sabe (no lo encontré)

- Cuántas empresas tienen flota urbana propia.
- Qué tarifa pagaría una flota por cargar de noche o en estación pública.
- Cuántos kW pide un patio con varios vehículos cargando a la vez.
- Cuánto cuesta un vehículo eléctrico de reparto frente a uno de diésel con fuentes oficiales.
- Datos oficiales actualizados de puntos de carga.

## 9. Dónde seguir leyendo

- RUNT: https://www.runt.gov.co
- Datos abiertos: https://www.datos.gov.co/d/ntxy-q9ix (matriculados), https://www.datos.gov.co/d/bff2-84yc (consumos de estaciones de carga de EPM, no abierto hoy) y https://www.datos.gov.co/d/x8i7-ah2d (tarifas históricas, no abierto hoy)
- ICCT: https://theicct.org
