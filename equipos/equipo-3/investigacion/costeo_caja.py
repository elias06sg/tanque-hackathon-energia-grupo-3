"""Margen, utilidad y caja: un cliente mes a mes y la empresa con clientes creciendo (millones de pesos).

Uso: python costeo_caja.py
Explicado en ../empresa/costeo.md, sección «Margen, utilidad y caja». Lo que no tiene fuente allí es supuesto.
"""

from dataclasses import dataclass, replace

from plan_consenso import costo_servir

MESES = 36                 # contrato desde la firma
INICIO_AHORRO = 3          # mes 1 firma, mes 2 instalación
INGENIERO = 1.5            # ingeniero por proyecto, al firmar (supuesto)
MEDIDOR = 2.5              # medidor + 4G + instalación, al firmar
VISITA_EN_BANCO = 0.5      # visita técnica que se suma a la deuda con el aliado (plan_consenso.py)
COMISION = 0.05            # comisión del aliado sobre el banco, al terminar de pagarse
ICA = 0.01                 # supuesto: ICA de Cali ~10 por mil sobre ingresos; confirmar con contador
RENTA = 0.35               # impuesto de renta
ARRANQUE = 2.0             # constitución y marca (costeo.md)
FONDO_GARANTIA = 2.0       # fondo inicial de garantía (costeo.md)
FIJOS_ETAPA = [(0, 1.5), (8, 6.2), (10, 8.31), (15, 12.56)]  # (clientes de $5 M en el 25 %, fijo al mes)


@dataclass(frozen=True)
class Cliente:
    ahorro: float = 5.0
    banco: float = 15.0               # 150 kVAr: Tablesa $15,0 M a 220 V (cotizaciones.md)
    tasa: float = 0.013
    meses_falla: tuple = (24,)        # supuesto: 1 falla en la etapa del 25 %
    sale_en: int | None = None        # mes en que se retira
    paga_multa: bool = True
    iva_incluido: bool = False        # True si el 25 % ya trae el IVA adentro
    recaudo: float = 0.0              # costo mensual de la cuenta de recaudo por cliente
    medidor_en_banco: bool = False    # el medidor lo financia el aliado dentro del banco
    ingenieria_en_banco: bool = False  # el ingeniero (medir, diseñar, revisar) se suma al banco; el aliado lo paga al instalar
    comision_10_al_instalar: bool = False  # lo que pedimos al aliado: 10 % al instalar, en vez de 5 % al final


def deuda_inicial(c: Cliente) -> float:
    """Lo que el cliente le debe al aliado al instalar, y paga con 72 de los 80 puntos."""
    ingenieria = INGENIERO if c.ingenieria_en_banco else VISITA_EN_BANCO
    return c.banco + ingenieria + (MEDIDOR if c.medidor_en_banco else 0.0)


def ingresos(c: Cliente) -> tuple[list[float], int | None]:
    """Lo que nos entra cada mes (sin IVA) y el mes en que se paga el banco."""
    deuda = deuda_inicial(c)
    por_mes, pagado = [], None
    for mes in range(1, MESES + 1):
        ingreso = 0.0
        if c.sale_en and mes > c.sale_en:
            if mes == c.sale_en + 1 and c.paga_multa:
                ingreso = 0.7 * 0.25 * c.ahorro * (MESES - c.sale_en)
            por_mes.append(ingreso)
            continue
        if mes == INICIO_AHORRO - 1:
            ingreso += (0.10 * c.banco if c.comision_10_al_instalar else 0.0)
            ingreso += (INGENIERO if c.ingenieria_en_banco else 0.0)   # el aliado nos paga la ingeniería
        if deuda > 0:
            deuda *= 1 + c.tasa
        if mes >= INICIO_AHORRO:
            if deuda > 0:
                deuda -= 0.72 * c.ahorro
                ingreso += 0.08 * c.ahorro
                if deuda <= 0:
                    ingreso += -deuda + (0.0 if c.comision_10_al_instalar else COMISION * c.banco)
                    pagado, deuda = mes, 0.0
            elif mes not in c.meses_falla:
                ingreso += 0.25 * c.ahorro
        por_mes.append(ingreso / 1.19 if c.iva_incluido else ingreso)
    return por_mes, pagado


