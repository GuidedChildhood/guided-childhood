-- The RSHE scheme that goes home, Phase 1 (Justin, 28 November 2026).
-- Plan: plans/2026-11-29-rshe-goes-home-plan.md.
-- Applied live 29 November 2026 on Justin's "Migrate".
--
-- When a teacher marks a lesson delivered (schools/app/records/actions.ts),
-- the families of that school whose child is in that year group see it on
-- Home that week: what the class learned and the question to ask at the
-- table, both from the lesson's own parent note. No new step for the teacher,
-- no new content to approve: every lesson already carries a parent note.
--
-- WHAT IS STORED. A fact about a school's timetable, never about a child:
-- "this school taught this lesson to Year 6 on Tuesday". lesson_records
-- already holds exactly that (migration 391, year_groups, no pupil data).
-- This adds the school's share ref beside the records pseudonym, because the
-- two are HMACs of the same access code under different secrets, and the
-- parents side only ever knows the share ref (profiles.school_share_ref,
-- migration 386). The schools app computes both from the cookie at the moment
-- of writing; neither app ever stores or sends the code.
--
-- Families who came in by the newsletter link (profiles.school_link) reach
-- the same rows once the founder writes that school's share ref on its link
-- row (scripts/school-share-ref.mjs prints it).
--
-- RELEASE. A card appears only after the class has had the lesson, so nothing
-- reaches home ahead of the classroom.

alter table schools.lesson_records
  add column if not exists share_ref text
    check (share_ref is null or share_ref ~ '^[0-9a-f]{8}$');

create index if not exists idx_lesson_records_share_ref
  on schools.lesson_records (share_ref, delivered_on)
  where share_ref is not null and status = 'delivered';

comment on column schools.lesson_records.share_ref is
  'The school''s parent share ref (shared/parent-share.ts), written with the row so the school''s own families can see what their child''s year group was taught this week. Null on rows written before migration 410.';

alter table public.school_links
  add column if not exists share_ref text
    check (share_ref is null or share_ref ~ '^[0-9a-f]{8}$');

comment on column public.school_links.share_ref is
  'The share ref of the school''s access code, set by the founder, so newsletter link families see what their child''s class was taught. Null means the link is attribution only for this purpose too.';

-- What this parent's school taught their child's year group in the last
-- fortnight, newest first, with the lesson's parent note. Definer, because
-- lesson_records and school_lessons are service role only. A parent can only
-- ask about their own school: the ref comes from their own profile, never
-- from the caller. The year group is the caller's, from their child's date of
-- birth, and names only which class's timetable to read.
create or replace function public.class_this_week(p_year int)
returns table (module_id text, title text, delivered_on date, taught text, family_question text)
language sql
stable
security definer
set search_path = public, schools
as $$
  with mine as (
    select coalesce(p.school_share_ref, l.share_ref) as ref
    from public.profiles p
    left join public.school_links l on l.code = p.school_link and l.active
    where p.id = auth.uid()
  )
  select distinct on (r.lesson_key)
    r.lesson_key,
    s.title,
    r.delivered_on,
    s.parent_note->>'taught',
    s.parent_note->>'family_question'
  from mine
  join schools.lesson_records r on r.share_ref = mine.ref
  join schools.school_lessons s on s.module_id = r.lesson_key
  where mine.ref is not null
    and p_year between 0 and 13
    and r.subject = 'digital'
    and r.status = 'delivered'
    and r.delivered_on >= current_date - 13
    and p_year = any (r.year_groups)
  order by r.lesson_key, r.delivered_on desc
$$;

revoke all on function public.class_this_week(int) from public, anon;
grant execute on function public.class_this_week(int) to authenticated;
