-- Smart Business Manager: initial multi-tenant foundation
create extension if not exists pgcrypto;

create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'My Business',
  currency text not null default 'PKR',
  address text,
  phone text,
  logo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index businesses_owner_idx on public.businesses(owner_id);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.bootstrap_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles(id, full_name) values (new.id, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  insert into public.businesses(owner_id, name) values (new.id, coalesce(nullif(new.raw_user_meta_data ->> 'business_name',''), 'My Business'));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.bootstrap_user();

alter table public.profiles enable row level security;
alter table public.businesses enable row level security;
create policy "Users can read own profile" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "Users can update own profile" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "Users can read own businesses" on public.businesses for select to authenticated using (owner_id = (select auth.uid()));
create policy "Users can update own businesses" on public.businesses for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "Users can create own businesses" on public.businesses for insert to authenticated with check (owner_id = (select auth.uid()));

-- Transactional tables will reference businesses.id and receive matching RLS policies
-- in subsequent migrations. Never expose service-role credentials in the browser.
