// The pure checks the heartbeat runs on a route's reply.
//
// Kept apart from heartbeat.ts, which imports the Supabase client, so the
// guards in wiring.yml can load and test them with nothing installed. A test
// that needs `npm ci` to run is a test the concern-guards job cannot run.
// heartbeat.ts re-exports all four, so callers import from there as before.

/**
 * Whether a reply that arrived as 200 is actually reporting a failure.
 *
 * The status code is not the whole truth in this codebase. The push cron spent
 * weeks answering 200 with {"error":{"code":"401","message":"Protected
 * deployment"}} in its body, having delivered nothing at all, and a monitor
 * reading only the status would have shown it green the entire time. That is
 * the same false health this subsystem exists to end, so the body gets read.
 *
 * Only the singular `error` counts. Several routes report `errors: 0` as an
 * ordinary tally, and a run that carefully tells you nothing went wrong must
 * never be marked as having gone wrong.
 */
export function bodyReportsFailure(body: unknown): boolean {
  if (!body || typeof body !== 'object') return false
  const b = body as Record<string, unknown>
  const err = b.error
  if (err === null || err === undefined) return false
  if (typeof err === 'string') return err.trim().length > 0
  if (typeof err === 'object') return Object.keys(err as object).length > 0
  return Boolean(err)
}

/**
 * The reason a run failed, lifted out of a reply that carries it in the body.
 *
 * A route that catches its own error answers 502 with {"error": "..."}, which
 * lands in detail and leaves the error column null. The board reads the column,
 * so on 18 October the wisdom rebuild showed as failing with no reason attached.
 * Only a string reason is lifted, an object is left for detail to hold.
 */
export function errorFrom(body: unknown): string | null {
  if (!body || typeof body !== 'object') return null
  const err = (body as Record<string, unknown>).error
  return typeof err === 'string' && err.trim() ? err.trim().slice(0, 2000) : null
}

/**
 * The reason a per family run did nothing, when the reason was the model.
 *
 * DiGi's word and the morning look catch each family's failure so one bad call
 * never stops the rest, then reply ok with the reasons tallied. On 18 December
 * 2026 the only call it made was refused, the account being at its spend limit,
 * and the run still showed green. The board said nothing until two weekly jobs
 * failed on the 20th. Returned as `error`, it is a failed run.
 *
 * Only when no call got through. One refused call among several that worked is
 * a blip, and a board that goes red on blips gets ignored. A family DiGi read
 * and chose to say nothing to counts as a call that worked.
 */
export function modelRefusal(reasons: string[], written: number): string | null {
  const answered = reasons.some(r => r.startsWith('quiet:') || r.startsWith('model returned') || r.startsWith('model spoke'))
  if (written > 0 || answered) return null
  return reasons.find(r => r.startsWith('model: ')) ?? null
}

/**
 * The count a run should be judged by, dug out of whatever the route replies.
 *
 * Routes were written long before this table and answer in their own words:
 * the digest says `sent`, the age up sweep says `moved`, the push crons say
 * `delivered`. Rather than rewrite twenty three replies to satisfy a monitor,
 * the monitor reads the shapes already in use. Unknown shapes record null,
 * which the board shows as "ran, count unknown" rather than a misleading zero.
 */
export function processedFrom(body: unknown): number | null {
  if (!body || typeof body !== 'object') return null
  const b = body as Record<string, unknown>
  // 'inserted' covers the research updater and the script refresh, which both
  // draft candidates and then report how many actually landed in the review
  // queue. Without this they always recorded null, so the board could never
  // tell a fortnight with nothing to draft from a fortnight the insert failed.
  for (const field of ['processed', 'sent', 'delivered', 'moved', 'updated', 'created', 'count', 'due', 'inserted']) {
    const v = b[field]
    if (typeof v === 'number' && Number.isFinite(v)) return v
  }
  return null
}
