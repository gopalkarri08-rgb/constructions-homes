-- Whether the lot is under coastal hurricane (windstorm) rules. Asked only in coastal states.
alter table public.projects add column if not exists coastal boolean;
