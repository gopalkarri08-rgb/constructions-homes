-- Bid comparison, change orders, state rules, shared report links, weekly email opt-out.

-- Allow bid comparisons in the AI usage log.
alter table public.ai_usage drop constraint if exists ai_usage_kind_check;
alter table public.ai_usage add constraint ai_usage_kind_check
  check (kind in ('chat', 'photo', 'second_opinion', 'bid_compare'));

-- Bid comparisons --------------------------------------------------------------
create table if not exists public.bid_comparisons (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text,
  files jsonb not null default '[]'::jsonb,
  status text not null default 'pending' check (status in ('pending', 'done', 'error')),
  result text,
  created_at timestamptz not null default now()
);
create index if not exists bid_comparisons_user_idx on public.bid_comparisons (user_id, created_at desc);
alter table public.bid_comparisons enable row level security;
create policy "bid_comparisons_select_own" on public.bid_comparisons for select to authenticated using (auth.uid() = user_id);
create policy "bid_comparisons_insert_own" on public.bid_comparisons for insert to authenticated with check (auth.uid() = user_id);
create policy "bid_comparisons_update_own" on public.bid_comparisons for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "bid_comparisons_delete_own" on public.bid_comparisons for delete to authenticated using (auth.uid() = user_id);
revoke all on public.bid_comparisons from anon;
grant select, insert, update, delete on public.bid_comparisons to authenticated;

-- Change orders ---------------------------------------------------------------
create table if not exists public.change_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  stage_slug text,
  amount_usd numeric(12, 2) not null default 0,
  status text not null default 'proposed' check (status in ('proposed', 'approved', 'rejected')),
  requested_on date,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists change_orders_user_idx on public.change_orders (user_id, created_at);
alter table public.change_orders enable row level security;
create policy "change_orders_select_own" on public.change_orders for select to authenticated using (auth.uid() = user_id);
create policy "change_orders_insert_own" on public.change_orders for insert to authenticated with check (auth.uid() = user_id);
create policy "change_orders_update_own" on public.change_orders for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "change_orders_delete_own" on public.change_orders for delete to authenticated using (auth.uid() = user_id);
revoke all on public.change_orders from anon;
grant select, insert, update, delete on public.change_orders to authenticated;

-- State rules (public reference data) ----------------------------------------
create table if not exists public.state_rules (
  state text primary key,
  residential_code text,
  energy_code text,
  climate_zones text,
  notes text,
  source_url text,
  updated_at timestamptz not null default now()
);
alter table public.state_rules enable row level security;
create policy "state_rules_read_all" on public.state_rules for select to anon, authenticated using (true);
grant select on public.state_rules to anon, authenticated;

-- Shared report links -----------------------------------------------------------
create table if not exists public.report_shares (
  token text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  label text,
  revoked boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists report_shares_user_idx on public.report_shares (user_id);
alter table public.report_shares enable row level security;
create policy "report_shares_select_own" on public.report_shares for select to authenticated using (auth.uid() = user_id);
create policy "report_shares_insert_own" on public.report_shares for insert to authenticated with check (auth.uid() = user_id);
create policy "report_shares_update_own" on public.report_shares for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
revoke all on public.report_shares from anon;
grant select, insert, update on public.report_shares to authenticated;

-- Weekly email opt-out ---------------------------------------------------------
alter table public.profiles add column if not exists weekly_email boolean not null default true;
alter table public.profiles add column if not exists last_weekly_email_at timestamptz;

-- Private storage for builder quotes ------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bids', 'bids', false, 10485760, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
create policy "bids_select_own" on storage.objects for select to authenticated
  using (bucket_id = 'bids' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "bids_insert_own" on storage.objects for insert to authenticated
  with check (bucket_id = 'bids' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "bids_delete_own" on storage.objects for delete to authenticated
  using (bucket_id = 'bids' and (storage.foldername(name))[1] = auth.uid()::text);
