import { BAND_WORDS } from '@/lib/concerns/outcome'
import { bandOf } from '@/lib/concerns/bands'

// DAY ONE AGAINST NOW, IN THE PARENT'S OWN WORDS (22 December 2026).
//
// The plan promises a before and after inside the four free days, before the
// first payment. This is that line: the face they tapped on day one and the
// one they tapped last. It says what they said in either direction, a slip
// included, because it is a reading and not a reason to buy. The ask has its
// own rule (bestMove in lib/paywall/what-you-keep.ts, never a slip) and this
// line is never part of the ask.

type Movementish = { label: string; childName: string | null; points: { at: string; score: number }[] }

/** Null until there are two scores on two different days: one tap is a start, not a change. */
export function firstDaysLine(movements: Movementish[]): string | null {
  const ready = movements
    .filter(m => m.points.length >= 2 && m.points[0].at.slice(0, 10) !== m.points[m.points.length - 1].at.slice(0, 10))
    // The worry with the earliest first score is the one day one asked about.
    .sort((a, b) => a.points[0].at.localeCompare(b.points[0].at))
  const m = ready[0]
  if (!m) return null
  const from = BAND_WORDS[bandOf(m.points[0].score) - 1].toLowerCase()
  const to = BAND_WORDS[bandOf(m.points[m.points.length - 1].score) - 1].toLowerCase()
  const what = m.childName && m.childName.toLowerCase() !== 'your child' ? `${m.label} for ${m.childName}` : m.label
  return from === to
    ? `${what}: ${from} on day one, and still ${to} at your last check in.`
    : `${what}: ${from} on day one, ${to} at your last check in.`
}
