import { bandOf } from '@/lib/concerns/bands'

// What one score means beside the last one. Shared by the check in
// (/api/daily/concern-check) and the tap from the day one email
// (/api/how-did-it-go), so the two can never call the same day differently.

export type Verdict = 'better' | 'same' | 'hard'

/** Compared by band, not raw number: only a different word is a move. */
export function verdictFor(score: number, last: number | null | undefined): Verdict {
  if (score >= 9) return 'better'
  if (typeof last !== 'number') return 'same'
  const now = bandOf(score), then = bandOf(last)
  return now > then ? 'better' : now < then ? 'hard' : 'same'
}

/** Better, then better again in a row, settles it. Anything else keeps it open. */
export function statusAfter(verdict: Verdict, current: string | null | undefined): 'open' | 'improving' | 'resolved' {
  return verdict === 'better' ? (current === 'improving' ? 'resolved' : 'improving') : 'open'
}
