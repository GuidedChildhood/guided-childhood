import { withHeartbeat } from '@/lib/ops/heartbeat'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { reengageMessageForDay } from '@/lib/content/reengage-messages'
import { sendPush } from '@/lib/push/send'
import { reengageDue } from '@/lib/push/reengage'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

// Called once a day by Vercel Cron (see vercel.json). The Duolingo
// tactic: when a parent has gone quiet for 3 days or more, one fun,
// DiGi voiced nudge, never a guilt trip, never more than one every 4
// days per non-negotiable 1 (DiGi never punishes, never shames). Sent
// only to parents who already turned notifications on, so this never
// spams anyone who has not opted in.

// The rule itself (3 quiet days, a 4 day gap) lives in lib/push/reengage.ts so
// it can be tested. This line is also what is left once the nightly evening
// push has gone quiet after seven unanswered nights (lib/push/evening.ts).

function daysSince(iso: string): number {
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)
}

async function handler(req: NextRequest) {
  const auth = req.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  // Only parents who have a live push subscription (child_id is null:
  // the parent side of migration 031's split) are worth checking at all.
  const { data: subs } = await supabase
    .from('push_subscriptions')
    .select('user_id')
    .is('child_id', null)
  const candidateIds = [...new Set((subs ?? []).map(s => s.user_id))]
  if (candidateIds.length === 0) {
    return NextResponse.json({ checked: 0, sent: 0 })
  }

  const { data: profiles } = await supabase
    .from('profiles')
    .select('id, created_at, last_reengage_push_at, home_last_at')
    .in('id', candidateIds)

  const { data: sessions } = await supabase
    .from('daily_sessions')
    .select('user_id, session_date')
    .in('user_id', candidateIds)

  const lastSessionByUser = new Map<string, string>()
  for (const s of sessions ?? []) {
    const prev = lastSessionByUser.get(s.user_id)
    if (!prev || s.session_date > prev) lastSessionByUser.set(s.user_id, s.session_date)
  }

  const dayIndex = Math.floor(Date.now() / 86400000)
  const message = reengageMessageForDay(dayIndex)

  let sent = 0
  for (const profile of profiles ?? []) {
    // Opening Home counts as showing up. Only finished days did, so a parent who
    // looked in every morning was told "long time no see".
    const lastActive = [lastSessionByUser.get(profile.id), profile.home_last_at, profile.created_at]
      .filter((d): d is string => !!d).sort().at(-1)!
    const quietDays = daysSince(lastActive)
    if (!reengageDue(quietDays, profile.last_reengage_push_at ? daysSince(profile.last_reengage_push_at) : null)) continue

    try {
      const res = await sendPush({ userId: profile.id, title: message.title, body: message.body, url: '/dashboard', nudge: true })
      const result = res
      if (result.sent > 0) {
        sent++
        await supabase.from('profiles').update({ last_reengage_push_at: new Date().toISOString() }).eq('id', profile.id)
      }
    } catch { /* best effort, next day tries again */ }
  }

  return NextResponse.json({ checked: (profiles ?? []).length, sent, message: message.title })
}

export const GET = withHeartbeat('/api/push/reengage', handler)
