import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { sendPush } from '@/lib/push/send'
import { sendEmail } from '@/lib/email'
import { answerEmail } from '@/lib/asks/answer-email'
import { parentFirstName } from '@/lib/email/parent-name'
import { ASK_QUESTIONS, askTokenValid, LEAD_ASK_QUESTIONS, leadAskTokenValid } from '@/lib/asks/stalled'

// ONE ANSWER FROM A PARENT WHO STOPPED, saved, then emailed to Justin and sent
// to his phone (lib/asks/answer-email.ts says why the email).
//
// No session: the parent arrives from an email and may never have got past
// the plan choice, so the signed link IS the identity (lib/asks/stalled.ts).
// A token only ever writes that one parent's rows, one row per question, so a
// leaked link can change one family's answers and nothing else.
//
// The push is not a nudge and takes no slot from the two a day cap: it is
// news that something just happened, to the founder, which is the cap's own
// exception.

const FOUNDER_EMAIL = (process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com').toLowerCase()

export async function POST(req: Request) {
  const body = await req.json().catch(() => null) as { u?: string; l?: string; k?: string; question?: string; answer?: string } | null
  // Two kinds of link (16 November 2026): u, an account that stopped, and l, a
  // stage check visitor who never made one. Each is signed under its own
  // prefix, so neither can stand in for the other.
  const isLead = !!body?.l
  if (!body || !(isLead ? leadAskTokenValid(body.l, body.k) : askTokenValid(body.u, body.k))) {
    return NextResponse.json({ error: 'This link has expired.' }, { status: 401 })
  }
  const questions = isLead ? LEAD_ASK_QUESTIONS : ASK_QUESTIONS
  const question = typeof body.question === 'string' ? body.question : ''
  const answer = typeof body.answer === 'string' ? body.answer.trim().slice(0, 2000) : ''
  const spec = questions.find(q => q.key === question)
  if (!spec || !answer) return NextResponse.json({ error: 'Nothing to save.' }, { status: 400 })
  if (spec.options && !spec.options.includes(answer)) return NextResponse.json({ error: 'Nothing to save.' }, { status: 400 })

  const admin = createAdminClient()
  let who: string
  // Who it is from, for the email. Leaving a box twice saves the same words
  // twice, and that is not news, so an unchanged answer tells nobody.
  let from: { name: string | null; email: string | null; joined: string | null }
  const key = isLead ? { column: 'lead_id', id: body.l as string } : { column: 'user_id', id: body.u as string }
  const { data: before } = await admin.from('parent_answers').select('question, answer').eq(key.column, key.id)
  const unchanged = (before ?? []).some(b => b.question === question && b.answer === answer)
  if (isLead) {
    const leadId = body.l as string
    const { data: lead } = await admin.from('starter_leads').select('id, email, created_at').eq('id', leadId).maybeSingle()
    if (!lead) return NextResponse.json({ error: 'This link has expired.' }, { status: 401 })
    const { error } = await admin
      .from('parent_answers')
      .upsert({ lead_id: leadId, question, answer, updated_at: new Date().toISOString() }, { onConflict: 'lead_id,question' })
    if (error) return NextResponse.json({ error: 'That did not save. Please try again.' }, { status: 500 })
    who = 'A stage check visitor'
    from = { name: null, email: lead.email as string | null, joined: lead.created_at as string | null }
  } else {
    const userId = body.u as string
    const { data: parent } = await admin.from('profiles').select('id, full_name, email, created_at').eq('id', userId).maybeSingle()
    if (!parent) return NextResponse.json({ error: 'This link has expired.' }, { status: 401 })
    const { error } = await admin
      .from('parent_answers')
      .upsert({ user_id: userId, question, answer, updated_at: new Date().toISOString() }, { onConflict: 'user_id,question' })
    if (error) return NextResponse.json({ error: 'That did not save. Please try again.' }, { status: 500 })
    const name = parentFirstName(parent.full_name as string | null, parent.email as string | null)
    who = name ?? 'A parent'
    from = { name, email: parent.email as string | null, joined: parent.created_at as string | null }
  }

  if (unchanged) return NextResponse.json({ ok: true })

  // Tell Justin. Best effort: an answer is saved whether or not his phone hears.
  try {
    if (from.email) {
      const mail = answerEmail({
        ...from, email: from.email, lead: isLead, latest: question,
        answers: [...(before ?? []).filter(b => b.question !== question) as { question: string; answer: string }[], { question, answer }],
      })
      await sendEmail({ to: FOUNDER_EMAIL, ...mail, kind: 'operational', replyTo: from.email })
    }
  } catch { /* the answer is saved either way */ }
  try {
    const { data: founder } = await admin.from('profiles').select('id').ilike('email', FOUNDER_EMAIL).limit(1).maybeSingle()
    if (founder?.id) {
      await sendPush({
        userId: founder.id as string,
        title: `${who} answered: ${spec.label}`,
        body: answer.length > 140 ? `${answer.slice(0, 137)}...` : answer,
        url: '/dashboard/admin/asks',
      })
    }
  } catch { /* the answer is saved; the page shows it either way */ }

  return NextResponse.json({ ok: true })
}
