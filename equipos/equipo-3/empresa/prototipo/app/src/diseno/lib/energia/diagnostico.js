// Generado desde el prototipo del Equipo 3 (TypeScript → JavaScript). No editar la lógica sin revisar con el líder técnico.
// Grupo C: diagnóstico con las 12 facturas.
import { bancoRequerido, factorPotencia, potenciaOperacion } from './electrica';
import { cobroReactiva, factorMyCargoD, penalizacionFactura } from './cobro';
import { falla, ok, } from './tipos';
/** C-01. Resumen de un mes. */
export function resumenMensual(f, horasOperacionMes, regla) {
    if (f.kwh < 0 || f.kvarhInd < 0 || (f.kvarhCap ?? 0) < 0 || f.valorReactiva < 0)
        return falla(`Factura ${f.periodoInicio}: hay valores negativos`);
    const avisos = [];
    const fpR = factorPotencia(f.kwh, f.kvarhInd, f.kvarhCap ?? 0);
    const pOp = potenciaOperacion(f.kwh, horasOperacionMes, f.dias);
    if (!pOp.ok)
        return falla(`Factura ${f.periodoInicio}: ${pOp.error}`);
    avisos.push(...pOp.avisos);
    const pen = penalizacionFactura(f, regla);
    if (!pen.ok)
        return falla(`Factura ${f.periodoInicio}: ${pen.error}`);
    avisos.push(...pen.avisos);
    const md = factorMyCargoD(f, pen.valor);
    if (!md.ok)
        return falla(`Factura ${f.periodoInicio}: ${md.error}`);
    avisos.push(...md.avisos);
    const { m, d } = md.valor;
    return ok({
        periodoInicio: f.periodoInicio,
        kwh: f.kwh,
        kvarhInd: f.kvarhInd,
        kvarhCap: f.kvarhCap ?? 0,
        fp: fpR.ok ? fpR.valor.fp : null,
        caracter: fpR.ok ? fpR.valor.caracter : null,
        pOpKw: pOp.valor,
        kvarhPenalizada: pen.valor,
        m,
        d,
        cobro: d == null ? 0 : cobroReactiva(pen.valor, m, d),
        valorReactiva: f.valorReactiva,
        avisos,
    });
}
/** C-02. Validación del conjunto de facturas. No detiene el cálculo. */
export function validarFacturas(facturas) {
    const problemas = [];
    const meses = facturas.map((f) => {
        const [a, m] = f.periodoInicio.split('-').map(Number);
        return a * 12 + (m - 1);
    });
    const unicos = new Set(meses);
    if (unicos.size !== meses.length)
        problemas.push('Hay meses repetidos');
    const orden = [...unicos].sort((x, y) => x - y);
    for (let i = 1; i < orden.length; i++)
        if (orden[i] - orden[i - 1] !== 1)
            problemas.push('Los meses no son consecutivos');
    if (unicos.size !== 12)
        problemas.push(`Hay ${unicos.size} meses; se necesitan 12`);
    for (const f of facturas) {
        if (f.dias < 25 || f.dias > 35)
            problemas.push(`Factura ${f.periodoInicio}: el periodo tiene ${f.dias} días (se espera de 25 a 35)`);
        if (f.kwh < 0 || f.kvarhInd < 0 || f.valorReactiva < 0)
            problemas.push(`Factura ${f.periodoInicio}: hay valores negativos`);
    }
    return { completo: problemas.length === 0, problemas: [...new Set(problemas)] };
}
/** C-08. Línea base: exceso de reactiva por kWh y promedios. */
export function lineaBase(meses) {
    if (meses.length === 0)
        return falla('No hay meses para calcular la línea base');
    const suma = (k) => meses.reduce((s, x) => s + k(x), 0);
    const kwh = suma((x) => x.kwh);
    if (kwh <= 0)
        return falla('La energía activa total es cero');
    const conD = meses.filter((x) => x.d != null);
    return ok({
        excesoPorKwh: suma((x) => x.kvarhPenalizada) / kwh,
        kwhProm: kwh / meses.length,
        kvarhPenalizadaProm: suma((x) => x.kvarhPenalizada) / meses.length,
        valorReactivaProm: suma((x) => x.valorReactiva) / meses.length,
        cargoDProm: conD.length ? conD.reduce((s, x) => s + x.d, 0) / conD.length : null,
        mesesUsados: meses.length,
    });
}
/** C-06. Ahorro mensual esperado después del banco, con M = 1. */
export function ahorroMensualEsperado(lb) {
    if (lb.cargoDProm == null)
        return 0;
    return lb.excesoPorKwh * lb.kwhProm * lb.cargoDProm;
}
const pesos = (v) => '$' + Math.round(v).toLocaleString('es-CO');
/** C-07. Veredicto para el cliente. */
export function veredicto(meses, ahorroMensual, ahorroMinimo, lb) {
    const perdidaAnual = meses.reduce((s, x) => s + x.valorReactiva, 0);
    const hayCobro = meses.some((x) => x.kvarhPenalizada > 0 || x.valorReactiva > 0);
    const mMaximo = meses.reduce((s, x) => Math.max(s, x.m), 1);
    const costoMesConFalla = lb.kvarhPenalizadaProm * mMaximo * (lb.cargoDProm ?? 0);
    let v;
    let frase;
    if (!hayCobro) {
        v = 'no';
        frase =
            'Sus facturas no muestran cobro por energía reactiva. Por ahora no necesita un banco de condensadores.';
    }
    else if (ahorroMensual >= ahorroMinimo) {
        v = 'si';
        frase = `En el último año usted pagó ${pesos(perdidaAnual)} por energía reactiva, un cobro que se puede eliminar. Con un banco de condensadores ahorraría unos ${pesos(ahorroMensual)} al mes, sin invertir: el banco se paga con el mismo ahorro.`;
    }
    else {
        v = 'leve';
        frase = `En el último año usted pagó ${pesos(perdidaAnual)} por energía reactiva. Se puede corregir, pero el ahorro (unos ${pesos(ahorroMensual)} al mes) no alcanza para el plan sin inversión.`;
    }
    return { veredicto: v, perdidaAnual, ahorroMensual, mMaximo, costoMesConFalla, frase };
}
/** C-05. Tipo de banco sugerido. La decisión es del ingeniero. */
export function tipoBanco(meses, params, thdCorriente) {
    if (thdCorriente != null && thdCorriente > params.umbralThd)
        return {
            tipo: 'automatico_con_filtro',
            razon: `La distorsión armónica medida (${thdCorriente} %) supera el umbral (${params.umbralThd} %)`,
        };
    const kwh = meses.map((x) => x.kwh);
    const prom = kwh.reduce((s, x) => s + x, 0) / (kwh.length || 1);
    const variacion = prom > 0 ? (Math.max(...kwh) - Math.min(...kwh)) / prom : 0;
    if (variacion > params.variacionCargaAutomatico)
        return {
            tipo: 'automatico',
            razon: `La carga varía ${(variacion * 100).toFixed(0)} % entre meses`,
        };
    if (meses.some((x) => x.kvarhCap > 0))
        return { tipo: 'automatico', razon: 'Las facturas muestran reactiva capacitiva (sobrecompensación)' };
    return { tipo: 'fijo', razon: 'La carga es estable y no hay reactiva capacitiva' };
}
/** C-04. Banco del catálogo: el menor del tipo sugerido que alcanza. */
export function seleccionarBanco(qcConMargen, tipo, catalogo) {
    if (qcConMargen <= 0)
        return ok(null, ['No se requiere banco']);
    const avisos = [];
    let opciones = catalogo.filter((b) => b.tipo === tipo);
    if (opciones.length === 0) {
        opciones = catalogo;
        avisos.push(`El catálogo no tiene bancos de tipo ${tipo}; se buscó en todos`);
    }
    if (opciones.length === 0)
        return falla('El catálogo está vacío');
    const orden = [...opciones].sort((a, b) => a.kvarTotal - b.kvarTotal);
    const elegido = orden.find((b) => b.kvarTotal >= qcConMargen);
    if (elegido)
        return ok(elegido, avisos);
    return ok(orden[orden.length - 1], [...avisos, 'Requiere banco a medida o varios bancos']);
}
/** C-03. Dimensionamiento del banco. Con datos de campo usa la potencia medida. */
export function dimensionarBanco(meses, params, catalogo, campo) {
    const avisos = [];
    const qcPorMes = [];
    for (const x of meses) {
        if (x.fp == null || x.caracter !== 'inductivo') {
            qcPorMes.push(0);
            continue;
        }
        const p = campo?.pMedidaKw ?? x.pOpKw;
        const qc = bancoRequerido(p, x.fp, params.fpObjetivo);
        if (!qc.ok)
            return qc;
        qcPorMes.push(qc.valor);
    }
    const orden = [...qcPorMes].sort((a, b) => a - b);
    const idx = Math.min(orden.length - 1, Math.max(0, Math.ceil((params.percentilDiseno / 100) * orden.length) - 1));
    const qcDiseno = orden[idx] ?? 0;
    const qcConMargen = qcDiseno * (1 + params.margenDiseno);
    const { tipo, razon } = tipoBanco(meses, params, campo?.thdCorriente);
    const banco = seleccionarBanco(qcConMargen, tipo, catalogo);
    if (!banco.ok)
        return banco;
    avisos.push(...banco.avisos);
    return ok({ qcPorMes, qcDiseno, qcConMargen, tipo, razonTipo: razon, banco: banco.valor }, avisos);
}
/** Diagnóstico completo con las facturas (y los datos de campo, si ya hubo visita). */
export function diagnosticar(facturas, horasOperacionMes, params, catalogo, campo) {
    const avisos = [];
    const ordenadas = [...facturas].sort((a, b) => a.periodoInicio.localeCompare(b.periodoInicio));
    const meses = [];
    for (const f of ordenadas) {
        const r = resumenMensual(f, horasOperacionMes, params.reglaCobro);
        if (!r.ok)
            return falla(r.error);
        meses.push(r.valor);
        avisos.push(...r.avisos);
    }
    const validacion = validarFacturas(ordenadas);
    const lb = lineaBase(meses);
    if (!lb.ok)
        return falla(lb.error);
    const ahorro = ahorroMensualEsperado(lb.valor);
    if (lb.valor.cargoDProm == null && meses.some((x) => x.kvarhPenalizada > 0))
        avisos.push('No se pudo determinar el cargo D: el ahorro esperado queda en 0');
    const ver = veredicto(meses, ahorro, params.plan.ahorroMensualMinimo, lb.valor);
    const banco = dimensionarBanco(meses, params, catalogo, campo);
    if (!banco.ok)
        return falla(banco.error);
    avisos.push(...banco.avisos);
    return ok({ meses, validacion, lineaBase: lb.valor, ...ver, banco: banco.valor }, [...new Set(avisos)]);
}
