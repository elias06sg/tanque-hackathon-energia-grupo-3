# Guía para diseño

3 de diciembre de 2026 · Equipo 3, producto para empresas.

La app ya funciona de punta a punta: guarda datos, calcula y muestra los resultados. Las pantallas no tienen estilos, solo HTML ordenado. El trabajo de diseño es darles la forma visual y la maquetación sin cambiar lo que hacen.

## 1. Lo que vendemos, en una línea

Una empresa paga una multa en su factura de energía por **energía reactiva**. Nosotros le decimos cuánto paga y le instalamos un **banco de condensadores** que elimina ese cobro. La empresa no pone plata: el banco se paga con el mismo ahorro. Después la monitoreamos en vivo para que el cobro no vuelva.

## 2. El recorrido del cliente

```mermaid
flowchart TD
    A["1. Crea su cuenta<br/>/registro"] --> B["2. Registra su empresa y su planta<br/>/cliente"]
    B --> C["3. Entra a su planta<br/>/sitios/[id]"]
    C --> D["4. Carga sus 12 facturas"]
    D --> E["5. Ve la estimación gratis"]
    E -->|"Sí le conviene"| F["6. Pide la visita del ingeniero"]
    E -->|"Cobro leve o sin cobro"| X["Fin: no necesita el plan"]
    F --> G["7. Espera: el ingeniero agenda<br/>y hace la visita"]
    G --> H["8. Ve la propuesta:<br/>banco, costo y plan de 36 meses"]
    H --> I["9. Firma en persona<br/>y el ingeniero aprueba"]
    I --> J["10. Ve su tablero en vivo<br/>/sitios/[id]/tablero"]
    I --> K["11. Ve su estado de cuenta cada mes<br/>/sitios/[id]/cuenta"]
```

| # | Momento | Dónde | Qué ve y qué hace | Cómo pasa al siguiente |
| --- | --- | --- | --- | --- |
| 1 | Crear cuenta | `/registro` | Nombre, correo y contraseña | Entra directo, sin confirmar el correo |
| 2 | Registrar la empresa | `/cliente` | Razón social, NIT y ciudad, más su primera planta (nombre, nivel de tensión y horas de operación) | Al guardar, la misma página muestra la lista de sus plantas |
| 3 | Elegir la planta | `/cliente` | Lista de plantas con su estado. Puede agregar otra | Toca el nombre de la planta |
| 4 | Cargar facturas | `/sitios/[id]` | Contador "X de 12", tabla de facturas y formulario para agregar o corregir una. Para la demo hay un botón que carga 12 de ejemplo | Aparece el botón **Calcular estimación** |
| 5 | Estimación | `/sitios/[id]` | El **veredicto** en una frase simple, cuánto pagó en el año, cuánto ahorraría al mes, el riesgo del factor M y el cobro mes a mes. Es el momento más importante: aquí decide si sigue | Si el veredicto es **sí**, aparece la invitación a pedir la visita |
| 6 | Pedir la visita | `/sitios/[id]` | Explicación (cuesta $1,5 M y se descuenta si firma) y formulario con horarios y contacto | Queda en espera |
| 7 | Esperar la visita | `/sitios/[id]` | El estado de la visita: solicitada, agendada con su fecha y, al final, lo que midió el ingeniero | El ingeniero arma la propuesta |
| 8 | Propuesta | `/sitios/[id]` | El banco recomendado, el costo, el mes en que termina de pagarlo, cuánto se queda en 36 meses y la tabla mes a mes | Firma fuera de la app |
| 9 | Contrato | `/sitios/[id]` | Arriba de la página aparece **Contrato**: deuda, fecha de firma y enlaces al tablero y al estado de cuenta | Entra al tablero o a la cuenta |
| 10 | Día a día | `/sitios/[id]/tablero` | Factor de potencia en vivo, pasos del banco conectados, alertas y cómo va el mes | Se actualiza solo |
| 11 | Cada mes | `/sitios/[id]/cuenta` | Cuánto ahorró, cuánto pagó, cuánto debe del banco y las alertas que se atendieron | Se llena cuando el ingeniero registra la factura del mes |

**Tiempos reales.** Entre los pasos 6 y 9 pasan días. Durante ese tiempo el cliente vuelve a la página de su planta solo para ver "en qué va", así que el estado debe leerse de un vistazo.

## 3. El recorrido del ingeniero

El ingeniero usa las mismas páginas, pero ve más datos y otros botones.

