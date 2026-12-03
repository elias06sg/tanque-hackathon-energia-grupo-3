"""Evaluación del plan 80 % -> 25 % -> 10 % como empresa (valores en millones de pesos).

Uso: python evaluacion_plan.py
Resultados explicados en evaluacion-plan.md. Los supuestos están marcados abajo.
"""

MESES = 60                      # horizonte de la empresa: 5 años
TASA_DESCUENTO = 0.25           # 25 % EA: costo de capital de una empresa nueva (supuesto, > interés corriente 18,89 %)
TASA_ALIADO = 0.013             # 1,3 % mensual (clientes de $5 M o más), acuerdo del consejo
COSTO_SERVIR = 0.35             # $350 mil/mes por cliente en el contrato (consejo, ronda 2)
COSTO_RENOVACION = 0.212        # $212 mil/mes en la renovación (finanzas)
COSTO_CONSEGUIR = 3.3           # $3,3 M por cliente (finanzas)
VISITA = 0.5
COMISION_BANCO = 0.05
VENTA_CRUZADA = 4.0             # $4 M promedio por cliente, en el mes 40 (finanzas, supuesto)

FIJOS = [6.2] * 12 + [8.34] * 12 + [12.6] * 36      # año 1 fundadores sin sueldo, año 2 ingeniero, año 3+ equipo


def flujo_cliente(ahorro, banco, real=1.0, impago_mes=None, renueva=0.7,
                  modelo="consenso"):
    """Flujo mensual del negocio por un cliente, desde su firma. real = ahorro real / estimado."""
    a = ahorro * real
    deuda = banco + VISITA
    flujo = []
    for m in range(1, MESES + 1):
        f = -COSTO_CONSEGUIR if m == 1 else 0.0
        if impago_mes and m >= impago_mes:
            flujo.append(f)
            continue
        if m < 3:
            f -= COSTO_SERVIR
        elif m <= 36:
            if modelo == "consenso":
                if deuda > 0:
                    deuda *= 1 + TASA_ALIADO
                    pago = max(0.8 * a, 0.5 * 0.8 * ahorro)      # cuota mínima del aliado
                    al_aliado = min(pago * 0.9, deuda)
                    deuda -= al_aliado
                    f += pago - al_aliado
                    if deuda <= 0:
                        f += COMISION_BANCO * banco
                else:
                    f += 0.25 * a
            elif modelo == "fijo":                               # mensualidad fija $480 mil, aliado cobra 80 % aparte
                if deuda > 0:
                    deuda *= 1 + TASA_ALIADO
                    deuda -= 0.8 * a
                    if deuda <= 0:
                        f += COMISION_BANCO * banco
                f += 0.48
            elif modelo == "venta":                              # cliente compra el banco; 10 % de comisión + 10 % del ahorro
                if m == 3:
                    f += 0.10 * banco
                f += 0.10 * a
            f -= COSTO_SERVIR
        else:                                                    # renovación desde el mes 37
            f += renueva * (max(0.10 * a, 0.4) - COSTO_RENOVACION)
        if m == 40:
            f += VENTA_CRUZADA
        flujo.append(f)
    return flujo


def empresa(clientes_mes, ahorro=5.0, banco=25.0, **kw):
    """Suma los flujos de los clientes que entran cada mes. clientes_mes: función mes -> nuevos clientes."""
    total = [-FIJOS[m] for m in range(MESES)]
    for inicio in range(MESES):
        n = clientes_mes(inicio + 1)
        if n == 0:
            continue
        fc = flujo_cliente(ahorro, banco, **kw)
        for i, v in enumerate(fc):
            if inicio + i < MESES:
                total[inicio + i] += n * v
    caja, minimo, equilibrio = 0.0, 0.0, None
    for m, v in enumerate(total, 1):
        caja += v
        minimo = min(minimo, caja)
        if equilibrio is None and m > 3 and v > 0:
            equilibrio = m
    r = (1 + TASA_DESCUENTO) ** (1 / 12) - 1
    vpn = sum(v / (1 + r) ** m for m, v in enumerate(total, 1))
    return {"caja_minima": minimo, "mes_equilibrio": equilibrio, "caja_5a": caja, "vpn": vpn,
            "clientes": sum(clientes_mes(m) for m in range(1, MESES + 1))}


