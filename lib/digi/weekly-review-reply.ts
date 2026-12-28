import { firstText } from './text'

// Reading what the model sent back for the Sunday review. Pure, so the guard
// job, which installs no packages, can test it (weekly-review-reply.test.ts).

/**
 * Room for the thinking as well as the review.
 *
 * DiGi's model always thinks before it writes. At the old cap of 700 it could
 * spend the lot thinking, and six of the eight newest reviews on 28 December
 * 2026 were the stock template, four of them from before the spend limit. The
 * same fault and the same cure as DiGi's word (lib/digi/word.ts). A ceiling,
 * not a target: the review is still two or three sentences.
 */
export const REVIEW_MAX_TOKENS = 6000

export type ReviewReply = {
  summary: string
  watch_for?: string | null
  suggestion?: string | null
  suggestion_routine?: string | null
}

/** The review inside a reply, or a throw that names why there is none. */
export function readReviewReply(msg: { stop_reason?: string | null; content: Array<{ type: string }> }): ReviewReply {
  const raw = firstText(msg)
  if (msg.stop_reason === 'max_tokens') {
    throw new Error(raw.trim() ? 'hit the token cap part way through the review' : 'hit the token cap before writing a word')
  }
  let parsed: Partial<ReviewReply>
  try {
    parsed = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)) as Partial<ReviewReply>
  } catch {
    // Never the parser's own message: it can quote the reply, which is about a
    // family, into the run log.
    throw new Error('the reply was not the JSON asked for')
  }
  if (typeof parsed.summary !== 'string' || !parsed.summary.trim()) throw new Error('the reply had no summary')
  return parsed as ReviewReply
}
