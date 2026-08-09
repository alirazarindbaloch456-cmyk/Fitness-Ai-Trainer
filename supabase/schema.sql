-- =====================================================================
-- AI Fitness Coach — Fresh Supabase Schema
-- =====================================================================

-- Drop legacy tables to start with a clean slate
drop table if exists public.progress_logs cascade;
drop table if exists public.habits cascade;
drop table if exists public.body_analyses cascade;
drop table if exists public.chat_messages cascade;
drop table if exists public.diet_plans cascade;
drop table if exists public.workout_plans cascade;
drop table if exists public.plans cascade;
drop table if exists public.profiles cascade;

-- ---------------------------------------------------------------------
-- 1. PROFILES  (links to Supabase Auth)
-- ---------------------------------------------------------------------
create table public.profiles (
  id                   uuid primary key references auth.users (id) on delete cascade,
  name                 text not null,
  email                text not null unique,
  role                 text not null default 'user' check (role in ('user', 'admin')),
  onboarding_completed boolean not null default false,
  age                  int default 26,
  weight               numeric(5, 2) default 70.0,
  height               numeric(5, 2) default 175.0,
  workout_location     text default 'Home' check (workout_location in ('Home', 'Gym')),
  plan_tier            text default 'Basic' check (plan_tier in ('Basic', 'Premium')),
  allergies            jsonb not null default '[]'::jsonb,
  diseases             jsonb not null default '[]'::jsonb,
  fitness_goal         text default 'Build Muscle & Stay Fit',
  avatar_url           text,
  fitness_score        int not null default 85,
  streak               int not null default 3,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

-- Enable RLS on profiles
alter table public.profiles enable row level security;

create policy "Users can view own profile" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy "Users can update own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "Users can insert own profile" on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);

-- ---------------------------------------------------------------------
-- 2. WORKOUT PLANS
-- ---------------------------------------------------------------------
create table public.workout_plans (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles (id) on delete cascade,
  title        text not null,
  location     text not null check (location in ('Home', 'Gym')),
  difficulty   text not null default 'Intermediate',
  plan_tier    text not null default 'Basic',
  exercises    jsonb not null default '[]'::jsonb,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Enable RLS on workout_plans
alter table public.workout_plans enable row level security;

create policy "Users can view own workout plans" on public.workout_plans
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own workout plans" on public.workout_plans
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own workout plans" on public.workout_plans
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own workout plans" on public.workout_plans
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------
-- 3. DIET PLANS
-- ---------------------------------------------------------------------
create table public.diet_plans (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.profiles (id) on delete cascade,
  title          text not null,
  daily_calories int not null default 2200,
  macros         jsonb not null default '{"protein": 140, "carbs": 220, "fats": 65}'::jsonb,
  meals          jsonb not null default '[]'::jsonb,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- Enable RLS on diet_plans
alter table public.diet_plans enable row level security;

create policy "Users can view own diet plans" on public.diet_plans
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own diet plans" on public.diet_plans
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own diet plans" on public.diet_plans
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own diet plans" on public.diet_plans
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------
-- 4. PROFILE TRIGGER FOR NEW USERS
-- ---------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, email, role, onboarding_completed)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', 'Fitness Explorer'),
    new.email,
    'user',
    false
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer set search_path = public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
