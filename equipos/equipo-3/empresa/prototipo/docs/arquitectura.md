# Arquitectura del sistema

Versión 0.4 · 3 de diciembre de 2026 · Equipo 3, producto para empresas.

Es un solo producto con tres partes: diagnóstico, monitoreo y conciliación mensual. Las tres comparten la app web, la base de datos, el login y el **motor de cálculo**. Lo único que queda por fuera es la fuente de las lecturas: en la demo es un simulador; en operación, el medidor (Shelly Pro 3EM en el piloto) y el regulador del banco.

## 1. Componentes

```mermaid
flowchart LR
    subgraph Usuarios
        U1["Ingeniero y administrador"]
        U2["Cliente"]
    end

    subgraph Vercel["Vercel: app Next.js"]
        UI["Pantallas<br/>diagnóstico, tablero, estado de cuenta"]
        API["API<br/>facturas, diagnósticos,<br/>ingesta, conciliación"]
        MOTOR["Motor de cálculo<br/>lib/energia"]
    end

    subgraph Supabase
        AUTH["Auth"]
        DB[("Postgres")]
        ST[("Storage<br/>facturas")]
        RT["Realtime"]
    end

    IA["API de IA<br/>lectura de facturas"]
    SIM["Simulador de medidor"]

    U1 --> UI
    U2 --> UI
    UI --> AUTH
    UI --> API
    API --> MOTOR
    API --> DB
    API --> ST
    API --> IA
    SIM -- "HTTPS con token" --> API
    DB --> RT
    RT -- "lecturas y alertas nuevas" --> UI
```

| Componente | Tecnología | Responsabilidad |
| --- | --- | --- |
| Pantallas y API | Next.js (TypeScript) en Vercel | Las pantallas del cliente y del ingeniero. La API lee datos y parámetros, llama al motor y guarda el resultado |
| Motor de cálculo | Librería TypeScript `lib/energia` | Todas las fórmulas. Ver `motor-de-calculo.md` |
| Base de datos, login, archivos y tiempo real | Supabase | Postgres con RLS, Auth, Storage privado y Realtime. Ver `modelo-entidad-relacion.md` |
| Lectura de facturas | Modelo de IA con visión | Extrae los campos de la factura, incluidos M y D. El usuario los revisa |
| Simulador | Script de Node en un computador del equipo | Se comporta como el medidor y envía lecturas a la ingesta |

**Variables de entorno.** Los valores nunca se guardan en el repositorio.
- **En Vercel:**
  - públicas: `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`;
  - secretas: `SUPABASE_SERVICE_ROLE_KEY` e `IA_API_KEY`.
- **En el simulador:** `INGESTA_URL` y `DISPOSITIVO_TOKEN`, que es secreto.

## 2. Secuencia: diagnóstico y propuesta

```mermaid
sequenceDiagram
    autonumber
    actor C as Cliente
    participant UI as Pantalla
    participant API as API en Vercel
    participant IA as API de IA
    participant M as Motor
    participant DB as Supabase
    actor I as Ingeniero

    rect rgba(120, 160, 220, 0.15)
    Note over C,DB: Etapa 1, estimación gratis
    C->>UI: Crea su cuenta y sube las 12 facturas
    UI->>API: Leer facturas
    API->>IA: Envía cada archivo
    IA-->>API: Campos extraídos, con M y D
    C->>UI: Corrige y confirma
    API->>M: Facturas y parámetros
    M-->>API: Veredicto, pérdida, ahorro, M máximo y banco estimado
    API->>DB: Guarda la estimación
    API-->>UI: Todo menos el banco estimado
    C->>UI: Solicita la visita
    API->>DB: Visita solicitada
    end

    rect rgba(120, 200, 140, 0.15)
    Note over I,DB: Etapa 2, visita y propuesta
    I->>UI: Confirma la visita
    I->>UI: Registra la evaluación, con el THD
    API->>M: Recalcular con los datos de campo
    M-->>API: Banco ajustado
    I->>UI: Registra el costo del banco y la instalación
    API->>M: Simular el plan y validar
    M-->>API: Pagos mes a mes y mes en que se paga el banco
    I->>C: Presenta la propuesta
    C-->>I: Firma
    I->>UI: Aprueba
    API->>M: Calcular la línea base
    API->>DB: Congela la línea base, crea el contrato y el dispositivo
    end
```

## 3. Secuencia: monitoreo

```mermaid
sequenceDiagram
    autonumber
    participant S as Simulador
    participant API as API de ingesta
    participant M as Motor
    participant DB as Supabase
    participant UI as Tablero

    UI->>DB: Se suscribe por Realtime a lecturas y alertas del sitio
    loop Cada 5 segundos
        S->>API: POST lectura con token
        API->>DB: Valida el token
        API->>M: Lectura
        M-->>API: FP y resumen de la hora
        API->>DB: Guarda la lectura y actualiza lecturas_hora
        API->>M: Evaluar alertas
        M-->>API: Alertas a abrir o cerrar
        API->>DB: Abre o cierra alertas
        DB-->>UI: Lectura y alertas nuevas
    end
    UI->>API: Pide el cumplimiento del mes
    API->>M: lecturas_hora del mes
    M-->>API: Horas sin exceso, días con exceso y proyección
    API-->>UI: Muestra el cumplimiento
```

**Conciliación mensual.** No necesita diagrama. El ingeniero sube la factura del mes, la API llama a E-03 del motor y guarda la liquidación. Después actualiza `deuda_actual` en el contrato.

