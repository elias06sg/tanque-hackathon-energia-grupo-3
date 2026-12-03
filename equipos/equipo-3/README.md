# Equipo 3

## Integrantes

Solo nombre de pila y carrera.

| Nombre de pila | Carrera | Qué hizo |
| --- | --- | --- |
| Laura | Diseño de Medios Interactivos | Diseño de la página, lógica del modelo de negocio B2C, diseño de la presentación, diseños en general y pitch |
| Juan Fernando | Negocios, Estrategia y Tecnología | Modelo B2C, evidencias y cotizaciones |
| Daniel | Administración y Negocios, Estrategia y Tecnología | Prototipo B2C, lógica del modelo de negocio B2C, costos B2C y pitch |
| Elías | Ingeniería de Sistemas e Ingeniería de Energías Inteligentes | Prototipo B2B, lógica del modelo de negocio B2B y pitch |
| Juan Diego | Ingeniería de Sistemas | Evidencia, costos B2B, prototipo B2B, estudio de mercado y pitch |

## Consumo de tokens

Norma 11. El total de tokens que gastaron en herramientas de IA durante el evento y cómo lo midieron. Si una herramienta no muestra el consumo, escriban «no lo pude medir» y por qué.

| Herramienta | Tokens | Cómo lo midieron (de dónde sale la cifra y cuándo la tomaron) |
| --- | --- | --- |
| Claude (Laura) | ≈ 45,5 millones (US$14) | Costo del panel de uso de claude.ai (3 de diciembre de 2026) convertido a tokens con la proporción medida (ver abajo) |
| Claude (Juan Fernando) | ≈ 130 millones (US$40) | Costo del panel de uso de claude.ai (3 de diciembre de 2026) convertido a tokens con la proporción medida (ver abajo) |
| Claude (Daniel) | ≈ 78 millones (US$24) | Costo del panel de uso de claude.ai (3 de diciembre de 2026) convertido a tokens con la proporción medida (ver abajo) |
| Claude (Elías) | ≈ 140 millones (US$43) | Costo del panel de uso de claude.ai (3 de diciembre de 2026) convertido a tokens con la proporción medida (ver abajo) |
| Claude (Juan Diego) | ≈ 224 millones (US$69) | Costo del panel de uso de claude.ai (3 de diciembre de 2026) convertido a tokens con la proporción medida (ver abajo) |
| **Total del equipo** | **≈ 618 millones (US$190)** | Suma de los cinco |

**Cómo convertimos dólares a tokens.** El panel de claude.ai muestra el costo, no los tokens. Medimos la proporción en las sesiones de Claude Code del prototipo, que sí guardan los tokens de cada respuesta: 155,7 millones de tokens costaron US$47,91 con los precios de Claude Sonnet 5.5 y Claude Opus 5.5, unos **3,25 millones de tokens por dólar**. Cerca del 95 % de esos tokens son lecturas de caché, que son baratas; por eso salen tantos tokens por dólar. Es una estimación: supone que todos usaron Claude Code de forma parecida. Si alguien usó más el chat de claude.ai o más Opus, su cifra real de tokens es menor.

## Cómo se organiza esta carpeta

- `ciudadano/`: el producto o servicio para el ciudadano.
- `empresa/`: el producto o servicio para empresas.

Cada una trae `idea.md`, `evidencia.md`, `costeo.md`, `prototipo.md` y el código en `prototipo/`. La presentación completa (Factor Uno + Lumbre) está en `ciudadano/pitch.html`; la de empresa sola, en `empresa/pitch.html`.
- `investigacion/`: los cálculos y la investigación de respaldo (mercado, norma, cotizaciones, costeo y estadística de las entrevistas).
