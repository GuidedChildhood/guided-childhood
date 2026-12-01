# After school list (30 November 2026)

Approved by Justin, 30 November 2026: "all needs to be wired in".

1. Page /dashboard/quests/after-school, child tabs, reachable from Quests and the chart builder.
2. One add box plus Homework and Home chips; typing your own works the same.
3. Add for everyone.
4. Every job is a real quest, weekdays, before screens on by default (toggle), so the existing screen gate holds the timer.
5. Fridge print: one A4 per child, Monday to Friday star boxes, screens unlocked strip, QR to the photo page.
6. Photo to update: vision call on DIGI_MODEL, structured ticks only, parent confirms, normal approve path, photo never stored.
7. Bug: curriculum objectives leaking into "Your jobs, already on the board" on the star chart builder.

## Round 2 (Justin, 30 November 2026 evening)

"This all needs to be one beautiful chart... all job just starting with after school section... all on one page for jobs and easy to use... Apple style UX... make sure preview and print button works." Reference: a Pinterest "MY STAR CHART" (coloured title, coloured day pills, a picture per job, rainbow star boxes, bonus stars, a cheerful footer).

1. One chart per child with every job on it, After school (before screens) first, then the rest of their jobs, then bonus stars.
2. The chart previews live on the same page as the list, with one Print button beside it.
3. Print works in the installed iPhone app too (printOrOpen falls back to opening the print page in Safari).

## Round 3 (Justin, 30 November 2026 night): "Next build"

1. A cut out star sheet printed after each child's chart: one happy star per box the week needs, in that day's colour, the same size as the chart's boxes, plus gold super stars for Bonus stars. On by default, a switch turns it off.
2. Copy a list from one child to another ("Same as Alma"), then take off what does not fit.

## Round 4 (Justin, 30 November 2026 night): "Yes photo streak works"

A photo streak per child: every week a chart photo is read counts, and next week's sheet shows "N Sundays in a row" beside last week's total. A missed week quietly restarts it, never a telling off. Migration 416 (chart_photo_weeks), applied by the parent session.

## Round 5 (Justin, 30 November 2026 late): one picker, one chart

> "The after school and jobs should all be in one job picker and one chart
> combined, making it super intuitive, starting with the common after school
> jobs then the other jobs, and should update done if they run it by the chart
> or on the app or both. Plan and organise, totally easy to use, wired on the
> chart. Best app way to use and best looking printable."

### What exists today (the problem)

A parent can pick jobs in three places and print three different charts:

| Picking jobs | Printing a chart | Marking done off the app |
| --- | --- | --- |
| Manage jobs, Add a job tab (JobPicker, age ranked rows) | /dashboard/quests/print (weekly tick sheet) | Approve ticks on the Quests page |
| After school list (chips, before screens) | /dashboard/printables/star-chart (typed builder, own job list) | fridge-week: type a star total for the paper week |
| Star chart builder (its own menu of 18) | /dashboard/quests/after-school/print (the new A4 chart) | Photo of the chart (this week's work) |

Each one is fine alone. Together they are the opposite of easy: which do I use?

### The one place: Jobs and star chart

One page, /dashboard/quests/after-school (the URL stays, so no link breaks),
titled "Jobs and star chart". Per child tab, top to bottom:

1. **The chart, live.** The same chart that prints, with this week laid on.
   A box fills from whichever way the job got done: the child ticked it in
   their app (dashed, waiting on you, tap to agree), you tapped it here, or
   the Sunday photo read it off the fridge. **Tap any box up to today to mark
   it done**, tap a filled one to take it back. Both ways count once, never
   twice (the approve path already refuses a second tick for the same job
   and day).
2. **Add a job.** One box. Under it the common after school jobs first
   (Reading record, TTRS, Spelling, Shoes and bag away...), then "More jobs"
   for this child's age (the JobPicker list, the same ranked ideas Manage
   jobs uses). The before screens switch is set for you by which list the
   job came from, and you can flip it.
3. **The jobs, in two groups**, exactly as the chart prints them:
   "After school, before screens" then "My other jobs". Tap a row to set its
   days (school days, every day, weekends), its stars, before screens, or
   take it off. Flip before screens and the row moves group on the chart.
4. **Print and photo.** Print this week (A4, chart plus stars to cut out),
   and on Sundays the photo card leads.

### Folded in, not deleted