## 4. Estados del diagnóstico

```mermaid
stateDiagram-v2
    [*] --> borrador: el cliente carga facturas
    borrador --> estimado: facturas confirmadas
    estimado --> visita_solicitada: el cliente pide la visita
    visita_solicitada --> en_evaluacion: el ingeniero confirma la visita
    en_evaluacion --> aprobado: el cliente firma y el ingeniero aprueba
    aprobado --> [*]
```

## 5. API de ingesta

**`POST /api/ingesta`**, con el encabezado `Authorization: Bearer <token del dispositivo>`.

```json
{
  "lecturas": [
    { "ts": "2026-12-03T10:00:05-05:00", "p_kw": 250, "q_ind_kvar": 200, "q_cap_kvar": 125, "pasos_activos": 5 }
  ]
}
```

- **Lote.** Se aceptan de 1 a 1.000 lecturas por petición.
- **Respuestas:**
  - `200` con `{ aceptadas, rechazadas: [{ indice, motivo }] }`;
  - `401` si el token no es válido;
  - `400` si el cuerpo está mal formado.
- **Validación.** Se rechazan las lecturas con hora futura o con potencias negativas.
- **Reintentos.** Repetir una lectura (mismo dispositivo y misma `ts`) no la duplica, así que el simulador puede reintentar sin riesgo.
- **Resumen por hora.** En cada lote, la API recalcula las horas afectadas a partir de sus lecturas y actualiza `lecturas_hora`.
- **Alertas.** Se evalúan solo con la lectura más reciente del lote. Así la precarga no abre alertas del pasado.

## 6. Simulador

Es un script de Node (`simulador/`) que se comporta como el medidor de un sitio.

- **Perfil de planta:**
  - turnos de 6:00 a 22:00 de lunes a sábado, con carga baja de noche y el domingo;
  - la carga tiene un FP propio cercano a 0,78, con algo de ruido;
  - el banco automático tiene pasos de 25 kVAr y conecta los pasos necesarios para acercarse a 0,95.
- **Precarga.** Con `--precargar`, el simulador llena el mes desde el día 1 hasta ahora, a una lectura por minuto, en lotes de 1.000 (unas 43.000 lecturas en un mes). Después sigue en vivo, cada 5 segundos.
- **Eventos de demo, por consola:**
  - `degradar`: un paso entrega solo el 60 % de su potencia. Se abren `capacitancia_baja` y, si el FP cae, `fp_bajo`;
  - `falla`: se desconectan pasos. El FP cae y aparecen horas con exceso;
  - `sobre`: se conectan pasos de más con carga baja. Se abre `sobrecompensacion`;
  - `reparar`: todo vuelve a la normalidad y las alertas se cierran solas.

## 7. Decisiones

| # | Decisión | Por qué |
| --- | --- | --- |
| D1 | **Un producto integrado**: una app, una base de datos y un login | El diagnóstico, el monitoreo y la conciliación comparten el cliente, el sitio, la línea base y el contrato |
| D2 | **La ingesta pasa por la API**, no va directo a la base de datos | La validación, el cálculo y las alertas quedan en un solo lugar. Cambiar el simulador por el medidor real solo exige un adaptador |
| D3 | **El simulador corre fuera de Vercel** | Vercel ejecuta funciones cortas, que no sirven para un proceso que genera datos sin parar |
| D4 | **Un motor compartido de funciones puras** | Todo usa la misma regla de cobro, así que los números son comparables. El motor se prueba con casos calculados a mano |
| D5 | **El ahorro oficial sale de la factura y se ajusta por producción**: exceso por kWh de la línea base × kWh del mes × M × D − cobro facturado | Así lo define `idea.md`. La factura es el documento que reconocen el cliente y el aliado, y medir por kWh evita discutir cuando la producción cambia |
| D6 | **La regla de cobro y las condiciones del plan son parámetros con versión** | Si cambian, se corrigen sin tocar el código. Cada contrato conserva la versión con la que se firmó |
| D7 | **El cliente no ve el banco estimado** | La estimación con facturas es aproximada y la confirma el ingeniero en planta |
| D8 | **La precarga va a una lectura por minuto, en lotes** | Un mes a 5 segundos serían 500.000 filas. La integración usa el tiempo real entre lecturas, así que el resultado no cambia |

## 8. Qué es real y qué es simulado en la demo

| Parte | En la demo | En operación |
| --- | --- | --- |
| Lectura de facturas, estimación, visita, propuesta y conciliación | **Real** | Igual |
| Ingesta, cumplimiento del mes, alertas y tablero | **Real**, alimentado por el simulador | Igual |
| Lecturas del medidor y pasos del banco | **Simulador** | Shelly Pro 3EM o un analizador industrial, más el regulador por Modbus o RS-485 |
| Facturas | Simuladas si no conseguimos reales | Las del cliente |
| Catálogo y precios de bancos | De ejemplo | Los del aliado |
| Regla de cobro | La de la CREG 015 de 2018; el cobro de la capacitiva queda por confirmar | Igual |

## 9. Estructura del repositorio

```
equipos/equipo-3/empresa/prototipo/
  docs/        esta documentación
  app/         app Next.js: pantallas, API y lib/energia (motor)
  simulador/   script del medidor simulado
  supabase/    esquema, reglas de seguridad y datos semilla
```
