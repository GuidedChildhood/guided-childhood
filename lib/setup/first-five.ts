import { ONBOARDING_TO_SLUG } from '@/lib/concerns/worry-map'

// THE FIRST FIVE MINUTES (22 December 2026).
//
// Justin: tonight's words, one check in, then the offer, with the trial kept
// at four days, because "we need to know quickly if this is a paid service".
//
// WHAT WAS WRONG. The offer waits for profiles.first_checkin_at (lib/access.ts,
// 15 November). But since 17 September the check in page on day one shows the
// parent their worries back and asks for no score, on purpose: seven ratings in
// thirty five seconds is not a starting point. So nothing on day one could set
// the stamp, and no family who joined after 15 November was ever shown the
// offer. They landed on a list of setup jobs instead, and most left there.
//
// THE SAME DAY, CHANGED. Justin: "I'm a little worried that check in asks
// things as they jump in, as this does not entice sign ups with value." So day
// one gives the words and what to say if the child pushes back, and asks for
// nothing but whether to send the evening message. The one tap is that
// evening, "How did it go?", on /dashboard/checkin, and the offer follows it.
//
// BOTH RULES HOLD. The tracker page still asks for nothing on day one. This
// asks about ONE worry, the first they named, once they have had the words for
// an evening. One considered answer is a baseline; seven in a row was not.

export type FirstConcern = { id: string; slug: string | null; label: string; status?: string | null; times_flagged?: number | null }

/**
 * The one worry day one asks about: the first the parent ticked on the stage
 * check, else the first live one there is. Null means there is nothing to ask
 * about, and the setup page carries on as it always has.
 */
export function firstConcern(rows: FirstConcern[], answers: unknown): FirstConcern | null {
  const live = rows.filter(r => r.id && (r.label ?? '').trim() && (r.status ?? 'open') !== 'resolved')
  if (!live.length) return null
  const a = (answers ?? {}) as { challenge?: unknown; challenges?: unknown }
  const ids = [...(Array.isArray(a.challenges) ? a.challenges : []), a.challenge].filter((x): x is string => typeof x === 'string')
  for (const id of ids) {
    const slug = ONBOARDING_TO_SLUG[id]
    const hit = slug ? live.find(r => r.slug === slug) : undefined
    if (hit) return hit
  }
  return live[0]
}

/**
 * Is this a parent on their first five minutes? They finished the stage check,
 * have never given a score, and have not already chosen a way in. An unread
 * profile is a no, so a failed query shows the setup page rather than a
 * question somebody answered months ago.
 */
export function owedFirstFive(profile: { onboarding_complete?: boolean | null; first_checkin_at?: string | null; plan_choice?: string | null } | null | undefined): boolean {
  if (!profile) return false
  return profile.onboarding_complete === true && !profile.first_checkin_at && !profile.plan_choice
}

/**
 * The words, short enough to read on a phone and never cut mid sentence. Whole
 * sentences up to the limit, and always at least the first one. A sentence with
 * a gap for the parent to fill ("[their thing tomorrow]") is left for the script
 * page, which draws the gap: here it would read as a mistake.
 */
export function wordsForTonight(sayThis: string, limit = 260): string {
  const all: string[] = sayThis.replace(/\s+/g, ' ').trim().match(/[^.!?]+(?:[.!?]+["'\u201d\u2019)]*|$)\s*/g) ?? []
  const plain = all.filter(x => !x.includes('['))
  const sentences = plain.length ? plain : all
  let out = ''
  for (const s of sentences) {
    if (out && (out + s).trim().length > limit) break
    out += s
  }
  return out.trim()
}
