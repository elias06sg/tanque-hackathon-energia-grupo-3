-- Esquema del prototipo. Ver docs/modelo-entidad-relacion.md.
-- Las escrituras las hace la API con la clave de servicio, después de revisar el rol del usuario.
-- RLS protege las lecturas desde el navegador (tablero en tiempo real).

-- ───────────── Compartido ─────────────

create table clientes (
  id uuid primary key default gen_random_uuid(),
  razon_social text not null,
  nit text not null unique,
  ciudad text,
  creado_en timestamptz not null default now()
);

create table perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null default '',
  rol text not null default 'cliente' check (rol in ('admin', 'ingeniero', 'cliente')),
  cliente_id uuid references clientes (id),
  creado_en timestamptz not null default now()
);

create table sitios (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references clientes (id),
  nombre text not null,
  nivel_tension int not null check (nivel_tension between 1 and 4),
  horas_operacion_mes numeric check (horas_operacion_mes > 0),
  creado_en timestamptz not null default now()
);

create table parametros (
  id uuid primary key default gen_random_uuid(),
  version int not null unique,
  activo boolean not null default false,
  datos jsonb not null, -- el objeto Parametros del motor (regla_cobro, plan, umbrales…)
  notas text,
  creado_en timestamptz not null default now()
);
create unique index parametros_un_activo on parametros (activo) where activo;

create table catalogo_bancos (
  id uuid primary key default gen_random_uuid(),
  referencia text not null,
  kvar_total numeric not null check (kvar_total > 0),
  num_pasos int not null check (num_pasos > 0),
  tipo text not null check (tipo in ('fijo', 'automatico', 'automatico_con_filtro')),
  precio_referencia numeric,
  creado_en timestamptz not null default now()
);

-- ───────────── Diagnóstico ─────────────

create table facturas (
  id uuid primary key default gen_random_uuid(),
  sitio_id uuid not null references sitios (id),
  periodo_inicio date not null,
  periodo_fin date not null,
  dias int not null,
  kwh_activa numeric not null check (kwh_activa >= 0),
  kvarh_inductiva numeric not null check (kvarh_inductiva >= 0),
  kvarh_capacitiva numeric check (kvarh_capacitiva >= 0),
  kvarh_penalizada numeric check (kvarh_penalizada >= 0),
  factor_m numeric check (factor_m >= 1),
  cargo_d numeric check (cargo_d >= 0),
  valor_reactiva numeric not null check (valor_reactiva >= 0),
  archivo_path text,
  origen text not null check (origen in ('ia', 'manual')),
  revisada boolean not null default false,
  creado_en timestamptz not null default now(),
  unique (sitio_id, periodo_inicio)
);

create table diagnosticos (
  id uuid primary key default gen_random_uuid(),
  sitio_id uuid not null references sitios (id),
  parametros_id uuid not null references parametros (id),
  estado text not null default 'borrador'
    check (estado in ('borrador', 'estimado', 'visita_solicitada', 'en_evaluacion', 'aprobado')),
  veredicto text check (veredicto in ('si', 'leve', 'no')),
  perdida_anual numeric,
  ahorro_mensual_esperado numeric,
  m_maximo numeric,
  resultado jsonb, -- salida completa del motor; incluye el banco estimado (solo ingeniero)
  aprobado_por uuid references perfiles (id),
  aprobado_en timestamptz,
  creado_en timestamptz not null default now()
);

create table visitas (
  id uuid primary key default gen_random_uuid(),
  diagnostico_id uuid not null unique references diagnosticos (id),
  estado text not null default 'solicitada' check (estado in ('solicitada', 'agendada', 'realizada')),
  horarios_preferidos text not null,
  contacto text not null,
  ingeniero_id uuid references perfiles (id),
  fecha_programada timestamptz,
  p_medida_kw numeric check (p_medida_kw > 0),
  thd_corriente numeric check (thd_corriente >= 0),
  banco_existente boolean not null default false,
  cargas jsonb,
  observaciones text,
  creado_en timestamptz not null default now()
);

