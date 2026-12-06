-- Member records: site photos with AI comments, payment draws, inspections.
-- Every row belongs to one user; RLS limits each user to their own rows.

-- Photos ------------------------------------------------------------------
create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  stage_slug text not null,
  sub_stage_slug text,
  item_slug text,
  storage_path text not null,
  caption text,
  ai_status text not null default 'pending' check (ai_status in ('pending', 'done', 'error', 'off')),
  ai_comment text,
  created_at timestamptz not null default now()
);
create index if not exists photos_user_stage_idx on public.photos (user_id, stage_slug, created_at desc);
alter table public.photos enable row level security;
create policy "photos_select_own" on public.photos for select to authenticated using (auth.uid() = user_id);
create policy "photos_insert_own" on public.photos for insert to authenticated with check (auth.uid() = user_id);
create policy "photos_update_own" on public.photos for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "photos_delete_own" on public.photos for delete to authenticated using (auth.uid() = user_id);
revoke all on public.photos from anon;
grant select, insert, update, delete on public.photos to authenticated;

-- Payment draws -------------------------------------------------------------
create table if not exists public.draws (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  label text not null,
  stage_slug text,
  amount_usd numeric(12, 2),
  status text not null default 'planned' check (status in ('planned', 'paid', 'on_hold')),
  paid_on date,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists draws_user_idx on public.draws (user_id, created_at);
alter table public.draws enable row level security;
create policy "draws_select_own" on public.draws for select to authenticated using (auth.uid() = user_id);
create policy "draws_insert_own" on public.draws for insert to authenticated with check (auth.uid() = user_id);
create policy "draws_update_own" on public.draws for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "draws_delete_own" on public.draws for delete to authenticated using (auth.uid() = user_id);
revoke all on public.draws from anon;
grant select, insert, update, delete on public.draws to authenticated;

-- Inspections ---------------------------------------------------------------
create table if not exists public.inspections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  stage_slug text not null,
  name text not null,
  scheduled_on date,
  result text not null default 'not_scheduled' check (result in ('not_scheduled', 'scheduled', 'passed', 'failed', 'partial')),
  note text,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  constraint inspections_one_per_stage unique (user_id, stage_slug)
);
alter table public.inspections enable row level security;
create policy "inspections_select_own" on public.inspections for select to authenticated using (auth.uid() = user_id);
create policy "inspections_insert_own" on public.inspections for insert to authenticated with check (auth.uid() = user_id);
create policy "inspections_update_own" on public.inspections for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "inspections_delete_own" on public.inspections for delete to authenticated using (auth.uid() = user_id);
revoke all on public.inspections from anon;
grant select, insert, update, delete on public.inspections to authenticated;

-- Private photo storage: each user reads and writes only their own folder ----
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-photos', 'site-photos', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "site_photos_select_own" on storage.objects for select to authenticated
  using (bucket_id = 'site-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "site_photos_insert_own" on storage.objects for insert to authenticated
  with check (bucket_id = 'site-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "site_photos_delete_own" on storage.objects for delete to authenticated
  using (bucket_id = 'site-photos' and (storage.foldername(name))[1] = auth.uid()::text);