- Manage jobs, Add a job tab: becomes a link card to the one page. The two
  waiting tabs (agree a tick, the child's own asks) stay, they are approvals.
- /dashboard/quests/print: redirects to the one print.
- /dashboard/printables/star-chart for a signed in family: redirects to the
  one page. The builder stays only for the free Starter Pack and the child's
  link (/k/[token]), where there is no family account to read jobs from.
- fridge-week (type a total): stays for families with no list yet; the chart
  card says "or snap the chart" first.
- Every "Build your star chart" and "Print the sheet" link points here.

### The printable

The A4 chart already shipped is the one chart. Kept: rainbow name, day
colours, two sections, the three step footer, the QR, the stars to cut out,
Last week and the photo streak. Added: a tick drawn in a box already done in
the app when the sheet is printed mid week, so the paper and the app agree
from the moment it comes off the printer.

### Build order (one PR, after 1794 merges)

1. Tap to mark done on the live chart (approve batch, plus take back).
2. "More jobs" ideas under the add box, from lib/quests/templates by age.
3. Row settings: days and stars (PATCH /api/quests already takes them).
4. Redirects and links; Manage jobs add tab becomes the link card.
5. Mid week print shows the app's done boxes.
6. Guards, phone and desktop shots, PDF check, brief, decisions.

## Round 6 (Justin, 1 December 2026): order, time of day, friendlier print

> "I like the design but should be able to add or edit order here and should be
> time order noting after school, evening, and have the basic common jobs added
> as default but ability to switch order or drag and add or delete... digital
> and print out work together... explain as it goes so super easy... text on
> print out seems cramped, needs to be super friendly... happy news design for
> each week, so if in December some happy news type decoration, also bubble
> text that encourages good online behaviour based on age."

1. **Time of day sections**, in the order a day runs: Before school (only when
   it has jobs), After school (before screens), Before bed, Any time. A job's
   section is its band; a row's settings can move it.
2. **Your order.** A "Change order" switch on each section shows up and down
   arrows on every row. The order is saved on the job (migration 417,
   family_quests.sort_order), so the chart, the A4 print, the photo reader and
   the child's app all list jobs the same way.
3. **Start with the basics.** A child with no jobs sees the common set ready
   to add in one tap (never added silently, because the after school ones
   hold screens). Add, take off and reorder after.
4. **Explains as it goes.** A three step "How it works" strip at the top
   (dismissable), and one plain line under each section.
5. **Friendlier print.** Bigger job names, more air, a slimmer footer, a
   seasonal Happy News decoration that changes with the month, and a Planet
   Friend speech bubble quoting one "I can..." line from the child's own stage
   of the curriculum (lib/content/stage-outcomes.ts, quoted word for word),
   changing each week. The same bubble sits under the chart in the app.
6. **Checked, not assumed**: app tick to agreed to stars to timer minutes;
   photo any day; passport and streak read the same ticks.

Migration 417 only adds a nullable column, so everything works before it is
applied (order falls back to the date a job was added).

## Round 7 (Justin, 1 December 2026, with a screenshot of Quests): simpler

> "Still too complicated and not easy to reorder, so simplify choosing jobs
> from list... just type, add, delete, order, with status. Full review this
> and timer page to make super simple, use most successful app for reference,
> all wired in to both apps, passport, daily checker... see time allowed."

Reference: Greenlight's Chores (Mobbin). One list, a checkbox per chore, "Add
your own chore" first and suggestions as plain rows under it. Nothing else on
the screen.

**Jobs and star chart, default view is now Today, a plain list**
1. Time allowed, first: "Teo has 25 minutes ready" with Start screen time.
2. One add box: type, tap Add. A small "goes in" choice (After school is the
   default). "Pick a common job" opens plain rows, one tap each.
3. One list, in the day's order. Each row: a big status circle (to do, waiting
   for your yes, done; tap it to tick or agree), the job, nothing else.
4. One "Edit list" button: every row shows delete and up and down. The iOS
   Reminders pattern, instead of an Order button hidden in each section.
5. "This week" switches to the star grid (unchanged), then print and photo.
6. Gone from the page: the age ideas picker (it lives on One off job), the two
   chip walls, the add row per section.

**Timer page**: time allowed for every child at the top (minutes ready, and
any before screens jobs still to do), the start controls, and the "why" text
folded away.

**Data**: the curriculum objective job on Teo's account turned off (Justin
asked). Same writes as before, so the child's app, the passport, the streak
and the timer need no change.
