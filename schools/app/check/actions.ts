'use server'

import { db as letterbox } from '@/lib/supabase/server-db'
import { CONSENT } from '@gc/shared/schools-checker'
import { checkerSource, checkerSourceNote } from '@/lib/checker/source'

// THE CHECKER LETTERBOX (Phase 1, 1 December 2026). The form only inserts a
// row into schools.checker_requests (migration 419). The parent app's
// invoice-requests cron empties it: the checklist PDF by email whether or not
// the box is ticked, and, only if it is ticked, a separate confirm email
// (double opt in). No email code in this app by design (wiring check 7).
//
// MINIMUM DATA (spec section 8). A work email and an optional role. No name,
// no IP address. The consent wording is stored by version, so what a person
// agreed to can always be shown.

export type CheckerRequestResult = { ok: true } | { ok: false; error: string }

const ROLES = new Set(['headteacher', 'dsl', 'pshe_lead', 'computing_lead', 'governor', 'other', ''])
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export async function requestChecklist(formData: FormData): Promise<CheckerRequestResult> {
  const field = (name: string) => String(formData.get(name) ?? '').trim()
  const urn = Number(field('urn'))
  const schoolName = field('school_name').slice(0, 200)
  const email = field('email').slice(0, 200)
  const role = field('role')
  const wantsUpdates = field('wants_updates') === 'yes'

  if (!Number.isInteger(urn) || urn <= 0 || !schoolName) {
    return { ok: false, error: 'That school did not come through. Search for it again and press the button on its page.' }
  }
  if (!EMAIL.test(email)) {
    return { ok: false, error: 'That email address does not look right. It is where the checklist goes, so it needs to be exact.' }
  }
  if (!ROLES.has(role)) return { ok: false, error: 'Pick a role from the list, or leave it blank.' }

  const { error } = await letterbox.schema('schools').from('checker_requests').insert({
    kind: 'checklist',
    urn,
    school_name: schoolName,
    email,
    role: role || null,
    wants_updates: wantsUpdates,
    consent_text_version: wantsUpdates ? CONSENT.version : null,
    source_note: checkerSourceNote('checker page', checkerSource(formData)),
  })
  if (error) {
    console.error('[checker] letterbox:', error.message)
    return { ok: false, error: 'That did not save. Nothing is lost: press Print on this page for a copy now, or email hello@guidedchildhood.com and we will send it by hand.' }
  }
  return { ok: true }
}

/** A school not yet in the checker asking to be added. Justin is told within
 *  fifteen minutes, adds it, and the checklist follows. Nothing else is sent. */
export async function joinAreaWaitlist(formData: FormData): Promise<CheckerRequestResult> {
  const field = (name: string) => String(formData.get(name) ?? '').trim()
  const where = field('where').slice(0, 200)
  const email = field('email').slice(0, 200)
  if (!where) return { ok: false, error: 'The name of your school, so we know which one to add.' }
  if (!EMAIL.test(email)) return { ok: false, error: 'That email address does not look right.' }

  const { error } = await letterbox.schema('schools').from('checker_requests').insert({
    kind: 'area_waitlist',
    urn: null,
    school_name: where,
    email,
    wants_updates: false,
    source_note: checkerSourceNote('outside the launch region', checkerSource(formData)),
  })
  if (error) {
    console.error('[checker] waitlist:', error.message)
    return { ok: false, error: 'That did not save. Email hello@guidedchildhood.com with your school and we will add you by hand.' }
  }
  return { ok: true }
}
