# The passport page tells a parent what to do, step by step (1 December 2026)

Justin, 30 November, with a screenshot of the page: "I want parents to click
this page and know exactly what to do step by step to achieve the passport."
A small burgundy passport, in motion, top right, opening a page per stage and
ending complete at 16. The reason said plainly: no cliff edge at 16, education
all the way to social media access. From any age, with a catch up for a child
who joins after five. Simple screen, wired in, working with the child's app.

## What the review found

The parts exist, the page hides them. The one next step, the count and the
catch up words are all built (passport-today, page-count, passport-pass), but
on a phone the first screen is five medallions and no instruction, and catch
up sits inside the folded "full book and the record". Three rules disagreed
about earlier pages: optional (decision 9, 17 October), needed for the Road to
16 guide, needed for the certificate.

## The catch up rule (Justin chose, 1 December)

An earlier page is stamped by passing its big check together: five questions,
four right. The certificate at 16 keeps needing all five stamps. This replaces
decision 9. Nothing else earns a stamp, and a stamp never comes off.

## Build

1. **Rule.** `isStageStamped` takes the child's current stage: a page below it
   is stamped once its check is passed. `stampedStages` stores it (the stored
   lesson count on the row says honestly how many lessons were done). The
   parent check route stores the stamp at the pass.
2. **The steps card**, straight under the picture, in place of the lone Next
   card: the why in one sentence, then three numbered steps with their counts
   (lessons on the child's app, your talks, the big check), the next one lit
   with its button, from the one writer (`passportNext`). Below, "Catch up"
   rows for earlier pages, each with its check button. "Every step" opens the
   full list from `loadRecordBook`, the same rows the child's app reads.
3. **The next step crosses pages.** When this page has nothing this week,
   `passportNext` offers the oldest catch up check (plan step 5 of the
   16 October journey plan, never built).
4. **The small passport**, top right of the header: `PassportCover` composed
   with a GSAP timeline. Opens, turns a page per stage (the friend in colour
   when stamped), ends on the sixteen page. Plays once, replays on tap, still
   for reduced motion. Certificate wording stays locked ("completed the
   preparation").
5. **The child's app** says the same about earlier pages: one check with your
   grown up.

## Not in this PR

Rebuilding the picture, the full flip book, the printables, any new push.

## Checks

Type check, wiring, design tells, AI tells, the passport guards, a test for
the rule and for the cross page step. Screens at 390 and 1280, sent to Justin
BEFORE it is called done (15 August lesson: approved in prose, rejected on
sight). No migration.
