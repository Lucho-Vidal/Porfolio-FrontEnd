-- ============================================================================
-- Migración 002: Blindar tabla mensajes contra spam directo por API REST
-- Ejecutar en Supabase -> SQL Editor DESPUÉS de desplegar la Edge Function
-- `send-contact` y configurar TURNSTILE_SECRET_KEY.
-- ============================================================================

-- 1. Cerrar INSERT público directo de `anon` (ahora solo entra vía Edge Function con Turnstile)
drop policy if exists "Public insert mensajes" on public.mensajes;
revoke insert on public.mensajes from anon;

-- 2. Restricciones de integridad y longitud a nivel PostgreSQL
alter table public.mensajes
  drop constraint if exists mensajes_nombre_len,
  drop constraint if exists mensajes_email_valid,
  drop constraint if exists mensajes_mensaje_len;

alter table public.mensajes
  add constraint mensajes_nombre_len check (char_length(trim(nombre)) between 2 and 120),
  add constraint mensajes_email_valid check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 160),
  add constraint mensajes_mensaje_len check (char_length(trim(mensaje)) between 10 and 2000);

-- 3. Asegurar permisos para service_role (usado por la Edge Function)
grant all on public.mensajes to service_role;
grant usage, select on all sequences in schema public to service_role;
