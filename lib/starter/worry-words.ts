import { createAdminClient } from '@/lib/supabase/admin'
import { scriptForWorry, WORRY_SCRIPTS, STAGE_ORDER, type EmailScript } from '@/lib/email/worry-script'
import { ONBOARDING_TO_SLUG } from '@/lib/concerns/worry-map'

// THE WORDS FOR THE WORRY THEY TICKED, ON THE RESULT (22 December 2026).
//
// Question one promises "the words, settings and timer for your biggest worry",
// and the result then gave every parent of a ten year old the same bedroom
// phone script, whatever they had ticked. It was picked by stage alone. The
// emails already had the right script by worry and stage (WORRY_SCRIPTS, each
// title checked against the library by hand), so the result now asks the same
// list, and the email it offers to send carries the same words.
//
// Shows what the script's public page (/say/<id>) shows and no more. Null when
// the worry has no script within one stage of the child: a near miss is worse
// than the stage's own script, which the page falls back to.

export type WorryWords = { id: string; title: string; sayThis: string; notThis: string }

export function slugForWorry(worryId: string): string | null {
  return Object.prototype.hasOwnProperty.call(ONBOARDING_TO_SLUG, worryId) ? ONBOARDING_TO_SLUG[worryId] : null
}

export async function wordsForWorry(worryId: string, stageNumber: number): Promise<WorryWords | null> {
  const slug = slugForWorry(worryId)
  const titles = slug ? WORRY_SCRIPTS[slug] : null
  if (!slug || !titles || !(stageNumber >= 1 && stageNumber <= STAGE_ORDER.length)) return null
  const near = STAGE_ORDER.filter((_, i) => Math.abs(i - (stageNumber - 1)) <= 1)
  try {
    const { data } = await createAdminClient().from('scripts')
      .select('id, sort_order, title, situation, category, stage_id, say_this, not_this, starter_set')
      .in('title', titles).in('stage_id', near)
    const best = scriptForWorry({ slug, label: '' }, STAGE_ORDER[stageNumber - 1], (data ?? []) as unknown as EmailScript[]) as (EmailScript & { not_this?: string | null }) | null
    if (!best?.id || !best.say_this || !best.not_this) return null
    return { id: best.id, title: best.title, sayThis: best.say_this, notThis: best.not_this }
  } catch { return null }
}
