-- What the project covers, for renovations and additions.
alter table public.projects
  add column if not exists year_built smallint check (year_built is null or (year_built between 1700 and 2100)),
  add column if not exists scope text[] not null default '{}',
  add column if not exists occupied boolean,
  add column if not exists addition_type text check (addition_type is null or addition_type in ('room', 'second_story', 'garage', 'detached')),
  add column if not exists stage_overrides jsonb not null default '{}'::jsonb;
