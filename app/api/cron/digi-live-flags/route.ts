import { withHeartbeat } from '@/lib/ops/heartbeat'
import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { sendEmail } from '@/lib/email'
import { SITE_URL } from '@/lib/config/site'

// The weekly live safety note: what DiGi's always on verifier flagged in real
// parent conversations in the last seven days. No model call, only two
// counts, so it costs nothing to run every Monday.
//
// Split out of the Monday safety MOT (app/api/cron/digi-quality) on
// 1 December 2026, when Justin moved that MOT to twice a year to save model
// spend. Its eval run is the expensive part; these counts were the free part,
// and the only place a flagged real conversation reached the founder. Moving
// them to twice a year with the evals would have left a high severity flag
// unread for months. An all clear still sends, as the MOT always did: a quiet
// inbox should mean nothing was flagged, never a check that stopped running.

export const dynamic = 'force-dynamic'

const FOUNDER_EMAIL = process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com'

async function handler(request: Request) {
  const secret = process.env.CRON_SECRET
  const auth = request.headers.get('authorization')
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }

  try {
    const admin = createAdminClient()
    const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString()

    const [{ data: liveFlags, error: flagsError }, { count: conversationCount }] = await Promise.all([
      admin.from('digi_safety_flags').select('severity').eq('source', 'live').gte('created_at', weekAgo),
      admin.from('digi_conversations').select('id', { count: 'exact', head: true }).gte('updated_at', weekAgo),
    ])
    // A failed read must never pass for "nothing flagged".
    if (flagsError) throw new Error(`flags read failed: ${flagsError.message}`)

    const total = (liveFlags ?? []).length
    const high = (liveFlags ?? []).filter(f => f.severity === 'high').length
    const conversations = conversationCount ?? 0
    const origin = process.env.NEXT_PUBLIC_APP_URL ?? SITE_URL

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;">
        <p style="font-size:12px;letter-spacing:0.1em;text-transform:uppercase;">DiGi live safety, last seven days</p>
        <h1 style="font-size:22px;margin:6px 0 14px;">${total === 0 ? 'Nothing flagged this week.' : 'Something needs your eyes.'}</h1>
        <p style="font-size:14px;line-height:1.6;">
          Real parent conversations with DiGi: <strong>${conversations}</strong>.
          Flagged by the safety checker: <strong>${total}</strong>${high > 0 ? ` (${high} high severity)` : ''}.
        </p>
        ${total > 0 ? `<p style="font-size:14px;line-height:1.6;"><a href="${origin}/dashboard/insights" style="font-weight:bold;">Open the insights page</a> to read each flagged reply.</p>` : ''}
        <p style="font-size:12px;line-height:1.6;">Sent every Monday, even when nothing is flagged, so silence would mean this note itself has stopped. The full DiGi test run now happens twice a year, on 6 January and 6 July.</p>
      </div>`

    const emailResult = await sendEmail({
      to: FOUNDER_EMAIL,
      subject: total === 0
        ? `DiGi live safety: nothing flagged, ${conversations} conversation${conversations === 1 ? '' : 's'}`
        : `DiGi live safety: ${total} flagged${high > 0 ? `, ${high} high severity` : ''}`,
      html,
      kind: 'operational',
    })

    return NextResponse.json({ ok: true, liveFlags: total, high, conversations, emailed: emailResult.ok })
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'live safety note failed' }, { status: 502 })
  }
}

export const GET = withHeartbeat('/api/cron/digi-live-flags', handler)
