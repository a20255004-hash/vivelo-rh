-- Esquema de la base de datos de VÍVELO RH (Supabase).
-- Para recrear el proyecto: pégalo en el editor SQL de Supabase y cambia el correo de administración al final.
-- Después: Authentication → Providers → Google (ID de cliente y secreto) y Authentication → URL Configuration
-- (Site URL = https://a20255004-hash.github.io/vivelo-rh/).

create table public.admins (email text primary key);
alter table public.admins enable row level security;

create or replace function public.es_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))) $$;
revoke all on function public.es_admin() from public;
grant execute on function public.es_admin() to anon, authenticated;

create table public.perfiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text,
  actualizado timestamptz default now()
);
alter table public.perfiles enable row level security;
create policy perfiles_propio_sel on public.perfiles for select to authenticated using (id = (select auth.uid()));
create policy perfiles_propio_ins on public.perfiles for insert to authenticated with check (id = (select auth.uid()));
create policy perfiles_propio_upd on public.perfiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create table public.progreso (
  user_id uuid not null references auth.users(id) on delete cascade,
  clave text not null,
  datos jsonb not null,
  actualizado timestamptz not null default now(),
  primary key (user_id, clave)
);
alter table public.progreso enable row level security;
create policy progreso_sel on public.progreso for select to authenticated using (user_id = (select auth.uid()));
create policy progreso_ins on public.progreso for insert to authenticated with check (user_id = (select auth.uid()));
create policy progreso_upd on public.progreso for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy progreso_del on public.progreso for delete to authenticated using (user_id = (select auth.uid()));

create table public.config (
  clave text primary key,
  valor jsonb,
  actualizado timestamptz default now()
);
alter table public.config enable row level security;
create policy config_leer on public.config for select to anon, authenticated using (true);
create policy config_admin_ins on public.config for insert to authenticated with check ((select public.es_admin()));
create policy config_admin_upd on public.config for update to authenticated using ((select public.es_admin())) with check ((select public.es_admin()));
insert into public.config (clave, valor) values
  ('cobro_activo', 'false'::jsonb),
  ('pago_modo', '"whatsapp"'::jsonb),
  ('precios', '{"puesto":20,"pase":49,"dias":30}'::jsonb);

create table public.accesos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tipo text not null check (tipo in ('puesto','pase')),
  puesto text,
  vence timestamptz,
  monto numeric not null default 0,
  origen text not null default 'manual',
  nota text,
  activo boolean not null default true,
  creado timestamptz not null default now()
);
create index accesos_user_idx on public.accesos (user_id);
alter table public.accesos enable row level security;
create policy accesos_ver on public.accesos for select to authenticated using (user_id = (select auth.uid()) or (select public.es_admin()));
create policy accesos_admin_ins on public.accesos for insert to authenticated with check ((select public.es_admin()));
create policy accesos_admin_upd on public.accesos for update to authenticated using ((select public.es_admin())) with check ((select public.es_admin()));

create table public.pedidos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text,
  puesto text,
  estado text not null default 'pendiente',
  referencia text,
  creado timestamptz not null default now()
);
create index pedidos_user_idx on public.pedidos (user_id);
alter table public.pedidos enable row level security;
create policy pedidos_ver on public.pedidos for select to authenticated using (user_id = (select auth.uid()) or (select public.es_admin()));

create table public.reclamos (
  id bigint generated always as identity primary key,
  tipo text not null,
  nombre text not null,
  documento text not null,
  correo text not null,
  telefono text,
  bien text,
  monto numeric,
  detalle text not null,
  pedido text not null,
  estado text not null default 'pendiente',
  respuesta text,
  respondido timestamptz,
  creado timestamptz not null default now()
);
alter table public.reclamos enable row level security;
create policy reclamos_admin_sel on public.reclamos for select to authenticated using ((select public.es_admin()));
create policy reclamos_admin_upd on public.reclamos for update to authenticated using ((select public.es_admin())) with check ((select public.es_admin()));

create or replace function public.registrar_reclamo(
  p_tipo text, p_nombre text, p_documento text, p_correo text, p_telefono text,
  p_bien text, p_monto numeric, p_detalle text, p_pedido text
) returns bigint
language plpgsql security definer set search_path = ''
as $$
declare nuevo bigint;
begin
  if coalesce(trim(p_nombre),'') = '' or coalesce(trim(p_documento),'') = '' or coalesce(trim(p_correo),'') = ''
     or coalesce(trim(p_detalle),'') = '' or coalesce(trim(p_pedido),'') = '' then
    raise exception 'Faltan datos obligatorios';
  end if;
  insert into public.reclamos (tipo, nombre, documento, correo, telefono, bien, monto, detalle, pedido)
  values (left(p_tipo,40), left(p_nombre,200), left(p_documento,30), left(p_correo,200), left(coalesce(p_telefono,''),40),
          left(coalesce(p_bien,''),300), p_monto, left(p_detalle,4000), left(p_pedido,2000))
  returning id into nuevo;
  return nuevo;
end $$;
revoke all on function public.registrar_reclamo(text,text,text,text,text,text,numeric,text,text) from public;
grant execute on function public.registrar_reclamo(text,text,text,text,text,text,numeric,text,text) to anon, authenticated;

create or replace function public.admin_usuarios()
returns table (id uuid, email text, nombre text, creado timestamptz, ultimo_acceso timestamptz)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.es_admin() then raise exception 'No autorizado'; end if;
  return query
    select u.id, u.email::text, coalesce(p.nombre, u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'name', '')::text,
           u.created_at, u.last_sign_in_at
    from auth.users u left join public.perfiles p on p.id = u.id
    order by u.created_at desc;
end $$;
revoke all on function public.admin_usuarios() from public, anon;
grant execute on function public.admin_usuarios() to authenticated;

-- Correo de la administradora (cámbialo por el tuyo):
insert into public.admins (email) values ('lmamanicam@unjbg.edu.pe');
