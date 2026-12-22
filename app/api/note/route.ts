import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { unsuppressAddress } from '@/lib/email/address-guard'
import { noteFacts, notesFor, isFinding, isNoteKey } from '@/lib/email/note-plan'
import { sendNote } from '@/lib/email/notes'

// "One note a week" (22 December 2026). The button says what follows, so asking
// is the consent, dated, the same way the topic course works (app/api/course).
// The first note goes now; the email cron sends the other four, a week apart.
//
// The answer is the same whether or not we know the address, so this can't be
// used to find out who has an account.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FROM_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/

export async function POST(req: NextRequest) {
  let body: { email?: unknown; from?: unknown; first?: unknown }
  try { body = await req.json() } catch { return NextResponse.json({ error: 'bad request' }, { status: 400 }) }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'invalid email' }, { status: 400 })
  }
  // Which page the box was on. Ours, short, and nothing about the person.
  const from = typeof body.from === 'string' && body.from.length <= 60 && FROM_RE.test(body.from) ? body.from : 'site'

  try {
    const supabase = createAdminClient()
    const { data: existing, error: readErr } = await supabase
      .from('starter_leads').select('email, stage_id, answers').eq('email', email).maybeSingle()
    if (readErr) throw readErr

    // The newest instruction is the one to honour, so asking lifts an old stop.
    await unsuppressAddress(email)
    const now = new Date().toISOString()
    const { error } = await supabase.from('starter_leads').upsert(
      {
        email, updated_at: now, unsubscribed_at: null, marketing_consent: true, marketing_consent_at: now,
        ...(existing ? {} : { source: `note:${from}` }),
      },
      { onConflict: 'email' },
    )
    if (error) throw error

    // Only the very first note goes here. Anyone partway through who asks
    // again waits for the next one, or a second tap would send two in a day.
    const { data: log, error: logErr } = await supabase.from('lead_email_log').select('email_key').eq('email', email)
    if (logErr) throw logErr
    if (!(log ?? []).some(l => isNoteKey(l.email_key))) {
      const { stage, worry } = noteFacts(existing ?? {})
      // The one whose opening they were shown, so the box keeps its word.
      // Not sent (a bad address, the provider down): the row is freed and the
      // morning run tries again.
      await sendNote(supabase, email, isFinding(body.first) ? body.first : notesFor(stage, worry)[0], { askedJustNow: true })
    }
  } catch {
    // Unlike the printables there is nothing else on the screen to fall back
    // on, so a yes we could not save has to say so.
    return NextResponse.json({ error: 'not saved' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
