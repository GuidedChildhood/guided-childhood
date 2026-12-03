-- The day sheet (Justin, 3 December 2026: "Build best option you think works
-- the best"). A third chart style beside standard and picture: one day on
-- one sheet, for a child who cannot read yet. Only the check is widened, so
-- every child prints exactly as before until a parent switches it on.
alter table public.children drop constraint if exists children_chart_style_check;
alter table public.children
  add constraint children_chart_style_check
  check (chart_style is null or chart_style in ('standard', 'picture', 'day'));
