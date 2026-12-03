# Especificación del motor de cálculo

Versión 0.4 · 3 de diciembre de 2026 · Equipo 3, producto para empresas. El responsable técnico es ingeniería.

## 1. Qué es y cómo se usa

El motor es **una librería de funciones dentro de la app** (`lib/energia`). Recibe números y parámetros, y devuelve números. No toca la base de datos, no tiene pantallas y no guarda estado.

```
Pantalla ──► API (lee datos y parámetros) ──► MOTOR ──► API (guarda resultado) ──► Pantalla
```

Cada API usa estos grupos:
- **Diagnóstico:** A, B, C y E.
- **Ingesta y tablero:** A, B y D.
- **Conciliación mensual:** B y E.

Todos usan **la misma regla de cobro**, así que el ahorro compara números calculados de la misma forma.

**Reglas generales**
- **Funciones puras.** Las mismas entradas dan el mismo resultado. Los parámetros y la fecha llegan como argumento.
- **Unidades.** Energía en kWh y kVArh, potencia en kW y kVAr, dinero en COP y factor de potencia entre 0 y 1. El motor no redondea; solo se redondea al mostrar.
- **Resultado.** Toda función devuelve `{ ok: true, valor, avisos }` o `{ ok: false, error }`. Nunca inventa un número.

## 2. La regla de cobro

Fuente: [CREG 015 de 2018](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_0015_2018.htm), con el factor M de la CREG 199 de 2019. La verificación está en [energia-reactiva-validacion.md](../../../investigacion/energia-reactiva-validacion.md).

- **Reactiva inductiva:** se cobra la que supera el **50 % de la energía activa, en cada hora**.
- **Reactiva capacitiva:** según la CREG 015 se cobra toda. La CREG 101 035 de 2024 dejaría exenta a la mayoría de usuarios, así que el motor la trata como un **parámetro por confirmar**.
- **Costo = kVArh en exceso × M × D.**
  - **D** es el cargo de distribución del nivel de tensión, en $/kWh. Por ejemplo, $152 a $165 en el nivel 2 de EMCALI en 2026.
  - **M** es el factor de persistencia, de 1 a 12. Solo se aplica en un mes en que el exceso ocurre **más de 10 días**.

El motor recibe la regla como parámetro:

```ts
type ReglaCobro = {
  periodo: 'hora' | 'mes'      // 'hora' según la CREG
  umbralInductiva: number      // 0,5
  cobraCapacitiva: boolean     // por confirmar
  diasParaM: number            // 10
}
```

**Limitación.** La factura mensual no muestra las horas con exceso. Por eso el diagnóstico usa los kVArh penalizados que trae la factura, si vienen (B-02).

## 3. Grupo A: fórmulas eléctricas

| ID | Función | Cálculo | Notas |
| --- | --- | --- | --- |
| A-01 | Factor de potencia | `Q = Qi − Qc`; `FP = P / √(P² + Q²)` | Es inductivo si `Q > 0` y capacitivo si `Q < 0`. Si `P = 0` y `Q = 0`, devuelve "sin carga" |
| A-02 | Tangente ↔ FP | `tan φ = √(1 − FP²) / FP` | `0 < FP ≤ 1` |
| A-03 | Potencia en operación | `P_op = kWh / horas_operación` | Si no hay horas, usa `días × 24` y avisa que la potencia queda **subestimada** |
| A-04 | Banco requerido | `Qc = P × (tan φ₁ − tan φ₂)` | Devuelve 0 si el FP actual ya alcanza el objetivo |

## 4. Grupo B: penalización y costo

- **B-01 · kVArh penalizados de un periodo.**
  - Inductiva: `máx(0, kVArh_ind − umbralInductiva × kWh)`.
  - Capacitiva, solo si `cobraCapacitiva`: se suma toda la `kVArh_cap`.
  - El monitoreo aplica esta función a cada hora.
- **B-02 · Penalización de una factura.**
  - Si la factura trae `kvarh_penalizada`, usa ese valor.
  - Si no lo trae, aplica B-01 a los totales del mes y avisa que es una **estimación**, porque la regla es horaria.
- **B-03 · Cobro.** Se calcula como `kVArh_penalizados × M × D`.
  - Si la factura no trae M, se usa 1 con un aviso.
  - Si no trae D, se deduce como `valor_reactiva / (kvarh_penalizada × M)`.
