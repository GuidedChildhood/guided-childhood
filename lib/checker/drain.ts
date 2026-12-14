import type { SupabaseClient } from '@supabase/supabase-js'
import { CONSENT } from '@gc/shared/schools-checker'
import { sendEmail } from '@/lib/email'
import { loadRegister, loadSchool } from './data'
import { buildChecklistPdf } from './pdf'
import { checklistLetter, confirmLetter, founderDigest, waitlistAlert, type DigestRow } from './letters'

// EMPTYING THE REQUIREMENT CHECKER LETTERBOX (schools.checker_requests,
// migration 419). Called from the invoice-requests cron every fifteen minutes,
// beside the invoice and supplies letterboxes: a third kind of letter, not a
// second job to watch (the rule migration 302 set).
//
// Per checklist row, once each, stamped as it goes so a row never sends twice:
//   1. the PDF, as a transactional email, whether or not the box was ticked
//   2. if ticked: a pending subscriber row and ONE confirm email. Nobody is
//      active, and nothing is synced anywhere, until they click it
//      (/api/checker/confirm). An address already active gets no second ask.
// Then, once a day in the 07:00 London quarter hour, one note to Justin of
// everything since the last note (notified_at). A school asking to be added
// does not wait for that: it is sent to Justin the same run (sendWaitlistAlert).
//
// Fails soft per row: an error is written to the row and the row comes round
// again next run, for three days, then stops trying. Never throws into the
// invoice run, which is the one with money in it.

const FOUNDER_EMAIL = process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com'
const RETRY_DAYS = 3

type Row = {
  id: string; kind: string; urn: number | null; school_name: string; email: string; role: string | null
  wants_updates: boolean; consent_text_version: string | null; created_at: string
  pdf_sent_at: string | null; confirm_sent_at: string | null
}

export function isDigestWindow(now: Date): boolean {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(now)
  const h = Number(parts.find(p => p.type === 'hour')?.value)
  const m = Number(parts.find(p => p.type === 'minute')?.value)
  return h === 7 && m < 15
}

export async function drainCheckerRequests(supabase: SupabaseClient, now = new Date()): Promise<{ pdfs: number; confirms: number; digest: number; errors: number }> {
  const out = { pdfs: 0, confirms: 0, digest: 0, errors: 0 }
  try {
    const since = new Date(now.getTime() - RETRY_DAYS * 86400000).toISOString()
    const { data, error } = await supabase.schema('schools').from('checker_requests')
      .select('id, kind, urn, school_name, email, role, wants_updates, consent_text_version, created_at, pdf_sent_at, confirm_sent_at')
      .eq('kind', 'checklist')
      .gte('created_at', since)
      .or('pdf_sent_at.is.null,and(wants_updates.eq.true,confirm_sent_at.is.null)')
      .order('created_at').limit(20)
    if (error) throw new Error(error.message)
    const rows = (data ?? []) as Row[]

    let register: Awaited<ReturnType<typeof loadRegister>> | null = null
    for (const r of rows) {
      const stamp = (fields: Record<string, unknown>) =>
        supabase.schema('schools').from('checker_requests').update(fields).eq('id', r.id)
      try {
        if (!r.pdf_sent_at) {
          if (!r.urn) throw new Error('checklist row with no urn')
          const school = await loadSchool(supabase, r.urn)
          if (!school) throw new Error(`no open school ${r.urn} in the directory`)
          register ??= await loadRegister(supabase)
          if (!register.length) throw new Error('the public register is empty')
          const bytes = await buildChecklistPdf(school, register, now)
          const letter = checklistLetter({ urn: r.urn, school_name: r.school_name, wants_updates: r.wants_updates })
          const sent = await sendEmail({
            to: r.email, subject: letter.subject, html: letter.html, kind: 'transactional', key: 'checker-checklist',
            attachments: [{ filename: `requirement-checklist-${r.urn}.pdf`, content: Buffer.from(bytes) }],
          })
          if (!sent.ok) throw new Error(`pdf email: ${sent.error ?? 'not sent'}`)
          await stamp({ pdf_sent_at: new Date().toISOString(), error: null })
          out.pdfs++
        }

        if (r.wants_updates && !r.confirm_sent_at) {
          const sub = await pendingSubscriber(supabase, r)
          if (sub.status === 'active') {
            await stamp({ confirm_sent_at: new Date().toISOString(), error: null })
          } else {
            const letter = confirmLetter(sub.id)
            const sent = await sendEmail({ to: r.email, subject: letter.subject, html: letter.html, kind: 'transactional', key: 'checker-confirm' })
            if (!sent.ok) throw new Error(`confirm email: ${sent.error ?? 'not sent'}`)
            await stamp({ confirm_sent_at: new Date().toISOString(), error: null })
            out.confirms++
          }
        }
      } catch (e) {
        out.errors++
        const message = e instanceof Error ? e.message : String(e)
        console.error('[checker] request', r.id, message)
        await stamp({ error: message.slice(0, 500) })
      }
    }

    out.digest += await sendWaitlistAlert(supabase)
    if (isDigestWindow(now)) out.digest += await sendDigest(supabase)
  } catch (e) {
    console.error('[checker] drain:', e instanceof Error ? e.message : e)
    out.errors++
  }
  return out
}

