import { NextResponse } from 'next/server'
import { withHeartbeat } from '@/lib/ops/heartbeat'
import { createAdminClient } from '@/lib/supabase/admin'
import { sendPush } from '@/lib/push/send'
import { ALERT_KEEP_DAYS, ALERT_SHOW_HOURS } from '@/lib/kid/ask-before-tap'
import { showReady } from '@/lib/kid/show-grown-up-server'
import { reminderDue, showHref, showPush, SHOW_KEY } from '@/lib/kid/show-grown-up'

// "I need to show you something", every five minutes (migration 442).
//
// 1. Tell the parent's phone again, at ten minutes, an hour and twelve hours,
//    while nobody has opened it. The count is written before the push, so a
//    slow send can never go twice. Not a nudge: a child asked, so the two a
//    day ceiling does not apply.
// 2. The clear out. Alerts of every kind, and promises taken back, go once
//    they are 30 days old. Before this, a family's old rows went only when the
//    same family sent another alert, so "deleted after 30 days" on the privacy
//    page was not reliably true.
//
// Gated on CRON_SECRET like the other crons.

export const dynamic = 'force-dynamic'

async function handler(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }
  const admin = createAdminClient()
  if (!(await showReady(admin))) return NextResponse.json({ ok: true, skipped: 'before migration 442' })
  const now = new Date()
  let reminded = 0

  const { data: open, error } = await admin.from('ask_before_tap_alerts')
    .select('id, user_id, child_id, created_at, reminders')
    .eq('situation_key', SHOW_KEY).is('seen_at', null)
    .gte('created_at', new Date(now.getTime() - 24 * 3_600_000).toISOString())
    .order('created_at', { ascending: false }).limit(200)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const told = new Set<string>()
  for (const a of open ?? []) {
    const due = reminderDue({ created_at: String(a.created_at), reminders: Number(a.reminders) }, now)
    if (due === null) continue
    const { data: claimed } = await admin.from('ask_before_tap_alerts')
      .update({ reminders: due }).eq('id', a.id).eq('reminders', a.reminders).is('seen_at', null)
      .select('id').maybeSingle()
    // Newest first, so a child who tapped twice is one push, not two.
    if (!claimed || told.has(a.child_id as string)) continue
    told.add(a.child_id as string)
    const { data: child } = await admin.from('children').select('name').eq('id', a.child_id).maybeSingle()
    const msg = showPush((child?.name as string | undefined) ?? null, true)
    try {
      await sendPush({ userId: a.user_id as string, ...msg, url: showHref(a.id as string), urgent: true, keepForSeconds: ALERT_SHOW_HOURS * 3600 })
      reminded++
    } catch { /* still on their Home until it is opened */ }
  }

  const cutoff = new Date(now.getTime() - ALERT_KEEP_DAYS * 86_400_000).toISOString()
  const alerts = await admin.from('ask_before_tap_alerts').delete({ count: 'exact' }).lt('created_at', cutoff)
  const promises = await admin.from('show_promises').delete({ count: 'exact' }).lt('taken_back_at', cutoff)
  const failed = alerts.error ?? promises.error
  if (failed) return NextResponse.json({ error: failed.message, reminded }, { status: 500 })

  return NextResponse.json({ ok: true, reminded, removed: (alerts.count ?? 0) + (promises.count ?? 0) })
}

export const GET = withHeartbeat('/api/cron/show-alerts', handler)
