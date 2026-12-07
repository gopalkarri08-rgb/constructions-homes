-- Passes by project type, plus a one-month extension. Old plans stay valid for existing members.
alter table public.memberships drop constraint if exists memberships_plan_check;
alter table public.memberships add constraint memberships_plan_check
  check (plan in ('full_pass', 'monthly', 'stage', 'buyer', 'renovation', 'addition', 'extension'));