| Momento | Dónde | Qué hace |
| --- | --- | --- |
| Bandeja | `/equipo` | Ve todas las plantas. Arriba están las que esperan algo de él (visitas por confirmar o en evaluación) |
| Confirmar la visita | `/sitios/[id]` | Pone la fecha |
| Evaluar en planta | `/sitios/[id]` | Registra la potencia medida, el THD y sus observaciones. El banco se recalcula |
| Armar la propuesta | `/sitios/[id]` | Define el banco y los costos. Ve si el plan es viable |
| Aprobar | `/sitios/[id]` | Cuando el cliente firma. La app muestra **una sola vez** el token del medidor |
| Liquidar el mes | `/sitios/[id]/cuenta` | Registra la factura del mes; el sistema reparte el ahorro y baja la deuda |

**Solo el ingeniero ve** el banco estimado de la etapa de estimación. El cliente no debe verlo: es aproximado y lo confirma la visita.

## 4. Mapa de páginas en el código

Todo está en `app/src/`. En Next.js cada carpeta de `app/` es una URL y su `page.tsx` es la página.

| URL | Archivo | Quién | Nota |
| --- | --- | --- | --- |
| `/` | `app/page.tsx` → `diseno/pages/Landing.jsx` | Todos | Landing de Laura (rama `landing-diagnostico`) |
| `/diagnostico`, `/resultado` | `diseno/pages/Diagnostico.jsx`, `Resultado.jsx` | Todos | El cálculo corre en el navegador |
| `/ingresar` | `app/(acceso)/ingresar/page.tsx` → `diseno/pages/Ingresar.jsx` | Todos | Los paréntesis no cambian la URL: solo agrupan |
| `/registro` | `app/(acceso)/registro/page.tsx` → `diseno/pages/Registro.jsx` | Todos | Guarda todo con `lib/acciones/portal.ts` |
| `/tablero` | `app/tablero/page.tsx` → `diseno/pages/Tablero.jsx` | Cliente | Perfil real (`lib/servidor/portal.ts`), lecturas de ejemplo hasta el contrato |
| `/cliente` | `app/cliente/page.tsx` | Cliente | Dos vistas: sin empresa (formulario) y con empresa (lista) |
| `/equipo` | `app/equipo/page.tsx` | Ingeniero | Tabla de plantas |
| `/sitios/[id]` | `app/sitios/[id]/page.tsx` | Ambos | La página principal. `[id]` es el código de la planta |
| `/sitios/[id]/tablero` | `app/sitios/[id]/tablero/page.tsx` y `EnVivo.tsx` | Ambos | `EnVivo.tsx` es la parte que se actualiza sola |
| `/sitios/[id]/cuenta` | `app/sitios/[id]/cuenta/page.tsx` | Ambos | |
| Encabezado y pie | `diseno/components/Encabezado.jsx`, `PieDePagina.jsx` | Todos | Con sesión: Mi tablero (cliente) o Panel del equipo y Salir |
| Estilos globales | `app/globals.css` | | El `index.css` de Laura tal cual, más un bloque al final que viste las pantallas internas (sitios, equipo, contrato) con su paleta. Los archivos de `diseno/` usan `diseno/enrutador.jsx` en vez de react-router |

**Componentes compartidos** (`componentes/`):

| Archivo | Qué es |
| --- | --- |
| `Formulario.tsx` | `Formulario`: envuelve cada formulario y muestra el error, la confirmación o el token. `Campo`: etiqueta + input + ayuda |
| `CamposSitio.tsx` | Los campos de una planta (`CamposSitio`) y de una factura (`CamposFactura`) |

**Lo que no se toca:** `lib/` (cálculos, base de datos y acciones), `proxy.ts` y `app/api/`.

## 5. Cada página por dentro

### `/sitios/[id]`
Las secciones aparecen según el estado del diagnóstico. En orden:

| Sección | Aparece cuando | Cliente | Ingeniero |
| --- | --- | --- | --- |
| Encabezado | Siempre | Planta, empresa y estado | Igual |
| Contrato | Hay contrato | Deuda y enlaces a tablero y cuenta | Además, un botón para generar un token nuevo |
| Facturas | Siempre | Tabla y formulario mientras pueda editarlas | Igual |
| Estimación | Siempre; el botón Calcular, cuando hay facturas | Veredicto, cifras y tabla mes a mes | Además, el banco estimado |
| Visita | La estimación está lista | Invitación y formulario, o el estado de la visita | Formularios para confirmar y para evaluar |
| Propuesta | El ingeniero está evaluando o ya aprobó | Solo cuando ya hay propuesta final | El formulario del banco y costos, y el botón Aprobar |

