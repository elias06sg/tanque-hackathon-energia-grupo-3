"""¿Alcanzan nuestras entrevistas para sostener las conclusiones? Estadística para muestras muy pequeñas.

Uso: python estadistica_entrevistas.py
Escribe el informe en estadistica-entrevistas.md (misma carpeta). Solo usa la biblioteca estándar.

Con 4 entrevistas no hay prueba estadística que dé «significancia» en el sentido de una encuesta.
Lo que sí se puede hacer, y es lo más fuerte que permite una muestra así:
  1. Intervalo exacto de Clopper-Pearson: el mínimo que podemos afirmar con 90 % y 95 % de confianza.
  2. Probabilidad bayesiana (Beta uniforme): qué tan probable es que «la mayoría» piense igual.
  3. Para las cotizaciones: intervalo t de Student del precio del banco.
Supuesto de fondo: los entrevistados se parecen a la gente sobre la que concluimos. No es una muestra al
azar (son conocidos), así que la certeza vale para «gente como la que entrevistamos», no para todo el país.
"""

from math import comb, sqrt
from pathlib import Path
from statistics import mean, stdev

# --- Datos: cada entrevista de evidencia.md, codificada a mano --------------------------------------
# True = la respuesta apoya la afirmación, False = la contradice, None = no se le preguntó o no aplica.
ENTREVISTAS = {
    "Isabel (contabilidad, ferretería pyme, 2 dic.)": {
        "no_entiende": True,     # no sabía que existe el cobro por reactiva
        "acepta_plan": None,     # no se le preguntó
        "pequena_no_paga": True,  # la ferretería no paga reactiva
    },
    "Leydi (confección, Cali, 3 dic.)": {
        "no_entiende": True,     # cree que la reactiva sale de «consumir más de lo adecuado»
        "acepta_plan": True,     # invertiría si hay una opción para reducir el cobro (hipotético)
        "pequena_no_paga": True,  # su factura no trae cobro de reactiva
    },
    "Duver (dueño de una empresa grande, 3 dic.)": {
        "no_entiende": True,     # no sabía que en su factura podía aparecer un cobro por reactiva
        "acepta_plan": None,     # no se le preguntó
        "pequena_no_paga": None,  # no aplica: su empresa es grande (y aun así no paga reactiva)
    },
    "Juan David (dueño, empresa industrial grande, 3 dic.)": {
        "no_entiende": True,     # no sabe si lo paga: no tiene acceso a la factura
        "acepta_plan": True,     # le parece muy bien pagar con los porcentajes (hipotético)
        "pequena_no_paga": None,  # no aplica: su empresa es grande
    },
}

AFIRMACIONES = {
    "no_entiende": "Quien paga o decide no conoce ni entiende el cobro por reactiva",
    "acepta_plan": "Aceptaría pagar la instalación con el ahorro (80 %, 25 %, 10 %)",
    "pequena_no_paga": "Un negocio pequeño o comercial no paga reactiva (no es nuestro cliente)",
}

# Banco de 150 kVAr instalado a 220 V, millones de pesos (cotizaciones.md, 3 dic. 2026).
COTIZACIONES = {"Tablesa": 15.0, "Nova Grid": 16.2, "CELCO": 14.5}
PRECIO_SUPUESTO = 15.0  # el que usa el costeo


# --- Estadística exacta, sin librerías externas ------------------------------------------------------
def binom_cdf(k: int, n: int, p: float) -> float:
    """P(X <= k) con X ~ Binomial(n, p)."""
    if k < 0:
        return 0.0
    return sum(comb(n, i) * p**i * (1 - p) ** (n - i) for i in range(min(k, n) + 1))


def _biseccion(f, lo: float = 0.0, hi: float = 1.0, pasos: int = 200) -> float:
    """Raíz de una función creciente en [lo, hi]."""
    for _ in range(pasos):
        mid = (lo + hi) / 2
        if f(mid) < 0:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def limite_inferior(x: int, n: int, confianza: float) -> float:
    """Clopper-Pearson unilateral: el valor más bajo de la proporción compatible con x de n.

    Es el p tal que P(X >= x | p) = 1 - confianza.
    """
    if x == 0:
        return 0.0
    alfa = 1 - confianza
    return _biseccion(lambda p: (1 - binom_cdf(x - 1, n, p)) - alfa)


def prob_mayoria(x: int, n: int) -> float:
    """P(proporción > 50 %) con previa uniforme Beta(1, 1): posterior Beta(x+1, n-x+1).

    Para a, b enteros: P(Beta(a, b) > 1/2) = P(Binomial(a+b-1, 1/2) <= a-1).
    """
    a, b = x + 1, n - x + 1
    return binom_cdf(a - 1, a + b - 1, 0.5)


