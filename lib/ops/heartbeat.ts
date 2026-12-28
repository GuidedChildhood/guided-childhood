import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { bodyReportsFailure, errorFrom, modelRefusal, reviewFailure } from './heartbeat-checks'
import { aiJobName } from './ai-hold'
import { aiGate } from './ai-gate'

// The pure checks live in heartbeat-checks.ts so the guard job, which installs
// no packages, can test them without loading the Supabase client.
export { bodyReportsFailure, errorFrom, modelRefusal, reviewFailure }

// The wrapper every scheduled job goes through so that "did it run?" has an
// answer.
//
// Two rules shape all of this:
//
// 1. The heartbeat must never break the job. A monitoring table that can take
//    down the digest is worse than no monitoring at all, so every write here is
//    wrapped and every failure swallowed. A missing heartbeat row costs an
//    amber square on a board. A thrown heartbeat costs a parent their email.
//
// 2. The start row is written before the work, not after. A job killed by a
//    timeout never reaches its own finally block on Vercel, so a row with
//    finished_at still null is exactly the signal wanted: it started and never
//    came back. Writing only on success would make a timeout look like a job
//    that never ran, which is the confusion this whole table exists to end.

type Client = SupabaseClient

function admin(): Client | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false } })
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

export type RunHandle = { finish(body: unknown, ok?: boolean): Promise<void>; fail(err: unknown): Promise<void> }

const NOOP: RunHandle = { async finish() {}, async fail() {} }

/**
 * Open a heartbeat for a job. Always returns a handle, even when the database
 * is unreachable, so callers never branch on whether monitoring is available.
 */
export async function beginRun(job: string): Promise<RunHandle> {
  const supabase = admin()
  if (!supabase) return NOOP

  const startedAt = Date.now()
  let id: string | null = null
  try {
    const { data } = await supabase
      .from('cron_runs')
      .insert({ job, started_at: new Date(startedAt).toISOString() })
      .select('id')
      .single()
    id = (data as { id?: string } | null)?.id ?? null
  } catch {
    return NOOP
  }
  if (!id) return NOOP

  const close = async (patch: Record<string, unknown>) => {
    try {
      await supabase
        .from('cron_runs')
        .update({ finished_at: new Date().toISOString(), duration_ms: Date.now() - startedAt, ...patch })
        .eq('id', id)
    } catch {
      // Swallowed on purpose. See rule 1 above.
    }
  }

  return {
    async finish(body, ok = true) {
      // The reply is stored verbatim. When a job misbehaves months from now the
      // question is always "what did it actually say", and a summarised number
      // cannot answer it.
      const reason = ok ? null : errorFrom(body)
      await close({ ok, processed: processedFrom(body), detail: body ?? null, ...(reason ? { error: reason } : {}) })
    },
    async fail(err) {
      const message = err instanceof Error ? err.message : String(err)
      await close({ ok: false, error: message.slice(0, 2000) })
    },
  }
}

/**
 * Wrap a route handler so it records itself.
 *
 * Deliberately transparent: the wrapped handler returns exactly what the
 * original returned, including its status code, and rethrows exactly what the
 * original threw. Adding monitoring must not change a single response a cron
 * gives, or the monitoring becomes a thing to debug in its own right.
 *
 * An unauthorised call records nothing. Vercel's scheduler always carries the
 * secret, so a 401 is someone probing the URL, and probes are not runs.
 */
export function withHeartbeat<T extends unknown[]>(
  job: string | ((...args: T) => string),
  handler: (...args: T) => Promise<Response>,
): (...args: T) => Promise<Response> {
  return async (...args: T) => {
    let run: RunHandle = NOOP
    let opened = false

    try {
      const response = await (async () => {
        // A function form exists for the one route serving several schedules:
        // job reminders is three cron entries separated only by ?band=, and
        // recording them under one name would hide a single band going quiet.
        const name = typeof job === 'function' ? job(...args) : job
        run = await beginRun(name)
        opened = true
        // The hold on scheduled model calls (lib/ops/ai-hold.ts, Justin 26
        // December 2026): until £5,000 MRR, and then once a month, a held job
        // answers before its handler runs, so it spends nothing, and is
        // recorded as a run that chose not to.
        const gate = await aiGate(name, admin())
        if (gate.held) {
          return Response.json({ ok: true, held: true, job: aiJobName(name), reason: gate.reason })
        }
        return handler(...args)
      })()

      if (response.status === 401) {
        // Not a run. Remove the row rather than leave a phantom start.
        await run.finish({ unauthorised: true }, false)
        return response
      }

      // Reading the body consumes the stream, so it is cloned first and the
      // original handed back untouched.
      let body: unknown = null
      try {
        body = await response.clone().json()
      } catch {
        body = null
      }
      await run.finish(body, response.ok && !bodyReportsFailure(body))
      return response
    } catch (err) {
      if (opened) await run.fail(err)
      throw err
    }
  }
}
