-- Owners buying a new home from a production (tract) builder.
alter table public.projects drop constraint if exists projects_type_check;
alter table public.projects add constraint projects_type_check
  check (construction_type in ('new_house', 'renovation', 'new_custom', 'addition', 'major_renovation', 'production'));
