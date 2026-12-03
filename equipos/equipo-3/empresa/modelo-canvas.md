# Factor Uno · modelo canvas: energía reactiva (B2B)

Cada bloque trae un texto corto para pegar en la herramienta del canvas y, debajo, las notas y fuentes. Detalle en [idea.md](idea.md) y [costeo.md](costeo.md).

## 1. Clientes

> Jefe de mantenimiento y gerente financiero de plantas industriales de Cali y Yumbo (alimentos, plásticos, papel, metalmecánica) que compran la energía como usuarios no regulados y ven en la factura de EMCALI o Celsia un cobro por energía reactiva de $5 M al mes o más. Hoy lo pagan sin tiempo para resolverlo, o tienen un banco viejo que nadie revisa. Quien usa la solución (mantenimiento) no es quien paga (finanzas): hay que convencer a los dos.

- En el Valle hay 1.010 usuarios no regulados, que consumen en promedio ~225 MWh al mes ([XM, 2022](../investigacion/energia-reactiva-viabilidad-mercado.md)).
- Qué hicieron la última vez que tuvieron el cobro: **supuesto**, por confirmar en entrevistas.
- Primer cliente: por conseguir.

## 2. Propuesta de valor

> Deja de pagar el cobro de energía reactiva desde el tercer mes sin poner un peso: el banco, el medidor y el ingeniero se pagan con lo que ahorras, el banco es tuyo desde el día 1 y puedes descontar hasta la mitad de su costo en renta. Si el cobro vuelve, ese mes no nos pagas y te devolvemos lo cobrado, hasta un tope de 2 cuotas por falla.

- **Cómo lo resuelve hoy y qué le molesta:**
  - paga el cobro cada mes;
  - o compra de contado un banco de ~$15 M, que nadie vigila;
  - cuando falla un condensador se entera en la factura, y si el exceso se repite el cobro se multiplica hasta 12 veces (factor M, [CREG 015 de 2018](https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_0015_2018.htm) y CREG 199 de 2019).
- **Cómo sabemos que le duele:** por datos públicos. En 2019 la ANDI calculó $6.300 M al mes de impacto en ~57 plantas. **No lo hemos visto en una empresa real todavía.**

## 3. Canales

> Visitamos plantas de las zonas industriales de Yumbo y Acopi y pedimos sus últimas 12 facturas. En 48 horas le enviamos por correo o WhatsApp cuánto paga y cuánto ahorraría. Luego va el ingeniero, firmamos y el aliado instala. Segundo canal: el aliado nos refiere clientes. El cliente paga cada mes por transferencia a una cuenta de recaudo cuando llega la factura.

- **Ningún canal está probado todavía.**
- Después vendrían los referidos de comercializadores de energía y contadores.

## 4. Relación con clientes

> Contrato de 36 meses con pago mensual. Cada mes el gerente financiero recibe un informe: cuánto ahorró, cuánto falta del banco y cuánto pagó. Si la reactiva sube, avisamos antes de 3 días, respondemos en 4 horas y vamos a la planta en 24–48 horas. Si el cobro vuelve, la garantía le devuelve la plata hasta el tope (2 cuotas por falla y 4 al año); si un factor M lo supera, el cliente paga la diferencia, y se lo decimos desde la venta. Al terminar, puede renovar por el 10 % del ahorro. Lo recomienda porque ve el ahorro en su factura; le pedimos referidos en su parque industrial.

## 5. Fuentes de ingreso

> Paga la empresa, por transferencia mensual a una cuenta de recaudo, después de cada factura. Hoy paga unos $5 M al mes de reactiva. Del mes 3 hasta pagar la instalación (banco, medidor e ingeniero, ~mes 8) paga el 80 % del ahorro: 72 puntos al aliado y 8 a nosotros. Hasta el mes 36 paga el 25 % ($1,25 M al mes si ahorra $5 M). Renovación del 10 % del ahorro, mínimo $400.000 al mes. La visita del ingeniero cuesta $1,5 M si no firma; si firma, se paga con el 80 %. El aliado nos paga una comisión del 5–10 % de cada banco.

- **No le hemos preguntado a ninguna empresa si pagaría estos porcentajes.** Salen de un consejo simulado con IA y de contratos de ahorro compartido ([Hawaii State Energy Office](https://energy.hawaii.gov/wp-content/uploads/2012/06/Pros-and-Cons-of-guaranteed-vs.-shared-energy-savings-2013.pdf)).

## 6. Recursos clave

> Nuestro software: calcula la reactiva hora a hora con la regla de la CREG, cuenta los días hacia el factor M y lo compara con la factura. Es difícil de copiar porque junta la regulación con los datos de cada planta. Medidor conectado en cada cliente (~$2,5 M, lo financia el aliado). Nos falta: un ingeniero electricista con matrícula del COPNIA y analizador de red (~$1,5 M por cliente, también financiado), el acuerdo con un aliado que financie el banco, el medidor y el ingeniero, y ~$14 M de caja para el piloto.

## 7. Actividades clave

> Cada semana: visitar 5 plantas y pedir sus facturas (al inicio, vender es lo más importante); calcular el ahorro de cada una en 48 horas; revisar a diario las alertas del panel. Cada mes: comparar la factura de cada cliente con nuestras mediciones y enviar el informe. Por cliente nuevo: medir, diseñar el banco para el aliado y revisar la instalación. Automatizamos la lectura de facturas y las alertas.

## 8. Socios clave

> Un aliado que fabrica e instala bancos de condensadores con RETIE (Tablesa, Nova Grid u otro), los vende a plazos y los financia. Si falla o sube el precio, tenemos cotizado un segundo proveedor: el diseño es nuestro, no suyo. Un ingeniero electricista externo, pagado por proyecto. Un contador y un abogado para el contrato y la deducción de la Ley 1715. Referidos: comercializadores de energía y contadores, que ya ven la factura del cliente.

- **Pendiente:** con el aliado no hay ningún acuerdo todavía ([idea.md](idea.md), sección 8).

## 9. Estructura de costos

> Fijos del piloto: $1,5 M al mes (contador $500.000, nube $200.000, transporte $300.000, celulares $150.000, póliza $150.000, cámara de comercio y banco $100.000, imprevistos $100.000). Variables por cliente: unos $330.000 al mes para atenderlo. El ingeniero (~$1,5 M) y el medidor (~$2,5 M) los paga el aliado y se cobran con el 80 %, igual que el banco: no son costo nuestro. Nuestro tiempo: los fundadores venden sin sueldo en el piloto. Cada cliente de $5 M deja ~$28 M en 3 años (margen del 72 %). Con 2 clientes de $5 M pagando el 25 % se cubren los fijos del piloto. Para contratar un ingeniero fijo ($6,2 M al mes) hacen falta 8 clientes de $5 M o 4 grandes.

- Los sueldos tienen fuente. Los otros gastos son **supuestos por cotizar** ([costeo.md](costeo.md#costos-fijos-mensuales)).
