-- Emails collected from free lead forms (for example the Before-you-sign PDF).
-- Written only by the server with the service role. No public access.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text not null,
  created_at timestamptz not null default now(),
  constraint leads_email_source_unique unique (email, source)
);

alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
grant all on public.leads to service_role;
