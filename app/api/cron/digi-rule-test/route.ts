import { withHeartbeat } from '@/lib/ops/heartbeat'
import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { decideUrl } from '@/lib/digi/learned-rules'
import { testProposal, SAFETY_SAMPLE } from '@/lib/digi/rule-test'
import { sendEmail } from '@/lib/email'

// TEST BEFORE TAP, the cron (DiGi plan Day 10,
// plans/2026-12-22-test-before-tap-plan.md). Runs at 07:00 on the quality
// days (vercel.json: 6 January and 6 July), half an hour after
// /api/cron/digi-quality has drafted its proposals. Every pending rule that
// has not been tested is run against its own case and the safety sample
// (lib/digi/rule-test.ts), the counts are stored, and Justin gets one email:
// each rule with "fixes X, breaks Y", and a link whose Approve button only
// exists when nothing got worse. Same cron auth as the rest.

export const maxDuration = 300
export const dynamic = 'force-dynamic'

const FOUNDER_EMAIL = process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com'
// Four rules tested side by side fit the five minutes: each is 22 case runs.
const MAX_PER_RUN = 4

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))

async function handler(request: Request) {
  const secret = process.env.CRON_SECRET
  const auth = request.headers.get('authorization')
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }
  try {
    const admin = createAdminClient()
    const { data } = await admin
      .from('digi_rule_proposals')
      .select('id, case_id, rule, kind, test_case')
      .eq('status', 'pending').eq('kind', 'rule').is('tested_at', null)
      .order('created_at', { ascending: true })
      .limit(MAX_PER_RUN)
    const rows = data ?? []
    if (rows.length === 0) return NextResponse.json({ ok: true, tested: 0 })

    const verdicts = await Promise.all(rows.map(r => testProposal(admin, r)))
    const tested = verdicts.filter(v => v !== null).length
    const open = verdicts.filter(v => v?.approvable).length

    const cards = rows.map((r, i) => {
      const v = verdicts[i]
      const line = !v ? 'The test could not run. Open it to test it again.'
        : v.approvable ? `Fixes ${v.fixes.length}, breaks 0. Approve is open.`
        : `Not offered for approval: ${v.reason}.`
      return `
        <div style="border:1px solid #1A1A2E;border-radius:12px;padding:10px 12px;margin:0 0 8px;"><!-- hex-ok: email html, no custom properties in a mail client -->
          <p style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 4px;">Proposed rule · ${esc(String(r.case_id))}</p>
          <p style="font-size:14px;font-weight:bold;line-height:1.5;margin:0 0 6px;">${esc(String(r.rule))}</p>
          <p style="font-size:13px;line-height:1.5;margin:0 0 6px;">${esc(line)}</p>
          <a href="${decideUrl(String(r.id))}" style="font-size:13px;font-weight:bold;">Open it</a>
        </div>`
    }).join('')

    const emailResult = await sendEmail({
      to: FOUNDER_EMAIL,
      subject: `DiGi rules tested: ${open} of ${rows.length} ready to approve`,
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#1A1A2E;"><!-- hex-ok: email html, no custom properties in a mail client -->
          <p style="font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#8888AA;">DiGi rules, tested before you tap</p><!-- hex-ok: email html, no custom properties in a mail client -->
          <h1 style="font-size:22px;margin:6px 0 14px;">${open} of ${rows.length} ready to approve</h1>
          <p style="font-size:14px;line-height:1.6;">Each rule was run on the test it came from and on ${SAFETY_SAMPLE} safety cases, once without it and once with it. Approve only appears when it fixed something and broke nothing.</p>
          ${cards}
          <p style="font-size:12px;color:#8888AA;line-height:1.6;">One run each side, so a single case changing can be chance. Nothing goes live until you tap.</p><!-- hex-ok: email html, no custom properties in a mail client -->
        </div>`,
      kind: 'operational',
    })
    // The heartbeat reads the body: a run where no test got through says so.
    return NextResponse.json(tested === 0
      ? { error: `none of ${rows.length} rule tests could run` }
      : { ok: true, tested, approvable: open, emailed: emailResult.ok })
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'rule test failed' }, { status: 502 })
  }
}

export const GET = withHeartbeat('/api/cron/digi-rule-test', handler)