- **B-04 · Días con exceso.** Cuenta los días del mes que tienen al menos una hora con kVArh penalizados. Si son más de `diasParaM`, el mes queda expuesto al factor M.

## 5. Grupo C: diagnóstico

- **C-01 · Resumen mensual.** Para cada factura entrega el FP (A-01), la potencia en operación (A-03), los kVArh penalizados (B-02), el cobro (B-03), el M, el D y los avisos.
- **C-02 · Validación.** Comprueba que haya 12 meses consecutivos sin repetidos, valores no negativos y periodos de 25 a 35 días. No detiene el cálculo: devuelve la lista de problemas.
- **C-03 · Dimensionamiento.**
  - Calcula `Qc` de cada mes con A-04.
  - Toma `Qc_diseño` en el percentil de diseño (100 = el peor mes).
  - Aplica el margen: `Qc_con_margen = Qc_diseño × (1 + margen)`.
  - **Con datos de campo**, usa la potencia medida en la visita en lugar de A-03.
- **C-04 · Selección del catálogo.** Escoge el banco del tipo sugerido con el menor `kvar_total ≥ Qc_con_margen`. Si ninguno alcanza, devuelve el más grande con el aviso "requiere banco a medida".
- **C-05 · Tipo de banco.** Sugiere, en este orden:
  - `automatico_con_filtro` si el THD medido supera el umbral;
  - `automatico` si la carga varía por encima del criterio o si hay reactiva capacitiva;
  - `fijo` en otro caso.

  La decisión es del ingeniero.
- **C-06 · Ahorro mensual esperado.** Es lo que se podría medir después de instalar el banco, con M = 1 (cálculo conservador):
  - `exceso_por_kWh × kWh_promedio × D_promedio`;
  - `exceso_por_kWh` viene de C-08.
- **C-07 · Veredicto.**
  - `no` si ningún mes tiene cobro.
  - `sí` si el ahorro mensual esperado alcanza el mínimo (`ahorroMensualMinimo`, $5 M).
  - `leve` en otro caso.

  También entrega:
  - la **pérdida anual** (lo cobrado en los 12 meses, con su M real);
  - el **M máximo** de las facturas y lo que costaría un mes con falla a ese M;
  - una frase en lenguaje simple.
- **C-08 · Línea base.** Calcula:
  - `exceso_por_kWh = Σ kVArh_penalizados / Σ kWh` de los 12 meses; con esto el ahorro se ajusta solo si la producción cambia;
  - los promedios de kWh, kVArh penalizados y cobro.

  Se congela una sola vez, al aprobar.

## 6. Grupo D: monitoreo

- **D-01 · FP instantáneo.** Aplica A-01 a la lectura (kW, kVAr).
- **D-02 · Energía de una hora.** Integra `Σ potencia × Δt` sobre las lecturas de la hora.
  - Entrega kWh, kVArh inductiva y capacitiva, FP promedio y número de lecturas.
  - Usa el tiempo real entre lecturas, así que sirve igual con una lectura cada 5 s que con una por minuto.
  - Si dos lecturas están separadas más que el **hueco máximo** (parámetro, por ejemplo 5 min), ese tramo no se integra.
- **D-03 · Penalización de una hora.** Aplica B-01 al resultado de D-02.
- **D-04 · Cumplimiento del mes.** Con los resúmenes por hora del mes, entrega:
  - el porcentaje de horas sin exceso, frente a la meta del 98 %;
  - los días con exceso (B-04);
  - el cobro acumulado (B-03, con M = 1 y el D del contrato).
- **D-05 · Proyección del mes.** `acumulado + promedio diario de los últimos N días × días restantes`. Si hay menos de N días de datos, devuelve el aviso "pocos datos".
- **D-06 · Alertas.** Los umbrales vienen de `umbrales_alerta`. El motor nunca abre una alerta de un tipo que ya está activa en el sitio.

| Tipo | Se abre cuando | Se cierra cuando |
| --- | --- | --- |
| `fp_bajo` | Todas las lecturas de la ventana (por ejemplo, 10 min) tienen FP inductivo bajo el objetivo | El promedio de la ventana vuelve a superar el objetivo |
| `dias_exceso` | El mes llega a 3 días con exceso (de los 10 que activan el factor M) | Empieza un mes nuevo |
| `capacitancia_baja` | Durante la ventana, la reactiva capacitiva medida es menor que el 90 % de `pasos_activos × kvar_por_paso`: un condensador está perdiendo capacidad | Vuelve a estar sobre el 90 % |
| `sobrecompensacion` | El FP es capacitivo durante la ventana | Vuelve a ser inductivo |

