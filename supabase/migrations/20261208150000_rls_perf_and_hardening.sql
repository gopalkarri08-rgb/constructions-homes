-- Evaluate auth.uid() once per query instead of once per row (Supabase advisor 0003).
do $$
declare p record; q text;
begin
  for p in select schemaname, tablename, policyname, qual, with_check from pg_policies
           where schemaname = 'public' and (qual like '%auth.uid()%' or with_check like '%auth.uid()%')
             and coalesce(qual,'') not like '%(select auth.uid())%' and coalesce(with_check,'') not like '%(select auth.uid())%'
  loop
    q := format('alter policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
    if p.qual is not null then q := q || ' using (' || replace(p.qual, 'auth.uid()', '(select auth.uid())') || ')'; end if;
    if p.with_check is not null then q := q || ' with check (' || replace(p.with_check, 'auth.uid()', '(select auth.uid())') || ')'; end if;
    execute q;
  end loop;
end $$;

-- Missing indexes on foreign keys (advisor 0001).
create index if not exists payments_user_idx on public.payments (user_id);
create index if not exists content_reports_user_idx on public.content_reports (user_id);

-- The new-user trigger function is not meant to be called over the API.
revoke execute on function public.handle_new_user() from anon, authenticated, public;
