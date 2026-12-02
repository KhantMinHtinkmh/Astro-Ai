create extension if not exists pgcrypto;

create table public.profiles(
  id uuid primary key references auth.users on delete cascade,
  display_name text not null default '',
  avatar_path text,
  lang text not null default 'my',
  created_at timestamptz default now());

create table public.wallets(
  user_id uuid primary key references auth.users on delete cascade,
  balance_mmk bigint not null default 0 check (balance_mmk >= 0));

create table public.wallet_ledger(
  id bigserial primary key,
  user_id uuid not null references auth.users on delete cascade,
  delta_mmk bigint not null,
  reason text not null,
  ref text,
  created_at timestamptz default now());

create table public.topups(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  amount_mmk bigint not null check (amount_mmk >= 1000),
  status text not null default 'pending' check (status in ('pending','paid','rejected','expired')),
  ref text unique,
  created_at timestamptz default now(),
  paid_at timestamptz);

create table public.entitlements(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  module text not null check (module in ('*','kp','trisakka','msann','numerology','muhurta','tarot')),
  plan text not null check (plan in ('free','standard','premium')),
  source text not null check (source in ('purchase','trial','key','admin')),
  starts_at timestamptz not null default now(),
  expires_at timestamptz);

create table public.charts(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  module text not null,
  name text not null default '',
  input jsonb not null,
  result jsonb,
  updated_at timestamptz default now(),
  deleted_at timestamptz,
  created_at timestamptz default now());

create table public.notifications(
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade,
  type text not null check (type in ('trial','announcement','update','remedy','system')),
  title text not null,
  body text not null default '',
  created_at timestamptz default now());

create table public.notification_reads(
  user_id uuid references auth.users on delete cascade,
  notification_id uuid references public.notifications on delete cascade,
  read_at timestamptz default now(),
  primary key(user_id, notification_id));

create table public.books(
  id text primary key,
  title text not null,
  description text not null default '',
  category text not null check (category in ('kp','course','other')),
  pages int,
  size_mb numeric(6,1),
  lang text default 'my',
  price_mmk int not null default 0,
  cover_path text,
  pdf_path text,
  preview_pages int default 3,
  sort int default 0,
  published boolean default true);

create table public.purchases(
  user_id uuid references auth.users on delete cascade,
  book_id text references public.books,
  price_mmk int not null,
  created_at timestamptz default now(),
  primary key(user_id, book_id));

create table public.courses(
  id text primary key,
  tab text not null check (tab in ('traditional','kp')),
  position int not null,
  title text not null,
  level text not null default '',
  grp text not null check (grp in ('violet','blue','orange')),
  body text default '',
  fee_mmk int,
  link text,
  published boolean default true);

create table public.access_keys(
  code_hash text primary key,
  module text not null,
  plan text not null,
  days int,
  bound_email text,
  used_by uuid,
  used_at timestamptz);

create table public.trial_checkouts(
  token uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  created_at timestamptz default now(),
  used_at timestamptz);
create unique index trial_checkouts_one_open on public.trial_checkouts(user_id) where used_at is null;

create table public.trial_grants(
  user_id uuid primary key references auth.users on delete cascade,
  phone_hash text not null unique,
  hours int not null,
  granted_at timestamptz default now());
