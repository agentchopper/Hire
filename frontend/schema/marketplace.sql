-- KaamSetu future Supabase schema placeholder.
-- This v1 app intentionally uses localStorage and does not connect to Supabase.
-- Keep RLS enabled when these tables are created in a future integration.

create type public.app_role as enum ('client', 'freelancer', 'admin');
create type public.kyc_status as enum ('not_started', 'draft', 'submitted', 'approved', 'rejected');
create type public.job_status as enum ('posted', 'interested', 'matched', 'accepted', 'in_progress', 'submitted', 'disputed', 'completed');

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null,
  display_name text not null,
  email text,
  phone text,
  location text,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table if not exists public.kyc_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  legal_name text not null,
  address text not null,
  document_type text not null,
  document_number text not null,
  proof_path text,
  status public.kyc_status not null default 'draft',
  reviewer_note text,
  is_locked boolean not null default false,
  submitted_at timestamptz,
  reviewed_at timestamptz
);

create table if not exists public.work_requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id),
  title text not null,
  description text not null,
  budget_inr integer not null,
  deadline date not null,
  category text not null,
  status text not null default 'open',
  suggestions_paused boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.work_requests(id) on delete cascade,
  freelancer_id uuid not null references public.profiles(id),
  status text not null default 'suggested',
  source text not null default 'system',
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.work_requests(id),
  client_id uuid not null references public.profiles(id),
  freelancer_id uuid not null references public.profiles(id),
  status public.job_status not null default 'posted',
  agreed_budget_inr integer not null,
  submission_note text,
  updated_at timestamptz not null default now()
);

-- Future work: storage buckets and policies for kyc-proofs, test-submissions,
-- sample-work; realtime publication for conversations and notifications; and
-- role-scoped RLS policies for every table above.
