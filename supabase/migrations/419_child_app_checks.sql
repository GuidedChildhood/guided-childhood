-- Guided Childhood, Migration 419 (claimed as 412, renumbered on 1 December 2026 when another 412 landed first)
-- The family online safety plan (DiGi feature E, Justin, 30 November 2026).
-- Plan: plans/2026-11-30-digi-d-and-e-plan.md. PR 1772.
--
-- The plan is one living page per child, and it is built from rows that
-- already exist: family_devices, device_setup_progress and device_setup_walks
-- for the screens and their settings, script_completions for the hard
-- conversations, lesson_completions for the lessons, family_agreements, and
-- passport_pages for the stamps on the way to sixteen.
--
-- One thing had no home. When a parent asks DiGi about an app before their
-- child downloads it (feature C, PR 1753), the answer is a chat message and
-- nothing records that the app was looked at for this child. So the plan's
-- "apps we have checked" list had nothing to read. This is that record: one row
-- per child and app, the day it was last checked. The slug is one of the apps
-- in lib/app-safety/apps.ts; no words from the chat are kept.
--
-- Supabase editor rules: idempotent creates, no DO blocks, no semicolons inside
-- string literals, flat statements only.

create table if not exists public.child_app_checks (
  user_id     uuid        not null references auth.users(id) on delete cascade,
  child_id    uuid        references public.children(id) on delete cascade,
  app_slug    text        not null check (char_length(app_slug) between 1 and 60),
  checked_at  timestamptz not null default now()
);

create unique index if not exists uq_child_app_checks
  on public.child_app_checks (user_id, child_id, app_slug) nulls not distinct;

alter table public.child_app_checks enable row level security;

drop policy if exists "child_app_checks_own" on public.child_app_checks;

create policy "child_app_checks_own" on public.child_app_checks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update, delete on public.child_app_checks to authenticated;
grant all on public.child_app_checks to service_role;
revoke all on public.child_app_checks from anon;

comment on table public.child_app_checks is
  'An app a parent checked with DiGi before their child downloaded it (feature C), one row per child and app. Read by the family online safety plan. Holds the app slug and the date only.';
