# Modelo entidad-relación

Versión 0.4 · 3 de diciembre de 2026 · Equipo 3, producto para empresas.

La base de datos es **Supabase (PostgreSQL)**. El diagnóstico, el monitoreo y la conciliación comparten un solo esquema. El modelo cubre solo lo que usa el prototipo.

## 1. Diagrama

```mermaid
erDiagram
    CLIENTES ||--o{ PERFILES : "da acceso a"
    CLIENTES ||--o{ SITIOS : tiene
    SITIOS ||--o{ FACTURAS : registra
    SITIOS ||--o{ DIAGNOSTICOS : "se diagnostica en"
    SITIOS ||--o{ DISPOSITIVOS : "monitoreado por"
    SITIOS ||--o{ LECTURAS_HORA : resume
    SITIOS ||--o{ ALERTAS : genera
    PARAMETROS ||--o{ DIAGNOSTICOS : "versión usada"
    PARAMETROS ||--o{ CONTRATOS : "condiciones usadas"
    DIAGNOSTICOS ||--o| VISITAS : incluye
    DIAGNOSTICOS ||--o{ RECOMENDACIONES : produce
    DIAGNOSTICOS ||--o| LINEAS_BASE : congela
    CATALOGO_BANCOS |o--o{ RECOMENDACIONES : referencia
    LINEAS_BASE ||--o| CONTRATOS : respalda
    RECOMENDACIONES ||--o{ CONTRATOS : "banco contratado"
    CONTRATOS ||--o{ LIQUIDACIONES : liquida
    FACTURAS |o--o| LIQUIDACIONES : soporta
    DISPOSITIVOS ||--o{ LECTURAS : envia

    PERFILES {
        uuid id PK "igual a auth.users.id"
        text rol "admin, ingeniero, cliente"
        uuid cliente_id FK
    }
    CLIENTES {
        uuid id PK
        text razon_social
        text nit UK
    }
    SITIOS {
        uuid id PK
        uuid cliente_id FK
        int nivel_tension
        numeric horas_operacion_mes
    }
    PARAMETROS {
        uuid id PK
        int version UK
        jsonb datos
        bool activo
    }
    CATALOGO_BANCOS {
        uuid id PK
        numeric kvar_total
        int num_pasos
        text tipo
    }
    FACTURAS {
        uuid id PK
        uuid sitio_id FK
        date periodo_inicio
        numeric kwh_activa
        numeric kvarh_penalizada
        numeric factor_m
        numeric cargo_d
        numeric valor_reactiva
    }
    DIAGNOSTICOS {
        uuid id PK
        uuid sitio_id FK
        uuid parametros_id FK
        text estado
        text veredicto "si, leve, no"
    }
    VISITAS {
        uuid id PK
        uuid diagnostico_id FK,UK
        uuid ingeniero_id FK
        text estado "solicitada, agendada, realizada"
        numeric thd_corriente
    }
    RECOMENDACIONES {
        uuid id PK
        uuid diagnostico_id FK
        uuid catalogo_banco_id FK
        text etapa "preliminar, final"
        numeric kvar_recomendado
        numeric costo_total
        bool vigente
    }
    LINEAS_BASE {
        uuid id PK
        uuid diagnostico_id FK,UK
        numeric exceso_por_kwh
    }
    CONTRATOS {
        uuid id PK
        uuid linea_base_id FK,UK
        uuid recomendacion_id FK
        uuid parametros_id FK
        numeric deuda_inicial
        numeric deuda_actual
        date fecha_firma
    }
    LIQUIDACIONES {
        uuid id PK
        uuid contrato_id FK
        uuid factura_id FK,UK
        int mes_contrato
        numeric ahorro
        text etapa "montaje, pago_banco, servicio"
    }
    DISPOSITIVOS {
        uuid id PK
        uuid sitio_id FK
        text token_hash
        bool simulado
    }
    LECTURAS {
        bigint id PK
        uuid dispositivo_id FK
        uuid sitio_id FK
        timestamptz ts
        numeric p_kw
        numeric fp
    }
    LECTURAS_HORA {
        uuid sitio_id PK,FK
        timestamptz hora PK
        numeric kvarh_penalizada
    }
    ALERTAS {
        uuid id PK
        uuid sitio_id FK
        text tipo
        text estado "activa, cerrada"
    }
```

## 2. Diccionario de datos

Convenciones:
- Energía en kWh y kVArh, potencia en kW y kVAr, dinero en COP, factor de potencia entre 0 y 1.
- Las fechas son `timestamptz`. Los resúmenes por hora y por mes usan la hora de Colombia.
- Los campos `text` con valores fijos se validan con `CHECK`.
- Todas las tablas tienen `creado_en`. Los campos que no se marcan como opcionales son obligatorios.

### Compartido

| Tabla | Campos |
| --- | --- |
| **perfiles** | `id` (= `auth.users.id`), `nombre`, `rol` (`admin`, `ingeniero` o `cliente`; quien se registra queda como `cliente`), `cliente_id` (solo si el rol es `cliente`) |
| **clientes** | `id`, `razon_social`, `nit` (único), `ciudad` (opcional) |
| **sitios** | `id`, `cliente_id`, `nombre`, `nivel_tension` (1 a 4), `horas_operacion_mes` (opcional; si falta, el motor usa las horas del periodo y avisa) |
| **parametros** | `id`, `version` (única), `activo` (solo una activa), `datos` (jsonb con el objeto `Parametros` del motor: regla de cobro, FP objetivo, margen, percentil, umbral de THD, umbrales de alerta y condiciones del plan), `notas` |
| **catalogo_bancos** | `id`, `referencia`, `kvar_total`, `num_pasos`, `tipo` (`fijo`, `automatico` o `automatico_con_filtro`), `precio_referencia` (opcional) |

