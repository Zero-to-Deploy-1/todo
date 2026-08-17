-- ==============================================================================
-- DATABASE SCHEMA & FIX SCRIPT: TASKFLOW PRO
-- Solves "Database error querying schema" (Infinite RLS recursion & missing auth identities)
-- ==============================================================================

-- 1. Enable pgcrypto
create extension if not exists pgcrypto;

-- 2. Create profiles table linked to auth.users
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  role text default 'user' check (role in ('user', 'admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for profiles
alter table public.profiles enable row level security;

-- 3. Security Definer function to check admin without infinite recursion
create or replace function public.is_admin()
returns boolean as $$
begin
  return exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
end;
$$ language plpgsql security definer set search_path = public;

-- Drop old recursive policies
drop policy if exists "Users can view own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Admins can update user profiles" on public.profiles;

-- Create clean, non-recursive profiles policies
create policy "Users can view own profile"
  on public.profiles
  for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id);

create policy "Admins can update user profiles"
  on public.profiles
  for update
  using (public.is_admin());

-- 4. Tasks table with user_id & STRICT Privacy (No Admin Leakage)
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade default auth.uid() not null,
  title text not null,
  description text,
  completed boolean default false,
  category text not null check (category in ('Work', 'Personal', 'Design', 'Shopping')),
  time text,
  date date not null default current_date,
  subtasks jsonb default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for tasks
alter table public.tasks enable row level security;

-- Drop existing tasks policies
drop policy if exists "Users can view ONLY their own tasks" on public.tasks;
drop policy if exists "Users can insert their own tasks" on public.tasks;
drop policy if exists "Users can update ONLY their own tasks" on public.tasks;
drop policy if exists "Users can delete ONLY their own tasks" on public.tasks;

-- STRICT TASK POLICIES: Admin cannot view/modify tasks of other users
create policy "Users can view ONLY their own tasks"
  on public.tasks
  for select
  using (auth.uid() = user_id);

create policy "Users can insert their own tasks"
  on public.tasks
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update ONLY their own tasks"
  on public.tasks
  for update
  using (auth.uid() = user_id);

create policy "Users can delete ONLY their own tasks"
  on public.tasks
  for delete
  using (auth.uid() = user_id);

-- 5. Auto create profile trigger on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'user')
  )
  on conflict (id) do update
  set
    email = excluded.email,
    full_name = excluded.full_name,
    role = coalesce(excluded.role, public.profiles.role);
  return new;
end;
$$ language plpgsql security definer set search_path = public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ==============================================================================
-- 6. CLEAN RE-SEED OF DEMO USERS (WITH AUTH.IDENTITIES COMPATIBILITY)
-- ==============================================================================

-- Remove previous corrupted demo seed if any
delete from auth.identities where user_id in ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222');
delete from auth.users where email in ('user@example.com', 'admin@example.com');
delete from public.profiles where email in ('user@example.com', 'admin@example.com');

-- Re-create User: user@example.com / password123
insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  confirmation_token,
  recovery_token,
  email_change_token_new,
  email_change
) values (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-1111-1111-111111111111',
  'authenticated',
  'authenticated',
  'user@example.com',
  crypt('password123', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"full_name":"Demo User","role":"user"}'::jsonb,
  now(),
  now(),
  '',
  '',
  '',
  ''
);

insert into auth.identities (
  id,
  user_id,
  identity_data,
  provider,
  provider_id,
  last_sign_in_at,
  created_at,
  updated_at
) values (
  '11111111-1111-1111-1111-111111111111',
  '11111111-1111-1111-1111-111111111111',
  '{"sub":"11111111-1111-1111-1111-111111111111","email":"user@example.com"}'::jsonb,
  'email',
  'user@example.com',
  now(),
  now(),
  now()
);

insert into public.profiles (id, email, full_name, role)
values ('11111111-1111-1111-1111-111111111111', 'user@example.com', 'Demo User', 'user')
on conflict (id) do update set role = 'user', full_name = 'Demo User';

-- Re-create Admin: admin@example.com / admin123
insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  confirmation_token,
  recovery_token,
  email_change_token_new,
  email_change
) values (
  '00000000-0000-0000-0000-000000000000',
  '22222222-2222-2222-2222-222222222222',
  'authenticated',
  'authenticated',
  'admin@example.com',
  crypt('admin123', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"full_name":"Admin Master","role":"admin"}'::jsonb,
  now(),
  now(),
  '',
  '',
  '',
  ''
);

insert into auth.identities (
  id,
  user_id,
  identity_data,
  provider,
  provider_id,
  last_sign_in_at,
  created_at,
  updated_at
) values (
  '22222222-2222-2222-2222-222222222222',
  '22222222-2222-2222-2222-222222222222',
  '{"sub":"22222222-2222-2222-2222-222222222222","email":"admin@example.com"}'::jsonb,
  'email',
  'admin@example.com',
  now(),
  now(),
  now()
);

insert into public.profiles (id, email, full_name, role)
values ('22222222-2222-2222-2222-222222222222', 'admin@example.com', 'Admin Master', 'admin')
on conflict (id) do update set role = 'admin', full_name = 'Admin Master';
