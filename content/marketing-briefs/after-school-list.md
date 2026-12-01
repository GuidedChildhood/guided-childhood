# After school list

Built 30 November 2026, approved by Justin ("all needs to be wired in"). PR 1789.

## Round 2, the same evening

Justin asked for one beautiful chart with every job, After school first, all on one page, Apple style, with a print button that works. Now: one A4 star chart per child (coloured title, a coloured pill per day, a drawn picture by every job, stars in each day's colour, Bonus stars, "All done? Screens unlocked"), previewed live at the bottom of the list page exactly as it prints. The page is an iOS style grouped list: After school jobs with the add row inside, then the child's other jobs, then the chart and Print. PR 1792.

## Round 3: stars to cut out, and same as Alma

The print now adds a second A4 after each chart: one happy star for every box the week needs, in that day's colour and cut to the size of the chart's boxes, plus gold Bonus stars. A switch on the page turns it off. "Same as Alma" copies a brother or sister's list across in one tap; take off whatever does not fit. PR 1793. Screenshot: after-school-list/print-stars-a4.png.

## The weekly rhythm

A4 only. Every Sunday evening DiGi leaves one card: snap this week's fridge chart so the stars count, then print next week's, which opens with "Last week: N jobs done". Children colour the stars in or stick the cut outs on; the photo reads both. Screenshot: after-school-list/print-pages-a4.png.

## What it is, in one line

Each child's homework and home jobs for every school day, ticked off before the TV or the tablet goes on, on the phone and on the fridge.

## The parent problem it answers

The five o'clock fight: "have you done your reading?" asked six times, then the screen goes on anyway. The list turns the rule into a thing on the fridge the child can see and finish, and the screen timer simply waits until it is done. No nagging, no flat no.

## What the parent does

1. Quests, then After school list. Tabs across the top, one per child.
2. Type a job, or tap one: Reading record, Times Tables Rock Stars, Spelling, Phonics, Handwriting, Check Google Classroom, Check homework; Shoes, coat and bag away, Water bottle by the sink, Bedroom tidy, Help a brother or sister. "Add for everyone" puts it on every child at once.
3. Every job lands on the child's own app, weekdays, marked before screens. A switch on each job turns that off.
4. Print the chart: one A4 per child with every job, After school first, Monday to Sunday star boxes in each day's colour, "All done? Screens unlocked" along the bottom, and a QR code. The preview on the page is exactly what prints.
5. Friday (or any day), "Add a photo of the chart". The app reads which stars are filled in, the parent checks the list and confirms. Stars land, the child's phone is told once.

## Proof paths (every claim)

| Claim | Where it lives |
| --- | --- |
| Screens wait until the list is done | The existing screen gate, app/api/quests/time/start ('chores first') reads blocks_screens on each job |
| Jobs are on the child's app | Ordinary family_quests rows, the same ones Manage jobs makes |
| One tap to add for every child | app/(dashboard)/dashboard/quests/after-school/AfterSchoolList.tsx |
| The photo is never kept | app/api/quests/after-school/photo/route.ts: read in memory, nothing stored or logged |
| The parent confirms before anything is saved | Confirmed ticks go through /api/quests/approve, the normal approve path |
| One chart, ticked in the app, on the fridge or both, each day counted once | components/quests/JobsChartBoard.tsx on /dashboard/quests/after-school; taps go through /api/quests/approve (dated ticks, take_back), which counts one tick per job per day |
| The chart, the print and the child's app list jobs in the same order | family_quests.sort_order (migration 417), one comparison in lib/quests/after-school.ts (byChartOrder), read by lib/kid/jobs-read.ts |
| The bubble is from the child's own lessons | lib/quests/chart-extras.ts quotes lib/content/stage-outcomes.ts word for word, held to the lessons by scripts/check-stage-outcomes.mjs |
| "3 Sundays in a row" on next week's sheet | chart_photo_weeks (migration 416), one row per child per week a chart photo was read; counted by photoStreak in lib/quests/after-school.ts |

## Say / never say

Say: "the timer waits", "before screens", "you check the stars before anything is saved", "photograph the chart only".
Say about the streak: "Sundays in a row", a small win for bringing the chart back. Never a penalty or a lost streak message.
Never say: "locks the TV" or "blocks the tablet" (it holds the app's screen timer, nothing on the device), "AI marks your child's homework", or any claim about better grades.

## Screenshots

- Phone: after-school-list/phone.png
- Tablet: after-school-list/tablet.png
- Desktop: after-school-list/desktop.png
- After tapping every button: after-school-list/phone-after-taps.png
- Photo, proposed ticks: after-school-list/phone-photo-review.png
- The chart preview on the page: after-school-list/phone-chart-preview.png
- Larger text: after-school-list/phone-larger-text.png
- The A4 sheet: after-school-list/print-a4.png
- The one chart (Jobs and star chart), phone: after-school-list/one-chart-phone.png
- The one chart, desktop: after-school-list/one-chart-desktop.png
- After tapping boxes, moving a job and adding one: after-school-list/one-chart-after-taps.png
- The friendlier A4 with December's decoration and the bubble: after-school-list/print-friendly-a4.png
- Time of day sections and How it works, phone: after-school-list/order-phone.png (desktop: order-desktop.png)
- Start with the basics: after-school-list/starter-phone.png
- The simple Today list (type, add, tick, edit): after-school-list/simple-today-phone.png (desktop: simple-today-desktop.png)
- Edit list, delete and reorder: after-school-list/simple-edit-phone.png
- The sheet with the photo streak pill: after-school-list/streak-chart.png

Screenshots use the family's own example (Teo, Alma, Olga) as fixture data on /dev/after-school and /dev/after-school-print, not a live account.
