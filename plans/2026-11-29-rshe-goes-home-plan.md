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

## Phase 1

1. **Migration (next free number, claimed in the PR).**
   - `school_links.access_code` (nullable text): ties the hub's licence code
     to the school's newsletter link, set by Justin on the admin schools page
     beside licensed_until.
   - `school_weeks` (school_link code, year_group 0 to 13, module_id, week_of
     date, unique on school, year and week). Service role only; parents read
     through a definer function scoped to their own school_link.
   - `module_home_cards` (module_id primary key, learned, ask_one, ask_two,
     script_title, approved boolean). Rows in the database, like the scripts.
2. **Hub: "This week in RSHE"** (schools app, behind the code door): pick a
   year group and a module; it writes the week for that school. It also shows
   the ready to paste newsletter paragraph with the family link.
3. **Parent side: "This week at school" card** on Home for a family whose
   profile carries a school_link with a pick for their child's year group this
   week, showing the home card and linking the script. Families with no school
   are unchanged.
4. **Home cards for Key Stages 2 and 3** (18 modules, ages 7 to 14), drafted
   from each module's slides in `content/modules`, approved false until
   Justin reads them; only approved cards show.
5. **Release order for school families:** the class module of the week first;
   nothing unlocks ahead of the class; otherwise by stage as now.

## Checks

Type check, the wiring guards, design tells, AI tells on every card, the
schools pilot door and taster wall checks, a test for the week picker and the
definer function scope. Screens at 390px and 1280px. The migration waits for
Justin's yes before it goes live.

## Phase 2 (not now)

The remaining 16 home cards (EYFS, KS1, KS4, KS5), the newsletter paragraph
sent automatically, and measuring the pilot: card opens, questions used,
trial to paid.