def t_975_df2() -> float:
    """Cuantil 97,5 % de la t de Student con 2 grados de libertad (forma cerrada para df = 2)."""
    p = 0.975
    return (2 * p - 1) / sqrt(2 * p * (1 - p))


# --- Comprobaciones: los cálculos coinciden con las fórmulas conocidas ---------------------------------
def _comprobar() -> None:
    assert abs(limite_inferior(3, 3, 0.95) - 0.05 ** (1 / 3)) < 1e-9   # x = n: alfa^(1/n)
    assert abs(limite_inferior(2, 2, 0.90) - 0.10 ** (1 / 2)) < 1e-9
    assert abs(prob_mayoria(3, 3) - (1 - 0.5**4)) < 1e-12               # Beta(4, 1): 1 - 0.5^4
    assert abs(prob_mayoria(0, 2) - 0.5**3) < 1e-12
    assert abs(t_975_df2() - 4.302653) < 1e-5                            # tabla t: 4,303


# --- Informe -----------------------------------------------------------------------------------------
def pct(v: float) -> str:
    """Porcentaje en formato colombiano. Por encima de 99 % muestra un decimal para no redondear a 100 %."""
    decimales = 1 if 0.99 <= v < 1 else 0
    return f"{v * 100:.{decimales}f} %".replace(".", ",")


def fraccion(v: float) -> str:
    """Traduce un mínimo a una frase fácil de decir."""
    if v >= 0.5:
        return "al menos la mitad"
    if v >= 0.45:
        return "casi la mitad"
    if v >= 1 / 3:
        return "más de 1 de cada 3"
    return "al menos 1 de cada 5"


def millones(v: float, decimales: int = 1) -> str:
    return f"${v:.{decimales}f} M".replace(".", ",")


def fila_afirmacion(clave: str) -> tuple[str, int, int]:
    respuestas = [e[clave] for e in ENTREVISTAS.values() if e[clave] is not None]
    return AFIRMACIONES[clave], sum(respuestas), len(respuestas)


