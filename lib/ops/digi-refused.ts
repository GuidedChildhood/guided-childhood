import { createAdminClient } from '@/lib/supabase/admin'
import { sendEmail } from '@/lib/email'

// ONE EMAIL TO JUSTIN WHEN DIGI IS SWITCHED OFF BY THE BILL.
//
// Justin, 2 January 2027: warn him, and change nothing parents are told. On 20
// December the monthly API limit ran out and DiGi answered nobody until someone
// happened to read a job log. Parents keep the same "ask again" line; only he
// hears why. An ordinary busy spell or a slow reply sends nothing.
//
// At most one every twelve hours, remembered in cron_runs, so no migration.

const KEY = 'digi-refused'
const QUIET_MS = 12 * 3600000

/** Why the account was refused, or null when it is a fault that mends itself. */
export function refusalReason(err: unknown): string | null {
  const e = err as { status?: number; message?: string } | null
  const text = String(e?.message ?? '')
  if (/usage limit|spend limit/i.test(text)) return 'The monthly spending limit has been reached.'
  if (/credit balance/i.test(text)) return 'The account is out of credit.'
  if (e?.status === 401) return 'The API key was refused.'
  return null
}

/** Best effort and silent: a parent's request must never fail because of it. */
export async function warnDigiRefused(err: unknown): Promise<boolean> {
  const reason = refusalReason(err)
  if (!reason) return false
  try {
    const admin = createAdminClient()
    const { data } = await admin.from('cron_runs').select('id').eq('job', KEY).eq('ok', true)
      .gte('started_at', new Date(Date.now() - QUIET_MS).toISOString()).limit(1)
    if (data?.length) return false
    const sent = await sendEmail({
      to: process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com',
      subject: 'DiGi cannot answer parents right now',
      html: `<p><strong>${reason}</strong> DiGi has just been refused, so parents are not getting answers.</p>
        <p>They see only "ask again" and are not told why.</p>
        <p>To put it right, open <a href="https://console.anthropic.com">the Claude Console</a> and check Billing, Limits and API keys.</p>`,
      kind: 'operational',
    })
    // Remembered only once sent, so a failed email is tried on the next message.
    if (sent.ok) await admin.from('cron_runs').insert({ job: KEY, ok: true, finished_at: new Date().toISOString(), detail: { reason } })
    return sent.ok
  } catch {
    return false
  }
}
