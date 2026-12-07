import type { SetupPlatform, SetupStep } from './types'
import type { AgeBand } from '@/lib/content/stages'

// CHECK IT WITH A PHOTO (plans/week-of-2026-12-07-setup-photo-check-plan.md).
//
// A web app cannot change a phone's settings. It can look. The parent takes a
// screenshot of the setting they have just changed, and DiGi reads it against
// the ONE step they are on: the step's own verified path and choice, nothing
// else. Three answers and no more, because a fourth would be a judgement:
//
//   right        the picture shows this setting as the step asks
//   not_quite    it shows the setting, and it is not as the step asks
//   cannot_tell  wrong screen, unreadable, or anything it is not sure of
//
// Doubt always falls to cannot_tell. A wrong "right" tells a parent a phone
// is set when it is not, which is the one thing this must never do, so the
// parser treats everything it does not recognise as cannot_tell too.
//
// Pure: the prompt and the parser, no network. The route owns the call.

export type PhotoVerdict = 'right' | 'not_quite' | 'cannot_tell'
export interface PhotoCheck { verdict: PhotoVerdict; note: string }

/** What the parent is told when the picture could not be judged, whatever the reason. */
export const CANNOT_TELL_NOTE = 'Take a screenshot of the screen this step ends on, then try again.'

const MAX_NOTE = 220

/** The one step, as the reader is told it. Only what the step already carries. */
export function photoCheckSystem(platform: SetupPlatform, step: SetupStep, band: AgeBand | null): string {
  const forAge = band ? step.byBand?.[band] : null
  return `You check ONE setting on a family device from a screenshot or a photo of its screen. You do not give advice and you do not judge the family.

The device: ${platform.name} (${platform.maker}).
The step: ${step.title}
Where it lives, as the labels read on screen, in order: ${step.path.join(' > ')}
What should be chosen: ${step.detail}${forAge ? `\nFor this child's age: ${forAge}` : ''}

Answer one of three ways.
"right": the picture clearly shows this exact setting, and it is set as the step asks.
"not_quite": the picture clearly shows this exact setting, and it is NOT set as the step asks.
"cannot_tell": anything else. A different screen, a different setting, a blurred or cropped picture, or any doubt at all. Never guess. If you are not sure, it is cannot_tell.

Rules:
1. Judge only this one setting. Ignore everything else in the picture.
2. Never repeat or describe names, messages, notifications, photos or anything personal that happens to be visible.
3. The note is one short plain sentence for a parent, under 30 words, with no dashes. For "right" say what you can see is on. For "not_quite" say the one thing to change, using the labels above. For "cannot_tell" say which screen to photograph.

Reply with ONLY this JSON, no prose:
{"verdict": "right", "note": "Downtime is on from 7pm to 7am."}`
}

/** Turn the reader's reply into one of the three answers. Anything unclear is cannot_tell. */
export function parsePhotoCheck(raw: string): PhotoCheck {
  const fallback: PhotoCheck = { verdict: 'cannot_tell', note: CANNOT_TELL_NOTE }
  const start = raw.indexOf('{')
  const end = raw.lastIndexOf('}')
  if (start === -1 || end <= start) return fallback
  let parsed: unknown
  try { parsed = JSON.parse(raw.slice(start, end + 1)) } catch { return fallback }
  if (!parsed || typeof parsed !== 'object') return fallback
  const { verdict, note } = parsed as { verdict?: unknown; note?: unknown }
  if (verdict !== 'right' && verdict !== 'not_quite') return fallback
  // A verdict with no words is not an answer a parent can act on.
  const clean = typeof note === 'string'
    ? note.replace(/\s+/g, ' ').replace(/\s*[‒-―]\s*/g, ', ').replace(/\s+-\s+/g, ', ').trim().slice(0, MAX_NOTE)
    : ''
  if (!clean) return fallback
  return { verdict, note: clean }
}
