-- Tabla principal: un registro por plan generado. Mismo patrón que Protocolo Cero
-- Inflamación (jsonb para respuestas/resultado + RLS de solo-inserción para anon).
create table if not exists public.planes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  email text not null,
  apodo text,
  respuestas jsonb not null,
  resultado jsonb,
  veredicto_seguridad text not null default 'continua'
);

alter table public.planes enable row level security;

create policy "Cualquiera puede insertar un plan"
  on public.planes
  for insert
  to anon
  with check (true);

-- Sin política de SELECT para anon todavía: no hay una función de "ver mi plan por email"
-- como en Protocolo Cero Inflamación porque esa pantalla (login Hotmart + OTP) no existe aún
-- en Metabolico. Cuando se construya, agregar aquí una función `security definer` igual que
-- `obtener_ultimo_diagnostico` en el otro proyecto, en vez de abrir SELECT directo a anon.
