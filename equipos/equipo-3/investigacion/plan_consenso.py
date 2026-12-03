"""Plan de consenso de energía reactiva (valores en pesos).

Uso: python plan_consenso.py
Explicado en plan-consenso.md. Todo lo que no tiene fuente allí es supuesto.
"""

HORIZONTE = 36          # meses desde la firma
INICIO_AHORRO = 3       # mes 1 diagnóstico y firma, mes 2 instalación
VISITA = 0.5e6          # visita del ingeniero, se suma a la deuda (supuesto)
COMISION = 0.05         # 5 % del banco, pagado por el aliado (2 % entrega + 3 % al pagar)
FIJOS = {"Año 1 (fundadores sin sueldo)": 6.2e6,
         "Ingeniero en nómina": 8.34e6,
         "Equipo completo": 12.6e6}


def costo_servir(ahorro, banco):
    """Costo mensual de atender un cliente (agente de finanzas, ronda 2)."""
    medidor = 2.5e6 / 36          # medidor + 4G + instalación, en 36 meses
    datos_nube = 20e3 + 15e3
    soporte = 72e3                # 2 h/mes de ingeniero
    visitas = 600e3 / 12          # 2 mantenimientos al año (Fluke)
    repuestos = 0.02 * banco / 12
    garantia = 0.015 * ahorro
    return medidor + datos_nube + soporte + visitas + repuestos + garantia


def simular(ahorro, banco, tasa, al_aliado=0.72, al_negocio=0.08, despues=0.25):
    """Devuelve (neto del negocio en 36 meses, mes en que se paga el banco, neto del cliente)."""
    deuda, neto, pagado_en, cliente = banco + VISITA, 0.0, None, 0.0
    servir = costo_servir(ahorro, banco)
    for mes in range(1, HORIZONTE + 1):
        if deuda > 0:
            deuda *= 1 + tasa
        if mes < INICIO_AHORRO:
            neto -= servir
            continue
        if deuda > 0:
            deuda -= ahorro * al_aliado
            neto += ahorro * al_negocio
            cliente += ahorro * (1 - al_aliado - al_negocio)
            if deuda <= 0:
                neto += -deuda + COMISION * banco   # sobrante y comisión
                pagado_en, deuda = mes, 0.0
        else:
            neto += ahorro * despues
            cliente += ahorro * (1 - despues)
        neto -= servir
    return neto, pagado_en, cliente


def main():
    print("Consenso: 80 % (72 aliado + 8 negocio) hasta pagar, luego 25 %; tasa 1,4 % (1,3 % si ahorro >= $5 M)")
    print("Cliente (ahorro, banco) | banco pagado | cliente 36m | si compra solo | negocio/mes | clientes para equilibrio")
    for ahorro, banco in [(4e6, 20e6), (5e6, 25e6), (8.25e6, 30e6)]:
        tasa = 0.013 if ahorro >= 5e6 else 0.014
        neto, mes, cli = simular(ahorro, banco, tasa)
        solo = ahorro * (HORIZONTE - INICIO_AHORRO + 1) - banco
        al_mes = neto / HORIZONTE
        eq = " / ".join(f"{f / al_mes:.0f}" for f in FIJOS.values())
        print(f"${ahorro/1e6:.2f} M, ${banco/1e6:.0f} M | mes {mes} | ${cli/1e6:.0f} M | ${solo/1e6:.0f} M "
              f"| ${al_mes/1e3:.0f} mil | {eq}")


if __name__ == "__main__":
    main()
