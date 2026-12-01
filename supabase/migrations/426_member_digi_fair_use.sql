-- A hidden fair use cap on DiGi for members (Justin, 1 December 2026).
--
-- Trial families get three DiGi messages a day and school pass families ten
-- in total, but a paying member had no cap at all. One account, or a script
-- with a stolen login, could send thousands of messages and every one is a
-- paid model call. Fifty a day is far above any real parent's day, so nobody
-- meets it in normal use; it is there for the account that is not a parent.
--
-- The number lives here beside trial_digi_daily_limit so it can move without
-- a deploy. The app falls back to 50 if this row is missing, so nothing
-- depends on the order this and the code arrive in. Safe to run twice.

insert into public.platform_config (key, value, note) values
  ('member_digi_daily_limit', '50'::jsonb,
   'DiGi messages a day for a paying member, counted across the whole family. A fair use ceiling no real parent should reach, never shown in the app until it is reached. The founder allowlist is never capped.')
on conflict (key) do nothing;
