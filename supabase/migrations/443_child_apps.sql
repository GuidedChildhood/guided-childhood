-- Guided Childhood, Migration 443
-- The apps a child uses, as their parent told us (Justin, 22 December 2026).
-- Plan: plans/2026-12-22-settings-tutorials-and-app-alerts-plan.md.
--
-- "develop system in app that somehow works out what app they might be using
-- and alerts them to correct age related settings."
--
-- We ask, we never watch. Apple hides app names from other apps, Google Play
-- restricts reading installed apps, and reading a child's phone is not how we
-- work. So a row here exists only because a parent tapped it.
--
-- child_app_checks (415) is a different fact: an app the parent ASKED DiGi
-- about before a download. This is an app the child HAS, or does not have yet.
--
-- The settings themselves stay in device_setup_walks, and an alert DiGi has
-- raised stays in digi_prompts by its source, so nothing is counted twice.
--
-- Supabase editor rules: idempotent creates, no DO blocks, no semicolons inside
-- string literals, flat statements only.

create table if not exists public.child_apps (
  user_id      uuid        not null references auth.users(id) on delete cascade,
  child_id     uuid        not null references public.children(id) on delete cascade,
  -- One of the apps in lib/app-safety/apps.ts.
  app_slug     text        not null check (char_length(app_slug) between 1 and 60),
  -- uses, or not_yet, which is a family decision and is never asked again
  -- until the child is in the next age band.
  answer       text        not null check (answer in ('uses', 'not_yet')),
  -- The child's age band on the day, so a move up a band can be noticed.
  age_band     text        check (age_band is null or char_length(age_band) between 1 and 10),
  answered_at  timestamptz not null default now(),
  primary key (user_id, child_id, app_slug)
);

create index if not exists idx_child_apps_uses
  on public.child_apps (answered_at) where answer = 'uses';

alter table public.child_apps enable row level security;

drop policy if exists "child_apps_own" on public.child_apps;

create policy "child_apps_own" on public.child_apps
  for all using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and exists (select 1 from public.children c where c.id = child_id and c.parent_id = auth.uid())
  );

grant select, insert, update, delete on public.child_apps to authenticated;
grant all on public.child_apps to service_role;
revoke all on public.child_apps from anon;

comment on table public.child_apps is
  'The apps a parent says their child uses, or does not have yet. Told to us by the parent, never read from a device. Holds the app slug, the answer, the age band and the date only.';
