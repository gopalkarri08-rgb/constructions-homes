-- ZIP code and the county facts looked up from it.
alter table public.projects
  add column if not exists zip text,
  add column if not exists county_fips text,
  add column if not exists county_name text,
  add column if not exists radon_zone smallint;
