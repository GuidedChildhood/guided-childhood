-- Guided Childhood — Migration 414
--
-- "Tell me what is happening" (DiGi feature G, the safer version, approved by
-- Justin 30 November 2026). Sits on top of feature F (migration 412).
--
-- A child can type a worry in their own words on Ask before you tap. A model
-- sorts it into one of F's six situations, or none, and the child sees F's
-- reviewed answer. The rules are in lib/kid/ask-box.ts.
--
-- WHAT THIS MIGRATION ADDS, AND WHAT IT DOES NOT
--
-- 1. children.ask_box_on: the parent's per child switch. False by default, so
--    no child gets the box until their parent turns it on, and the KID_ASK_BOX
--    config flag must be on as well.
-- 2. ask_before_tap_alerts.via: whether an alert came from F's tile ('tap') or
--    from G's Show my grown up after the box matched ('box'), so the parent's
--    card can open Is this OK? (feature A) instead. Still the key and the time.
--
-- There is NO column, table or log for what a child types. The words go to the
-- classify call and nowhere else; lib/kid/ask-box.test.ts reads this file and
-- fails if a text column ever appears here.
--
-- Supabase editor rules: idempotent, flat statements, safe to re-run.

alter table public.children
  add column if not exists ask_box_on boolean not null default false;

alter table public.ask_before_tap_alerts
  add column if not exists via text not null default 'tap';

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'ask_before_tap_alerts_via_check') then
    alter table public.ask_before_tap_alerts
      add constraint ask_before_tap_alerts_via_check check (via in ('tap', 'box'));
  end if;
end $$;
