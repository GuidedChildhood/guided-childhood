// ── THE HOLD ON SCHEDULED MODEL CALLS ───────────────────────────────────────
// Justin, 26 December 2026: the Anthropic monthly limit was reached, and the
// API should "only really be used for new clients using DiGi". So every
// scheduled job that calls the model is held unless it is switched back on,
// and a parent typing to DiGi is never affected.
//
// Switch a job back on with the Vercel environment variable AI_JOBS_ON: a
// comma list of the names below (for example "digi-word,weekly-review"), or
// "all" to lift the hold. Vercel applies a changed variable at the next
// deployment, so redeploy after changing it. Unset means everything here is
// held. A held run is still recorded in cron_runs as ok, with held: true, so
// the job boards show it ran and chose not to spend, rather than going late.
//
// No imports, so lib/ops/heartbeat.test.ts loads it with nothing installed.

export type HeldJob = {
  what: string
  // A family receives something from it. Held all the same; these are the
  // first to switch back on when the spend is linked to income.
  parentFacing: boolean
}

// Every Vercel cron that reaches a model call (checked 26 December 2026 by
// following each route's imports; the email crons only import a type).
export const AI_JOBS: Record<string, HeldJob> = {
  'digi-insights': { what: 'Daily: reads the week of DiGi chats and emails Justin what parents asked', parentFacing: false },
  'digi-wisdom': { what: 'Sunday: distils wins across families into the shared wisdom DiGi draws on', parentFacing: false },
  'digi-quality': { what: '6 January and 6 July: the full DiGi test suite, then drafts rules from failures', parentFacing: false },
  'digi-rule-test': { what: '6 January and 6 July: tests each drafted rule before it can be approved', parentFacing: false },
  'answer-review': { what: 'Monthly: critiques a sample of how DiGi answered', parentFacing: false },
  'knowledge-refresh': { what: 'Twice a month: drafts new research findings for the review queue', parentFacing: false },
  'script-refresh': { what: 'Sunday: drafts new scripts for the library from what parents could not find', parentFacing: false },
  'device-guide-refresh': { what: 'Monthly: checks the device guides against the makers\' current settings', parentFacing: false },
  'legal-watch': { what: 'Quarterly: checks for changes in the law the product sits on', parentFacing: false },
  'platform-watch': { what: 'Monday: drafts notes on changes at the social platforms', parentFacing: false },
  'management-review': { what: 'Monday: the agent review of the week for Justin', parentFacing: false },
  'weekly-review': { what: 'Sunday: writes each active family a private weekly review and pushes a nudge', parentFacing: true },
  'digi-word': { what: 'Tuesday and Friday: one written insight for each family active in the last three weeks', parentFacing: true },
  'digi-step-in': { what: 'Daily: a note to a family whose check in moved yesterday and who did not open the app', parentFacing: true },
}

/** The short name of a cron path, or null when it is not a held job. */
export function aiJobName(job: string): string | null {
  const name = job.split('?')[0].replace(/^\/api\/cron\//, '')
  return name in AI_JOBS ? name : null
}

/** Whether this cron should skip its model calls. `on` is AI_JOBS_ON. */
export function aiJobHeld(job: string, on: string | undefined): boolean {
  const name = aiJobName(job)
  if (!name) return false
  const list = (on ?? '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean)
  return !list.includes('all') && !list.includes(name)
}
