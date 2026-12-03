# Qué hay que cotizar

Lista para pedir precios. Las marcas y modelos son ejemplos: sirve cualquier equivalente que cumpla lo pedido. Cada precio que llegue reemplaza un supuesto de [../empresa/costeo.md](../empresa/costeo.md).

## 1. Aliado del banco de condensadores (Tablesa, Nova Grid u otro)

### A. El equipo

Pedir precio para **dos tamaños**, porque son los clientes que buscamos:

| | Cliente de ~$5 M de ahorro | Cliente de ~$8 M de ahorro |
| --- | --- | --- |
| Potencia del banco | ~150 kVAr | ~300 kVAr |
| Supuesto de antes | $12–18 M ([Nova Grid](https://novagrid.co/blog/banco-condensadores-factor-potencia-colombia/)) | $25–40 M |
| **Cotizado (3 de diciembre de 2026)** | **$13,9–16,2 M** | **$28,8–34,0 M** |
| **Lo que usamos en el costeo** | **$15 M** | **$30 M** |

### Precios recibidos (3 de diciembre de 2026)

Banco automático instalado, sin IVA por confirmar:

| Proveedor | 150 kVAr a 220 V | 150 kVAr a 440 V | 300 kVAr a 220 V | 300 kVAr a 440 V | Entrega | Garantía |
| --- | --- | --- | --- | --- | --- | --- |
| Tablesa | $15,0 M | $14,2 M | $32,0 M | $29,5 M | 25 días | 12 meses |
| Nova Grid | $16,2 M | $15,5 M | $34,0 M | $31,8 M | 30 días | 18 meses |
| CELCO | $14,5 M | $13,9 M | $30,5 M | $28,8 M | 20 días | 12 meses |

**Qué cambia:**
- El banco del cliente de $5 M baja de $25 M a **$15 M**. La deuda con el aliado (banco, medidor e ingeniero) queda en **$19 M** y se paga en el **mes 8**, no en el 11.
- Un cliente de $5 M nos deja **~$28,5 M en 3 años (margen del 72 %)**, antes $25,3 M (68 %). El cliente se queda con ~$112 M en 36 meses.
- El cliente grande ($30 M) no cambia: ya usábamos ese valor.
- CELCO es el más barato y el que entrega más rápido. Las tres garantías cubren toda la etapa del 80 % (hasta el mes 8). La de Nova Grid (18 meses) sigue hasta el mes ~20, ya en la etapa del 25 %, donde la garantía es nuestra: esos meses de más bajan nuestro riesgo.

**Lo que falta preguntar a los tres** (puntos 2 a 17 de abajo): si el precio incluye IVA, diseño y certificado RETIE; si el regulador tiene Modbus; precio con reactancias de desintonía; si la garantía cubre la devolución del cobro y los defectos de lote; repuestos y consignación en Cali; y lo más importante, **si financian el banco, el medidor y el ingeniero**, a qué tasa, con reserva de dominio y cuenta de recaudo.

Para cada tamaño, pedir:
1. **Precio del banco automático instalado:** gabinete, condensadores, contactores para condensadores, protecciones y cableado.
2. **Cuántos pasos o etapas tiene** (6 a 12).
3. **Regulador de factor de potencia con comunicación Modbus (RS-485 o TCP)**, para que nuestro medidor lo lea (Circutor, Lovato, Schneider o ABB). Preguntar cuánto más cuesta frente a uno sin comunicación.
4. **Precio con reactancias de desintonía** (filtro contra armónicos), por si la planta tiene variadores. Es la opción para cuando la distorsión pasa del 15 %.
5. **Si el diseño detallado y el certificado RETIE** están incluidos o se cobran aparte.
6. **Tiempo de entrega e instalación,** desde la firma hasta que el banco funciona.

### B. Garantía y repuestos

7. **Cuánto dura la garantía** del banco y de los condensadores (suponemos 1 a 2 años).
8. **Si cubre fallas mientras se paga el banco,** incluida la devolución al cliente del cobro de reactiva que cause la falla.
9. **Si cubre un defecto de lote** que afecte a varios clientes a la vez.
10. **Precio de cada repuesto:** un condensador, un contactor y el regulador.
11. **Cuánto tarda en llegar un repuesto a Cali.** Tiene que llegar antes del día 10 del exceso.
12. **Si deja un stock de repuestos en consignación en Cali** (suyo hasta que se usa). Si no, cuánto cuesta un stock mínimo (supuesto: ~$1,5 M).
13. **Precio de un mantenimiento,** por si lo hace él (supuesto: ~$300.000 por visita).

### C. Financiación y negocio

14. **Si financia el banco** y a qué tasa mensual (supuesto: 1,3–1,4 %). Preguntar si cambia con el certificado UPME.
    - **Si financia también el medidor (~$2,5 M) y el trabajo del ingeniero (~$1,5 M)** dentro de la misma deuda, pagándolos al instalar. Es el plan: el 80 % del ahorro paga toda la instalación. Sin eso, la caja del piloto sube de ~$14 M a ~$33 M ([costeo.md](../empresa/costeo.md#si-el-aliado-no-acepta-financiar-el-medidor-y-el-ingeniero)).
15. **Si vende a plazos con reserva de dominio** (el cliente es dueño desde el día 1 y él guarda el título como garantía), o con leasing financiero.
16. **Si acepta la cuenta de recaudo,** donde él cobra primero con 72 de los 80 puntos hasta pagar banco, medidor e ingeniero.
17. **De dónde saca la plata:** capital propio o un crédito de eficiencia energética.
18. **Qué pasa si en el mes 36 el banco no se ha pagado:** se alarga el plazo, el cliente paga el saldo o él asume la pérdida.
19. **Comisión para nosotros por cada banco:** 10 % al instalar (lo que pedimos) o 5 % al final.
20. **Si nos refiere clientes,** y en qué condiciones.

## 2. El medidor que manda los datos a nuestro servidor

Se instala en el tablero principal del cliente. Mide la energía activa y la reactiva cada hora y las manda a internet.

### A. Opción para el piloto (barata)

| Pieza | Ejemplo | Para qué |
| --- | --- | --- |
| Medidor trifásico con Wi-Fi o red | [Shelly Pro 3EM-400](https://www.shelly.com/es/products/shelly-pro-3em-400) (272,90 €) | Mide la energía activa y la reactiva |
| Transformadores de corriente | Los que trae el medidor, o del tamaño de la acometida | Miden la corriente sin cortar cables |
| Router 4G industrial | Teltonika RUT241 o equivalente | Manda los datos sin usar la red de la planta |
| Plan de datos (SIM para equipos) | Claro, Movistar o Tigo | Internet para el router; supuesto ~$20.000 al mes |
| Caja, breaker e instalación | Electricista | Instalar todo en el tablero |

**Supuesto de hoy: ~$2,5 M instalado.**

### B. Opción industrial (clientes grandes)

| Pieza | Ejemplo |
| --- | --- |
| Analizador de red con Modbus | Circutor CVM-C10 o Schneider PowerLogic PM5000 |
| Transformadores de corriente | Según la acometida (por ejemplo 800/5 A) |
| Pasarela de Modbus a internet | Router 4G con Modbus o un convertidor Modbus–TCP |

### Qué preguntar en ambos casos

1. **Precio de todo instalado** en un tablero de baja tensión (208, 220 o 440 V).
2. **Si mide la energía reactiva inductiva y la capacitiva por separado,** con precisión clase 1 o mejor.
3. **Si guarda los datos cuando se cae el internet** y los manda después.
4. **Cómo manda los datos:** MQTT, HTTPS o Modbus TCP. Tiene que poder ir a nuestro servidor, no solo a la nube del fabricante.
5. **Si puede leer también el regulador del banco** por Modbus.
6. **Garantía y tiempo de entrega en Cali.**

## 3. Servidor y software

| Qué | Ejemplo | Supuesto de hoy |
| --- | --- | --- |
| Servidor en la nube y base de datos de series de tiempo | AWS, Google Cloud o Azure | ~$200.000 al mes base + ~$15.000 por cliente |
| Dominio y correo | Google Workspace o equivalente | dentro de lo anterior |
| Alertas por WhatsApp o SMS | API de WhatsApp Business o Twilio | precio por mensaje: por cotizar |

Preguntar el precio con 5, 20 y 50 clientes, para saber cómo crece.

## 4. Ingeniero electricista por proyecto

Pedir precio a **2 o 3 ingenieros** en Cali:
1. **Precio por cliente** por medir en planta, diseñar el banco para el aliado y revisar la instalación (supuesto: ~$1,5 M).
2. **Si tiene analizador de red propio** (Fluke, Hioki o Circutor). Si no, cuánto cuesta alquilarlo por día.
3. **Matrícula del COPNIA** y póliza de responsabilidad civil.
4. **Precio de una visita de emergencia** (en 24 a 48 horas) y de un mantenimiento.
5. **Si se pasaría a contrato fijo** más adelante, y por cuánto (supuesto: $5 M al mes).

## 5. Lo demás

| Qué | A quién | Supuesto de hoy |
| --- | --- | --- |
| Alquiler de analizador de red por día | Empresas de alquiler de equipos de medición en Cali | por cotizar |
| Cuenta de recaudo o encargo fiduciario | Bancos o fiduciarias | por cotizar (comisión mensual) |
| Contrato tipo: servicio, multa por retiro, compra a plazos con reserva de dominio | Abogado | por cotizar |
| Concepto tributario: deducción de la Ley 1715 con el banco financiado | Contador o abogado tributario | por cotizar |
| Contador mensual | Contador externo | $500.000 al mes |
| Póliza de responsabilidad civil | Aseguradoras | $150.000 al mes |
| Constitución de la S.A.S. | Cámara de Comercio de Cali | ~$0,5 M |
| Registro de la marca | SIC | ~$1,5 M |
| Certificado UPME | UPME | ~$178.000 ([energia-reactiva-validacion.md](energia-reactiva-validacion.md)) |
