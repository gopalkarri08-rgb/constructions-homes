-- US house profile fields.
-- Apply on Supabase project cshlyxsmzxmvorpjsvpy only when this pull request
-- merges. Do not run it before that.
-- Existing rows, users, and memberships stay. Old stage slugs in
-- user_item_checks, user_step_skips, and projects.current_stage_slug are
-- left in place. The app simply does not render a stage it no longer knows.

alter table public.projects alter column floors drop not null;

alter table public.projects drop constraint if exists projects_type_check;
alter table public.projects add constraint projects_type_check
  check (construction_type in (
    'new_house',
    'renovation',
    'new_custom',
    'addition',
    'major_renovation'
  ));

alter table public.projects
  add column if not exists foundation_type text,
  add column if not exists climate_zone text,
  add column if not exists stories text,
  add column if not exists home_size_sqft integer,
  add column if not exists budget_usd bigint;

alter table public.projects drop constraint if exists projects_foundation_check;
alter table public.projects add constraint projects_foundation_check
  check (foundation_type is null or foundation_type in ('slab', 'crawlspace', 'basement'));

alter table public.projects drop constraint if exists projects_stories_check;
alter table public.projects add constraint projects_stories_check
  check (stories is null or stories in ('1', '1.5', '2', '3'));

alter table public.projects drop constraint if exists projects_climate_check;
alter table public.projects add constraint projects_climate_check
  check (climate_zone is null or climate_zone in ('1', '2', '3', '4', '5', '6', '7', '8'));
