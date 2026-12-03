# ¿Son suficientes nuestras entrevistas?

Generado por `estadistica_entrevistas.py` a partir de [evidencia.md](../empresa/evidencia.md).

## La respuesta corta

Con 4 entrevistas **no hay significancia estadística en el sentido de una encuesta**, y ningún método honesto la crea.
Lo que sí podemos decir con números es qué tan fuerte es cada conclusión, y cuáles conclusiones no dependen de las entrevistas sino de datos completos (XM y CREG).

## 1. Las conclusiones que salen de las entrevistas

- **Mínimo con 90 % o 95 % de confianza:** límite inferior exacto de Clopper-Pearson. Es lo menos que podemos afirmar.
- **Probabilidad de que sea la mayoría:** probabilidad bayesiana, con previa uniforme, de que más de la mitad de la gente como la entrevistada responda igual.

| Afirmación | Apoyan | Mínimo (90 %) | Mínimo (95 %) | Probabilidad de que sea la mayoría |
| --- | --- | --- | --- | --- |
| Quien paga o decide no conoce ni entiende el cobro por reactiva | 4 de 4 | 56 % | 47 % | 97 % |
| Aceptaría pagar la instalación con el ahorro (80 %, 25 %, 10 %) | 2 de 2 | 32 % | 22 % | 88 % |
| Un negocio pequeño o comercial no paga reactiva (no es nuestro cliente) | 2 de 2 | 32 % | 22 % | 88 % |

**Cómo leerlo:**

- **Desconocimiento (4 de 4):** es la conclusión más fuerte. Hay un 97 % de probabilidad de que la mayoría de quienes pagan o deciden no entienda el cobro, y con 95 % de confianza al menos 47 % no lo entiende (casi la mitad).
- **Aceptación del plan (2 de 2):** es una señal, no una prueba. Una respuesta es de una empresa pequeña (Leydi) y otra de una empresa industrial grande (Juan David), que es más parecida a nuestro cliente. Pero son respuestas hipotéticas: Leydi no paga reactiva y Juan David no sabe si la paga, y decir «sí» sin pagar es fácil. La probabilidad de que la mayoría acepte es 88 %.
- **Los negocios pequeños no pagan (2 de 2):** la ferretería (una pyme) y la confección. Coincide con la regla de la CREG: la reactiva solo se cobra si pasa del 50 % de la activa, y los equipos modernos rara vez llegan ahí.
- **Ser grande no basta:** la empresa de Duver es grande y tampoco paga reactiva. El tamaño no decide solo: hay que ver la factura. Por eso el diagnóstico gratis revisa el cobro antes de ofrecer el banco.

## 2. Qué tanto cambia la certeza con cada entrevista

Si cada entrevista nueva hubiera respondido lo mismo, la probabilidad de que la mayoría piense igual sería:

| Entrevistas que coinciden | Probabilidad de que sea la mayoría | Mínimo con 95 % de confianza |
| --- | --- | --- |
| 1 de 1 | 75 % | 5 % |
| 2 de 2 | 88 % | 22 % |
| 3 de 3 | 94 % | 37 % |
| 4 de 4 | 97 % | 47 % |
| 5 de 5 | 98 % | 55 % |
| 6 de 6 | 99,2 % | 61 % |
| 7 de 7 | 99,6 % | 65 % |

Con 4 coincidencias ya estamos en 97 % de probabilidad de que sea la mayoría. Para llegar a 99 % harían falta 6.

## 3. Las cotizaciones del banco

Tres cotizaciones del banco de 150 kVAr a 220 V: Tablesa $15,0 M, Nova Grid $16,2 M, CELCO $14,5 M.

- **Promedio:** $15,23 M, con desviación de $0,87 M.
- **Intervalo de 95 %** (t de Student, 2 grados de libertad): **$13,1 M a $17,4 M**.
- **El precio que usamos en el costeo ($15,0 M) está dentro del intervalo.**
- **Diferencia entre la más cara y la más barata:** 11 % del promedio. Los proveedores coinciden bastante.

## 4. Lo que no depende de las entrevistas

Estas cifras no vienen de una muestra: son el dato completo de la fuente oficial. Su certeza no depende del número de entrevistas.

- **La regla del cobro:** la reactiva que pase del 50 % de la activa se cobra hora por hora, y se multiplica con el factor M (CREG 015 de 2018 y CREG 199 de 2019).
- **El tamaño del mercado:** 1.010 usuarios no regulados en el Valle (XM, archivo de septiembre de 2022) y 2.740 GWh al año de consumo (XM, consultado el 3 de diciembre de 2026).

## 5. Límites que hay que decir en voz alta

1. **La muestra no es al azar:** los entrevistados son conocidos del equipo. La certeza vale para «gente como ellos», no para todas las empresas del Valle.
2. **Ninguno es todavía nuestro cliente ideal:** hablamos con dos empresas grandes, pero una no paga reactiva (Duver) y en la otra el dueño no sabe si la paga (Juan David). Nadie confirmó que pague el cobro hoy, así que sobre ese cliente las entrevistas no prueban nada directamente.
3. **Lo del plan es hipotético:** nadie ha pagado ni firmado.
4. **Cómo lo codificamos importa:** con 4 respuestas, cambiar una sola mueve mucho las cifras. En `estadistica_entrevistas.py`, la tabla `ENTREVISTAS` muestra cómo se leyó cada una.

**Frase para el jurado:** «Hablamos con cuatro personas que pagan o deciden sobre la factura, y ninguna entendía el cobro por reactiva. Con eso, la probabilidad de que la mayoría tampoco lo entienda es del 97 %. El tamaño del mercado y la regla del cobro no son estimaciones: son datos completos de XM y la CREG.»
