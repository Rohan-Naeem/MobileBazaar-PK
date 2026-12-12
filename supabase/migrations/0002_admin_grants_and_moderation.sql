-- MobileBazaar PK migration 0002 (12 Dec 2026)
-- Fixes found while testing admin + posting an ad:
-- 1) Website roles need table grants, otherwise /admin wrongly says role is not admin.
-- 2) Admin must read and approve/reject pending listings from other sellers.
-- 3) Login events must be insertable by the signed-in user so admin sees today's logins.

grant select on all tables in schema public to anon, authenticated;
grant insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;

drop policy if exists "admin read all listings" on listings;
create policy "admin read all listings" on listings for select
  using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));

drop policy if exists "admin update any listing" on listings;
create policy "admin update any listing" on listings for update
  using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));

drop policy if exists "own login event insert" on login_events;
create policy "own login event insert" on login_events for insert
  with check (auth.uid() = user_id);
