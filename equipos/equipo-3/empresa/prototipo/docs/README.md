# Documentación técnica: diagnóstico y monitoreo de energía reactiva

Equipo 3 · producto para empresas · 3 de diciembre de 2026. El modelo de negocio está en [`idea.md`](../../idea.md).

Es un solo producto con un solo plan:
- **Diagnóstico.**
  - Con 12 facturas, el cliente sabe gratis cuánto paga por reactiva y cuánto ahorraría.
  - El ingeniero visita la planta y dimensiona el banco.
  - El sistema arma la propuesta: el cliente compra el banco a plazos y lo paga con el 80 % del ahorro, y después paga el 25 % hasta el mes 36.
- **Monitoreo.** Cálculo hora a hora con la regla de la CREG, contador de días hacia el factor M y alertas, entre ellas la de un condensador que empieza a fallar.
- **Conciliación.** Cada mes, con la factura, se calcula el ahorro oficial, se reparte y baja la deuda del banco.

## Orden de lectura

| # | Documento | Qué contiene |
| --- | --- | --- |
| 1 | [arquitectura.md](arquitectura.md) | Componentes, secuencias, API de ingesta, simulador, decisiones y qué es real o simulado |
| 2 | [especificacion-requerimientos.md](especificacion-requerimientos.md) | El flujo, los 22 requerimientos del prototipo, los parámetros y lo que queda por fuera |
| 3 | [modelo-entidad-relacion.md](modelo-entidad-relacion.md) | El diagrama, las tablas y sus campos, y la seguridad |
| 4 | [motor-de-calculo.md](motor-de-calculo.md) | Las fórmulas, la simulación del plan y 29 casos de prueba calculados a mano |
| 5 | [guia-diseno.md](guia-diseno.md) | Para diseño: el recorrido del cliente, el mapa de páginas en el código y qué se puede cambiar |

## Pendientes

- Confirmar si se sigue cobrando la reactiva capacitiva después de la CREG 101 035 de 2024.
- El FP objetivo, el margen de diseño y el umbral de THD que usará el ingeniero.

GitHub dibuja directamente los diagramas, que están en Mermaid.
