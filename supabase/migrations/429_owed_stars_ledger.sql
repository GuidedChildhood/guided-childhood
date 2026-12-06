-- 429: owed stars become a real ledger (Justin, 5 December 2026).
--
-- "Timer does not seem to deduct time used when timer runs", and: extending
-- time "goes into debt amount", a child's ask can "run as a debt amount for
-- future jobs".
--
-- Since migration 080 a gift of screen time was paid back by ONE approved
-- job, however big the gift, "a gesture, never a ledger". So thirty minutes
-- on the TV cost nothing and the first job afterwards cleared it. Now the
-- stars a block could not pay for are owed, and each approved job pays its
-- own stars towards the oldest debt before anything is spendable again.
--
--   gift_debts.stars_paid     how much of stars_owed has been paid back
--   gift_debts.session_id     the timer block the debt belongs to, so stopping
--                             early only owes the minutes actually used
--   device_sessions.debt_minutes  the part of a block nothing paid for
--
-- Additive and defaulted, so every existing row reads exactly as before:
-- an open debt has paid nothing yet, and no old session carries debt.
alter table public.gift_debts add column if not exists stars_paid int not null default 0;
alter table public.gift_debts add column if not exists session_id uuid;
alter table public.device_sessions add column if not exists debt_minutes int not null default 0;
create index if not exists gift_debts_by_session on public.gift_debts (session_id) where session_id is not null;