create table recomendaciones (
  id uuid primary key default gen_random_uuid(),
  diagnostico_id uuid not null references diagnosticos (id),
  etapa text not null check (etapa in ('preliminar', 'final')),
  origen text not null check (origen in ('sistema', 'ingeniero')),
  kvar_calculado numeric not null,
  kvar_recomendado numeric not null,
  tipo_banco text not null check (tipo_banco in ('fijo', 'automatico', 'automatico_con_filtro')),
  num_pasos int,
  kvar_por_paso numeric,
  catalogo_banco_id uuid references catalogo_bancos (id),
  justificacion text,
  costo_banco numeric,
  costo_instalacion numeric,
  costo_total numeric,
  vigente boolean not null default true,
  creado_en timestamptz not null default now(),
  check (origen = 'sistema' or justificacion is not null),
  check (etapa = 'preliminar' or (costo_banco is not null and costo_instalacion is not null))
);
create unique index recomendacion_vigente on recomendaciones (diagnostico_id) where vigente;

create table lineas_base (
  id uuid primary key default gen_random_uuid(),
  sitio_id uuid not null references sitios (id),
  diagnostico_id uuid not null unique references diagnosticos (id),
  exceso_por_kwh numeric not null,
  kwh_prom numeric not null,
  kvarh_penalizada_prom numeric not null,
  valor_reactiva_prom numeric not null,
  cargo_d_prom numeric,
  meses_usados int not null,
  creado_en timestamptz not null default now()
);

-- ───────────── Contrato y conciliación ─────────────

create table contratos (
  id uuid primary key default gen_random_uuid(),
  sitio_id uuid not null references sitios (id),
  linea_base_id uuid not null unique references lineas_base (id),
  recomendacion_id uuid not null references recomendaciones (id),
  parametros_id uuid not null references parametros (id),
  deuda_inicial numeric not null check (deuda_inicial >= 0),
  deuda_actual numeric not null,
  credito_visita numeric not null default 0,
  credito_visita_pendiente numeric not null default 0,
  mes_pago_estimado int,
  fecha_firma date not null default current_date,
  estado text not null default 'activo' check (estado in ('activo', 'banco_pagado', 'terminado')),
  creado_en timestamptz not null default now()
);

create table liquidaciones (
  id uuid primary key default gen_random_uuid(),
  contrato_id uuid not null references contratos (id),
  factura_id uuid not null unique references facturas (id),
  mes_contrato int not null check (mes_contrato between 1 and 36),
  ahorro numeric not null,
  etapa text not null check (etapa in ('montaje', 'pago_banco', 'servicio')),
  interes numeric not null,
  pago_aliado numeric not null,
  pago_nuestro numeric not null,
  credito_aplicado numeric not null,
  cliente_se_queda numeric not null,
  deuda_despues numeric not null,
  creado_en timestamptz not null default now(),
  unique (contrato_id, mes_contrato)
);

-- ───────────── Monitoreo ─────────────

create table dispositivos (
  id uuid primary key default gen_random_uuid(),
  sitio_id uuid not null references sitios (id),
  token_hash text not null unique, -- sha256 del token; nunca el token en claro
  simulado boolean not null default true,
  activo boolean not null default true,
  creado_en timestamptz not null default now()
);

create table lecturas (
  id bigint generated always as identity primary key,
  dispositivo_id uuid not null references dispositivos (id),
  sitio_id uuid not null references sitios (id),
  ts timestamptz not null,
  p_kw numeric not null check (p_kw >= 0),
  q_ind_kvar numeric not null check (q_ind_kvar >= 0),
  q_cap_kvar numeric not null check (q_cap_kvar >= 0),
  fp numeric,
  pasos_activos int,
  unique (dispositivo_id, ts)
);
create index lecturas_sitio_ts on lecturas (sitio_id, ts desc);

create table lecturas_hora (
  sitio_id uuid not null references sitios (id),
  hora timestamptz not null,
  kwh numeric not null,
  kvarh_ind numeric not null,
  kvarh_cap numeric not null,
  kvarh_penalizada numeric not null,
  fp_promedio numeric,
  n_lecturas int not null,
  primary key (sitio_id, hora)
);

create table alertas (
  id uuid primary key default gen_random_uuid(),
  sitio_id uuid not null references sitios (id),
  tipo text not null check (tipo in ('fp_bajo', 'dias_exceso', 'capacitancia_baja', 'sobrecompensacion')),
  mensaje text not null,
  valor numeric,
  umbral numeric,
  inicio timestamptz not null default now(),
  fin timestamptz,
  estado text not null default 'activa' check (estado in ('activa', 'cerrada')),
  creado_en timestamptz not null default now()
);
create unique index alerta_activa_unica on alertas (sitio_id, tipo) where estado = 'activa';

-- ───────────── Integridad ─────────────

