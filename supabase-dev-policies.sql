-- Development-only access rules for the public anon key.
-- Run this after supabase-schema.sql if the app shows "failed to sync with supabase".

alter table public.menu_items disable row level security;
alter table public.orders disable row level security;
alter table public.reservations disable row level security;

grant usage on schema public to anon;

grant select, insert, update, delete on table public.menu_items to anon;
grant select, insert, update, delete on table public.orders to anon;
grant select, insert, update, delete on table public.reservations to anon;
