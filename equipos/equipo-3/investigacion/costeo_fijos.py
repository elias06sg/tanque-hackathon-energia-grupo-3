"""Costos fijos mensuales por etapa y punto de equilibrio (valores en millones de pesos).

Uso: python costeo_fijos.py
Explicado en ../empresa/costeo.md. Lo que no tiene fuente allí es supuesto.
"""

import math

from plan_consenso import costo_servir

SMMLV = 1.750905                 # salario mínimo 2026 (Decreto 0159 de 2026)
AUXILIO_TRANSPORTE = 0.25        # supuesto: confirmar el valor de 2026

# Aportes del empleador. Salud, SENA e ICBF exonerados para salarios < 10 SMMLV (art. 114-1 E.T.)
APORTES = {"pensión": 0.12, "caja de compensación": 0.04, "cesantías": 0.0833,
           "intereses de cesantías": 0.01, "prima": 0.0833, "vacaciones": 0.0417}
ARL = {"ingeniero (riesgo IV)": 0.0435, "comercial (riesgo I)": 0.00522}

OTROS_GASTOS = {                 # todos supuestos, por cotizar
    "Contador externo": 0.50,
    "Nube y software base (servidor, base de datos, dominio, correo)": 0.20,
    "Celulares e internet": 0.15,
    "Póliza de responsabilidad civil": 0.15,
    "Cámara de comercio, banco y 4x1000": 0.10,
    "Imprevistos": 0.10,
}
TRANSPORTE_VENTAS = 0.30         # solo en el piloto: los fundadores venden
COWORKING = 0.50                 # desde el equipo completo

# Lo que nos queda al mes por cliente, ya descontado el costo de atenderlo (plan_consenso.py)
MARGEN_PROMEDIO = {"$5 M": 0.70, "$8,25 M": 1.45}             # utilidad de 36 meses ÷ 36 (costeo_caja.py)
# Garantía: la devolución al cliente sale de la reserva (ya está en costo_servir). El mes que no se cobra
# NO sale de la reserva: es ingreso que deja de entrar. Supuesto: 1 falla en los 26 meses del 25 %.
FALLAS_EN_25 = 1
MESES_EN_25 = 26
COBRO_FALLA = {"$5 M": 0.8, "$8,25 M": 0.8 * 8.25 / 5}       # supuesto: cobro de reactiva en el mes de la falla


def ingreso_perdido(ahorro, cliente):
    """Ingreso promedio al mes que deja de entrar por los meses de falla que no se cobran."""
    return FALLAS_EN_25 * 0.25 * (ahorro - COBRO_FALLA[cliente]) / MESES_EN_25


MARGEN_25 = {"$5 M": 0.25 * 5.0 - costo_servir(5e6, 25e6) / 1e6 - ingreso_perdido(5.0, "$5 M"),
             "$8,25 M": 0.25 * 8.25 - costo_servir(8.25e6, 30e6) / 1e6 - ingreso_perdido(8.25, "$8,25 M")}


def costo_empleado(salario, arl, auxilio=0.0):
    """Costo mensual total de un empleado con prestaciones."""
    factor = 1 + sum(APORTES.values()) + arl
    prestaciones_auxilio = APORTES["cesantías"] + APORTES["intereses de cesantías"] + APORTES["prima"]
    return salario * factor + auxilio * (1 + prestaciones_auxilio)


def etapas():
    otros = sum(OTROS_GASTOS.values())
    ing_nomina = costo_empleado(5.0, ARL["ingeniero (riesgo IV)"])
    auxilio = AUXILIO_TRANSPORTE if 2.5 <= 2 * SMMLV else 0.0
    comercial = costo_empleado(2.5, ARL["comercial (riesgo I)"], auxilio)
    return {
        "1. Piloto": {"Otros gastos": otros, "Transporte de ventas": TRANSPORTE_VENTAS},
        "2. Ingeniero por prestación de servicios": {"Otros gastos": otros, "Ingeniero ($5 M, sin prestaciones)": 5.0},
        "3. Ingeniero en nómina": {"Otros gastos": otros, "Ingeniero ($5 M + prestaciones)": ing_nomina},
        "4. Equipo completo": {"Otros gastos": otros, "Ingeniero ($5 M + prestaciones)": ing_nomina,
                               "Comercial ($2,5 M + prestaciones y auxilio)": comercial,
                               "Coworking": COWORKING},
    }


def main():
    print("Margen en el 25 % (ya sin el mes de falla):", {k: round(v, 3) for k, v in MARGEN_25.items()})
    print("Otros gastos:", {k: v for k, v in OTROS_GASTOS.items()}, "total", round(sum(OTROS_GASTOS.values()), 2))
    print("Factor prestacional ingeniero:", round(1 + sum(APORTES.values()) + ARL["ingeniero (riesgo IV)"], 4))
    print("Factor prestacional comercial:", round(1 + sum(APORTES.values()) + ARL["comercial (riesgo I)"], 4))
    for nombre, partes in etapas().items():
        total = sum(partes.values())
        print(f"\n{nombre}: total {total:.2f}")
        for k, v in partes.items():
            print(f"   {k}: {v:.2f}")
        for cli in MARGEN_PROMEDIO:
            n_prom = math.ceil(total / MARGEN_PROMEDIO[cli])
            n_25 = math.ceil(total / MARGEN_25[cli])
            print(f"   clientes de {cli}: {n_25} en etapa del 25 % | {n_prom} con el promedio de 36 meses")


if __name__ == "__main__":
    main()
