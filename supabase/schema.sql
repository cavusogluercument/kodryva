-- Kodryva: one progress row per authenticated user.
create table if not exists public.academy_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  missions text[] not null default '{}',
  stages integer[] not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.academy_progress enable row level security;

revoke all on public.academy_progress from anon;
grant select, insert, update on public.academy_progress to authenticated;

drop policy if exists "Users can read their own academy progress" on public.academy_progress;
create policy "Users can read their own academy progress"
  on public.academy_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their own academy progress" on public.academy_progress;
create policy "Users can insert their own academy progress"
  on public.academy_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own academy progress" on public.academy_progress;
create policy "Users can update their own academy progress"
  on public.academy_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Keep client-submitted progress within the Academy's known curriculum.
-- These checks protect data integrity even if a browser client is modified.
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'academy_progress_missions_valid'
      and conrelid = 'public.academy_progress'::regclass
  ) then
    alter table public.academy_progress
      add constraint academy_progress_missions_valid
      check (
        cardinality(missions) <= 5
        and missions <@ array['classes', 'inheritance', 'composition', 'polymorphism', 'encapsulation']::text[]
        and array_position(missions, null) is null
      );
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'academy_progress_stages_valid'
      and conrelid = 'public.academy_progress'::regclass
  ) then
    alter table public.academy_progress
      add constraint academy_progress_stages_valid
      check (
        cardinality(stages) <= 50
        and stages <@ array[
          1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
          11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
          21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
          31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
          41, 42, 43, 44, 45, 46, 47, 48, 49, 50
        ]::integer[]
        and array_position(stages, null) is null
      );
  end if;
end
$$;