/** The subscriber row for a ticked request: made pending if new, left alone
 *  if it exists (an unsubscribed address that ticks again goes back to
 *  pending, because ticking again is a fresh ask, and still needs the click). */
async function pendingSubscriber(supabase: SupabaseClient, r: Row): Promise<{ id: string; status: string }> {
  const email = r.email.trim().toLowerCase()
  const { data: found, error } = await supabase.schema('schools').from('rules_subscribers')
    .select('id, status').eq('audience', 'school').eq('email', email).maybeSingle()
  if (error) throw new Error(`subscriber: ${error.message}`)
  if (found?.status === 'active') return found
  const consent = { consent_text: CONSENT.text, consent_at: r.created_at, urn: r.urn, source: 'checker' }
  if (found) {
    const { error: upd } = await supabase.schema('schools').from('rules_subscribers')
      .update({ ...consent, status: 'pending', unsubscribed_at: null }).eq('id', found.id)
    if (upd) throw new Error(`subscriber: ${upd.message}`)
    return { id: found.id, status: 'pending' }
  }
  const { data: made, error: ins } = await supabase.schema('schools').from('rules_subscribers')
    .insert({ ...consent, email, audience: 'school', status: 'pending', topics: null }).select('id').single()
  if (ins || !made) throw new Error(`subscriber: ${ins?.message ?? 'not made'}`)
  return { id: made.id, status: 'pending' }
}

/** A school asking to be added is told on screen "we are adding your school
 *  now", so Justin hears this run, not at tomorrow's 07:00 digest (Justin,
 *  11 December 2026). Stamped notified_at, so the digest never repeats it. */
async function sendWaitlistAlert(supabase: SupabaseClient): Promise<number> {
  const { data, error } = await supabase.schema('schools').from('checker_requests')
    .select('id, kind, school_name, email, role, wants_updates, created_at')
    .eq('kind', 'area_waitlist').is('notified_at', null).order('created_at').limit(50)
  if (error || !data?.length) return 0
  const note = waitlistAlert(data as DigestRow[])
  const sent = await sendEmail({ to: FOUNDER_EMAIL, subject: note.subject, html: note.html, kind: 'operational', key: 'checker-add-school' })
  if (!sent.ok) return 0
  await supabase.schema('schools').from('checker_requests')
    .update({ notified_at: new Date().toISOString() }).in('id', data.map(r => r.id))
  return data.length
}

async function sendDigest(supabase: SupabaseClient): Promise<number> {
  const { data, error } = await supabase.schema('schools').from('checker_requests')
    .select('id, kind, school_name, email, role, wants_updates, created_at, pdf_sent_at')
    .is('notified_at', null).order('created_at').limit(200)
  if (error || !data) return 0
  const ready = data.filter(r => r.kind === 'area_waitlist' || r.pdf_sent_at)
  if (!ready.length) return 0
  const note = founderDigest(ready as DigestRow[])
  const sent = await sendEmail({ to: FOUNDER_EMAIL, subject: note.subject, html: note.html, kind: 'operational', key: 'checker-digest' })
  if (!sent.ok) return 0
  await supabase.schema('schools').from('checker_requests')
    .update({ notified_at: new Date().toISOString() }).in('id', ready.map(r => r.id))
  return ready.length
}
