---
name: seo-playbook
description: The one list of search tactics for Guided Childhood, each marked use, use with care or never, with the official source and where we already do it, plus the monthly loop that checks for new or changed practice and proposes updates for Justin's yes. Use when anyone asks "is this SEO tactic allowed", "should we do X for search", "what else could we do for SEO", "what changed in Google", "update the SEO playbook", before any search fix is ranked, and on the first Monday of the month. Never adds a tactic without a source, never changes the site itself.
---

# The search playbook

Justin, 28 December 2026: a skill loop that knows every search tactic, updates
when we think it is a good idea, never breaks a search rule, and follows known
working practice.

This skill is the rule book and the memory. It does not do the weekly work.
The weekly work stays where it is: `plans/seo/README.md` (the Monday session),
`seo-gum` (Search Console numbers), the AI search scout, the question miner and
the review board's search lens. Each of those checks its fixes against this
list before ranking them.

## The files

- `tactics.md` is the list. One row per tactic: what it is, its status, the
  source, and where we do it in this repo (or "not built").
- `sources.md` is the watch list: the official pages the loop reads, the date
  each was last read and what it said then.
- `changelog.md` is every proposed change to the list, with the verdict and
  Justin's answer.

## The three statuses

- **USE.** Stated or supported by the search engine's own documentation, and
  it fits a page that has a proof path in the product.
- **CARE.** Allowed, but it turns into a named spam policy when done at scale
  or without real value. The row says where the line is.
- **NEVER.** Named in Google's spam policies or Bing's abuse list, or it
  breaks one of our own rules (review.md, THE-STORY.md). No test, no
  exception, no "just once".

## Before any search fix is ranked

1. Find the tactic in `tactics.md`. Not there means it is not approved yet:
   run it through the loop below first, as a proposal.
2. NEVER stops the fix. CARE means the fix names in its plan line how it stays
   on the right side of the line the row gives.
3. The fix still needs what the Monday plan already asks for: the page, the
   proof path in the product, the number it should move and when it is read.

## The evidence ladder (what counts as "known working practice")

1. The engine's own documentation or a named statement from its search team.
   This is the only level that can set NEVER or move a tactic to USE.
2. Our own numbers: a fix we shipped, its number before and after, read over
   at least four weeks (the Monday plan's part 1). This decides whether a USE
   tactic is worth repeating here.
3. A published test with data and a method we can read. A lead only. It can
   put a tactic on the list as CARE with the test named.
4. A blog, a video, a tool vendor or another AI saying so. Not evidence. It
   can only prompt a look at levels 1 to 3.

A tactic that works but is against a policy is NEVER. Working is not the test.

## The update loop (first Monday of the month, inside the Monday session)

Also run it out of cycle when the Google Search Status page shows a core or
spam update has finished since the last read.

1. Read every row in `sources.md` and compare with the note beside it. Read
   the documentation changelog from the last read date forward, and the
   ranking history for updates started or finished since.
2. List what is new or changed. Usually this is short. Nothing changed is a
   real result: write the date in `sources.md` and stop.
3. For each change, run `feedback-filter`: one point at a time, weighed
   against THE-STORY.md and review.md, verdict adopt, adapt, already built,
   park or decline, with the reason. Place it on the evidence ladder.
4. Write each as a proposal in `changelog.md`, status **proposed**. Say which
   row of `tactics.md` it would add, change or retire, and whether anything on
   the live site now sits on the wrong side of a rule.
5. Tell Justin in the Monday plan's "Needs Justin" part, in one line per
   proposal, with the recommendation. This counts as one of his two things.
6. Only after his yes: edit `tactics.md`, mark the proposal **adopted** with
   the date, and update `sources.md`. A no is marked **declined** with his
   reason so it is not proposed again.
7. One exception that does not wait: a source moving a tactic we use to
   NEVER. Mark the row NEVER the same day, say so first in the report, and
   list every page affected. Removing the thing from the site still goes
   through the usual pull request.

The loop changes this list only. A change to the site that follows from a new
tactic is ranked with the week's three fixes like any other.

## During a core or spam update

Google's ranking history gives the dates. While one is rolling out and for two
weeks after, a rise or fall is not credited to our own fix. Say "an update was
running" in the plan's part 1 and read the number again later.

## Rules

- Every row has a source and a date read. No source, no row.
- Never copy a tactic from a competitor because it ranks. Check its status.
- Never install an outside SEO skill or script. Ideas are weighed and written
  here in our own words (the 22 December 2026 rule).
- Rank checking is done from Search Console data, never by sending automated
  queries to Google.
- Every search page still ends at the stage check, and every claim on it has a
  proof path in the product.
- The freeze on new guides, games and age pages (to 7 January 2027) is not
  lifted by anything in this skill.
