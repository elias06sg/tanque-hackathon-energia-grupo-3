-- El 80 % del ahorro paga toda la instalación: banco, instalación, medidor e ingeniero (la visita).
-- El aliado los paga al instalar y los cobra con 72 de los 80 puntos. Ya no hay crédito de la visita.
-- Ver empresa/costeo.md y docs/motor-de-calculo.md (E-01).

-- Parámetros: costo del medidor con 4G e instalación, que va en la deuda con el aliado.
update parametros
set datos = jsonb_set(datos, '{plan,costoMedidor}', '2500000'::jsonb, true)
where not (datos -> 'plan' ? 'costoMedidor');

-- El crédito de la visita desaparece: la visita va en la deuda con el aliado.
alter table contratos drop column if exists credito_visita;
alter table contratos drop column if exists credito_visita_pendiente;
alter table liquidaciones drop column if exists credito_aplicado;
