-- Owners report a problem with a check; the site owner reads them in /admin.
create table if not exists public.content_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  stage_slug text,
  item_slug text,
  message text not null check (char_length(message) between 1 and 1000),
  status text not null default 'new' check (status in ('new', 'done')),
  created_at timestamptz not null default now()
);
alter table public.content_reports enable row level security;
drop policy if exists "own reports insert" on public.content_reports;
create policy "own reports insert" on public.content_reports for insert with check (auth.uid() = user_id);
drop policy if exists "own reports read" on public.content_reports;
create policy "own reports read" on public.content_reports for select using (auth.uid() = user_id);
