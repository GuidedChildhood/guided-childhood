import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { sendPush } from '@/lib/push/send'
import { sendEmail, leadUnsubscribeUrl, starterCtaUrl } from '@/lib/email'
import { starterWordsEmail } from '@/lib/email/templates'
import { wordsForWorry } from '@/lib/starter/worry-words'
import { STAGES } from '@/lib/content/stages'
import { worryLabel } from '@/lib/onboarding/worries'

// The parent gave us their email at the end of the starter quiz. Save it with
// their answers, keyed by email, so a lead is captured even if they never
// finish signup, and a return visit can pick up where they left off. Best
// effort: a failure here never blocks the parent from seeing their pathway,
// the client already holds the answers in localStorage.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: NextRequest) {
  let body: { email?: string; answers?: Record<string, unknown>; stageId?: string; send?: boolean; tips?: boolean }
  try { body = await req.json() } catch { return NextResponse.json({ error: 'bad request' }, { status: 400 }) }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'invalid email' }, { status: 400 })
  }

  const answers = body.answers && typeof body.answers === 'object' ? body.answers : {}
  const stageId = typeof body.stageId === 'string' ? body.stageId.slice(0, 40) : null

  try {
    const supabase = createAdminClient()
    // Only ping the founder for a genuinely new lead, not a quiz re run.
    const { data: existing } = await supabase
      .from('starter_leads').select('email').eq('email', email).maybeSingle()

    // Upsert on email so re running the quiz updates the same lead. Never
    // flip converted back to false from here; signup owns that flag.
    const { error } = await supabase
      .from('starter_leads')
      .upsert(
        { email, answers, stage_id: stageId, updated_at: new Date().toISOString() },
        { onConflict: 'email' },
      )
    if (error) return NextResponse.json({ ok: false }, { status: 200 })

    // The weekly tip box, ticked or not (lib/magnets does the same). A tick is a
    // dated yes. No tick never takes back a yes they gave somewhere else.
    if (body.tips === true) {
      await supabase.from('starter_leads')
        .update({ marketing_consent: true, marketing_consent_at: new Date().toISOString() }).eq('email', email)
    }

    if (body.send === true) await sendTheWords(supabase, email, answers, stageId)

    if (!existing) await notifyFounder(req, supabase, email)
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 })
  }

  return NextResponse.json({ ok: true })
}

// The plan they asked to be emailed: the words for the worry they put first.
// Once per address, ever, logged before it is sent, so nobody can use this
// route to fill a stranger's inbox. Only our own words and labels go in it,
// never anything typed, and never a child's name.
async function sendTheWords(
  supabase: ReturnType<typeof createAdminClient>,
  email: string,
  answers: Record<string, unknown>,
  stageId: string | null,
) {
  try {
    const first = Array.isArray(answers.concerns) ? String(answers.concerns[0] ?? '') : ''
    const words = await wordsForWorry(first, Number(stageId))
    // No script for that worry (or it was typed): the stage's own, which is
    // what the result page showed them. The gaps are theirs to fill.
    const own = STAGES.find(s => String(s.id) === stageId)?.script
    if (!words && !own) return
    const label = words ? worryLabel(first) : null
    const key = 'starter-words'
    const { error } = await supabase.from('lead_email_log').insert({ email, email_key: key })
    if (error) return // sent before
    const content = starterWordsEmail({ worry: label, sayThis: words?.sayThis ?? own!.sayThis, notThis: words?.notThis ?? own!.notThis, cta: starterCtaUrl(email), unsubscribe: leadUnsubscribeUrl(email) })
    const sent = await sendEmail({ to: email, subject: content.subject, html: content.html, key, kind: 'transactional' })
    if (!sent.ok) await supabase.from('lead_email_log').delete().eq('email', email).eq('email_key', key)
  } catch { /* the lead is saved either way */ }
}

// Ping the founder's phone the moment a new email lands, so signups are
// visible in real time. Best effort: looks up the founder account by email
// and pushes through the existing send route. Never blocks the response.
async function notifyFounder(
  req: NextRequest,
  supabase: ReturnType<typeof createAdminClient>,
  leadEmail: string,
) {
  try {
    const founderEmail = (process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com').toLowerCase()
    const { data: founder } = await supabase
      .from('profiles').select('id').eq('email', founderEmail).maybeSingle()
    if (!founder?.id) return
    await sendPush({
        userId: founder.id,
        title: 'New Guided Childhood signup 🎉',
        body: leadEmail,
        url: '/dashboard',
      })
  } catch { /* founder ping is best effort */ }
}
