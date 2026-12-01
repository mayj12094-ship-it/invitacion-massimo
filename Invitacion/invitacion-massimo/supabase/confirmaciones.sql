-- ============================================================
-- Base de datos de confirmaciones · Invitación de Massimo
-- Pega todo este archivo en Supabase → SQL Editor → Run.
-- ============================================================

-- 1) Tabla donde se guarda cada respuesta
create table if not exists public.confirmaciones (
  id         bigint generated always as identity primary key,
  nombre     text        not null check (char_length(btrim(nombre)) between 2 and 80),
  asistira   boolean     not null,
  creado_en  timestamptz not null default now()
);

-- 2) Seguridad: nadie puede leer ni escribir con las claves públicas.
--    Solo la función de Vercel (con la clave secreta) inserta registros.
alter table public.confirmaciones enable row level security;
revoke all on table public.confirmaciones from anon, authenticated;

-- 3) Vista para consultar: nombre, respuesta y fecha/hora de Lima
create or replace view public.confirmaciones_lima
with (security_invoker = on) as
select
  id,
  nombre as "Nombre",
  case when asistira then 'Sí asistirá' else 'No podrá asistir' end as "Respuesta",
  replace(replace(
    to_char(creado_en at time zone 'America/Lima', 'DD/MM/YYYY HH12:MI AM'),
    'AM', 'a. m.'), 'PM', 'p. m.') as "Fecha y hora (Lima)"
from public.confirmaciones
order by creado_en desc;
revoke all on public.confirmaciones_lima from anon, authenticated;

-- 4) Resumen rápido de respuestas
create or replace view public.confirmaciones_resumen
with (security_invoker = on) as
select
  count(*) filter (where asistira)     as "Asistirán",
  count(*) filter (where not asistira) as "No podrán asistir",
  count(*)                             as "Total de respuestas"
from public.confirmaciones;
revoke all on public.confirmaciones_resumen from anon, authenticated;
