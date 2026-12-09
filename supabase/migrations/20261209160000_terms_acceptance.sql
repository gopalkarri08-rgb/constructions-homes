-- Record which version of the Terms and Privacy Policy each person agreed to, and when.
alter table public.profiles add column if not exists terms_version text;
alter table public.profiles add column if not exists terms_accepted_at timestamptz;
alter table public.profiles add column if not exists arbitration_opt_out_at timestamptz;