## 7. Grupo E: plan y conciliación

Las condiciones vienen de `idea.md` y se guardan en `parametros.plan`:

```ts
type CondicionesPlan = {
  mesInicioAhorro: number      // 3: mes 1 firma, mes 2 instalación
  pctPagoBanco: number         // 0,80 del ahorro mientras hay deuda
  pctAliado: number            // 0,72 de esos 80 puntos van al aliado
  pctServicio: number          // 0,25 cuando la deuda llega a cero
  plazoMeses: number           // 36
  tasaMensual: number          // 0,013 del aliado, desde la firma
  costoVisita: number          // 1.500.000: visita e ingeniería. Si firma, va en la deuda con el aliado
  costoMedidor: number         // 2.500.000: medidor con 4G e instalación. Va en la deuda con el aliado
  factorPrudencia: number      // 0,80: la promesa usa el 80 % del ahorro esperado
  maxBancoSobreAhorro: number  // 6
  ahorroMensualMinimo: number  // 5.000.000
}
```

- **E-01 · Simulación del plan.**
  - **Entradas:** la deuda inicial con el aliado, el ahorro mensual y las condiciones.
  - **Deuda inicial** (`deudaConAliado`): `costo del banco + instalación + costoMedidor + costoVisita`. El aliado paga todo al instalar y lo cobra con 72 de los 80 puntos: **el 80 % del ahorro paga toda la instalación**, incluidos el medidor y el ingeniero.
  - **Cada mes desde la firma (mes 1)**, mientras haya deuda, suma el interés: `deuda × (1 + tasa)`. En los meses 1 y 2 no hay pagos, así que la deuda crece.
  - **Desde `mesInicioAhorro`**:
    1. Mientras haya deuda, el cliente paga el 80 % del ahorro: el 72 % baja la deuda y el 8 % es nuestro. El último pago al aliado se ajusta al saldo.
    2. Cuando la deuda llega a cero, el cliente paga el 25 % hasta `plazoMeses`.
  - **Salida:**
    - la tabla mes a mes;
    - el mes en que se paga la deuda (banco, medidor e ingeniero);
    - los totales a 36 meses: lo que se queda el cliente, lo que recibe el aliado y lo que recibimos nosotros.
  - La propuesta llama a E-01 con `ahorro esperado × factorPrudencia`.
- **E-02 · Viabilidad.** Falla con un mensaje claro si se cumple cualquiera de estas condiciones:
  - el ahorro es menor que el mínimo;
  - la deuda con el aliado supera `maxBancoSobreAhorro × ahorro`;
  - E-01 no termina de pagar la deuda antes de `plazoMeses`.
- **E-03 · Liquidación de un mes.**
  - **Ahorro oficial:** `exceso_por_kWh × kWh_mes × M_mes × D_mes − cobro_reactiva_facturado`, con los datos de la factura del mes.
  - Reparte el ahorro igual que un mes de E-01 y actualiza la deuda real. El interés del mes se suma aunque no haya factura.
  - Si el ahorro sale negativo, el pago del mes es 0 y devuelve un aviso. El negativo no se arrastra al mes siguiente.

## 8. Casos de prueba (calculados a mano)

Usan D = 100 COP por kWh y M = 1, salvo donde se indique. **Son datos de ejemplo.**

Factura de ejemplo: **100.000 kWh**, **80.000 kVArh** inductiva, sin capacitiva, **400 horas** de operación.