def flujo(c: Cliente, ingeniero_fijo: bool = False) -> tuple[list[float], int | None]:
    """Caja neta de un cliente por mes (ingreso − costo − ICA) y el mes en que se paga el banco."""
    servir = costo_servir(c.ahorro * 1e6, c.banco * 1e6) / 1e6 - MEDIDOR / 36 + c.recaudo
    al_firmar = (0.0 if c.medidor_en_banco else MEDIDOR) + (0.0 if ingeniero_fijo else INGENIERO)
    entra, pagado = ingresos(c)
    netos = []
    for mes, ingreso in enumerate(entra, 1):
        activo = not (c.sale_en and mes > c.sale_en)
        costo = (servir if activo else 0.0) + (al_firmar if mes == 1 else 0.0)
        netos.append(ingreso - costo - ICA * ingreso)
    return netos, pagado


def resumen_cliente(c: Cliente) -> dict:
    netos, pagado = flujo(c)
    caja, peor, recupera = 0.0, 0.0, None
    for mes, v in enumerate(netos, 1):
        caja += v
        peor = min(peor, caja)
        if recupera is None and mes > 1 and caja >= 0:
            recupera = mes
    return {"utilidad": sum(netos), "banco_pagado": pagado, "caja_minima": peor, "recupera": recupera,
            "al_mes_25": next((v for m, v in enumerate(netos, 1) if pagado and m > pagado + 1
                               and m not in c.meses_falla), 0.0)}


def fijo_del_mes(en_25: int, contratar: bool) -> tuple[float, bool]:
    """Costo fijo según los clientes que ya están en el 25 % y si el ingeniero es fijo."""
    fijo = FIJOS_ETAPA[0][1]
    if contratar:
        for minimo, valor in FIJOS_ETAPA:
            if en_25 >= minimo:
                fijo = valor
    return fijo, fijo > FIJOS_ETAPA[0][1]


