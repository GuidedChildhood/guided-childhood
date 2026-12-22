import { NextRequest, NextResponse } from 'next/server'
import { withHeartbeat } from '@/lib/ops/heartbeat'
import { createAdminClient } from '@/lib/supabase/admin'
import { suppressAddress } from '@/lib/email/address-guard'
import { recentStops, stopMember, stopsForUs, syncConfig, tagMember } from '@/lib/email/mailchimp-sync'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

// Nightly: Mailchimp and Resend agree on who is ours and who has said stop.
// The rules and the reasons are in lib/email/mailchimp-sync.ts.
async function handler(req: NextRequest) {
  if (req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const c = syncConfig()
  if (!c) return NextResponse.json({ ok: true, skipped: 'Mailchimp is not configured', processed: 0 })

  const db = createAdminClient()
  const [people, leads, guard] = await Promise.all([
    db.from('profiles').select('email, created_at, email_opt_out').order('created_at', { ascending: false }).limit(1000),
    db.from('starter_leads').select('email, created_at, unsubscribed_at').order('created_at', { ascending: false }).limit(1000),
    db.from('email_addresses').select('address').not('suppressed_at', 'is', null).order('suppressed_at', { ascending: false }).limit(1000),
  ])
  if (people.error || leads.error || guard.error) return NextResponse.json({ ok: false, error: 'could not read our own lists' }, { status: 500 })

  const joined = new Map<string, string>()
  const stopped = new Set((guard.data ?? []).map(r => String(r.address)))
  for (const r of [...(people.data ?? []), ...(leads.data ?? [])] as { email: string | null; created_at: string; email_opt_out?: boolean; unsubscribed_at?: string | null }[]) {
    const email = r.email?.trim().toLowerCase()
    if (!email) continue
    const held = joined.get(email)
    if (!held || r.created_at < held) joined.set(email, r.created_at)
    if (r.email_opt_out || r.unsubscribed_at) stopped.add(email)
  }

  const out = { tagged: 0, stoppedThere: 0, stoppedHere: 0, errors: 0 }

  // Their stops first: the one that must not be lost if the time runs out.
  // Three days back, so a missed night heals itself.
  const stops = await recentStops(c, new Date(Date.now() - 3 * 86400000).toISOString())
  if (!stops) out.errors += 1
  for (const email of stopsForUs(stops ?? [], joined, stopped)) {
    if (await suppressAddress(email, 'mailchimp-stop')) { out.stoppedHere += 1; stopped.add(email) } else out.errors += 1
  }

  const until = Date.now() + 45000
  const each = async (list: string[], run: (email: string) => Promise<'done' | 'unknown' | 'error'>, key: 'tagged' | 'stoppedThere') => {
    for (let i = 0; i < list.length && Date.now() < until; i += 5) {
      for (const r of await Promise.all(list.slice(i, i + 5).map(run))) {
        if (r === 'done') out[key] += 1
        else if (r === 'error') out.errors += 1
      }
    }
  }
  await each([...stopped], e => stopMember(c, e), 'stoppedThere')
  await each([...joined.keys()].filter(e => !stopped.has(e)), e => tagMember(c, e), 'tagged')

  return NextResponse.json({ ok: out.errors === 0, ...out, processed: out.tagged + out.stoppedThere + out.stoppedHere })
}

export const GET = withHeartbeat('/api/cron/mailchimp-sync', handler)
