-- The big picture star chart (Justin, 1 December 2026: "needs to be even
-- bigger text, less jobs, and needs image, as he is 5 and can't fully read").
-- A parent chooses it per child on the Jobs and star chart page. Null means
-- the standard chart, so every existing family prints exactly as before.
alter table public.children
  add column if not exists chart_style text
  check (chart_style is null or chart_style in ('standard', 'picture'));
