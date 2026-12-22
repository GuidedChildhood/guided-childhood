-- Founding parents test (Justin, 22 December 2026): fourteen days with
-- everything open for families who drifted, started by one tap on a signed link
-- (lib/founding-test.ts). trial_ends_at still decides whether the app is open.
-- This second date only lifts the trial's limits, so when it passes the family
-- is back to the ordinary rules with nothing to undo.
--
-- Needs migration 440 first. Safe to run twice.

alter table public.profiles add column if not exists open_access_until timestamptz;

comment on column public.profiles.open_access_until is
  'Founding parents test: until this moment DiGi and scripts have no trial limits. Written by the service role only.';

drop policy if exists "A founding parent sees every script" on public.scripts;
create policy "A founding parent sees every script"
  on public.scripts for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid()
        and open_access_until > now()
        and trial_ends_at > now()
    )
  );

-- The same lock as 440, with the new date in it.
create or replace function public.guard_paid_columns()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') and (
       new.id is distinct from old.id
    or new.created_at is distinct from old.created_at
    or new.subscription_status is distinct from old.subscription_status
    or new.subscription_tier is distinct from old.subscription_tier
    or new.is_founder is distinct from old.is_founder
    or new.trial_ends_at is distinct from old.trial_ends_at
    or new.trial_started_at is distinct from old.trial_started_at
    or new.open_access_until is distinct from old.open_access_until
    or new.plan_choice is distinct from old.plan_choice
    or new.plan_choice_at is distinct from old.plan_choice_at
    or new.school_link is distinct from old.school_link
    or (old.stripe_customer_id is not null
        and new.stripe_customer_id is distinct from old.stripe_customer_id)
  ) then
    raise exception 'This part of the account can only be changed by us'
      using errcode = '42501';
  end if;
  return new;
end;
$$;
