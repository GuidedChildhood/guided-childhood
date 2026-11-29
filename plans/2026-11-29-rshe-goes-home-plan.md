# The RSHE scheme that goes home: Phase 1 (29 November 2026)

Justin, 28 November: "The RSHE scheme that goes home" is the schools headline
(yes), the class level weekly pick (yes), and Phase 1 (yes). Context: Oak gives
schools a free RSHE curriculum; ours is the scheme whose lessons go home, which
is what the revised RSHE guidance (paras 56 to 59, the parent portal) and KCSIE
2026 (paras 166 and 172, parents in the online safety plan) ask for.

## The rule this keeps

The schools app holds no pupil data and no teacher accounts (schools/lib/access.ts,
shared/schools-taught.ts). The weekly pick is a fact about a school's
timetable ("Year 6 is doing module X this week"), never about a child. No
child is named, no lesson state is stored for a child. Justin approved this
reading on 28 November.

## Phase 1, as built (simpler than first drafted)

Two finds on 29 November changed the plan. Every one of the 37 lessons already
carries a reviewed parent note (`taught`, `family_question`), so no new home
card table or drafts were needed. And teachers already press "mark delivered"
with the class names (schools.lesson_records, migration 391, `year_groups`),
which is the class level weekly fact, recorded after the lesson. So no
separate weekly pick screen either.

1. **Migration 410.** `lesson_records.share_ref` (written by markDelivered
   from the same verified cookie), `school_links.share_ref` (founder sets it
   for newsletter link families), and `class_this_week(p_year)`, a definer
   function scoped to the caller's own school.
2. **Home card "This week at school"** (`components/home/ClassWeekCard.tsx`),
   second in the one slot's needs, after a waiting DiGi question.
3. **Release:** the card shows only after the class had the lesson, for 14
   days. Families with no school are unchanged.

## Checks

Type check (both apps), wiring guards, design tells, AI tells, the home slot
guard, and a rolled back dry run of 410 against the live schema. Screens at 390px and 1280px. The migration waits for
Justin's yes before it goes live.

## Phase 2 (not now)

A share_ref field on the admin schools page, the newsletter paragraph
sent automatically, and measuring the pilot: card opens, questions used,
trial to paid.
