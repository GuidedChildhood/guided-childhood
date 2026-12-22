// THE TAP THAT CANNOT BE LOST (22 December 2026).
//
// A face on the check in waits a second before it saves, so it can be changed.
// A parent who left inside that second lost it about one time in five when they
// moved to another page, whichever way the request was sent on the way out. So
// the tap is written down on this phone as it is made, crossed off once the
// server has it, and any page in the app finishes one that is left over
// (components/checkin/WaitingTap). The route ignores a repeat.

const KEY = 'gc_checkin_waiting'
type Tap = { concernId: string; slug?: string; score: number; at: number }

function read(): Tap[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(list) ? list.filter(t => t && typeof t.concernId === 'string' && typeof t.score === 'number') : []
  } catch { return [] }
}
function write(list: Tap[]) {
  try { list.length ? localStorage.setItem(KEY, JSON.stringify(list)) : localStorage.removeItem(KEY) } catch { /* private mode: the ordinary save still runs */ }
}

export function noteTap(tap: Omit<Tap, 'at'>) {
  write([...read().filter(t => t.concernId !== tap.concernId), { ...tap, at: Date.now() }])
}
export function crossOff(concernId: string) {
  write(read().filter(t => t.concernId !== concernId))
}

/** Saves what is left over. Only today's: yesterday's answer is not today's. */
export async function finishTaps(): Promise<boolean> {
  const day = (ms: number) => new Date(ms).toLocaleDateString('en-GB', { timeZone: 'Europe/London' })
  let saved = false
  for (const { at, ...tap } of read()) {
    if (day(at) !== day(Date.now())) { crossOff(tap.concernId); continue }
    const res = await fetch('/api/daily/concern-check', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tap),
    }).catch(() => null)
    // Saved, or not a worry of this account: either way there is nothing left to do.
    if (res && (res.ok || res.status === 404)) { crossOff(tap.concernId); saved ||= res.ok }
  }
  return saved
}
