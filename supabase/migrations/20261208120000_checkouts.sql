-- One row per checkout started, so the payment webhook can check what was owed.
create table if not exists public.checkouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  provider text not null default 'dodo',
  plan text not null,
  amount_minor integer not null check (amount_minor > 0),
  credit_from text,
  session_id text,
  payment_id text,
  status text not null default 'pending' check (status in ('pending', 'paid', 'refunded', 'failed')),
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index if not exists checkouts_user_idx on public.checkouts (user_id, created_at desc);
alter table public.checkouts enable row level security;
drop policy if exists "own checkouts read" on public.checkouts;
create policy "own checkouts read" on public.checkouts for select using (auth.uid() = user_id);
