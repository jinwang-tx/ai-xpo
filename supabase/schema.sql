-- AI.XPO database setup for Supabase.
-- Run this entire file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create or replace function public.is_ai_xpo_admin()
returns boolean language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_admin = true
  );
$$;

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  country text,
  topic text not null,
  details text not null,
  file_path text,
  created_at timestamptz not null default now()
);
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  description text not null,
  url text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.updates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  link text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.proxy_packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price text not null,
  details text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  quote text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.inquiries enable row level security;
alter table public.projects enable row level security;
alter table public.updates enable row level security;
alter table public.proxy_packages enable row level security;
alter table public.testimonials enable row level security;

-- Public can submit an inquiry; only admins can read/delete it.
drop policy if exists "public can submit inquiries" on public.inquiries;
create policy "public can submit inquiries" on public.inquiries
for insert to anon, authenticated with check (
  length(name) between 1 and 120 and length(topic) between 1 and 160
  and length(details) between 1 and 5000
);
drop policy if exists "admins can manage inquiries" on public.inquiries;
create policy "admins can manage inquiries" on public.inquiries
for all to authenticated using (public.is_ai_xpo_admin()) with check (public.is_ai_xpo_admin());

-- Public can view published content; admins can manage all rows.
do $$
declare t text;
begin
  foreach t in array array['projects','updates','proxy_packages','testimonials'] loop
    execute format('drop policy if exists "public can view published %1$s" on public.%1$I', t);
    execute format('create policy "public can view published %1$s" on public.%1$I for select to anon, authenticated using (published = true or public.is_ai_xpo_admin())', t);
    execute format('drop policy if exists "admins can manage %1$s" on public.%1$I', t);
    execute format('create policy "admins can manage %1$s" on public.%1$I for all to authenticated using (public.is_ai_xpo_admin()) with check (public.is_ai_xpo_admin())', t);
  end loop;
end $$;

-- Profiles are private. Admin status is assigned only by a trusted owner in SQL.
drop policy if exists "admins can read profiles" on public.profiles;
create policy "admins can read profiles" on public.profiles
for select to authenticated using (public.is_ai_xpo_admin());

-- Private CV storage. Anonymous visitors may upload only; they cannot list, read or delete files.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cv-uploads', 'cv-uploads', false, 5242880,
  array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set public = false, file_size_limit = 5242880,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "visitors can upload CVs" on storage.objects;
create policy "visitors can upload CVs" on storage.objects
for insert to anon, authenticated with check (bucket_id = 'cv-uploads');

drop policy if exists "admins can read CVs" on storage.objects;
create policy "admins can read CVs" on storage.objects
for select to authenticated using (bucket_id = 'cv-uploads' and public.is_ai_xpo_admin());

drop policy if exists "admins can delete CVs" on storage.objects;
create policy "admins can delete CVs" on storage.objects
for delete to authenticated using (bucket_id = 'cv-uploads' and public.is_ai_xpo_admin());

-- IMPORTANT: after creating your admin user in Authentication > Users,
-- copy that user's UUID and run this statement in SQL Editor:
-- insert into public.profiles (id, is_admin) values ('YOUR-AUTH-USER-UUID', true)
-- on conflict (id) do update set is_admin = true;
