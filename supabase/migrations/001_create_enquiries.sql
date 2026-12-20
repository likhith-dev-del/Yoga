-- Migration: Create enquiries table for Master J Yoga lead generation
-- Security model: Public (anon) visitors can ONLY submit (INSERT) enquiries.
-- No public SELECT, UPDATE, or DELETE policies are granted, protecting customer privacy.
-- Admin access should be handled via authenticated admin roles or server-side Edge Functions
-- using the service role key (never exposed in frontend code).

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(full_name) <= 120),
  email text not null check (char_length(trim(email)) >= 5 and char_length(email) <= 180 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text not null check (char_length(trim(phone)) >= 7 and char_length(phone) <= 40),
  program text not null check (char_length(trim(program)) >= 2 and char_length(program) <= 120),
  preferred_date date,
  message text check (message is null or char_length(message) <= 2000),
  contact_consent boolean not null check (contact_consent = true),

  -- Future scalability fields (not exposed in initial public form UI)
  voice_callback_consent boolean not null default false,
  status text not null default 'new' check (status in ('new', 'contacted', 'scheduled', 'archived')),
  whatsapp_followup_clicked boolean not null default false,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index for future admin dashboard sorting and filtering
create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);

-- Automatically maintain updated_at on future admin updates
create or replace function public.set_enquiries_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row
  execute function public.set_enquiries_updated_at();

-- Enable Row Level Security
alter table public.enquiries enable row level security;

-- Lock down default privileges explicitly
revoke all on table public.enquiries from anon, authenticated;
grant insert (full_name, email, phone, program, preferred_date, message, contact_consent)
  on table public.enquiries to anon, authenticated;

-- Allow public visitors to submit enquiries ONLY (no reading, editing, or deleting)
drop policy if exists "Allow public enquiry submissions" on public.enquiries;
create policy "Allow public enquiry submissions"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (contact_consent = true);

-- Note: No SELECT, UPDATE, or DELETE policies exist for anon/authenticated.
