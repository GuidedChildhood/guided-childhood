-- 446: how a lead said yes to emails (2 January 2027, the family phone plan).
--
-- The ICO asks us to keep a record of who consented, when, and how: which form,
-- which words. starter_leads already holds who (email) and when
-- (marketing_consent_at, migration 396). This is the how: a short slug naming
-- the form and the version of the words beside the unticked box, for example
-- phone-plan-result-v1. The words each slug stands for are kept in code
-- (lib/phone-plan/consent.ts), so a slug always reads back to the exact
-- sentence the parent saw.
--
-- Written only when a box is ticked. Leaving a box empty never clears it, the
-- stop link in every email does (marketing_consent false, unsubscribed_at).

alter table public.starter_leads
  add column if not exists marketing_consent_source text
    check (marketing_consent_source is null
      or (marketing_consent_source ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(marketing_consent_source) <= 60));

comment on column public.starter_leads.marketing_consent_source is
  'How the yes was given: the form and the version of the consent words, e.g. phone-plan-result-v1. The words live in lib/phone-plan/consent.ts. Set with marketing_consent_at when a box is ticked.';
