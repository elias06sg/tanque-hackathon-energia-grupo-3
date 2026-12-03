import { Campo } from './Formulario';

export function CamposSitio() {
  return (
    <fieldset>
      <legend>Planta o sede</legend>
      <Campo etiqueta="Nombre del sitio" name="sitio_nombre" required placeholder="Planta Yumbo" />
      <label>
        <span>Nivel de tensión</span>
        <select name="nivel_tension" required defaultValue="2">
          <option value="1">Nivel 1 (menos de 1 kV)</option>
          <option value="2">Nivel 2 (1 a 30 kV)</option>
          <option value="3">Nivel 3 (30 a 57,5 kV)</option>
          <option value="4">Nivel 4 (57,5 kV o más)</option>
        </select>
      </label>
      <Campo
        etiqueta="Horas de operación al mes"
        name="horas_operacion_mes"
        type="number"
        step="any"
        min="1"
        max="744"
        ayuda="Opcional. Ej.: 2 turnos de lunes a sábado ≈ 416 h"
      />
    </fieldset>
  );
}

export function CamposFactura() {
  return (
    <fieldset>
      <legend>Factura</legend>
      <Campo etiqueta="Inicio del periodo" name="periodo_inicio" type="date" required />
      <Campo etiqueta="Fin del periodo" name="periodo_fin" type="date" required />
      <Campo etiqueta="Días facturados" name="dias" type="number" min="1" ayuda="Si lo deja vacío, se calcula con las fechas" />
      <Campo etiqueta="Energía activa (kWh)" name="kwh_activa" type="number" step="any" min="0" required />
      <Campo etiqueta="Reactiva inductiva (kVArh)" name="kvarh_inductiva" type="number" step="any" min="0" required />
      <Campo etiqueta="Reactiva capacitiva (kVArh)" name="kvarh_capacitiva" type="number" step="any" min="0" />
      <Campo etiqueta="Reactiva penalizada (kVArh)" name="kvarh_penalizada" type="number" step="any" min="0" ayuda="Si la factura la trae" />
      <Campo etiqueta="Factor M" name="factor_m" type="number" step="1" min="1" max="12" ayuda="Si la factura lo trae" />
      <Campo etiqueta="Cargo D ($/kWh)" name="cargo_d" type="number" step="any" min="0" ayuda="Cargo por uso de la red de distribución" />
      <Campo etiqueta="Valor cobrado por reactiva ($)" name="valor_reactiva" type="number" step="any" min="0" required />
    </fieldset>
  );
}
