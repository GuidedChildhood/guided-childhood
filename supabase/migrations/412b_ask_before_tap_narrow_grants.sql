-- Guided Childhood, Migration 412b
--
-- RECOVERED FROM THE DATABASE ON 1 DECEMBER 2026, NOT WRITTEN THAT DAY.
--
-- This ran against production on 30 November at 18:15:55, straight after
-- 412_ask_before_you_tap, and was never committed. It existed only as rows in
-- supabase_migrations.schema_migrations: live SQL with no source, which no
-- review ever saw and no checkout could reproduce.
--
-- It was found by the reconciliation Justin asked for on 1 December, which
-- compared every applied migration against the files, and is restored here
-- verbatim from the stored statements so the two agree again. Nothing is
-- re-run by restoring it: the ledger already holds it under this exact name,
-- which is why the name is kept rather than tidied into the 413+ range.
--
-- What it does, and why it followed 412 so closely: 412 created
-- ask_before_tap_answers and ask_before_tap_alerts and left the default grants
-- in place. This takes them back and hands out only what each caller needs,
-- which is read for a signed out visitor on the answers, and read for a signed
-- in parent on the alerts. Nothing may write through the public API.

revoke all on public.ask_before_tap_answers from anon, authenticated;
revoke all on public.ask_before_tap_alerts from anon, authenticated;
grant select on public.ask_before_tap_answers to anon, authenticated;
grant select on public.ask_before_tap_alerts to authenticated;
