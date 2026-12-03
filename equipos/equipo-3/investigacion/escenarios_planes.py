"""Escenarios de los planes A y B de energía reactiva (valores en millones de pesos).

Uso: python escenarios_planes.py
Resultados explicados en energia-reactiva-escenarios.md.
"""

HORIZONTE = 36    # meses desde la firma
TASA = 0.015      # costo financiero mensual del aliado en el Plan B (supuesto)

ESCENARIOS = [    # (nombre, ahorro mensual, costo del banco instalado), supuestos
    ("Pequeño  1,5M", 1.5, 15),
    ("Mediano  3M  ", 3.0, 15),
    ("Grande   5M  ", 5.0, 25),
    ("Ejemplo 8,25M", 8.25, 30),
]


def compra_sola(S, banco, inicio):
    """El cliente compra el banco por su cuenta y no paga servicio."""
    return S * (HORIZONTE - inicio + 1) - banco


def plan_a(S, banco, pct, meses_fee, inicio):
    """El cliente compra el banco y paga pct del ahorro durante meses_fee meses."""
    neto, fee, acum, recupera = 0.0, 0.0, -banco, None
    for m in range(1, HORIZONTE + 1):
        if m >= inicio:
            cobro = pct * S if m < inicio + meses_fee else 0.0
            fee += cobro
            acum += S - cobro
        if acum >= 0 and recupera is None:
            recupera = m
    neto = acum
    return neto, fee, recupera


def plan_b(S, banco, pct1, pct2, inicio):
    """El banco es del aliado: pct1 del ahorro hasta pagarlo (con intereses), luego pct2."""
    saldo, pagos, cliente, pagado_en = banco, 0.0, 0.0, None
    for m in range(1, HORIZONTE + 1):
        if saldo > 0:
            saldo *= 1 + TASA
        if m < inicio:
            continue
        if saldo > 0:
            p = pct1 * S
            saldo -= p
            if saldo <= 0:
                pagado_en = m
        else:
            p = pct2 * S
        pagos += p
        cliente += S - p
    return cliente, pagos, pagado_en, saldo


def tabla(titulo, inicio, a_pct, a_meses, b1, b2):
    print(f"\n=== {titulo} (el ahorro empieza en el mes {inicio}) ===")
    print(f"Plan A: {a_pct:.0%} x {a_meses} meses | Plan B: {b1:.0%} hasta pagar el banco, luego {b2:.0%}")
    print("Cliente        | Compra sola | A cliente | A nosotros | A recupera | B cliente | B nosotros | B banco pagado")
    for nombre, S, banco in ESCENARIOS:
        na, fa, ra = plan_a(S, banco, a_pct, a_meses, inicio)
        nb, pb, mb, saldo = plan_b(S, banco, b1, b2, inicio)
        mb_txt = f"mes {mb}" if mb else f"NO (debe {saldo:.1f})"
        print(f"{nombre} | {compra_sola(S, banco, inicio):11.1f} | {na:9.1f} | {fa:10.1f} | mes {ra!s:6} "
              f"| {nb:9.1f} | {pb:10.1f} | {mb_txt}")


if __name__ == "__main__":
    tabla("Propuesta actual, ideal", 1, 0.15, 24, 0.65, 0.25)
    tabla("Propuesta actual, tiempos reales", 3, 0.15, 24, 0.65, 0.25)
    tabla("Variante ajustada, tiempos reales", 3, 0.06, 24, 0.60, 0.15)
    tabla("Variante B que paga rápido, tiempos reales", 3, 0.06, 24, 0.80, 0.12)
    print("\nReferencia alquiler SECOP: 1,7M al mes x 34 meses =", round(1.7 * 34, 1))
