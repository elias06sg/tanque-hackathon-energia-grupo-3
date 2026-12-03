# Especificación de requerimientos: diagnóstico y monitoreo de energía reactiva

Versión 0.5 · 3 de diciembre de 2026 · Equipo 3, producto para empresas.

> Este documento cubre lo que construimos en el **prototipo funcional**. El modelo de negocio sale de [`idea.md`](../../idea.md). Las fórmulas están en `motor-de-calculo.md`, las tablas en `modelo-entidad-relacion.md`, y en `arquitectura.md` se explica qué es real y qué es simulado.

## 1. Alcance

Un solo producto con un solo plan.

- **Diagnóstico.** El cliente sube sus últimas 5 facturas y recibe gratis una **estimación**: cuánto paga hoy por reactiva y cuánto ahorraría. Si el ahorro alcanza el mínimo, se le ofrece la **visita del ingeniero**, que cuesta $1,5 M si no firma; si firma, se suma a lo que financia el aliado y se paga con el 80 % del ahorro. El ingeniero mide en planta (incluidos los armónicos) y dimensiona el banco. Con eso el sistema arma la **propuesta del plan**: cuánto paga en cada etapa y en qué mes termina de pagar el banco.
- **Plan único.** El cliente compra el banco a plazos con el aliado y lo paga con su ahorro:
  - Primero paga el 80 % del ahorro (72 puntos van al aliado y 8 a nosotros) hasta que la deuda llega a cero.
  - Después paga el 25 % hasta el mes 36.
- **Monitoreo.** Hace el cálculo hora a hora con la regla de la CREG y lleva el **contador de días hacia el factor M**. Genera alertas antes de que llegue el cobro y detecta condensadores que empiezan a fallar.
- **Conciliación.** Cada mes, con la factura del operador de red, el sistema calcula el **ahorro oficial**, lo reparte según la etapa y baja la deuda del banco.

**Actores**
- **Cliente:** sube las facturas, ve la estimación, pide la visita, ve su tablero y su estado de cuenta.
- **Ingeniero:** confirma la visita, registra la evaluación, define el banco y su costo, presenta la propuesta, aprueba y registra la factura de cada mes.
- **Administrador:** carga los parámetros y el catálogo de bancos.
- **Dispositivo:** en la demo es el simulador, que envía las lecturas.

## 2. Flujo

1. El cliente crea su cuenta y sube las 5 facturas. Revisa los datos extraídos.
2. El sistema calcula la estimación: veredicto, pérdida anual, ahorro mensual esperado y el factor M que traen sus facturas.
3. Si el veredicto es `sí`, el cliente pide la visita y el ingeniero la confirma.
4. El ingeniero registra la evaluación, ajusta el banco y define el costo de la solución.
5. El sistema simula el plan mes a mes y valida que sea viable. El ingeniero presenta la propuesta.
6. El cliente firma. El ingeniero aprueba. El sistema congela la línea base, crea el contrato con la deuda inicial y activa el monitoreo.
7. El simulador envía lecturas. El tablero muestra el factor de potencia, las horas en cumplimiento, los días con exceso y las alertas.
8. Cada mes, el ingeniero registra la factura. El sistema liquida el ahorro y actualiza la deuda y el estado de cuenta.

## 3. Requerimientos funcionales

### Diagnóstico

