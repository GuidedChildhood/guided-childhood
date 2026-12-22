-- A parent cannot mark themselves as paid. Again.
--
-- Migration 175 (8 August 2026) locked these columns by taking the table wide
-- UPDATE grant away and giving nineteen columns back by name. Migration 205
-- (18 August) gave the table wide grant back, because every column added since
-- had silently become unwritable and three setup steps could not save. That fix
-- was right about the bug and undid the lock with it: found 22 December 2026,
-- when any signed in parent could again set subscription_status to 'active', or
-- restart their free days, from a browser console. Nobody had.
--
-- So the lock is a trigger this time, not a grant. It names the columns a
-- parent may NOT change, so a new ordinary column just works and nobody has a
-- reason to hand the table grant back.
--
-- The service role (Stripe webhook, trial start, plan choice, the free week)
-- and the database owner pass straight through. current_user is the role the
-- request runs as, so the function must stay security invoker.
--
-- stripe_customer_id may be set once, because checkout writes it with the
-- parent's own client, and never changed after that.
--
-- Safe to run twice.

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

drop trigger if exists guard_paid_columns on public.profiles;
create trigger guard_paid_columns
  before update on public.profiles
  for each row execute function public.guard_paid_columns();
