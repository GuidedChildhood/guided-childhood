// The pure checks the heartbeat judges a run by. No imports, so the
// concern-guards job, which installs no packages, can test them
// (lib/ops/heartbeat.test.ts). lib/ops/heartbeat.ts re-exports them all, so
// the routes keep importing from there.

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
 * The reason a review came back with no model behind it, or null when it has one.
 *
 * The Monday management review and the monthly answer review save their numbers
 * even when no model could be reached, then replied ok. On 21 December 2026 the
 * account was at its spend limit and the board showed the Monday review green
 * with nothing in it. The numbers are still saved; the run is reported failed.
 */
export function reviewFailure(model: string | null, failure?: string | null): string | null {
  if (model) return null
  return `model: ${failure?.trim() || 'no usable review came back'}`.slice(0, 600)
}
