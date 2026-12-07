-- Hazards looked up from the ZIP: IRC seismic design category (USGS) and FEMA NRI wildfire rating.
alter table public.projects
  add column if not exists seismic_sdc text,
  add column if not exists wildfire_risk smallint;
