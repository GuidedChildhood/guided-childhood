-- 417: the parent's own order for jobs (Justin, 1 December 2026: "ability to
-- switch order or drag").
--
-- One nullable number on the job. The star chart in the app, the A4 print,
-- the photo reader and the child's app all sort by it and then by the date
-- added (lib/quests/after-school.ts, byChartOrder), so a job with no number
-- simply sits where it always did. No new table, so no grants to add.

alter table public.family_quests add column if not exists sort_order integer;
