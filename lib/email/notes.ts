// Builds and sends one weekly note. Shared by the sign up box (the first note,
// at once, app/api/note) and the email cron (the rest), so both log and undo
// the same way.

import type { createAdminClient } from '@/lib/supabase/admin'
import { leadUnsubscribeUrl, sendEmail, starterCtaUrl } from '@/lib/email'
import { interestNoteEmail } from '@/lib/email/templates'
import { NOTES } from './note-content'
import { noteKey, type NoteId } from './note-plan'

/** 'held' is the one a week floor or an old stop: try again another day. */
export type NoteResult = 'sent' | 'already' | 'held' | 'error'

export async function sendNote(
  supabase: ReturnType<typeof createAdminClient>, email: string, id: NoteId, opts: { askedJustNow?: boolean } = {},
): Promise<NoteResult> {
  const key = noteKey(id)
  // The row first: its unique (email, email_key) is what stops a second send.
  const { error } = await supabase.from('lead_email_log').insert({ email, email_key: key })
  if (error) return error.code === '23505' ? 'already' : 'error'
  const content = interestNoteEmail({ note: NOTES[id], cta: starterCtaUrl(email, key), unsubscribe: leadUnsubscribeUrl(email) })
  const sent = await sendEmail({ to: email, subject: content.subject, html: content.html, key, kind: opts.askedJustNow ? 'series' : 'programme' })
  if (sent.ok) return 'sent'
  await supabase.from('lead_email_log').delete().eq('email', email).eq('email_key', key)
  return sent.skipped ? 'held' : 'error'
}
