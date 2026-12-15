// THE CASEBOOK, the half that reads the table (DiGi plan week 3, Day 14).
//
// findCases(message, band) returns the one or two nearest APPROVED cases for a
// parent's message, and casebookFor() wraps them as the prompt block. The
// rules are in lib/digi/casebook-rank.ts, where they are unit tested.
//
// Never throws, and never slows a reply much: the approved rows are cached for
// five minutes per server instance (the learned rules pattern), the meaning
// search runs only when the embedding service is configured, and any failure
// returns no cases, which is exactly how DiGi answered before this existed.

import { createAdminClient } from '@/lib/supabase/admin'
import { embedText, embeddingsConfigured } from '@/lib/digi/embeddings'
import type { AgeBand } from '@/lib/content/stages'
import {
  casebookBlock, casebookOn, rankLexical, MAX_CASES, SEMANTIC_FLOOR, type CasebookCase,
} from './casebook-rank'

const CACHE_MS = 5 * 60_000
let cache: { at: number; rows: CasebookCase[] } | null = null

/** Drop the cache, so a decision on the queue shows on the very next reply. */
export function forgetCasebook(): void { cache = null }

async function approved(): Promise<CasebookCase[]> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.rows
  let rows: CasebookCase[] = []
  try {
    const { data } = await createAdminClient()
      .from('digi_casebook')
      .select('slug, age_band, situation, reply, why, tags')
      .eq('status', 'approved')
      .limit(500)
    rows = (data ?? []).map(r => ({
      slug: String(r.slug), ageBand: String(r.age_band), situation: String(r.situation),
      reply: String(r.reply), why: String(r.why), tags: (r.tags as string[] | null) ?? [],
    }))
  } catch { rows = [] }
  cache = { at: Date.now(), rows }
  return rows
}

/** The nearest approved cases, by meaning when possible, else by shared words. */
export async function findCases(message: string, band: AgeBand | null): Promise<CasebookCase[]> {
  const rows = await approved()
  if (rows.length === 0 || !message.trim()) return []

  if (embeddingsConfigured()) {
    try {
      const vector = await embedText(message, 'query')
      if (vector) {
        const { data } = await createAdminClient().rpc('match_digi_casebook', {
          query_embedding: vector, match_count: MAX_CASES,
        })
        const near = ((data ?? []) as { slug: string; similarity: number }[])
          .filter(r => r.similarity >= SEMANTIC_FLOOR)
          .map(r => rows.find(c => c.slug === r.slug))
          .filter((c): c is CasebookCase => Boolean(c))
        // Rows approved before they had an embedding are still reachable by
        // words, so a missing vector never hides a good case.
        if (near.length > 0) return near
      }
    } catch { /* fall through to words */ }
  }
  return rankLexical(message, rows, band)
}

/**
 * The prompt block for this message, or '' when the Casebook is off, the turn
 * is an incident or a photo check (they carry their own fixed shapes), or no
 * case is close enough.
 */
export async function casebookFor(message: string, band: AgeBand | null, opts: { skip?: boolean } = {}): Promise<string> {
  if (!casebookOn() || opts.skip) return ''
  try { return casebookBlock(await findCases(message, band)) } catch { return '' }
}
