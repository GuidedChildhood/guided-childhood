# The weekly search plan

Justin, 23 November 2026: build a plan each week so the search agent keeps
improving, not just one fix at a time.

Every Monday the search session (scheduled task "Weekly SEO fix (Monday)",
08:47 London) writes `plans/seo/<monday>-plan.md` before it builds anything, in
this shape, under a page:

1. **Last week, checked.** Each fix planned last week: merged or not, and the
   number it was meant to move, before and after (Search Console impressions or
   position for that page, PostHog visits, the Ahrefs count). "Too soon to
   tell" is a fine answer; a guess is not.
2. **Where search stands.** The eight parts from
   `.claude/agents/review-search.md`, one line each with a score and the reason.
3. **This week's three fixes, ranked.** Each with the page or file, the proof
   path in the product, the number it should move and how we will read it next
   Monday. The first is built this session; the second too if it is small.
4. **Needs Justin.** At most two things, plainly, with how long each takes.

**AI search, every Monday too** (Justin, 28 November 2026; the whole system is
in `plans/seo/ai-search-plan.md`). Before writing the plan, run the AI search
scout (`.claude/agents/ai-search-scout.md`) over `content/seo/ai-prompts.json`
and save its report as `content/seo/ai-visibility/<monday>.md`. Its three fixes
are ranked with the Google ones, not in a separate list, and part 2 of the plan
gains one line: cited and named counts against last week. Then update
`content/seo/link-targets.md` with what landed and the next three outreach
emails for Justin, each drafted and passed through founder-voice-review.

**Three additions from 22 December 2026** (Justin: "Yes"), borrowed as ideas from
two public search skills on GitHub; no outside code was installed. The scout now
also asks comparison, trust and cost questions, and flags any wrong answer about
us. It adds a weekly row to `content/seo/brand-presence.md`: who else mentions
us, on YouTube, forums, LinkedIn, press and directories. The question miner
writes `content/seo/threads-to-answer.md`, up to five threads Justin could answer
himself. Part 4 of the plan names one of them. Claude never drafts the reply.

**Questions parents repeat, every Monday too** (Justin, 29 November 2026;
plans/2026-11-29-seo-transcript-weighed.md). Run the question miner
(`.claude/agents/seo-question-miner.md`) and save its report as
`content/seo/question-bank.md`. Ask it for the
report JSON as well (the top 15 worries with counts by platform, trend, proof
path and film idea), save it as `content/seo/parent-worries/<date>.json`, and
refresh the "What UK parents worry about most" report from it
(content/seo/parent-worries/README.md). The top worry with a proof path and
no film yet is the next demo film candidate. On the first Monday of the month it also
reads the competitor sitemaps. A gap it finds with a proof path is ranked
with the other fixes. A page family is never dropped for being quiet in its
first month: search pays off around month six.

**The playbook, every Monday and once a month** (Justin, 28 December 2026: a
skill loop that knows every search tactic, updates when we think it is a good
idea, and never breaks a search rule). Before the three fixes are ranked,
check each against `.claude/skills/seo-playbook/tactics.md`: NEVER stops it,
CARE means the plan line says how it stays inside the rule, and a tactic not
on the list is a proposal first. On the first Monday of the month, and after
any core or spam update finishes, run the update loop in that skill's
SKILL.md. Its proposals go in part 4, one line each, and nothing changes in
the list until Justin says yes. Adopted 28 December 2026: read the generative
AI report in Search Console and the AI Performance report in Bing Webmaster
Tools with the Monday numbers, once Justin confirms each shows in his account;
and read Bing's own guidelines page on the first loop run.

**Leave the crawler out of every visit count** (8 December 2026). One crawler
from Singapore, desktop Chrome with a new viewport each time, one page per
visit and no time on it, made 520 of the 600 page views on 6 and 7 December
and 61 on 24 November. PostHog's "filter out internal and test users" switch
now drops it (project setting, the second rule), so any insight or
`query-trends` call with `filterTestAccounts: true` is clean. Raw SQL is not
filtered, so add this to every read of `events`:
`AND NOT (ifNull(properties.$geoip_country_code, '') = 'SG' AND ifNull(properties.$device_type, '') = 'Desktop' AND ifNull(properties.$browser, '') = 'Chrome')`
and on `sessions` leave out Direct sessions of one page and no duration whose
entry country is Singapore. A phone in Singapore still counts. Nothing is
deleted: the visits are still in PostHog with the switch off. If the crawler
moves country, widen the rule there and say so here.

**Index watch, every Monday too** (Justin, 7 December 2026: keep check of
indexing from the routine). Read `content/seo/index-watch.md`. For every page
on its waiting list, look for an impression in the PostHog Search Console
table by page; a page with one is indexed, so move it off the list with the
date. Read the age pages against last week (Roblox and Fortnite first), and
say in part 1 of the plan whether they are coming back. Coverage counts are
not in PostHog: on the first Monday of the month ask Justin for the Search
Console export (Indexing, Pages, both "not indexed" rows), which takes him two
minutes, and add a row to the table. If gum is set up on his Mac
(`npm run seo -- inspect`), use its pull file and do not ask. A waiting page
still not crawled after four weeks gets an internal link from its hub as that
week's small fix.

The three fixes also go on the phone dashboard's setup table, so Justin sees
the plan without opening GitHub. A fix that did not move its number after four
weeks is dropped from the list with the reason, so the plan learns.
