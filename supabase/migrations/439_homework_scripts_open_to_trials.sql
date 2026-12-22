-- Three homework scripts open to families on a trial (Justin, 22 December 2026).
-- The Moment button had no homework words a trial could open at any age.
-- Only starter_set changes. No wording changes. Safe to run twice.
do $$
declare n int;
begin
  update public.scripts set starter_set = true
   where (sort_order, title) in (
     (1346, 'Homework Every Night is a Battle'),
     (108,  'Homework on a device with constant distraction'),
     (1108, 'Grades and screen time')
   );
  get diagnostics n = row_count;
  if n <> 3 then
    raise exception 'expected 3 homework scripts, matched %', n;
  end if;
end $$;