| ID | Requerimiento |
| --- | --- |
| RF-01 | El cliente **crea su cuenta** y registra su empresa y su planta, con el **nivel de tensión** y las **horas de operación**. |
| RF-02 | El cliente **sube las 5 facturas** (PDF o imagen). El sistema extrae los datos con IA, incluidos el **factor M** y el **cargo D** cuando aparecen. Si una factura no se puede leer, el cliente **ingresa los datos a mano**. |
| RF-03 | El cliente **revisa y corrige** los datos extraídos antes de calcular. |
| RF-04 | El sistema **valida** que estén los 12 meses, sin repetidos, y que los valores sean coherentes: no negativos y con 25 a 35 días por periodo. |
| RF-05 | Para cada mes, el sistema calcula el **factor de potencia**, los **kVArh penalizados** y el **cobro** (kVArh × M × D). Si la factura trae los kVArh penalizados, usa ese valor. |
| RF-06 | El sistema entrega:<br>- el **veredicto**: `sí` si el ahorro mensual alcanza el mínimo, `leve` si hay cobro pero menor, `no` si no hay cobro;<br>- la **pérdida anual**;<br>- el **ahorro mensual esperado**;<br>- el **riesgo del factor M**: el M más alto que aparece en sus facturas y lo que pagaría en un mes con falla. |
| RF-07 | El sistema calcula el **banco estimado**: Qc con margen, redondeado al catálogo, fijo o automático. **Solo lo ve el ingeniero.** |
| RF-08 | El cliente ve la estimación **en lenguaje simple**, marcada como estimación:<br>- cuánto paga hoy;<br>- cuánto ahorraría;<br>- una gráfica de su cobro mes a mes.<br>Si el veredicto es `sí`, lo invita a pedir la visita y le explica que cuesta $1,5 M si no firma y que, si firma, se paga con el 80 % del ahorro. |
| RF-09 | El cliente **solicita la visita**: indica sus horarios preferidos y un contacto. Puede ver el estado de la solicitud. |
| RF-10 | El ingeniero **confirma la visita**: fija la fecha y queda asignado. |
| RF-11 | El ingeniero **registra la evaluación en planta**: potencia medida, **distorsión armónica de corriente (THD)**, cargas principales, si ya hay un banco y observaciones. |
| RF-12 | El sistema **recalcula el banco** con los datos de campo y recomienda filtro si el THD supera el umbral. El ingeniero puede ajustar el banco dejando la razón. |
| RF-13 | El ingeniero registra el **costo de la solución**: banco e instalación. El sistema le suma el **medidor** ($2,5 M) y el **ingeniero** (la visita, $1,5 M). Ese total es la **deuda inicial con el aliado**, que la paga al instalar y la cobra con 72 de los 80 puntos; genera intereses desde la firma. Así **el 80 % del ahorro paga toda la instalación**. |
| RF-14 | El sistema **simula el plan** mes a mes con el 80 % del ahorro esperado, para no prometer de más. Muestra:<br>- cuánto paga el cliente en cada etapa;<br>- en qué mes termina de pagar el banco;<br>- cuánto se queda el cliente en 36 meses.<br>Además **valida** dos reglas: la deuda con el aliado no es más de 6 veces el ahorro mensual y se paga antes del mes 36. |
| RF-15 | El ingeniero **aprueba** y el sistema:<br>- congela la **línea base** (exceso de reactiva por kWh de las facturas del diagnóstico);<br>- crea el **contrato** con la deuda inicial y las condiciones del plan;<br>- registra el **dispositivo** de monitoreo con su token. |

### Monitoreo

| ID | Requerimiento |
| --- | --- |
| RF-16 | La API de ingesta **recibe lecturas**, sueltas o en lote, con el token del dispositivo. Las valida, calcula el factor de potencia y actualiza el **resumen por hora**. |
| RF-17 | El tablero muestra, sin recargar la página:<br>- el **factor de potencia en vivo**;<br>- los **pasos del banco conectados**;<br>- una **gráfica de las últimas horas** (kW, kVAr y FP). |
| RF-18 | El tablero muestra el **cumplimiento del mes**:<br>- el porcentaje de horas sin exceso, frente a la meta del 98 %;<br>- los **días con exceso**, de los 10 que activan el factor M;<br>- el cobro acumulado y el **proyectado a fin de mes**. |
| RF-19 | El sistema genera cuatro alertas:<br>- `fp_bajo`;<br>- `dias_exceso`, al llegar a 3 días con exceso en el mes;<br>- `capacitancia_baja`, cuando un paso del banco entrega menos del 90 % de su potencia (anuncia una falla);<br>- `sobrecompensacion`.<br>No duplica una alerta activa y la cierra sola cuando la condición se normaliza. |
| RF-20 | El **simulador** se comporta como un medidor:<br>- genera un perfil de planta por turnos y un banco automático por pasos;<br>- precarga los días anteriores del mes;<br>- permite provocar eventos de demo: un condensador que se degrada y su reparación;<br>- envía las lecturas por la misma API que usaría un medidor real. |