def empresa(firmas: list[int], c: Cliente = Cliente(), contratar: bool = True) -> dict:
    """Caja de la empresa mes a mes. firmas[i] = clientes nuevos en el mes i+1."""
    con_ing, _ = flujo(c)
    sin_ing, _ = flujo(c, ingeniero_fijo=True)
    meses = len(firmas)
    netos = []
    for mes in range(1, meses + 1):
        en_25 = sum(firmas[s - 1] for s in range(1, mes + 1) if mes - s + 1 >= 11)
        fijo, ing_fijo = fijo_del_mes(en_25, contratar)
        base = sin_ing if ing_fijo else con_ing
        total = sum(firmas[s - 1] * base[mes - s] for s in range(1, mes + 1) if mes - s < MESES)
        netos.append(total - fijo - (ARRANQUE + FONDO_GARANTIA if mes == 1 else 0.0))
    caja, peor, mes_peor = 0.0, 0.0, 0
    for mes, v in enumerate(netos, 1):
        caja += v
        if caja < peor:
            peor, mes_peor = caja, mes
    años = [sum(netos[a * 12:(a + 1) * 12]) for a in range(meses // 12)]
    positivo = next((m for m in range(1, meses + 1) if all(v > 0 for v in netos[m - 1:])), None)
    return {"años": años, "caja_minima": peor, "mes_caja_minima": mes_peor, "positivo_desde": positivo,
            "clientes": sum(firmas), "mes_final": netos[-1]}


HOY = Cliente()                      # pagamos medidor e ingeniero; el aliado paga el 5 % al final
PLAN = Cliente(medidor_en_banco=True, ingenieria_en_banco=True)  # el 80 % paga banco, medidor e ingeniero

ESCENARIOS_CLIENTE = {
    "Plan: $5 M de ahorro, banco de $15 M, 1 falla": PLAN,
    "Plan, cliente grande: $8,25 M, banco de $30 M": replace(PLAN, ahorro=8.25, banco=30.0),
    "3 fallas en vez de 1": replace(PLAN, meses_falla=(15, 24, 33)),
    "Banco 40 % más caro ($21 M en vez de $15 M)": replace(PLAN, banco=21.0),
    "Cuenta de recaudo a $100.000 al mes": replace(PLAN, recaudo=0.1),
    "El 25 % ya incluye el IVA": replace(PLAN, iva_incluido=True),
    "Ahorro real 30 % menor ($3,5 M)": replace(PLAN, ahorro=3.5),
    "Se va en el mes 18 y paga la multa": replace(PLAN, sale_en=18),
    "Se va en el mes 18 y no paga la multa": replace(PLAN, sale_en=18, paga_multa=False),
    "Todo lo malo junto (banco $21 M, ahorro $3,5 M, 3 fallas)": replace(PLAN, banco=21.0, ahorro=3.5,
                                                                        meses_falla=(15, 24, 33)),
    "Si el aliado no acepta: pagamos medidor e ingeniero": HOY,
    "Si el aliado no acepta, cliente grande": replace(HOY, ahorro=8.25, banco=30.0),
    "Plan y además comisión del 10 % al instalar": replace(PLAN, comision_10_al_instalar=True),
}

RITMOS = {
    "Piloto: 5 clientes (1 al mes) y nada más": [1] * 5 + [0] * 31,
    "1 cliente cada 2 meses": [1 if m % 2 == 1 else 0 for m in range(1, 37)],
    "1 cliente al mes": [1] * 36,
    "1 al mes el año 1 y 2 al mes después": [1] * 12 + [2] * 24,
}


def main() -> None:
    print("== Un cliente, 36 meses ==")
    for nombre, c in ESCENARIOS_CLIENTE.items():
        r = resumen_cliente(c)
        ing = sum(ingresos(c)[0])
        print(f"{nombre:58s} deuda {deuda_inicial(c):4.1f} | entra {ing:5.1f} | utilidad {r['utilidad']:5.1f} | margen "
              f"{100 * r['utilidad'] / ing:3.0f} % | banco pagado mes {r['banco_pagado']} | "
              f"caja mínima {r['caja_minima']:5.1f} | recupera mes {r['recupera']} | al mes en 25 % {r['al_mes_25']:.2f}")

    for nombre, c in (("plan", PLAN), ("hoy", HOY)):
        print(f"\n== Caja mes a mes de un cliente de $5 M ({nombre}) ==")
        caja = 0.0
        for mes, v in enumerate(flujo(c)[0], 1):
            caja += v
            print(f"mes {mes:2d}: neto {v:5.2f} | acumulado {caja:6.1f}")

    for nombre_c, c in (("plan", PLAN), ("hoy", HOY)):
        print(f"\n== Empresa, clientes de $5 M ({nombre_c}) ==")
        for nombre, firmas in RITMOS.items():
            e = empresa(firmas, c)
            a = e["años"]
            neto3 = a[2] - max(0.0, a[2]) * RENTA
            print(f"{nombre:50s} clientes {e['clientes']:2d} | año 1 {a[0]:6.1f} año 2 {a[1]:6.1f} año 3 {a[2]:6.1f} "
                  f"| año 3 tras renta {neto3:6.1f} | caja mínima {e['caja_minima']:6.1f} (mes {e['mes_caja_minima']}) "
                  f"| gana cada mes desde {e['positivo_desde']} | mes 36 {e['mes_final']:5.1f}")

    print("\n== Piloto de 5 clientes (1 al mes) ==")
    for ahorro, banco in ((8.25, 30.0), (5.0, 15.0), (8.25 * 0.7, 30.0)):
        for nombre_c, c in (("hoy", HOY), ("plan", PLAN), ("plan + 10 %", replace(PLAN, comision_10_al_instalar=True))):
            e = empresa(RITMOS["Piloto: 5 clientes (1 al mes) y nada más"], replace(c, ahorro=ahorro, banco=banco))
            print(f"ahorro {ahorro:.2f} | {nombre_c:12s}: caja mínima {e['caja_minima']:6.1f} (mes {e['mes_caja_minima']}), "
                  f"gana cada mes desde {e['positivo_desde']}, años {[round(x, 1) for x in e['años']]}")


if __name__ == "__main__":
    main()
