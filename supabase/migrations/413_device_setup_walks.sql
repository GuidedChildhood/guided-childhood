-- Guided Childhood, Migration 413 (was 411, renumbered on 1 December 2026: it
-- collided with 411_the_real_evidence_and_orbits_voice, which was applied
-- first and keeps the number).
--
-- THE LEDGER WAS MOVED WITH IT. This migration had already been applied to
-- production, at 09:01 that morning, under the name 411_device_setup_walks.
-- Renaming the file alone would have left the database saying 411 and the
-- repository saying 413, which is the drift that made the collision hard to
-- see in the first place. So supabase_migrations.schema_migrations was updated
-- to 413_device_setup_walks in the same change, and npm run migration-ledger
-- checks the two lists still agree.
-- Set it up with me (DiGi feature D, Justin, 30 November 2026).
-- Plan: plans/2026-11-30-digi-d-and-e-plan.md. PR 1769.
--
-- DiGi walks a parent through the parental controls on one real screen or
-- account, one step per screen, and the steps are ticked as they go. That needs
-- somewhere to keep a half finished walk, and device_setup_progress cannot be
-- it: a row there already MEANS done to the passport (every reader counts
-- status <> 'not_owned', migrations 090, 169, 306), so a walk saved there half
-- way would tell a parent their child's iPad is set up when three of the seven
-- steps are.
--
-- So one row per walk here, and the walk writes the ordinary done row into
-- device_setup_progress only when the last step is answered. Nothing that reads
-- the passport changes.
--
-- The steps themselves live in code (lib/setup-with-me/), each with the maker's
-- help page and the day it was read, because a step id is a promise that the
-- path was checked, and a guard test is what holds that promise. This table
-- stores ids only.
--
-- Supabase editor rules: idempotent creates, no DO blocks, no semicolons inside
-- string literals, flat statements only.

create table if not exists public.device_setup_walks (
  id                uuid        primary key default gen_random_uuid(),
  user_id           uuid        not null references auth.users(id) on delete cascade,
  child_id          uuid        references public.children(id) on delete cascade,
  -- The screen in the house, when the walk is for one. Null for an account
  -- (TikTok, Roblox) or the broadband, which are not screens.
  family_device_id  uuid        references public.family_devices(id) on delete cascade,
  -- The walk: a device_guides key (iphone, switch, roblox, home_broadband).
  platform_key      text        not null check (char_length(platform_key) between 1 and 40),
  -- For broadband, which provider. Null everywhere else.
  variant           text        check (variant is null or char_length(variant) between 1 and 40),
  steps_done        text[]      not null default '{}',
  -- Answered "not for us yet". A family decision, kept apart from done so the
  -- record never claims a setting is on when it is not.
  steps_skipped     text[]      not null default '{}',
  started_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  finished_at       timestamptz,
  -- Set when a finished walk is opened again after a big software update.
  rechecked_at      timestamptz
);

create unique index if not exists uq_device_setup_walks
  on public.device_setup_walks (user_id, child_id, platform_key, family_device_id)
  nulls not distinct;

create index if not exists idx_device_setup_walks_user
  on public.device_setup_walks (user_id, updated_at desc);

alter table public.device_setup_walks enable row level security;

drop policy if exists "device_setup_walks_own" on public.device_setup_walks;

create policy "device_setup_walks_own" on public.device_setup_walks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update, delete on public.device_setup_walks to authenticated;
grant all on public.device_setup_walks to service_role;
revoke all on public.device_setup_walks from anon;

comment on table public.device_setup_walks is
  'One row per Set it up with me walk: which verified steps (lib/setup-with-me) a parent has ticked or answered not for us yet, on one screen or account for one child. Finishing writes the done row in device_setup_progress.';