### Conciliación

| ID | Requerimiento |
| --- | --- |
| RF-21 | El ingeniero **registra la factura del mes** de un cliente con contrato, con la misma lectura y revisión de RF-02 y RF-03. El sistema calcula el **ahorro oficial**:<br>`exceso por kWh de la línea base × kWh del mes × M × D − cobro de reactiva facturado`.<br>Lo **reparte según la etapa** (80 % o 25 %) y **actualiza la deuda** con el aliado, con intereses. Si el ahorro sale negativo, ese mes el cliente no paga y el negativo no se arrastra. |
| RF-22 | El cliente ve su **estado de cuenta**:<br>- el ahorro y el pago de cada mes;<br>- cuánto debe del banco y cuántos meses faltan;<br>- las alertas que se atendieron en el mes. |

## 4. Parámetros

Los cálculos no tienen valores fijos en el código: los leen de una tabla de parámetros con versión.

| Parámetro | Valor en el prototipo | Fuente |
| --- | --- | --- |
| Umbral de reactiva inductiva | 50 % de la activa, hora por hora | CREG 015 de 2018 |
| Factor M | Lo trae la factura; si no aparece, se usa 1 con un aviso. Se aplica cuando el exceso pasa de 10 días en el mes | CREG 015 de 2018 y CREG 199 de 2019 |
| Cargo D | Lo trae la factura (cargo de distribución del nivel de tensión, $/kWh); si no aparece, se deduce del cobro | CREG 015 de 2018 |
| Cobro de reactiva capacitiva | Parámetro. **Por confirmar** después de la CREG 101 035 de 2024 | [energia-reactiva-validacion.md](../../../investigacion/energia-reactiva-validacion.md) |
| Plan | 80 % del ahorro (72 al aliado, 8 a nosotros) hasta pagar la deuda (banco, instalación, medidor e ingeniero); luego 25 % hasta el mes 36. El ahorro empieza en el mes 3. Tasa del aliado: 1,3 % mensual desde la firma. La visita ($1,5 M) solo se cobra aparte si el cliente no firma | `idea.md` y el equipo |
| Reglas de viabilidad | Ahorro mínimo de $5 M al mes; el banco no cuesta más de 6 veces el ahorro mensual; la promesa se calcula con el 80 % del ahorro | `idea.md` |
| Meta de cumplimiento | Al menos el 98 % de las horas sin exceso; alerta a los 3 días con exceso | `idea.md` |
| FP objetivo, margen de diseño, umbral de THD y catálogo | Los define el ingeniero; el catálogo es de ejemplo | — |

## 5. Requerimientos no funcionales

| ID | Requerimiento |
| --- | --- |
| RNF-01 | Una lectura aparece en el tablero en menos de 5 segundos. |
| RNF-02 | Con los mismos datos y la misma versión de parámetros, el resultado es idéntico. |
| RNF-03 | Cada rol ve solo lo suyo: el cliente no ve el banco estimado ni los datos de otros clientes. Las claves solo existen en el servidor. |
| RNF-04 | Todo dato simulado se marca como simulado en pantalla. |
| RNF-05 | Toda la interfaz está en español, y lo que ve el cliente está en lenguaje simple. |

## 6. Fuera del prototipo

- La garantía: devoluciones y topes por falla.
- La multa por retiro anticipado.
- La renovación al 10 % y la comisión del aliado.
- El certificado de la UPME, la cuenta de recaudo y los contratos legales.
- La conexión con el medidor real (Shelly Pro 3EM o un analizador industrial) y con el regulador del banco por Modbus.
- Las pantallas de administración, que se reemplazan con datos semilla.
- Los correos, el informe en PDF y la carga de datos horarios en CSV.

## 7. Preguntas abiertas

1. ¿Se sigue cobrando la reactiva capacitiva después de la CREG 101 035 de 2024?
2. ¿Qué FP objetivo, margen y umbral de THD usará el ingeniero?
