-- Datos semilla: parámetros versión 1 y catálogo de ejemplo.
-- Deben coincidir con app/src/lib/energia/parametros-ejemplo.ts.

insert into parametros (version, activo, datos, notas) values (1, true, '{
  "version": 1,
  "reglaCobro": { "periodo": "hora", "umbralInductiva": 0.5, "cobraCapacitiva": true, "diasParaM": 10 },
  "fpObjetivo": 0.95,
  "margenDiseno": 0.05,
  "percentilDiseno": 100,
  "umbralThd": 8,
  "variacionCargaAutomatico": 0.3,
  "umbralesAlerta": { "ventanaMin": 10, "diasExceso": 3, "capacitanciaMin": 0.9, "metaCumplimiento": 0.98, "huecoMaxMin": 5, "diasProyeccion": 7 },
  "plan": { "mesInicioAhorro": 3, "pctPagoBanco": 0.8, "pctAliado": 0.72, "pctServicio": 0.25, "plazoMeses": 36,
            "tasaMensual": 0.013, "costoVisita": 1500000, "costoMedidor": 2500000, "factorPrudencia": 0.8, "maxBancoSobreAhorro": 6, "ahorroMensualMinimo": 5000000 }
}'::jsonb, 'Regla: CREG 015 de 2018. Plan: idea.md. FP objetivo, margen, THD y umbrales: supuestos del ingeniero.');

insert into catalogo_bancos (referencia, kvar_total, num_pasos, tipo)
select r.referencia, r.kvar, r.pasos, r.tipo
from (values (50), (75), (100), (125), (150), (200), (250), (300)) as k (kvar)
cross join lateral (values
  ('Automático ' || k.kvar || ' kVAr', k.kvar, k.kvar / 25, 'automatico'),
  ('Automático con filtro ' || k.kvar || ' kVAr', k.kvar, k.kvar / 25, 'automatico_con_filtro'),
  ('Fijo ' || k.kvar || ' kVAr', k.kvar, 1, 'fijo')
) as r (referencia, kvar, pasos, tipo);
