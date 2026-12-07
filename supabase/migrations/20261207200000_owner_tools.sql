-- Owner tools: contract review, lien waivers, builder check, selections, schedule,
-- wall map (photo room/wall), and the 11-month warranty reminder.

-- AI usage: allow contract reviews.
alter table public.ai_usage drop constraint if exists ai_usage_kind_check;
alter table public.ai_usage add constraint ai_usage_kind_check
  check (kind in ('chat', 'photo', 'second_opinion', 'bid_compare', 'contract_review'));

-- Contract reviews -------------------------------------------------------------
create table if not exists public.contract_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text,
  files jsonb not null default '[]'::jsonb,
  status text not null default 'pending' check (status in ('pending', 'done', 'error')),
  result text,
  created_at timestamptz not null default now()
);
create index if not exists contract_reviews_user_idx on public.contract_reviews (user_id, created_at desc);
alter table public.contract_reviews enable row level security;
drop policy if exists "contract_reviews_own" on public.contract_reviews;
create policy "contract_reviews_own" on public.contract_reviews for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
revoke all on public.contract_reviews from anon;
grant select, insert, update, delete on public.contract_reviews to authenticated;

-- Lien waivers on payments -----------------------------------------------------
alter table public.draws
  add column if not exists waiver_status text not null default 'none',
  add column if not exists waiver_note text;
alter table public.draws drop constraint if exists draws_waiver_status_check;
alter table public.draws add constraint draws_waiver_status_check
  check (waiver_status in ('none', 'conditional', 'unconditional', 'not_needed'));

-- Selections and allowances ----------------------------------------------------
create table if not exists public.selections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  category text not null,
  item text,
  stage_slug text,
  allowance_usd numeric(12, 2),
  actual_usd numeric(12, 2),
  due_on date,
  status text not null default 'to_choose' check (status in ('to_choose', 'chosen', 'ordered', 'installed')),
  note text,
  created_at timestamptz not null default now()
);
create index if not exists selections_user_idx on public.selections (user_id, due_on);
alter table public.selections enable row level security;
drop policy if exists "selections_own" on public.selections;
create policy "selections_own" on public.selections for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
revoke all on public.selections from anon;
grant select, insert, update, delete on public.selections to authenticated;

-- Schedule ---------------------------------------------------------------------
create table if not exists public.stage_schedule (
  user_id uuid not null references auth.users (id) on delete cascade,
  stage_slug text not null,
  planned_start date,
  planned_end date,
  actual_start date,
  actual_end date,
  updated_at timestamptz not null default now(),
  primary key (user_id, stage_slug)
);
alter table public.stage_schedule enable row level security;
drop policy if exists "stage_schedule_own" on public.stage_schedule;
create policy "stage_schedule_own" on public.stage_schedule for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
revoke all on public.stage_schedule from anon;
grant select, insert, update, delete on public.stage_schedule to authenticated;

-- Wall map: where a photo was taken --------------------------------------------
alter table public.photos
  add column if not exists room text,
  add column if not exists wall text;

-- Builder check and the warranty reminder --------------------------------------
alter table public.projects
  add column if not exists builder_check jsonb not null default '{}'::jsonb,
  add column if not exists move_in_date date,
  add column if not exists warranty_reminder_sent_at timestamptz;
