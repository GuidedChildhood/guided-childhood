-- Bonus jobs on the star chart (Justin, 1 December 2026).
--
-- "Time outside could be any day, so bonus I think." A job can now sit in the
-- chart's pink bonus band: an extra, any day, never a must. It stays an
-- ordinary job in every other way, so it ticks in both apps and its stars
-- count to the balance, the device timer and the passport like any other.
--
-- Additive and safe to run twice. The app reads a missing column as "not a
-- bonus job", so nothing depends on the order this and the code arrive in.

alter table public.family_quests
  add column if not exists is_bonus boolean not null default false;

comment on column public.family_quests.is_bonus is
  'True when the job sits in the star chart''s bonus band. Display only: the job earns and ticks like any other.';
