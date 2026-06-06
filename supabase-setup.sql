-- Run this in the Supabase SQL editor.
-- It adds payment revenue tracking and a helper to expire old subscriptions.

alter table public.profiles
  add column if not exists subscription_expires timestamptz;

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan text not null,
  amount numeric(12, 2) not null default 0,
  phone text,
  reference text,
  transaction_id text unique,
  status text not null default 'success',
  paid_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists payments_paid_at_idx on public.payments (paid_at desc);
create index if not exists payments_user_id_idx on public.payments (user_id);

alter table public.payments enable row level security;

drop policy if exists "Users can read own payments" on public.payments;
create policy "Users can read own payments"
  on public.payments
  for select
  using (auth.uid() = user_id);

create or replace function public.expire_old_subscriptions()
returns integer
language plpgsql
security definer
as $$
declare
  expired_count integer;
begin
  update public.profiles
  set
    is_premium = false,
    plan = null
  where
    is_premium = true
    and subscription_expires is not null
    and subscription_expires <= now();

  get diagnostics expired_count = row_count;
  return expired_count;
end;
$$;
