-- Growth pack: visitor events, lead follow-ups, promo/gift/partner codes, punch list,
-- reminders, payment due dates, language, and contract revision compare.

-- Visitor events (first-party, no cookies). Written by the server only.
create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  path text,
  visitor text,
  source text,
  medium text,
  campaign text,
  ref text,
  referrer_host text,
  country text,
  device text,
  user_id uuid references auth.users (id) on delete set null
);
create index if not exists events_created_idx on public.events (created_at desc);
create index if not exists events_name_created_idx on public.events (name, created_at desc);
create index if not exists events_user_idx on public.events (user_id);
alter table public.events enable row level security;

-- Lead follow-up emails.
alter table public.leads add column if not exists nurture_step integer not null default 0;
alter table public.leads add column if not exists nurture_next_at timestamptz default now();
alter table public.leads add column if not exists unsubscribed_at timestamptz;
alter table public.leads add column if not exists ref text;
create index if not exists leads_nurture_idx on public.leads (nurture_next_at) where unsubscribed_at is null;

-- Partners (lenders, realtors, inspectors).
create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  kind text not null default 'other' check (kind in ('lender', 'realtor', 'inspector', 'builder', 'other')),
  email text,
  ref_code text unique,
  notes text,
  created_at timestamptz not null default now()
);
alter table public.partners enable row level security;

-- Discount and gift codes.
create table if not exists public.promo_codes (
  code text primary key check (code = upper(code) and length(code) between 4 and 40),
  kind text not null default 'discount' check (kind in ('discount', 'gift')),
  percent_off integer check (percent_off between 1 and 100),
  gift_plan text check (gift_plan in ('stage', 'full_pass')),
  plans text[] not null default '{stage,full_pass}',
  max_uses integer check (max_uses > 0),
  uses integer not null default 0,
  expires_at timestamptz,
  active boolean not null default true,
  partner_id uuid references public.partners (id) on delete set null,
  note text,
  created_at timestamptz not null default now(),
  check ((kind = 'discount' and percent_off is not null) or (kind = 'gift' and gift_plan is not null))
);
create index if not exists promo_codes_partner_idx on public.promo_codes (partner_id);
alter table public.promo_codes enable row level security;

create table if not exists public.promo_redemptions (
  id uuid primary key default gen_random_uuid(),
  code text not null references public.promo_codes (code) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  checkout_id uuid,
  created_at timestamptz not null default now(),
  unique (code, user_id)
);
create index if not exists promo_redemptions_user_idx on public.promo_redemptions (user_id);
alter table public.promo_redemptions enable row level security;

-- Use one code atomically; returns false when it is used up, expired or inactive.
create or replace function public.use_promo_code(p_code text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare updated integer;
begin
  update public.promo_codes
     set uses = uses + 1
   where code = upper(p_code)
     and active
     and (expires_at is null or expires_at > now())
     and (max_uses is null or uses < max_uses);
  get diagnostics updated = row_count;
  return updated = 1;
end;
$$;
revoke all on function public.use_promo_code(text) from public, anon, authenticated;

alter table public.checkouts add column if not exists promo_code text;
alter table public.checkouts add column if not exists discount_minor integer not null default 0;

alter table public.profiles add column if not exists referred_by text;
alter table public.profiles add column if not exists language text not null default 'en' check (language in ('en', 'es'));

-- Punch list the builder can see and mark fixed through a link.
create table if not exists public.punch_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (length(title) between 1 and 200),
  location text check (length(location) <= 120),
  stage_slug text,
  item_key text,
  owner_note text check (length(owner_note) <= 1000),
  photo_path text,
  status text not null default 'open' check (status in ('open', 'fixed', 'verified')),
  builder_note text check (length(builder_note) <= 1000),
  builder_photo_path text,
  fixed_at timestamptz,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists punch_items_user_idx on public.punch_items (user_id, created_at);
alter table public.punch_items enable row level security;
create policy "punch_items_select_own" on public.punch_items for select to authenticated using ((select auth.uid()) = user_id);
create policy "punch_items_insert_own" on public.punch_items for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "punch_items_update_own" on public.punch_items for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "punch_items_delete_own" on public.punch_items for delete to authenticated using ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.punch_items to authenticated;

create table if not exists public.punch_shares (
  token text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  label text,
  revoked boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists punch_shares_user_idx on public.punch_shares (user_id);
alter table public.punch_shares enable row level security;
create policy "punch_shares_select_own" on public.punch_shares for select to authenticated using ((select auth.uid()) = user_id);
create policy "punch_shares_insert_own" on public.punch_shares for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "punch_shares_update_own" on public.punch_shares for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
grant select, insert, update on public.punch_shares to authenticated;

-- One row per reminder sent, so nothing is sent twice.
create table if not exists public.reminders_sent (
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null,
  key text not null,
  sent_at timestamptz not null default now(),
  primary key (user_id, kind, key)
);
alter table public.reminders_sent enable row level security;

-- When a payment is due, for the waiver reminder.
alter table public.draws add column if not exists due_on date;

-- A contract review can compare a revised contract with an earlier review.
alter table public.contract_reviews add column if not exists compared_with uuid references public.contract_reviews (id) on delete set null;
create index if not exists contract_reviews_compared_idx on public.contract_reviews (compared_with);
