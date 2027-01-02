import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { sendEmail, leadUnsubscribeUrl, starterCtaUrl } from '@/lib/email'
import { unsuppressAddress } from '@/lib/email/address-guard'
import { phonePlanEmail } from '@/lib/email/templates'
import { sendPush } from '@/lib/push/send'
import { STAGES } from '@/lib/content/stages'
import { isStageId, phonePlanFor, phonePlanFilename, PHONE_PLAN_SLUG } from '@/lib/phone-plan/content'
import { renderPhonePlan } from '@/lib/phone-plan/document'
import { countPhonePlanClaim } from '@/lib/phone-plan/claim'
import { consentSourceFor } from '@/lib/phone-plan/consent'

// "Email me my family phone plan" (2 January 2027), on the stage check result
// and /free/phone-plan.
//
// The plan goes whether or not the box is ticked: it is what they asked for, a
// transactional email with the PDF attached. The box (unticked, PECR and the
// ICO: consent cannot be a condition of the thing) is the only door into the
// lead emails:
//
//   ticked     marketing_consent true, with the time and HOW (migration 446,
//              the form and the version of the words, lib/phone-plan/consent)
//   unticked   marketing_consent false, but only where nothing is recorded:
//              an empty box is not taking back a yes given elsewhere
//
// The cron skips false in every lead programme, and sendEmail holds programme
// mail to one a week, so a consented parent gets the existing lead emails at
// the existing pace. The taster clock is NOT started: its day 1 email asks for
// the stage check they have just done.
//
// Once per address per stage (lead_email_log, logged before the send), so the
// form cannot be used to fill a stranger's inbox. The child's name reaches the
// PDF only, never the email's words.

export const runtime = 'nodejs'
export const maxDuration = 30

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return NextResponse.json({ error: 'bad request' }, { status: 400 }) }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'invalid email' }, { status: 400 })
  }
  const stageId = Number(body.stageId)
  if (!isStageId(stageId)) return NextResponse.json({ error: 'unknown stage' }, { status: 400 })
  const stage = STAGES.find(s => s.id === stageId)!
  const consented = body.consent === true

  try {
    const supabase = createAdminClient()
    const { data: existing } = await supabase
      .from('starter_leads').select('id, stage_id').eq('email', email).maybeSingle()

    // Asking for something by email is a fresh yes to hearing from us about it.
    await unsuppressAddress(email)

    // Only these columns, so a lead who did the full stage check keeps their
    // answers. The stage is written when the lead has none yet.
    const { data: lead } = await supabase
      .from('starter_leads')
      .upsert(
        { email, updated_at: new Date().toISOString(), ...(existing ? {} : { source: `magnet:${PHONE_PLAN_SLUG}`, stage_id: String(stageId) }) },
        { onConflict: 'email' },
      )
      .select('id')
      .maybeSingle()

    if (consented) {
      const now = new Date().toISOString()
      // The newest yes lifts an old stop, as the note box does (api/note):
      // without this a parent who once unsubscribed ticks the box, reads "you
      // said yes", and never hears from us.
      await supabase.from('starter_leads')
        .update({ marketing_consent: true, marketing_consent_at: now, unsubscribed_at: null }).eq('email', email)
      // Its own write, so the yes above still lands if 446 is not applied yet.
      await supabase.from('starter_leads')
        .update({ marketing_consent_source: consentSourceFor(body.from) }).eq('email', email)
    } else {
      await supabase.from('starter_leads')
        .update({ marketing_consent: false }).eq('email', email).is('marketing_consent', null)
    }

    await countPhonePlanClaim(req, supabase, body, { id: lead?.id ?? null, isNew: !existing })

    const key = `phone-plan-${stageId}`
    const { error: logged } = await supabase.from('lead_email_log').insert({ email, email_key: key })
    // Only a duplicate row means "sent before". Any other failure is a failure,
    // never a quiet "we sent it already" to a parent who got nothing.
    const sentBefore = logged?.code === '23505'
    if (logged && !sentBefore) return NextResponse.json({ ok: false, error: 'log' }, { status: 500 })
    if (!logged) {
      const pdf = await renderPhonePlan(phonePlanFor(stageId, body.name))
      const content = phonePlanEmail({
        stageName: stage.name, ages: stage.ages, consented,
        from: body.from === 'free' ? 'free' : 'result',
        cta: starterCtaUrl(email, 'phone-plan'), unsubscribe: leadUnsubscribeUrl(email),
      })
      const sent = await sendEmail({
        to: email, subject: content.subject, html: content.html, key, kind: 'transactional',
        attachments: [{ filename: phonePlanFilename(stageId), content: pdf }],
      })
      if (!sent.ok) {
        await supabase.from('lead_email_log').delete().eq('email', email).eq('email_key', key)
        return NextResponse.json({ ok: false, error: 'send failed' }, { status: 502 })
      }
    }
    // Sent before: say so, so the screen can offer the download instead of
    // pretending a second email is on its way.
    if (!existing) await notifyFounder(supabase, email)
    return NextResponse.json({ ok: true, alreadySent: sentBefore })
  } catch {
    return NextResponse.json({ ok: false, error: 'server' }, { status: 500 })
  }
}

async function notifyFounder(supabase: ReturnType<typeof createAdminClient>, leadEmail: string) {
  try {
    const founderEmail = (process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com').toLowerCase()
    const { data: founder } = await supabase.from('profiles').select('id').eq('email', founderEmail).maybeSingle()
    if (!founder?.id) return
    await sendPush({ userId: founder.id, title: 'New lead from the family phone plan 📄', body: `${leadEmail} · ${PHONE_PLAN_SLUG}`, url: '/dashboard' })
  } catch { /* best effort */ }
}
