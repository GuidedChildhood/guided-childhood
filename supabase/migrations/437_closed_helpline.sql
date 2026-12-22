-- 437: take a closed crisis line out of the KS4 lesson (22 December 2026).
--
-- Papyrus HOPELINE247 stopped operating in September 2026, when the charity went
-- into administration. DiGi was corrected in PR 1746; ks4-29 was logged then as
-- still to do, and it tells teachers to read the number aloud to a class.
-- Shout (text SHOUT to 85258) takes its place: open day and night, any age, and
-- already on our own checked list in lib/digi/uk-routes.ts.
--
-- Words only. All or nothing, and a second run changes nothing.

do $$
declare s text; n text; r record; hits int; before_slides int; after_slides int;
begin
  select slides::text, teacher_notes::text, jsonb_array_length(slides::jsonb) into s, n, before_slides
    from schools.school_lessons where module_id = 'ks4-29-did-not-go-looking' for update;
  if s is null then raise exception '437: lesson not found'; end if;
  if (s || n) !~* 'hopeline|068 ?4141|papyrus' then raise notice '437: already done'; return; end if;

  for r in select * from (values
  (1, 'HOPELINE247 on 0800 068 4141 for anyone under 35, or worried about somebody else.', 'Or text SHOUT to 85258, any age, day or night.'),
  (2, 'HOPELINE247 is 0800 068 4141 under 35.', 'Shout is by text: SHOUT to 85258, at any age.'),
  (3, 'Samaritans at any age, Childline under 19 and HOPELINE247 under 35.', 'Samaritans at any age, Childline under 19 and Shout by text at any age.'),
  (4, 'Samaritans 116 123, Childline 0800 1111, HOPELINE247 0800 068 4141, and Report Harmful Content.', 'Samaritans 116 123, Childline 0800 1111, Shout by text on 85258, and Report Harmful Content.'),
  (5, 'Samaritans, Childline, PAPYRUS and SWGfL', 'Samaritans, Childline, Shout and SWGfL'),
  (6, 'HOPELINE247 is 24 hours for under 35s and for anyone worried about a young person.', 'Shout is by text, 24 hours, for any age. The line it replaced here closed in September 2026.')
  ) v(i, old, new) order by i loop
    hits := (length(s || n) - length(replace(s || n, r.old, ''))) / length(r.old);
    if hits <> 1 then raise exception '437: phrase % found % times, expected 1', r.i, hits; end if;
    s := replace(s, r.old, r.new);
    n := replace(n, r.old, r.new);
  end loop;

  update schools.school_lessons set slides = s::jsonb, teacher_notes = n::jsonb
   where module_id = 'ks4-29-did-not-go-looking';

  select jsonb_array_length(slides::jsonb) into after_slides
    from schools.school_lessons where module_id = 'ks4-29-did-not-go-looking';
  if after_slides <> before_slides then raise exception '437: slide count moved'; end if;
  if (s || n) ~* 'hopeline|068 ?4141|papyrus' then raise exception '437: the closed line is still there'; end if;
  if s !~ '116 123' or s !~ '0800 1111' or s !~ '85258' then raise exception '437: a live route was lost'; end if;
end $$;
