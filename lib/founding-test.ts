import { createHmac, timingSafeEqual } from 'crypto'
import { APP_ORIGIN } from '@/lib/config/site'

// THE FOUNDING PARENTS TEST (Justin, 22 December 2026).
//
// Fourteen days with everything open, for families whose free days ran out, in
// return for three check ins, a short call and an honest yes or no. Offered by
// Justin in his own email, never by the app. Plan:
// plans/2026-12-22-founding-parents-plan.md.
//
// Same shape as the free week back (lib/comeback.ts): the link only shows the
// offer, the button grants it, and the email_log row is the once ever lock. A
// family who already had the free week may still have this.

export const FOUNDING_TEST_DAYS = 14
export const FOUNDING_TEST_KEY = 'founding-test'

const DAY = 86400000

/** Its own prefix, so no other link we send can be replayed as this one. */
export function foundingTestToken(userId: string): string {
  return createHmac('sha256', process.env.CRON_SECRET ?? 'dev').update(`founding-test:${userId}`).digest('hex').slice(0, 32)
}

export function foundingTestTokenValid(userId: string | null | undefined, token: string | null | undefined): boolean {
  if (!userId || !token || !/^[0-9a-f-]{36}$/i.test(userId) || token.length !== 32) return false
  const want = Buffer.from(foundingTestToken(userId)), got = Buffer.from(token)
  return want.length === got.length && timingSafeEqual(want, got)
}

export function foundingTestUrl(userId: string): string {
  return `${APP_ORIGIN}/founding-parents?u=${userId}&k=${foundingTestToken(userId)}`
}

export type TestProfile = { subscription_status: string | null }
export type FoundingTestDb = {
  profile(userId: string): Promise<TestProfile | null>
  used(userId: string): Promise<boolean>
  claim(userId: string): Promise<boolean>
  open(userId: string, untilIso: string): Promise<boolean>
  unclaim(userId: string): Promise<void>
}
export type TestState = 'offer' | 'paying' | 'used' | 'missing'

const PAYING = ['active', 'past_due', 'trialing']

export async function foundingTestState(db: FoundingTestDb, userId: string): Promise<TestState> {
  const profile = await db.profile(userId)
  if (!profile) return 'missing'
  if (PAYING.includes((profile.subscription_status ?? '').toLowerCase())) return 'paying'
  return (await db.used(userId)) ? 'used' : 'offer'
}

export async function startFoundingTest(db: FoundingTestDb, userId: string, nowMs: number): Promise<'started' | 'failed' | Exclude<TestState, 'offer'>> {
  const state = await foundingTestState(db, userId)
  if (state !== 'offer') return state
  // The claim is the lock: a double tap or a second device loses here.
  if (!(await db.claim(userId))) return 'used'
  if (!(await db.open(userId, new Date(nowMs + FOUNDING_TEST_DAYS * DAY).toISOString()))) {
    await db.unclaim(userId)
    return 'failed'
  }
  return 'started'
}

// ── WHERE EVERY FAMILY STANDS ───────────────────────────────────────────────
//
// The smart groups: worked out from what a family has done, every time they are
// read, so nobody has to keep a list and no list can go stale.

export type FamilyGroup = 'paying' | 'testing' | 'trying' | 'drifted' | 'setup'
export type GroupProfile = {
  subscription_status: string | null
  trial_ends_at: string | null
  created_at: string | null
  onboarding_complete: boolean | null
  open_access_until?: string | null
}

export const GROUP_LABEL: Record<FamilyGroup, string> = {
  paying: 'Paying',
  testing: 'Founding parents test',
  trying: 'In their free days',
  drifted: 'Free days over',
  setup: 'Never finished the stage check',
}

export function familyGroup(p: GroupProfile, nowMs: number): FamilyGroup {
  const live = (iso: string | null | undefined) => Boolean(iso) && new Date(iso!).getTime() > nowMs
  if (PAYING.includes((p.subscription_status ?? '').toLowerCase())) return 'paying'
  if (live(p.open_access_until)) return 'testing'
  if (!p.onboarding_complete) return 'setup'
  return live(p.trial_ends_at) ? 'trying' : 'drifted'
}

/** Drifted, and at least a week since they signed up. */
export function mayAskToTest(p: GroupProfile, nowMs: number): boolean {
  return familyGroup(p, nowMs) === 'drifted' && Boolean(p.created_at) && nowMs - new Date(p.created_at!).getTime() >= 7 * DAY
}

// ── THE NOTE ────────────────────────────────────────────────────────────────
//
// Plain text for Justin's own inbox. It opens with something to use tonight,
// so it is worth reading by a parent who never comes back.

export function foundingNote(p: { firstName: string | null; words: string | null; checkedIn: boolean; link: string }): { subject: string; body: string } {
  const hi = p.firstName ? `Hi ${p.firstName},` : 'Hi,'
  const words = p.words
    ? `When you signed up you told us what was hardest at home. Here is something to say tonight, whether you come back or not:\n\n“${p.words}”\n\n`
    : ''
  return {
    subject: p.words ? 'Something to say tonight' : 'Would you test this with me?',
    body: `${hi}

It is Justin, from Guided Childhood. ${p.checkedIn ? 'You checked in, and then your free days ran out.' : 'You made an account and never got as far as a check in. That is completely fine.'}

${words}I am asking a few parents to test the app properly with me. You get everything open for ${FOUNDING_TEST_DAYS} days. No card, and nothing is charged at the end.

In return I would ask for three things. Check in three times. Give me twenty minutes on the phone. Then tell me honestly if you would pay for it.

If that sounds fair, this opens it:
${p.link}

And if it was not for you, will you reply and tell me why? One line is plenty.

Justin`,
  }
}
