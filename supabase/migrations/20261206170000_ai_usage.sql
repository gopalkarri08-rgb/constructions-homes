-- AI usage log for per-member limits, and a second-opinion column on photos.
create table if not exists public.ai_usage (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('chat', 'photo', 'second_opinion')),
  model text,
  created_at timestamptz not null default now()
);
create index if not exists ai_usage_user_kind_time_idx on public.ai_usage (user_id, kind, created_at desc);
alter table public.ai_usage enable row level security;
create policy "ai_usage_select_own" on public.ai_usage for select to authenticated using (auth.uid() = user_id);
create policy "ai_usage_insert_own" on public.ai_usage for insert to authenticated with check (auth.uid() = user_id);
revoke all on public.ai_usage from anon;
grant select, insert on public.ai_usage to authenticated;

alter table public.photos add column if not exists ai_second_opinion text;