create function no_modificar() returns trigger language plpgsql as $$
begin
  raise exception 'La tabla % no se puede modificar', tg_table_name;
end $$;

create trigger lineas_base_inmutable before update or delete on lineas_base
  for each row execute function no_modificar();
create trigger liquidaciones_inmutable before update or delete on liquidaciones
  for each row execute function no_modificar();

create function parametros_inmutable() returns trigger language plpgsql as $$
begin
  if new.datos is distinct from old.datos or new.version is distinct from old.version then
    raise exception 'Una versión de parámetros no se edita: cree una nueva';
  end if;
  return new;
end $$;
create trigger parametros_sin_cambios before update on parametros
  for each row execute function parametros_inmutable();

-- Perfil automático al registrarse: rol cliente.
create function crear_perfil() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into perfiles (id, nombre) values (new.id, coalesce(new.raw_user_meta_data ->> 'nombre', ''));
  return new;
end $$;
create trigger al_registrarse after insert on auth.users
  for each row execute function crear_perfil();

-- ───────────── Seguridad (RLS) ─────────────

create function rol_actual() returns text language sql stable security definer set search_path = public as $$
  select rol from perfiles where id = auth.uid()
$$;
create function cliente_actual() returns uuid language sql stable security definer set search_path = public as $$
  select cliente_id from perfiles where id = auth.uid()
$$;
create function es_equipo() returns boolean language sql stable as $$
  select coalesce(rol_actual() in ('admin', 'ingeniero'), false)
$$;
create function sitio_propio(s uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from sitios where id = s and cliente_id = cliente_actual())
$$;

alter table clientes enable row level security;
alter table perfiles enable row level security;
alter table sitios enable row level security;
alter table parametros enable row level security;
alter table catalogo_bancos enable row level security;
alter table facturas enable row level security;
alter table diagnosticos enable row level security;
alter table visitas enable row level security;
alter table recomendaciones enable row level security;
alter table lineas_base enable row level security;
alter table contratos enable row level security;
alter table liquidaciones enable row level security;
alter table dispositivos enable row level security;
alter table lecturas enable row level security;
alter table lecturas_hora enable row level security;
alter table alertas enable row level security;

-- Solo lectura desde el navegador. Sin políticas de escritura: escribe la API con la clave de servicio.
create policy leer on perfiles for select using (id = auth.uid() or es_equipo());
create policy leer on clientes for select using (id = cliente_actual() or es_equipo());
create policy leer on sitios for select using (cliente_id = cliente_actual() or es_equipo());
create policy leer on parametros for select using (auth.uid() is not null);
create policy leer on catalogo_bancos for select using (auth.uid() is not null);
create policy leer on facturas for select using (sitio_propio(sitio_id) or es_equipo());
create policy leer on diagnosticos for select using (sitio_propio(sitio_id) or es_equipo());
create policy leer on visitas for select using (
  es_equipo() or exists (select 1 from diagnosticos d where d.id = diagnostico_id and sitio_propio(d.sitio_id)));
create policy leer on recomendaciones for select using (
  es_equipo() or (etapa = 'final' and exists (
    select 1 from diagnosticos d where d.id = diagnostico_id and sitio_propio(d.sitio_id))));
create policy leer on lineas_base for select using (sitio_propio(sitio_id) or es_equipo());
create policy leer on contratos for select using (sitio_propio(sitio_id) or es_equipo());
create policy leer on liquidaciones for select using (
  es_equipo() or exists (select 1 from contratos c where c.id = contrato_id and sitio_propio(c.sitio_id)));
create policy leer on dispositivos for select using (es_equipo());
create policy leer on lecturas for select using (sitio_propio(sitio_id) or es_equipo());
create policy leer on lecturas_hora for select using (sitio_propio(sitio_id) or es_equipo());
create policy leer on alertas for select using (sitio_propio(sitio_id) or es_equipo());

-- El banco estimado va en diagnosticos.resultado: el navegador no puede leer esa columna.
revoke select on diagnosticos from anon, authenticated;
grant select (id, sitio_id, parametros_id, estado, veredicto, perdida_anual, ahorro_mensual_esperado,
  m_maximo, aprobado_por, aprobado_en, creado_en) on diagnosticos to authenticated;

-- Tiempo real para el tablero.
alter publication supabase_realtime add table lecturas, alertas;

-- Bucket privado para las facturas.
insert into storage.buckets (id, name, public) values ('facturas', 'facturas', false)
  on conflict (id) do nothing;