### Diagnóstico

| Tabla | Campos |
| --- | --- |
| **facturas** | `id`, `sitio_id`, `periodo_inicio` (única junto con `sitio_id`), `periodo_fin`, `dias`, `kwh_activa`, `kvarh_inductiva`, `kvarh_capacitiva` (opcional), `kvarh_penalizada` (opcional; si viene, es el dato preferido), `factor_m` (opcional; si falta se usa 1), `cargo_d` (opcional; si falta se deduce), `valor_reactiva`, `archivo_path` (opcional), `origen` (`ia` o `manual`), `revisada` |
| **diagnosticos** | `id`, `sitio_id`, `parametros_id`, `estado` (`borrador`, `estimado`, `visita_solicitada`, `en_evaluacion` o `aprobado`), `veredicto`, `perdida_anual`, `ahorro_mensual_esperado`, `m_maximo`, `resultado` (jsonb con la salida completa del motor, incluida la simulación del plan), `aprobado_por`, `aprobado_en` |
| **visitas** | `id`, `diagnostico_id` (única), `estado` (`solicitada`, `agendada` o `realizada`), `horarios_preferidos`, `contacto`, `ingeniero_id` y `fecha_programada` (se llenan al confirmar), `p_medida_kw`, `thd_corriente`, `banco_existente`, `cargas` (jsonb), `observaciones` |
| **recomendaciones** | `id`, `diagnostico_id`, `etapa` (`preliminar`, que es el banco estimado, o `final`), `origen` (`sistema` o `ingeniero`), `kvar_calculado`, `kvar_recomendado`, `tipo_banco`, `num_pasos`, `kvar_por_paso`, `catalogo_banco_id`, `justificacion` (obligatoria si el origen es `ingeniero`), `costo_banco` y `costo_instalacion` (obligatorios en la etapa `final`), `costo_total`, `vigente` |
| **lineas_base** | `id`, `sitio_id`, `diagnostico_id` (única), `exceso_por_kwh` (**con esto se mide el ahorro**), `kwh_prom`, `kvarh_penalizada_prom`, `valor_reactiva_prom`, `cargo_d_prom`, `meses_usados` |

### Contrato y conciliación

| Tabla | Campos |
| --- | --- |
| **contratos** | `id`, `sitio_id`, `linea_base_id` (única), `recomendacion_id`, `parametros_id` (de ahí salen las condiciones del plan), `deuda_inicial` (banco e instalación; genera intereses desde la firma), `deuda_actual`, `credito_visita` (lo que pagó por la visita, que se le descuenta de nuestra parte) y `credito_visita_pendiente`, `mes_pago_estimado` (de E-01), `fecha_firma`, `estado` (`activo`, `banco_pagado` o `terminado`) |
| **liquidaciones** | `id`, `contrato_id`, `factura_id` (única), `mes_contrato` (1 a 36), `ahorro` (E-03), `etapa` (`montaje`, `pago_banco` o `servicio`), `interes`, `pago_aliado`, `pago_nuestro`, `credito_aplicado`, `cliente_se_queda`, `deuda_despues`. La pareja `(contrato_id, mes_contrato)` es única |

### Monitoreo

| Tabla | Campos |
| --- | --- |
| **dispositivos** | `id`, `sitio_id`, `token_hash` (nunca se guarda el token en claro), `simulado`, `activo` |
| **lecturas** | `id`, `dispositivo_id`, `sitio_id`, `ts`, `p_kw`, `q_ind_kvar`, `q_cap_kvar`, `fp`, `pasos_activos` (opcional). Índice `(sitio_id, ts desc)`. La pareja `(dispositivo_id, ts)` es única |
| **lecturas_hora** | Llave `(sitio_id, hora)`. Campos: `kwh`, `kvarh_ind`, `kvarh_cap`, `kvarh_penalizada`, `fp_promedio`, `n_lecturas` |
| **alertas** | `id`, `sitio_id`, `tipo` (`fp_bajo`, `dias_exceso`, `capacitancia_baja` o `sobrecompensacion`), `mensaje`, `valor`, `umbral`, `inicio`, `fin`, `estado` (`activa` o `cerrada`) |

## 3. Reglas de integridad

1. **La línea base y las liquidaciones no se modifican.** Un disparador (trigger) rechaza los `UPDATE` y `DELETE` sobre esas tablas. Para corregir una liquidación, se anula y se crea otra.
2. **Una versión de parámetros no se edita.** Para cambiar un valor se crea una versión nueva. El contrato guarda la versión con la que se firmó, así que un cambio de porcentajes no afecta a los contratos ya firmados.
3. Cada diagnóstico tiene una sola recomendación vigente, y cada sitio una sola alerta activa de cada tipo. Las dos reglas se aplican con índices únicos parciales.

## 4. Seguridad (Row Level Security)

| Rol | Permisos |
| --- | --- |
| `admin` | Todo |
| `ingeniero` | Ve todos los clientes. Confirma las visitas, registra la evaluación y los costos, aprueba y registra la factura de cada mes |
| `cliente` | Crea y lee solo lo de su `cliente_id`. Lee su contrato y sus liquidaciones. **No lee las recomendaciones `preliminar`**: el banco estimado es solo para el ingeniero |

- Las lecturas solo las escribe la API de ingesta, con la clave de servicio en el servidor.
- Las liquidaciones solo las escribe la API de conciliación.
- El campo `diagnosticos.resultado` incluye el banco estimado, así que la API no lo envía al cliente. El cliente ve el veredicto, la pérdida, el ahorro esperado, el M máximo y la propuesta.
- Las facturas se guardan en un bucket privado de Storage y se acceden con enlaces firmados.
