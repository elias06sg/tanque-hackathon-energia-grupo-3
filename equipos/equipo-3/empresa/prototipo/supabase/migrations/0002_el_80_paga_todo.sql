-- El 80 % del ahorro paga toda la instalación: banco, instalación, medidor e ingeniero (la visita).
-- El aliado los paga al instalar y los cobra con 72 de los 80 puntos. Ya no hay crédito de la visita.
-- Ver idea.md (sección 3), empresa/costeo.md y docs/motor-de-calculo.md (E-01).

-- 1. Parámetros: el plan suma el costo del medidor con 4G e instalación, que va en la deuda con el aliado.
--    Una versión de parámetros no se edita (cada contrato conserva la suya): se crea la siguiente y queda activa.
--    En una base nueva todavía no hay parámetros y este paso no hace nada: seed.sql ya trae costoMedidor.
do $$
declare
  v parametros%rowtype;
begin
  select * into v from parametros where activo;
  if found and not (v.datos -> 'plan' ? 'costoMedidor') then
    update parametros set activo = false where id = v.id;
    insert into parametros (version, activo, datos, notas) values (
      v.version + 1,
      true,
      jsonb_set(jsonb_set(v.datos, '{plan,costoMedidor}', '2500000'::jsonb), '{version}', to_jsonb(v.version + 1)),
      'Igual a la versión ' || v.version || ', más el costo del medidor ($2,5 M): el 80 % paga banco, instalación, medidor e ingeniero (idea.md).'
    );
  end if;
end $$;

-- 2. El crédito de la visita desaparece: la visita va en la deuda con el aliado.
alter table contratos drop column if exists credito_visita;
alter table contratos drop column if exists credito_visita_pendiente;
alter table liquidaciones drop column if exists credito_aplicado;
