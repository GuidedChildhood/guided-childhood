# What uses the Anthropic API, and the hold (26 December 2026)

Justin: the monthly limit was reached; the API should "only really be used
for new clients using DiGi"; hold the schedules that use it, say which and
why, and link the cost to income paid by users.

## What the evidence says

- Live DiGi chat is a tiny share: digi_latency, which logs every live reply's
  tokens, shows a handful of replies a month since October.
- So the month went on background and testing work, not on parents:
  - GitHub test runs this month, all started by hand by Claude sessions:
    digi-compare 14, digi-baseline 5, digi-model-trial 5. A full compare
    asks DiGi and the grader about 200 times each.
  - The Vercel crons below, several of which make one call per family.
  - The newspaper routine, every Monday on GitHub.
- Nothing records tokens outside live chat, so the split between those is not
  measurable from here. The Console's Usage page, grouped by API key, is.

## The hold (built in this PR)

`lib/ops/ai-hold.ts` lists every Vercel cron that reaches a model call (found
by following each route's imports; the email crons only import a type and
make no call). `withHeartbeat` answers for a held job before its handler
runs, so it spends nothing, and records `held: true` so the boards show it
ran. Switch back on with the Vercel variable `AI_JOBS_ON` (names, comma
separated, or `all`), then redeploy. The newspaper's Monday run reads the
GitHub repository variable of the same name; a hand run always works.

Held, not parent facing: digi-insights (daily), digi-wisdom, script-refresh,
platform-watch, management-review (weekly), answer-review, device-guide-
refresh, knowledge-refresh (monthly or fortnightly), legal-watch (quarterly),
digi-quality and digi-rule-test (twice a year), the newspaper (weekly).

Held, parent facing, first to come back: weekly-review (Sunday, per family),
digi-word (Tuesday and Friday, per family), digi-step-in (daily, per family).

Not held, because a person asks for them: DiGi chat and its follow ons
(rescue, rehearse, expand, memory, moment), the child's homework help and
ask box, lesson and quest makers, decode, Right Now notes, photo checks,
Muse, the school document reader. Their spend follows use.

## The £5,000 gate, monthly runs, smaller tests (Justin, same day)

- `/api/cron/mrr-check` (daily 05:40 UTC, no model call) reads MRR from
  Stripe (`lib/ops/mrr.ts`: active and past due subscriptions, pounds, list
  price) and records `unlocked` in cron_runs. The first time it passes
  £5,000, one email to Justin lists the jobs that will start.
- `lib/ops/ai-gate.ts`, called from `withHeartbeat`: a listed job runs only
  when the latest reading (under three days old) is unlocked, or it is named
  in AI_JOBS_ON, and then at most once in 27 days. Unreadable state holds.
- The three parent facing jobs (weekly review, DiGi's word, step in note)
  are never held and keep their normal schedule: Justin, "I don't want DiGi
  services to parents to be affected". AI_JOBS_ON opens a held job early.
- Test runs: digi-compare now defaults to two samples of B against C (about
  50 replies, was about 200); digi-baseline to two samples.

## Linking cost to income (next, needs Justin's yes)

1. Three API keys in the Console, one per purpose: live app (Vercel),
   background jobs, GitHub tests. The Usage page then shows each one's cost
   with no code at all.
2. Then, if wanted: one `ai_usage` row per model call (job or feature, family,
   model, tokens), and a monthly line in the management review: model cost
   per paying family against what they pay.
