-- 416: the fridge chart photo streak (Justin, 30 November 2026: "yes photo
-- streak works").
--
-- One row per child per star week in which a photo of their printed After
-- school chart was read. Nothing about the photo itself is kept (the photo is
-- never stored, see app/api/quests/after-school/photo); this only records that
-- the week was collected, so next week's sheet can say "3 Sundays in a row".
-- A week is a Monday (week_start), the same star week the rest of the app
-- counts in. Reading the chart twice in one week is still one row.

create table if not exists public.chart_photo_weeks (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  child_id    uuid not null references public.children(id) on delete cascade,
  week_start  date not null,
  created_at  timestamptz not null default now(),
  unique (child_id, week_start)
);

create index if not exists idx_chart_photo_weeks_child on public.chart_photo_weeks(child_id, week_start desc);

alter table public.chart_photo_weeks enable row level security;

drop policy if exists "Parents manage their own chart photo weeks" on public.chart_photo_weeks;
create policy "Parents manage their own chart photo weeks" on public.chart_photo_weeks for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update, delete on public.chart_photo_weeks to authenticated;
