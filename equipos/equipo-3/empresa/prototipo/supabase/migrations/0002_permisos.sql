-- Permisos de las tablas para la API de Supabase.
-- Los proyectos nuevos de Supabase ya no dan acceso automático a las tablas creadas por SQL.
-- RLS sigue decidiendo qué filas ve cada usuario; esto solo habilita el acceso a las tablas.

grant usage on schema public to authenticated, service_role;

-- La API del servidor (clave secreta) lee y escribe todo.
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to authenticated, service_role;

-- El navegador con sesión solo lee; las políticas RLS filtran las filas.
grant select on all tables in schema public to authenticated;

-- El banco estimado (diagnosticos.resultado) no se lee desde el navegador.
revoke select on diagnosticos from authenticated;
grant select (id, sitio_id, parametros_id, estado, veredicto, perdida_anual, ahorro_mensual_esperado,
  m_maximo, aprobado_por, aprobado_en, creado_en) on diagnosticos to authenticated;
