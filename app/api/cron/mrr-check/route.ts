import { withHeartbeat } from '@/lib/ops/heartbeat'
import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { stripe } from '@/lib/stripe'
import { sendEmail } from '@/lib/email'
import { monthlyRevenue, type SubLike } from '@/lib/ops/mrr'
import { UNLOCK_MRR_PENCE, MONTHLY_DAYS, AI_JOBS } from '@/lib/ops/ai-hold'
import { MRR_JOB } from '@/lib/ops/ai-gate'

// The revenue gate on scheduled model calls (lib/ops/ai-hold.ts, Justin 26
// December 2026: "only start them and alert they will start after we have hit
// £5000 monthly MRR"). Daily, no model call. Reads monthly recurring revenue
// from Stripe and records { unlocked } in cron_runs, which the held jobs read
// before they run (lib/ops/ai-gate.ts). The first time it is reached, Justin
// gets one email saying which jobs will start. Below it again, they hold again.

export const maxDuration = 60
export const dynamic = 'force-dynamic'

const FOUNDER_EMAIL = process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com'

async function handler(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }
  try {
    const subs: SubLike[] = []
    for await (const s of stripe.subscriptions.list({ status: 'all', limit: 100 })) subs.push(s as unknown as SubLike)
    const { pence, paying, otherCurrency } = monthlyRevenue(subs)
    const unlocked = pence >= UNLOCK_MRR_PENCE

    // One email, the first time. "Alerted before" is read from this job's own
    // past runs, so a failed send is tried again the next day.
    let alerted = false
    if (unlocked) {
      const { data } = await createAdminClient().from('cron_runs').select('id')
        .eq('job', MRR_JOB).eq('ok', true).eq('detail->>alerted', 'true').limit(1)
      if ((data ?? []).length === 0) {
        const pounds = (pence / 100).toLocaleString('en-GB', { maximumFractionDigits: 0 })
        const list = Object.entries(AI_JOBS).filter(([, j]) => !j.parentFacing).map(([name, j]) => `<li style="margin:0 0 4px;"><b>${name}</b>: ${j.what}</li>`).join('')
        const sent = await sendEmail({
          to: FOUNDER_EMAIL,
          subject: `£${pounds} a month: the held DiGi jobs start now`,
          html: `
            <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#1A1A2E;"><!-- hex-ok: email html, no custom properties in a mail client -->
              <h1 style="font-size:22px;margin:0 0 12px;">Monthly recurring revenue is £${pounds}</h1>
              <p style="font-size:14px;line-height:1.6;">That passes the £${UNLOCK_MRR_PENCE / 100} line you set, from ${paying} paying subscriptions. The scheduled jobs that call Claude now start at their next run, each at most once every ${MONTHLY_DAYS} days:</p>
              <ul style="font-size:13px;line-height:1.5;padding-left:18px;">${list}</ul>
              <p style="font-size:13px;line-height:1.6;">If revenue drops below the line they hold again. To keep any of them held, tell Claude.</p>
            </div>`,
          kind: 'operational',
        })
        alerted = sent.ok
      }
    }
    return NextResponse.json({ ok: true, unlocked, mrr_pence: pence, threshold_pence: UNLOCK_MRR_PENCE, paying, other_currency: otherCurrency, ...(alerted ? { alerted: true } : {}) })
  } catch (err) {
    // Unread revenue leaves the jobs held: the gate only trusts an ok reading.
    return NextResponse.json({ error: err instanceof Error ? err.message : 'mrr check failed' }, { status: 502 })
  }
}

export const GET = withHeartbeat('/api/cron/mrr-check', handler)
