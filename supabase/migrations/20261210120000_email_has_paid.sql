-- True when an email belongs to an account with a live plan (stops follow-up emails).
create or replace function public.email_has_paid(p_email text)
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1 from auth.users u
    join public.memberships m on m.user_id = u.id
    where lower(u.email) = lower(p_email)
      and m.status = 'active'
      and (m.expires_at is null or m.expires_at > now())
  );
$$;
revoke all on function public.email_has_paid(text) from public, anon, authenticated;
