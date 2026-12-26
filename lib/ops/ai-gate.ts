import type { SupabaseClient } from '@supabase/supabase-js'
import { aiJobGated, aiJobListed, gateVerdict, MONTHLY_DAYS, type GateVerdict } from './ai-hold'

// The hold on scheduled model calls, the part that reads state
// (lib/ops/ai-hold.ts holds the rules). Both facts come from cron_runs, which
// already records every run verbatim: the latest MRR reading from
// /api/cron/mrr-check, and when this job last really ran. Anything unreadable
// holds the job, because a missed run costs nothing and a stray one costs
// money.

export const MRR_JOB = '/api/cron/mrr-check'

export async function aiGate(job: string, admin: SupabaseClient | null, now = new Date()): Promise<GateVerdict> {
  if (!aiJobGated(job)) return { held: false }
  const listed = aiJobListed(job, process.env.AI_JOBS_ON)
  if (!admin) return { held: true, reason: 'could not read whether it may run' }
  try {
    const since = new Date(now.getTime() - MONTHLY_DAYS * 86_400_000).toISOString()
    const [mrrRow, lastRow] = await Promise.all([
      admin.from('cron_runs').select('started_at, detail').eq('job', MRR_JOB).eq('ok', true)
        .order('started_at', { ascending: false }).limit(1).maybeSingle(),
      admin.from('cron_runs').select('started_at').eq('job', job.split('?')[0]).eq('ok', true)
        .gte('started_at', since).is('detail->held', null)
        .order('started_at', { ascending: false }).limit(1).maybeSingle(),
    ])
    if (mrrRow.error || lastRow.error) return { held: true, reason: 'could not read whether it may run' }
    const m = mrrRow.data as { started_at: string; detail: { unlocked?: boolean } | null } | null
    return gateVerdict({
      listed,
      mrr: m ? { unlocked: m.detail?.unlocked === true, at: m.started_at } : null,
      lastRealRun: (lastRow.data as { started_at: string } | null)?.started_at ?? null,
      now,
    })
  } catch {
    return { held: true, reason: 'could not read whether it may run' }
  }
}
