create extension if not exists pgcrypto;

create table if not exists public.daily_topics (
  id uuid primary key default gen_random_uuid(),
  category varchar(100) not null,
  title varchar(255) not null,
  summary text not null,
  key_points jsonb not null,
  word_of_the_day jsonb not null,
  practical_challenge text not null,
  duration varchar(32) default '8 min',
  created_at date not null unique default current_date
);

create table if not exists public.suggested_topics (
  id uuid primary key default gen_random_uuid(),
  category varchar(100) not null,
  title varchar(255) not null,
  summary text not null,
  key_points jsonb not null,
  word_of_the_day jsonb not null,
  practical_challenge text not null,
  duration varchar(32) default '8 min',
  created_at timestamptz not null default now()
);

create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id uuid not null references public.daily_topics(id) on delete cascade,
  completed boolean not null default false,
  user_notes text,
  completed_at timestamptz,
  unique (user_id, topic_id)
);

alter table public.daily_topics enable row level security;
alter table public.suggested_topics enable row level security;
alter table public.user_progress enable row level security;

drop policy if exists "Daily topics are readable" on public.daily_topics;
create policy "Daily topics are readable"
  on public.daily_topics for select
  to anon, authenticated
  using (true);

drop policy if exists "Suggested topics are readable" on public.suggested_topics;
create policy "Suggested topics are readable"
  on public.suggested_topics for select
  to anon, authenticated
  using (true);

drop policy if exists "Users read their own progress" on public.user_progress;
create policy "Users read their own progress"
  on public.user_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users create their own progress" on public.user_progress;
create policy "Users create their own progress"
  on public.user_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users update their own progress" on public.user_progress;
create policy "Users update their own progress"
  on public.user_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
