// ── THE HOLD ON SCHEDULED MODEL CALLS ───────────────────────────────────────
// Justin, 26 December 2026: the Anthropic monthly limit was reached, and the
// API should "only really be used for new clients using DiGi". Then: hold
// them until we hit £5,000 monthly recurring revenue, alert him when that
// happens, run them monthly after that, and keep the test runs small.
//
// So every scheduled job below is held until /api/cron/mrr-check (daily, no
// model call) last read MRR at or above UNLOCK_MRR_PENCE from Stripe. Once
// unlocked, each runs at most once in MONTHLY_DAYS, whatever its schedule
// says. A parent typing to DiGi is never affected, and nor is anything a
// family receives (parentFacing below runs on its normal schedule).
//
// AI_JOBS_ON (Vercel variable, comma list of the names below, or "all") opens
// a job before the revenue is there; the monthly cap still applies. Vercel
// applies a changed variable at the next deployment. A held run is recorded
// in cron_runs as ok with held: true, so the boards show it ran and chose not
// to spend, rather than going late. Unreadable state holds: spend fails safe.
//
// No imports, so lib/ops/heartbeat.test.ts loads it with nothing installed.

export const UNLOCK_MRR_PENCE = 5000_00
export const MONTHLY_DAYS = 27
// An MRR reading older than this is not trusted to unlock anything.
export const MRR_READING_FRESH_DAYS = 3

export type HeldJob = {
  what: string
  // A family receives something from it. Never held: Justin, 26 December
  // 2026, "I don't want DiGi services to parents to be affected". Listed so
  // the inventory of model spend stays complete.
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

/** Whether the gate applies: a listed job that no family receives. */
export function aiJobGated(job: string): boolean {
  const name = aiJobName(job)
  return !!name && !AI_JOBS[name].parentFacing
}

/** Whether the job is opened by hand in AI_JOBS_ON. */
export function aiJobListed(job: string, on: string | undefined): boolean {
  const name = aiJobName(job)
  if (!name) return false
  const list = (on ?? '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean)
  return list.includes('all') || list.includes(name)
}

export type GateFacts = {
  listed: boolean
  // The latest MRR reading: unlocked and when it was taken. Null when none.
  mrr: { unlocked: boolean; at: string } | null
  // When this job last really ran (not held). Null when never or unknown.
  lastRealRun: string | null
  now: Date
}

export type GateVerdict = { held: false } | { held: true; reason: string }

/** The decision, pure: revenue gate first, then the monthly cap. */
export function gateVerdict(f: GateFacts): GateVerdict {
  const days = (iso: string) => (f.now.getTime() - new Date(iso).getTime()) / 86_400_000
  const unlocked = !!f.mrr && f.mrr.unlocked && days(f.mrr.at) <= MRR_READING_FRESH_DAYS
  if (!f.listed && !unlocked) return { held: true, reason: `held until monthly recurring revenue reaches £${UNLOCK_MRR_PENCE / 100}` }
  if (f.lastRealRun && days(f.lastRealRun) < MONTHLY_DAYS) return { held: true, reason: 'already ran this month' }
  return { held: false }
}