| ID | Función | Entradas | Resultado esperado |
| --- | --- | --- | --- |
| CP-01 | A-01 | P = 100.000, Qi = 80.000 | FP = 0,781 (inductivo) |
| CP-02 | A-02 | FP = 0,95 | tan φ = 0,3287 |
| CP-03 | A-03 | 100.000 kWh, 400 h | P_op = 250 kW |
| CP-04 | A-03 | 100.000 kWh, sin horas, 30 días | 138,9 kW **con aviso** |
| CP-05 | A-04 | P = 250, tan φ₁ = 0,8, objetivo 0,95 | Qc = 117,8 kVAr |
| CP-06 | A-04 | P = 250, FP actual 0,97, objetivo 0,95 | Qc = 0 |
| CP-07 | C-03 | Qc_diseño = 117,8, margen 0,05 | 123,7 kVAr |
| CP-08 | C-04 | 123,7 kVAr; catálogo de 50, 75, 100, 125 y 150 | Banco de 125 kVAr |
| CP-09 | B-01 | 100.000 kWh, 80.000 kVArh | 30.000 kVArh penalizados |
| CP-10 | B-03 | 30.000 kVArh, M = 1, D = 100 | 3.000.000 COP |
| CP-11 | B-03 | 30.000 kVArh, M = 6, D = 100 | 18.000.000 COP |
| CP-12 | B-04 | Exceso en 4 horas del día 2, 1 hora del día 5 y 2 horas del día 9 | 3 días con exceso; no aplica M |
| CP-13 | C-08 | 12 meses con 30.000 kVArh penalizados y 100.000 kWh cada uno | exceso_por_kWh = 0,30 |
| CP-14 | C-06 | exceso_por_kWh 0,30; 100.000 kWh; D = 100 | 3.000.000 COP al mes |
| CP-15 | C-07 | Ahorro esperado 6.000.000; mínimo 5.000.000 | `sí` |
| CP-16 | C-07 | Ahorro esperado 3.000.000; mínimo 5.000.000 | `leve` |
| CP-17 | C-07 | Ningún mes con cobro | `no` |
| CP-18 | E-01 | Deuda 25.000.000; ahorro 5.000.000; tasa 1,3 % desde la firma; inicio en el mes 3 | La deuda llega a 25,65 M en el mes 2. El aliado recibe 3.600.000 al mes y la deuda queda en 22,39 M en el mes 3 y 1,88 M en el mes 9. **Deuda pagada en el mes 10**, con un último pago de 1,90 M al aliado. Nuestra parte es 400.000 al mes desde el mes 3 y 1.250.000 desde el mes 11 |
| CP-18b | E-01 | Banco 25.000.000, instalación 0, medidor 2.500.000 e ingeniero 1.500.000; ahorro 5.000.000 | Deuda inicial 29.000.000. **Deuda pagada en el mes 11**. Nuestra parte es 400.000 en el mes 3 y 1.250.000 en el mes 12 |
| CP-19 | E-02 | Deuda 40.000.000; ahorro 5.000.000 | Falla: la deuda es 8 veces el ahorro (máximo 6) |
| CP-20 | E-03 | exceso_por_kWh 0,30; mes con 90.000 kWh, M = 1, D = 165, cobro facturado 200.000; etapa de pago | Ahorro 4.255.000. Al aliado 3.063.600, a nosotros 340.400 y al cliente 851.000 |
| CP-21 | D-01 | 250 kW, 200 kVAr inductiva, 125 capacitiva | FP = 0,958 (inductivo) |
| CP-22 | D-01 | 100 kW, 20 inductiva, 60 capacitiva | FP = 0,928 (**capacitivo**) |
| CP-23 | D-02 | 720 lecturas cada 5 s de 250 kW | 250 kWh |
| CP-24 | D-03 | 250 kWh y 200 kVArh en la hora | 75 kVArh penalizados |
| CP-25 | D-04 | 720 horas en el mes, 10 con exceso | 98,6 % de cumplimiento |
| CP-26 | D-05 | Acumulado 4.000 kVArh, día 10 de 30, promedio de 450 kVArh por día | 13.000 kVArh |
| CP-27 | D-06 | Objetivo 0,95; los últimos 10 min entre 0,80 y 0,85 | Abre `fp_bajo` |
| CP-28 | D-06 | 4 pasos activos de 25 kVAr; capacitiva medida de 85 kVAr | Abre `capacitancia_baja` (85 %) |
| CP-29 | D-06 | Igual que CP-27, con un `fp_bajo` activo | No abre otra |

## 9. Preguntas abiertas para ingeniería

1. ¿Qué FP objetivo y qué percentil de diseño usaremos?
2. ¿Qué variación de carga justifica un banco automático, y qué umbral de THD justifica un filtro?
3. ¿Podemos leer `pasos_activos` del regulador del banco (Modbus o RS-485)? Sin ese dato, la alerta `capacitancia_baja` no funciona con el medidor real.