def informe() -> str:
    lineas = [
        "# ¿Son suficientes nuestras entrevistas?",
        "",
        "Generado por `estadistica_entrevistas.py` a partir de [evidencia.md](../empresa/evidencia.md).",
        "",
        "## La respuesta corta",
        "",
        "Con 4 entrevistas **no hay significancia estadística en el sentido de una encuesta**, y ningún método honesto la crea.",
        "Lo que sí podemos decir con números es qué tan fuerte es cada conclusión, y cuáles conclusiones no dependen de las entrevistas sino de datos completos (XM y CREG).",
        "",
        "## 1. Las conclusiones que salen de las entrevistas",
        "",
        "- **Mínimo con 90 % o 95 % de confianza:** límite inferior exacto de Clopper-Pearson. Es lo menos que podemos afirmar.",
        "- **Probabilidad de que sea la mayoría:** probabilidad bayesiana, con previa uniforme, de que más de la mitad de la gente como la entrevistada responda igual.",
        "",
        "| Afirmación | Apoyan | Mínimo (90 %) | Mínimo (95 %) | Probabilidad de que sea la mayoría |",
        "| --- | --- | --- | --- | --- |",
    ]
    for clave in AFIRMACIONES:
        texto, x, n = fila_afirmacion(clave)
        lineas.append(
            f"| {texto} | {x} de {n} | {pct(limite_inferior(x, n, 0.90))} | {pct(limite_inferior(x, n, 0.95))} | {pct(prob_mayoria(x, n))} |"
        )
    x1, n1 = fila_afirmacion("no_entiende")[1:]
    lineas += [
        "",
        "**Cómo leerlo:**",
        "",
        f"- **Desconocimiento ({x1} de {n1}):** es la conclusión más fuerte. Hay un {pct(prob_mayoria(x1, n1))} de probabilidad de que la mayoría de quienes pagan o deciden no entienda el cobro, "
        f"y con 95 % de confianza al menos {pct(limite_inferior(x1, n1, 0.95))} no lo entiende ({fraccion(limite_inferior(x1, n1, 0.95))}).",
        "- **Aceptación del plan (2 de 2):** es una señal, no una prueba. Una respuesta es de una empresa pequeña (Leydi) y otra de una empresa industrial grande (Juan David), que es más parecida a nuestro cliente. "
        "Pero son respuestas hipotéticas: Leydi no paga reactiva y Juan David no sabe si la paga, y decir «sí» sin pagar es fácil. "
        f"La probabilidad de que la mayoría acepte es {pct(prob_mayoria(2, 2))}.",
        "- **Los negocios pequeños no pagan (2 de 2):** la ferretería (una pyme) y la confección. Coincide con la regla de la CREG: la reactiva solo se cobra si pasa del 50 % de la activa, y los equipos modernos rara vez llegan ahí.",
        "- **Ser grande no basta:** la empresa de Duver es grande y tampoco paga reactiva. El tamaño no decide solo: hay que ver la factura. Por eso el diagnóstico gratis revisa el cobro antes de ofrecer el banco.",
        "",
        "## 2. Qué tanto cambia la certeza con cada entrevista",
        "",
        "Si cada entrevista nueva hubiera respondido lo mismo, la probabilidad de que la mayoría piense igual sería:",
        "",
        "| Entrevistas que coinciden | Probabilidad de que sea la mayoría | Mínimo con 95 % de confianza |",
        "| --- | --- | --- |",
    ]
    for n in range(1, 8):
        lineas.append(f"| {n} de {n} | {pct(prob_mayoria(n, n))} | {pct(limite_inferior(n, n, 0.95))} |")
    lineas += [
        "",
        "Con 4 coincidencias ya estamos en 97 % de probabilidad de que sea la mayoría. Para llegar a 99 % harían falta 6.",
        "",
        "## 3. Las cotizaciones del banco",
        "",
    ]
    precios = list(COTIZACIONES.values())
    m, s = mean(precios), stdev(precios)
    margen = t_975_df2() * s / sqrt(len(precios))
    lineas += [
        f"Tres cotizaciones del banco de 150 kVAr a 220 V: {', '.join(f'{k} {millones(v)}' for k, v in COTIZACIONES.items())}.",
        "",
        f"- **Promedio:** {millones(m, 2)}, con desviación de {millones(s, 2)}.",
        f"- **Intervalo de 95 %** (t de Student, 2 grados de libertad): **{millones(m - margen)} a {millones(m + margen)}**.",
        f"- **El precio que usamos en el costeo ({millones(PRECIO_SUPUESTO)}) está dentro del intervalo.**",
        f"- **Diferencia entre la más cara y la más barata:** {pct((max(precios) - min(precios)) / m)} del promedio. Los proveedores coinciden bastante.",
        "",
        "## 4. Lo que no depende de las entrevistas",
        "",
        "Estas cifras no vienen de una muestra: son el dato completo de la fuente oficial. Su certeza no depende del número de entrevistas.",
        "",
        "- **La regla del cobro:** la reactiva que pase del 50 % de la activa se cobra hora por hora, y se multiplica con el factor M (CREG 015 de 2018 y CREG 199 de 2019).",
        "- **El tamaño del mercado:** 1.010 usuarios no regulados en el Valle (XM, archivo de septiembre de 2022) y 2.740 GWh al año de consumo (XM, consultado el 3 de diciembre de 2026).",
        "",
        "## 5. Límites que hay que decir en voz alta",
        "",
        "1. **La muestra no es al azar:** los entrevistados son conocidos del equipo. La certeza vale para «gente como ellos», no para todas las empresas del Valle.",
        "2. **Ninguno es todavía nuestro cliente ideal:** hablamos con dos empresas grandes, pero una no paga reactiva (Duver) y en la otra el dueño no sabe si la paga (Juan David). Nadie confirmó que pague el cobro hoy, así que sobre ese cliente las entrevistas no prueban nada directamente.",
        "3. **Lo del plan es hipotético:** nadie ha pagado ni firmado.",
        "4. **Cómo lo codificamos importa:** con 4 respuestas, cambiar una sola mueve mucho las cifras. En `estadistica_entrevistas.py`, la tabla `ENTREVISTAS` muestra cómo se leyó cada una.",
        "",
        "**Frase para el jurado:** «Hablamos con cuatro personas que pagan o deciden sobre la factura, y ninguna entendía el cobro por reactiva. "
        "Con eso, la probabilidad de que la mayoría tampoco lo entienda es del 97 %. El tamaño del mercado y la regla del cobro no son estimaciones: son datos completos de XM y la CREG.»",
        "",
    ]
    return "\n".join(lineas)


if __name__ == "__main__":
    _comprobar()
    texto = informe()
    destino = Path(__file__).with_name("estadistica-entrevistas.md")
    destino.write_text(texto, encoding="utf-8")
    print(texto)
