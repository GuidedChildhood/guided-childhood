import { createHmac, timingSafeEqual } from 'crypto'
import { APP_ORIGIN } from '@/lib/config/site'

// THE FOUNDING PARENTS TEST (Justin, 22 December 2026).
//
// Fourteen days with everything open, for families whose free days ran out. No
// strings since 2 January 2027 (it used to ask for check ins and a call). Offered in
// a note the app sends once (lib/founding-note-send.ts) or Justin sends himself. Plan:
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
// Plain text for Justin's own inbox. Rewritten 2 January 2027: the first one
// asked for three check ins, a call and a verdict on paying, and nobody took it.
// Now it gives first (words for tonight, then fourteen days that are theirs
// whether they answer or not) and asks one easy question.
// Evidence and limits: plans/2027-01-02-ask-what-stopped-plan.md.
//
// promisedNotToAsk: ask-3 told the parent "this is the last time I will ask".
// That is kept. They get the days and an open door, never the question again.

export type NoteInput = {
  firstName: string | null
  words: string | null
  checkedIn: boolean
  promisedNotToAsk: boolean
  /** When they joined, for "in November". */
  joined: string
  link: string
  /** The app's own email carries a stop link, so it does not promise to read a reply asking. */
  fromApp?: boolean
}

export function foundingNote(p: NoteInput): { subject: string; body: string } {
  const month = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'Europe/London' }).format(new Date(p.joined))
  const words = p.words
    ? `You told us what was hardest at home. Here's something to say tonight, whether you come back or not:\n\n“${p.words}”\n\n`
    : ''
  const ask = p.promisedNotToAsk
    ? `I said I wouldn't ask again what stopped you, so I won't. If you ever want to tell me, just reply to this. It comes to me.`
    : `Can I ask you one thing? What made you stop${p.checkedIn ? '' : ' after that first look'}? One line is plenty, and “it wasn't for me” helps just as much.`
  const gift = p.promisedNotToAsk
    ? `I'd still like you to have a proper go. This opens everything for ${FOUNDING_TEST_DAYS} days:`
    : `Whether you answer or not, this opens everything for ${FOUNDING_TEST_DAYS} days:`
  return {
    subject: p.words ? 'Something to say tonight' : p.promisedNotToAsk ? 'Two weeks, if you want them' : 'Can I ask you one thing?',
    body: `${p.firstName ? `Hi ${p.firstName},` : 'Hi,'}

It's Justin. I built Guided Childhood, and you made an account in ${month}.

${words}${ask}

${gift}
${p.link}

There's no card to give, nothing is charged at the end, and you don't owe me anything for it.

Justin${p.fromApp ? '' : `

PS If you'd rather not hear from me, tell me and I won't write again.`}`,
  }
}