### `/sitios/[id]/tablero`
1. **Ahora:** FP, potencia, reactiva y pasos del banco, con la hora de la última lectura.
2. **Alertas activas.**
3. **Última hora:** tabla con las 12 lecturas más recientes. **Aquí falta la gráfica.**
4. **Historial de alertas.**
5. **Cumplimiento del mes:** horas sin exceso frente a la meta del 98 %, días con exceso frente a 10, cobro acumulado, cobro proyectado y ahorro estimado.

### `/sitios/[id]/cuenta`
Resumen (deuda, mes del contrato, ahorro acumulado), tabla mes a mes, alertas atendidas y, solo para el ingeniero, el formulario de la factura del mes.

## 6. Estados y palabras de la interfaz

| Estado del diagnóstico | Texto en pantalla | Para el cliente significa |
| --- | --- | --- |
| `borrador` | Cargando facturas | Le faltan datos |
| `estimado` | Estimación lista | Ya sabe cuánto pierde |
| `visita_solicitada` | Visita solicitada | Espera que lo llamen |
| `en_evaluacion` | En evaluación | La visita está agendada o hecha; viene la propuesta |
| `aprobado` | Aprobado | Tiene contrato |

| Veredicto | Texto | Siguiente paso |
| --- | --- | --- |
| `si` | Sí necesita corrección | Pedir la visita (el camino del negocio) |
| `leve` | Cobro leve | No alcanza para el plan |
| `no` | No necesita corrección | Nada |

| Alerta | Qué le pasa a la planta |
| --- | --- |
| Factor de potencia bajo | En este momento está pagando reactiva |
| Días con exceso | Lleva 3 días con cobro en el mes; a los 10 la multa se multiplica (factor M) |
| Capacitancia baja | Un condensador se está dañando. Todavía no cobra, pero va a cobrar: es la alerta que nos diferencia |
| Sobrecompensación | El banco está entregando de más |

Las visitas usan `solicitada`, `agendada` y `realizada`, y los contratos `activo`, `banco_pagado` y `terminado`. Hoy esos estados se muestran tal cual y conviene darles un texto o una etiqueta visual.

**Mensajes.** Cada formulario muestra un error (`role="alert"`) o una confirmación (`role="status"`) debajo del botón. Se diseñan una vez en `Formulario.tsx` y quedan para toda la app.

## 7. Cómo trabajar con el código

**Para correrlo en su computador:**
```powershell
cd equipos/equipo-3/empresa/prototipo/app
npm install
npm run dev
```
Necesita el archivo `app/.env.local` con las claves de Supabase. Se las pasa el líder técnico por un canal privado, nunca por el repositorio. Abra `http://localhost:3000`.

**Usuarios para probar:**
- **Cliente:** regístrese en `/registro`, cree una empresa y use **Cargar 12 facturas de ejemplo**.
- **Ingeniero:** regístrese con otro correo y pida que le cambien el rol a ingeniero.
- **Tablero con datos:** necesita el simulador encendido (ver el README del prototipo).

**Puede:**
- poner clases de Tailwind y envolver en `div`, `section` o componentes nuevos;
- reordenar las secciones y cambiar los textos visibles;
- convertir tablas en tarjetas;
- agregar íconos, imágenes y una librería de gráficas (avísele al líder técnico antes de instalar algo).

**No cambie:**
- el atributo `name` de los inputs ni el `accion={...}` de cada `Formulario`, porque así llegan los datos al servidor;
- las condiciones (`{equipo && ...}`, `diag.estado === ...`), que deciden quién ve qué.

Si necesita que algo aparezca en otro momento, pídalo y lo cambiamos.

**Gráficas pendientes y sus datos:**

| Dónde | Variable | Campos |
| --- | --- | --- |
| Estimación, cobro mes a mes | `r.meses` en `sitios/[id]/page.tsx` | `periodoInicio`, `valorReactiva`, `fp`, `kvarhPenalizada` |
| Tablero, última hora | `lecturas` en `EnVivo.tsx` | `ts`, `p_kw`, `q_ind_kvar`, `q_cap_kvar`, `fp` |
| Propuesta, plan de 36 meses | `viab.valor.filas` en `sitios/[id]/page.tsx` | `mes`, `etapa`, `pagoAliado`, `clienteSeQueda`, `deudaDespues` |

Una gráfica es interactiva, así que va en un archivo con `'use client'` en la primera línea y recibe los datos como prop.

**Formatos.** Use las funciones de `lib/formato.ts` (`pesos`, `numero`, `porcentaje`, `fecha`, `fechaHora`) para que las cifras se vean igual en toda la app.

**Para tener en cuenta:** el ingeniero trabaja en computador. El cliente puede entrar desde el celular, sobre todo al tablero y al estado de cuenta.
