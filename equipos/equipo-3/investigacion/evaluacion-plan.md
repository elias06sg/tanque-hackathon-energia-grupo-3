# Evaluación del plan 80 % → 25 % → 10 % como empresa

> **Nota (3 de diciembre de 2026):** este documento es un registro de la investigación y usa cifras de una versión anterior del plan. **El plan vigente es uno solo:** el 80 % del ahorro paga el banco, el medidor y el ingeniero (72 puntos al aliado y 8 a nosotros, hasta ~el mes 11); después, 25 % del ahorro hasta el mes 36, y renovación opcional al 10 % (mínimo $400.000). El cliente es dueño del banco desde el día 1. Los números vigentes están en [costeo.md](../empresa/costeo.md) y el plan en [idea.md](../empresa/idea.md).

3 de diciembre de 2026. Evalúa el [plan de consenso](plan-consenso.md) mirando la empresa completa a 5 años, no solo cada cliente: cuánta caja hace falta, cuándo deja de perder plata y qué tan frágil es. Los cálculos salen de [evaluacion_plan.py](evaluacion_plan.py). **Los números son supuestos y cálculo propio**; las fuentes de cada costo están en [plan-consenso.md](plan-consenso.md).

## Supuestos

| Supuesto | Valor | Origen |
| --- | --- | --- |
| Costo de atender un cliente | $350 mil al mes en el contrato; $212 mil en la renovación | consejo, finanzas |
| Costo de conseguir un cliente | $3,3 M | finanzas (comercial que cierra 1,5 clientes al mes, más la visita) |
| Costos fijos | $6,2 M al mes el año 1; $8,34 M el año 2; $12,6 M desde el año 3 | finanzas |
| Tasa del aliado | 1,3 % mensual | consejo |
| Ritmo de clientes | 9 el año 1 (los fundadores venden) y 18 al año después | supuesto |
| Renovación | 70 % de los clientes, a 10 % del ahorro con mínimo de $400 mil | consejo |
| Ventas adicionales | $4 M por cliente, en el mes 40 | finanzas |
| Tasa de descuento para el VPN | 25 % EA, por encima del interés corriente de 18,89 % ([Superfinanciera](https://www.superfinanciera.gov.co/publicaciones/10116308/superfinanciera-certifica-el-interes-bancario-corriente/)) | supuesto |

## 1. Resultado del caso base (clientes de $5 M al mes y banco de $25 M)

| Caja mínima (plata que hay que poner) | Mes en que el mes deja de perder | Caja a 5 años | VPN |
| --- | --- | --- | --- |
| **−$162 M** | mes 23 | +$541 M | +$156 M |

**Por cliente el plan funciona, pero como empresa necesita unos $160 M antes de dar plata.** La razón:
- Mientras el cliente paga el banco (hasta el mes ~10), el negocio recibe solo 8 puntos del 80 %, y eso apenas cubre el costo de atenderlo.
- La plata de verdad llega con el 25 %. Mientras tanto hay que pagar los costos fijos y conseguir cada cliente cuesta $3,3 M por adelantado.

## 2. Qué tan frágil es (caso base)

| Escenario | Caja mínima | Equilibrio | VPN |
| --- | --- | --- | --- |
| Base | −$162 M | mes 23 | +$156 M |
| **El ahorro real es el 70 % del estimado** | −$368 M | mes 40 | **−$220 M** |
| El ahorro real es el 50 % | −$687 M | nunca | −$430 M |
| La mitad de clientes | −$201 M | mes 35 | −$91 M |
| Clientes de $4 M | −$227 M | mes 32 | −$42 M |
| **Clientes de $8,25 M** | −$70 M | mes 11 | **+$906 M** |
| Nadie renueva en el año 4 | −$162 M | mes 23 | +$135 M |
| Todos dejan de pagar en el mes 20 | −$226 M | nunca | −$168 M |

**Lo que decide todo:**
1. **El tamaño del ahorro de cada cliente.** Con $8,25 M el negocio es muy bueno; con $4 M no da.
2. **Que el ahorro real sea el que se estimó.** Si sale 30 % menor, con clientes de $5 M el negocio pierde plata.

La renovación casi no cambia el resultado: el valor está en los primeros 36 meses.

## 3. Otras formas de cobrar (caso base)

| Modelo | Caja mínima | Equilibrio | VPN |
| --- | --- | --- | --- |
| **Plan 80 → 25 → 10 %** | −$162 M | mes 23 | **+$156 M** |
| Mensualidad fija de $480 mil (el aliado cobra su 80 % aparte) | −$487 M | mes 56 | −$315 M |
| El cliente compra el banco: 10 % de comisión + 10 % del ahorro | −$365 M | mes 52 | −$235 M |
| Lo mismo, con el doble de clientes por ser más fácil de vender | −$294 M | mes 40 | −$123 M |

**El porcentaje del ahorro es la mejor forma de cobrar.** La mensualidad fija y la venta del banco dejan muy poco por cliente para cubrir los costos fijos.

## 4. Ajustes que arreglan la caja sin cambiar la idea

| Variante | Clientes en 5 años | Caja mínima | Equilibrio | VPN |
| --- | --- | --- | --- | --- |
| A. Equipo flaco: los fundadores venden 2 años, sin comercial a sueldo | 81 | −$141 M | mes 22 | +$245 M |
| G. El aliado paga 10 % del banco al entregarlo, como canal de ventas, no 5 % al final | 81 | −$116 M | mes 22 | +$227 M |
| C. Solo clientes grandes ($8,25 M) | 81 | −$70 M | mes 11 | +$906 M |
| H. G + A + clientes grandes, a la mitad de ritmo | 41 | −$61 M | mes 15 | +$421 M |
| H con ahorro real del 70 % | 41 | −$102 M | mes 23 | +$99 M |
| **P. Piloto: 5 clientes grandes el año 1 sin sueldos y el ingeniero pagado por visita; luego 9 al año** | 41 | **−$11 M** | **mes 8** | **+$478 M** |
| P con ahorro real del 70 % | 41 | −$44 M | mes 23 | +$153 M |
| P con clientes de $5 M | 41 | −$57 M | mes 24 | +$88 M |
| P con clientes de $5 M y ahorro real del 70 % | 41 | −$174 M | mes 42 | −$103 M |

## 5. ¿Hay suficientes clientes grandes?

- Ahorro = kVArh en exceso × D. Con D ≈ $165 por kWh (EMCALI, nivel 2), $5 M de ahorro son ~30.000 kVArh de exceso al mes.
  - Con factor de potencia 0,80, el exceso es el 25 % de la energía activa. Eso corresponde a una planta de ~120 MWh al mes.
  - Con factor de potencia 0,85 corresponde a ~250 MWh al mes.
- El usuario no regulado promedio del Valle consume **~226 MWh al mes** (2.740 GWh al año entre 1.010 usuarios; XM). **El tamaño de cliente existe**, siempre que tenga el factor de potencia sin corregir. Ese porcentaje sigue sin dato ([viabilidad de mercado](energia-reactiva-viabilidad-mercado.md)).
- El plan necesita **unos 41 clientes en 5 años**. Si paga reactiva entre el 10 % y el 50 % de los ~850 no regulados con motores, hay entre 85 y 425 candidatos. **Hay que ganar entre el 10 % y el 48 % de ellos.** En el caso pesimista no alcanza con el Valle: hay que salir a otras regiones (el Valle es el 17 % de los no regulados del país).

## 6. Conclusión

- **Sí es viable**, con condiciones. No hace falta cambiar la idea, pero sí **cómo arrancar**:
  1. **Empezar con un piloto:** 5 clientes grandes (ahorro de $8 M al mes o más), sin sueldos, con el ingeniero pagado por visita. Necesita ~$11 M y deja de perder plata en el mes 8.
  2. **Subir el mínimo a $5 M al mes de ahorro** y buscar primero los de $8 M o más.
  3. **Negociar con el aliado** que pague la comisión al entregar el banco (10 %), como canal de ventas. Le baja la caja necesaria al negocio.
  4. **Ser conservadores con el ahorro estimado:** calcular la cuota con el 80 % del ahorro del diagnóstico. Un ahorro sobreestimado es lo que más daño hace.
  5. **Contratar sueldos solo cuando entre la plata del 25 %**, no antes.
- **No es viable** si:
  - los clientes ahorran $4 M al mes o menos;
  - el ahorro real sale 30 % menor que el estimado con clientes medianos;
  - se arma el equipo completo antes de tener clientes.
- **En el pitch:** no pedir inversión. Si Problema/solución sigue en 2, pedirla activa el criterio eliminatorio. Mostrar el piloto que se financia con la comisión del aliado y la caja de los fundadores (~$11 M).