def ritmo(primer_ano, despues):
    return lambda m: primer_ano if m <= 12 else despues


def linea(nombre, r):
    eq = f"mes {r['mes_equilibrio']}" if r["mes_equilibrio"] else "nunca"
    print(f"{nombre:52} | clientes {r['clientes']:5.1f} | caja mínima {r['caja_minima']:7.1f} "
          f"| equilibrio {eq:8} | caja 5 años {r['caja_5a']:7.1f} | VPN {r['vpn']:7.1f}")


def main():
    base = ritmo(0.75, 1.5)    # fundadores cierran ~9 clientes el año 1; comercial 1,5/mes después (finanzas)
    print("=== 1. Caso base: ahorro $5 M, banco $25 M, 9 clientes año 1 y 18/año después ===")
    linea("Consenso 80 -> 25 -> 10 %", empresa(base))

    print("\n=== 2. Sensibilidad (plan de consenso) ===")
    linea("Ahorro real = 70 % del estimado", empresa(base, real=0.7))
    linea("Ahorro real = 50 % del estimado", empresa(base, real=0.5))
    linea("Mitad de clientes (0,4/mes y 0,75/mes)", empresa(ritmo(0.4, 0.75)))
    linea("Clientes de $4 M y banco $20 M", empresa(base, ahorro=4.0, banco=20.0))
    linea("Clientes de $8,25 M y banco $30 M", empresa(base, ahorro=8.25, banco=30.0))
    linea("Nadie renueva en el año 4", empresa(base, renueva=0.0))
    linea("Impago: todos dejan de pagar en el mes 20 (peor caso)", empresa(base, impago_mes=20))

    print("\n=== 3. Otras formas de cobrar (caso base) ===")
    linea("Mensualidad fija $480 mil (aliado cobra su 80 % aparte)", empresa(base, modelo="fijo"))
    linea("Cliente compra el banco: 10 % comisión + 10 % del ahorro", empresa(base, modelo="venta"))
    linea("   ... misma venta pero con el doble de clientes (más fácil de vender?)",
          empresa(ritmo(1.5, 3.0), modelo="venta"))


if __name__ == "__main__":
    main()


def variantes():
    """Ajustes que no cambian la idea: costos más bajos, más caja durante la recuperación, clientes más grandes."""
    import evaluacion_plan as ep
    base = ritmo(0.75, 1.5)
    print("\n=== 4. Variantes para arreglar la caja (sin cambiar la idea) ===")
    original = list(ep.FIJOS)

    ep.FIJOS[:] = [6.2] * 24 + [8.34] * 36                    # sin comercial a sueldo: fundadores venden 2 años
    linea("A. Equipo flaco: fundadores venden 2 años, sin comercial", empresa(base))

    ep.FIJOS[:] = original
    ep.COMISION_BANCO = 0.0
    ep.COSTO_CONSEGUIR = 3.3 - 0.05 * 25                      # aliado paga el 5 % al firmar y cubre parte de la venta
    linea("B. Aliado paga la comisión al firmar (no al final)", empresa(base))
    ep.COMISION_BANCO, ep.COSTO_CONSEGUIR = 0.05, 3.3

    linea("C. Solo clientes grandes ($8,25 M), mismo ritmo", empresa(base, ahorro=8.25, banco=30.0))
    linea("D. Clientes grandes y la mitad de ritmo", empresa(ritmo(0.4, 0.75), ahorro=8.25, banco=30.0))

    ep.FIJOS[:] = [6.2] * 24 + [8.34] * 36
    linea("E. A + C: equipo flaco y clientes grandes, mitad de ritmo",
          empresa(ritmo(0.4, 0.75), ahorro=8.25, banco=30.0))
    linea("E'. A + C con ahorro real 70 %",
          empresa(ritmo(0.4, 0.75), ahorro=8.25, banco=30.0, real=0.7))
    linea("F. Equipo flaco, clientes $5 M, mitad de ritmo", empresa(ritmo(0.4, 0.75)))
    ep.FIJOS[:] = original


if __name__ == "__main__":
    variantes()
