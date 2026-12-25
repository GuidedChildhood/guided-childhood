---
name: reporting-weekly-numbers
description: Turn a week of Guided Childhood, schools and Social Billboard figures into one screen with what changed and one thing to do. Use for a weekly or monthly report, "how are we doing", "is it working", analytics screenshots, or a funnel check. Reads only and never guesses a missing figure. For LinkedIn posts alone use linkedin-week, and for the full board use review-board.
---

# Reporting weekly numbers

The owner wants to know if it's working and what to do next. They don't want a dashboard.

## In this project

- Order: paid, accounts, stage checks finished, visits, then reach. Sign ups are the headline, not views.
- Site figures come from PostHog, accounts from Supabase as counts only, social from Metricool, search from the seo-gum pull. All read only.
- Leave out Justin, testers and automated visits. `plans/review-board/real-visitors.md` says how.
- The week's own reports in `content/analytics/` may already hold the answer. Read them before pulling again.

## The job

1. **Start from the money end.** Sales, bookings, enquiries, sign-ups. Then the steps that lead to them. Then reach.
2. **Get the figures from the source.** Connected tools first, then screenshots or exports. Note where and when each was read.
   Write "missing" for anything you can't get. Leave out test accounts and the owner's own visits.
3. **Compare like with like.** Same days last week, and the four-week average. Allow for holidays and part weeks.
4. **Work the changes out with a script**, not in your head. Show numbers as well as percentages, because 1 to 3 is "up 200%" and means little.
5. **Find the weakest step.** Of 100 who came, how many looked, started, finished? Fix the biggest honest drop.
6. **Write one screen.**

## The report

> **[Business], week to [date]**
> **In one line:** [is it working, yes, no or too early]
>
> | | This week | Last week | 4-week average |
> | --- | --- | --- | --- |
> | Sales | | | |
> | Enquiries or sign-ups | | | |
> | Visitors | | | |
>
> **What worked:** [one thing, with its number]
> **What didn't:** [one thing, with its number]
> **Do this week:** [one action, who does it, and the number it should move]
> **Not known:** [anything missing]

## Being honest with small numbers

- Under about 30 in a group, call it a hint. Describe the people instead of quoting a percentage.
- Two things moving together doesn't mean one caused the other. Say what else changed.
- Report last week's action first, and whether it worked. That habit is what makes the report worth paying for.
- Never leave out bad news to keep a client happy.

## Several businesses

One line each, worst news first, then one shared action. Keep each business's customer data separate.

## Rules

Read only. Change no settings, campaigns or posts. Never copy names or emails into a report. If an account isn't connected,
name it and carry on with the rest.
