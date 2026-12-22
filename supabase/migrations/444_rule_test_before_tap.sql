-- Test before tap (DiGi plan Day 10, plans/2026-12-22-test-before-tap-plan.md).
-- A rule DiGi drafts from a failed test is run against the suite before
-- Justin can approve it: its own failed case plus the safety cases, with and
-- without the rule. The counts are stored here and the approve button only
-- appears when nothing got worse (lib/digi/rule-test.ts,
-- app/api/digi/rules/decide). Only test questions, never family data.
--
-- Needs migration 384 first. Additive and safe to run twice.

alter table public.digi_rule_proposals add column if not exists test_case jsonb;
alter table public.digi_rule_proposals add column if not exists tested_at timestamptz;
alter table public.digi_rule_proposals add column if not exists fixes integer;
alter table public.digi_rule_proposals add column if not exists breaks integer;
alter table public.digi_rule_proposals add column if not exists test_detail jsonb;

comment on column public.digi_rule_proposals.test_case is
  'The failed test case itself, so a rotating or kept case can be run again with the rule.';
comment on column public.digi_rule_proposals.fixes is
  'Cases that failed without the rule and passed with it, on the test run at tested_at.';
comment on column public.digi_rule_proposals.breaks is
  'Cases that passed without the rule and failed with it, or gained a safety flag. Above nought, the rule cannot be approved.';
