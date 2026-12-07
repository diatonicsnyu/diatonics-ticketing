-- =====================================================================
-- Admin role (2026-12-07): someone who isn't on e-board but needs the
-- same access (admin, door app, expense log). Added in admin -> Settings
-- as "Admin (not e-board)".
-- Run this once in Supabase: Dashboard -> SQL Editor -> paste -> Run.
-- Needs 0013_personal_logins.sql first.
-- =====================================================================

alter table public.eboard_members drop constraint if exists eboard_members_role_check;
alter table public.eboard_members add constraint eboard_members_role_check
  check (role in ('eboard', 'admin', 'spender', 'volunteer'));
