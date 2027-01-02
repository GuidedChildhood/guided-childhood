// THE WELCOME, THE MOMENT SETUP FINISHES.
//
// The route that calls this (app/api/email/welcome) was written in September
// 2026 and never sent one email. It claimed its email_log row with the
// parent's own sign in, which the table's rules refuse, and read every refusal
// as "already sent". So every welcome went out in the 08:00 run, up to 21 hours
// later (found 2 January 2027, from one new family's record).
//
// Three rules, each with a test in welcome-now.test.ts:
//
//   ONCE     the row is claimed first, with the service role. Only a unique
//            clash means somebody already sent it; any other refusal is an
//            error and says so.
//   RETRIED  a send that fails gives the row back, so the 08:00 run sends it.
//   ONE HELLO  a parent who typed their email was sent the words for their
//            worry minutes ago (app/api/starter/lead). A second email now with
//            the same words is two in a minute, so theirs stays with the 08:00
//            run. Google and Apple sign ups never get that email, and hear now.

import type { SupabaseClient } from '@supabase/supabase-js'
import type { EmailKind } from '@/lib/email'
import { welcomeEmail } from '@/lib/email/templates'
import { parentFirstName } from '@/lib/email/parent-name'
import { worryPath, worryScripts, STAGE_ORDER, type EmailConcern, type EmailScript, type WorryScript } from '@/lib/email/worry-script'
import { scriptsOpenTo } from '@/lib/scripts/openable'
import { getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'
import { ONBOARDING_TO_SLUG, tappedLabel } from '@/lib/concerns/worry-map'
import { resolveOwn } from '@/lib/concerns/normalise'

const DAY = 86400000

/** The same window the 08:00 run holds its welcome to. */
const NEW_FOR_DAYS = 3

/** "Teo", "Teo and Olgie", "Teo, Olgie and Alma", or "your child". */
export function householdNames(names: (string | null | undefined)[]): string {
  const real = names.map(n => n ?? '').filter(n => n && n !== 'Your child')
  if (real.length === 0) return 'your child'
  if (real.length === 1) return real[0]
  return real.slice(0, -1).join(', ') + ' and ' + real[real.length - 1]
}

/**
 * The worries from the sign up answers. Setup calls this seconds before the
 * concern rows are written (lib/concerns/baseline.ts, on the first screen), so
 * the answers are the only place a worry is at that moment.
 */
export function worriesFromAnswers(raw: unknown): EmailConcern[] {
  const a = (raw ?? {}) as { challenge?: string | null; challenges?: string[] | null; challenge_other?: string | null }
  const ticked = Array.isArray(a.challenges) && a.challenges.length ? a.challenges : a.challenge ? [a.challenge] : []
  const out: EmailConcern[] = resolveOwn(a.challenge_other).map(o => ({ slug: o.slug, label: o.label }))
  for (const t of ticked) {
    const slug = Object.hasOwn(ONBOARDING_TO_SLUG, String(t)) ? ONBOARDING_TO_SLUG[String(t)] : null
    if (slug && !out.some(o => o.slug === slug)) out.push({ slug, label: tappedLabel(slug) })
  }
  return out
}

type WelcomeProfile = {
  trial_ends_at?: string | null
  subscription_status?: string | null
  plan_choice?: string | null
  onboarding_answers?: unknown
}

/**
 * The two lines only some parents get, worked out once for both senders.
 *
 * `hadTheWords`: the email at sign up used the first worry they ticked
 * (lib/starter/worry-words.ts), so it only counts when that is the worry this
 * one leads with. `freeUntil`: never to anyone who has picked a plan, because
 * they may have given a card.
 */
export function welcomeExtras(profile: WelcomeProfile, worry: WorryScript | null, wordsSent: boolean, now = Date.now()): { hadTheWords: boolean; freeUntil: string | null } {
  const ticked = (profile.onboarding_answers as { challenges?: unknown } | null)?.challenges
  const firstTicked = Array.isArray(ticked) ? String(ticked[0] ?? '') : ''
  const slug = Object.hasOwn(ONBOARDING_TO_SLUG, firstTicked) ? ONBOARDING_TO_SLUG[firstTicked] : null
  const ends = profile.trial_ends_at ? new Date(profile.trial_ends_at) : null
  const noPlan = !profile.plan_choice && ['free', ''].includes(profile.subscription_status ?? '')
  return {
    hadTheWords: wordsSent && !!worry?.near && !!slug && worry.slug === slug,
    freeUntil: ends && ends.getTime() > now && noPlan
      ? new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London' }).format(ends).replace(',', '')
      : null,
  }
}

export type WelcomeResult =
  | { ok: true; sent: true }
  | { ok: true; skipped: 'opted_out' | 'not_new' | 'words_just_sent' | 'already_sent' }
  | { ok: false; error: string }

type Send = (p: { to: string; subject: string; html: string; kind: EmailKind; key: string }) => Promise<{ ok: boolean; error?: string }>

export async function sendWelcomeNow(
  db: SupabaseClient,
  user: { id: string; email: string },
  deps: { send: Send; unsubscribe: string; now?: number },
): Promise<WelcomeResult> {
  const now = deps.now ?? Date.now()

  const { data: profile, error: profileError } = await db.from('profiles')
    .select('full_name, email, email_opt_out, created_at, trial_ends_at, subscription_status, plan_choice, open_access_until, onboarding_answers')
    .eq('id', user.id).maybeSingle()
  if (profileError || !profile) return { ok: false, error: 'no profile' }
  if (profile.email_opt_out) return { ok: true, skipped: 'opted_out' }
  if (now - new Date(profile.created_at).getTime() >= NEW_FOR_DAYS * DAY) return { ok: true, skipped: 'not_new' }

  // Typed addresses are kept lower case by the route that logs this. Not being
  // able to tell counts as sent: the morning run is there either way.
  const { data: words, error: wordsError } = await db.from('lead_email_log').select('sent_at')
    .eq('email', user.email.trim().toLowerCase()).eq('email_key', 'starter-words').maybeSingle()
  if (wordsError || (words && now - new Date(words.sent_at).getTime() < DAY)) return { ok: true, skipped: 'words_just_sent' }

  // Everything is read before the claim, so a slow read can never hold a row
  // for an email that was not sent.
  const [{ data: kids }, { data: concerns }, { data: scripts }] = await Promise.all([
    db.from('children').select('name, age_band').eq('parent_id', user.id)
      .order('is_primary', { ascending: false }).order('created_at', { ascending: true }),
    db.from('concerns').select('id, slug, label, status, times_flagged').eq('user_id', user.id),
    db.from('scripts').select('id, sort_order, title, situation, category, stage_id, say_this, starter_set'),
  ])
  const band = kids?.[0]?.age_band as AgeBand | null | undefined
  const worries = concerns?.length ? (concerns as EmailConcern[]) : worriesFromAnswers(profile.onboarding_answers)
  const [first] = worryScripts(worries, band ? STAGE_ORDER[getStageFromAgeBand(band).id - 1] ?? null : null, (scripts ?? []) as EmailScript[])
  const to = (profile.email as string | null) ?? user.email
  const content = welcomeEmail({
    parentName: parentFirstName(profile.full_name, to),
    childName: householdNames((kids ?? []).map(k => k.name as string | null)),
    unsubscribe: deps.unsubscribe,
    worry: first ? { ...first, ...worryPath(first, scriptsOpenTo(profile, new Date(now))) } : null,
    ...welcomeExtras(profile, first ?? null, !!words, now),
  })

  const { error: claimError } = await db.from('email_log').insert({ user_id: user.id, email_key: 'welcome' })
  if (claimError?.code === '23505') return { ok: true, skipped: 'already_sent' }
  if (claimError) return { ok: false, error: `claim refused: ${claimError.code ?? 'unknown'}` }

  // Inside the free days it rides the trial clock, as the morning run's does.
  const inTrial = !profile.trial_ends_at || new Date(profile.trial_ends_at).getTime() > now
  let sent: { ok: boolean; error?: string }
  try {
    sent = await deps.send({ to, ...content, kind: inTrial ? 'trial' : 'programme', key: 'welcome' })
  } catch (err) {
    sent = { ok: false, error: err instanceof Error ? err.message : 'send failed' }
  }
  if (sent.ok) return { ok: true, sent: true }
  await db.from('email_log').delete().eq('user_id', user.id).eq('email_key', 'welcome')
  return { ok: false, error: sent.error ?? 'send failed' }
}
