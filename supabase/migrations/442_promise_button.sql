-- Guided Childhood — Migration 442
--
-- The promise button (Justin, 22 December 2026: "Yes" to the words and to this
-- change). A child can say "I need to show you something" without naming the
-- worry, and their parent can promise first that telling will not cost them
-- the phone. The words live in lib/kid/show-grown-up.ts; the plan and the
-- safeguarding check are in plans/2026-12-22-promise-button-plan.md.
--
-- 1. ask_before_tap_alerts takes one more key, 'show'. Still the key and the
--    time and nothing else: no reason, no words, no photo.
-- 2. ask_before_tap_alerts.reminders: how many times the parent's phone has
--    been told again because nobody has opened it. A count, so the job that
--    sends them can never send the same one twice.
-- 3. show_promises: who promised, for which child, which promise, when, and
--    when it was taken back. Which promise matters: a parent of a five year
--    old promises not to be cross, and that must never turn into a promise
--    about a phone because the child had a birthday.
--
-- A parent can read their own promises. Nothing writes through the public API:
-- the routes write with the service key after checking the child is theirs.
-- Rows go when the family or the child goes. app/api/cron/show-alerts deletes
-- alerts, and promises taken back, once they are 30 days old.
--
-- Supabase editor rules: idempotent, flat statements, safe to re-run.

alter table public.ask_before_tap_alerts
  drop constraint if exists ask_before_tap_alerts_situation_key_check;

alter table public.ask_before_tap_alerts
  add constraint ask_before_tap_alerts_situation_key_check
  check (situation_key in ('scam', 'photo', 'stranger', 'mean', 'upset', 'download', 'show'));

alter table public.ask_before_tap_alerts
  add column if not exists reminders smallint not null default 0;

create table if not exists public.show_promises (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  child_id uuid not null references public.children(id) on delete cascade,
  kind text not null check (kind in ('no_take', 'no_cross')),
  made_at timestamptz not null default now(),
  taken_back_at timestamptz
);

-- One standing promise per child.
create unique index if not exists show_promises_one_standing
  on public.show_promises (child_id) where taken_back_at is null;
create index if not exists show_promises_user on public.show_promises (user_id);

alter table public.show_promises enable row level security;

drop policy if exists "Parents read their own promises" on public.show_promises;
create policy "Parents read their own promises" on public.show_promises
  for select to authenticated using ((select auth.uid()) = user_id);

revoke all on public.show_promises from anon, authenticated;
grant select on public.show_promises to authenticated;
grant all on public.show_promises to service_role;
