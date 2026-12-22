import type { createClient } from '@/lib/supabase/server'
import { resolveOwn } from './normalise'
import { ONBOARDING_TO_SLUG, LABEL, COMMON_BASELINE_SLUGS, STARTER_SLUGS, BASELINE_SOURCE, tappedLabel } from './worry-map'
export { ONBOARDING_TO_SLUG, LABEL, COMMON_BASELINE_SLUGS, STARTER_SLUGS }

type SupabaseClient = Awaited<ReturnType<typeof createClient>>

export type BaselineConcern = {
  id: string
  slug: string
  label: string
  times_flagged: number
  last_flagged_at: string
  /** Whose worry it is. Written at insert since the beginning; returned since
   *  14 August 2026, when the check in finally started saying whose it was. */
  child_id: string | null
}

// The free text slug used to be built here, from the raw typed line. It lives
// in lib/concerns/normalise now, alongside the matching that usually means we
// never need it: worrySlug produces the same shape lib/concerns/raise toSlug
// does, deliberately, so a worry raised at setup and the same worry raised
// later through DiGi or a moment land on ONE row rather than two saying the
// same thing. scripts/check-focus-labels reads THIS file as plain text and
// regexes two blocks out of it, which a value import does not disturb.

/**
 * Two screens can open at once and both find a new child with no worries. The
 * ledger takes one insert and refuses the other (concerns_user_child_slug_key),
 * and the one refused used to answer "nothing to ask". It reads what the first
 * one wrote instead (22 December 2026).
 */
async function alreadyThere(supabase: SupabaseClient, userId: string, childId: string): Promise<BaselineConcern[]> {
  const { data } = await supabase
    .from('concerns')
    .select('id, slug, label, times_flagged, last_flagged_at, child_id')
    .eq('user_id', userId)
    .eq('child_id', childId)
    .eq('source', BASELINE_SOURCE)
    .order('created_at', { ascending: true })
  return (data ?? []) as BaselineConcern[]
}

/**
 * Turn what a parent named at signup into their first real concern rows.
 *
 * ── WHY THIS EXISTS ─────────────────────────────────────────────────────────
 *
 * Onboarding asks what is hard and writes the answer to
 * profiles.onboarding_answers, and nothing has ever read it as a concern. Of
 * the eight most recent accounts, six have a named challenge and ZERO concern
 * rows. So a parent told us their worry in the first two minutes and the app
 * carried on as though they had not: no check in to do, nothing on the journey
 * table, nothing for DiGi's live concerns block, and no baseline to measure
 * against for as long as they stayed.
 *
 * This is not inventing data. It is finally recording the answer to a question
 * we already asked, on the row that answer has always belonged on.
 *
 * Idempotent by construction: it does nothing at all when the family already
 * has any concern, so it can only ever run once and can never race a real
 * concern raised through DiGi or Right now.
 *
 * Returns the rows to check in on, or an empty list if there was nothing
 * nameable, in which case the caller shows no baseline card rather than an
 * empty one.
 */
export async function seedBaselineConcerns(
  supabase: SupabaseClient,
  userId: string,
  onboardingAnswers: unknown,
  /** The child the sign up answers were about. Looked up as the primary when absent. */
  childId?: string | null,
): Promise<BaselineConcern[]> {
  const answers = (onboardingAnswers ?? {}) as {
    challenge?: string | null
    challenges?: string[] | null
    challenge_other?: string | null
  }
  // `challenge` is the PATHWAY key for their first worry (challengeFor), not a
  // worry of its own. Read as one, it added a second row nobody had ticked:
  // Group chats brought Asking for a phone, Spending in games brought Controller
  // fights (22 December 2026). It counts only where it is all there is.
  const named = Array.isArray(answers.challenges) && answers.challenges.length
    ? answers.challenges
    : answers.challenge ? [answers.challenge] : []

  const mapped = Array.from(new Set(
    named.map(c => ONBOARDING_TO_SLUG[String(c)]).filter(Boolean)
  ))

  // ── SOMETHING ELSE, IN THEIR OWN WORDS ──────────────────────────────────
  //
  // Justin, 9 September 2026: "How do we deal with something else? Note they
  // can add as many as they want and all areas we will cover through the
  // journey."
  //
  // Something else was the one tile that did nothing. It has no slug on
  // purpose, because a catch all is a picker rather than a rateable thing, so
  // ticking it wrote no row and the parent's actual worry was dropped between
  // the question and the check in.
  //
  // It takes their words now, and their words become a concern like any other.
  // Nothing new is needed to carry it: DiGi, the moments deck and Right now
  // have written free form slugs since August (teeth, sibling-fights,
  // football-post-game-upset are all live rows), so the ledger has always been
  // able to hold a worry we did not think of. This is the same door, opened at
  // the front instead of only halfway through.
  // ── WHAT THEY TYPED, AND WHAT WE THEN CALL IT FOR EVER ──────────────────
  //
  // Justin, 10 September 2026: "they can free type in Something else and can
  // have spelling mistakes and that carries through every time we reference
  // it, how can we fix?"
  //
  // This used to take the raw line as BOTH the label and, through otherSlug,
  // the key. So "wont get of the swich" became a permanent title on every
  // check in, every weekly email and the passport stamp when they finally
  // sorted it, and the typo was baked into the row's identity where no later
  // fix could reach it.
  //
  // resolveWorry does two things instead. Where the words are one of ours in
  // the parent's phrasing, and most of them are, it lands on that worry's slug
  // with our spelling, which also means the row shares the scripts and pathway
  // content that already exist for it rather than being a lonely one off
  // nobody has written anything for. Where the words are genuinely their own it
  // keeps them, tidied and never corrected, and builds the slug from the tidied
  // form. See lib/concerns/normalise.
  const own = resolveOwn(answers.challenge_other)
  const ownLabel = new Map(own.map(o => [o.slug, o.label]))

  // ── AN UNMAPPED ANSWER MUST NEVER MEAN NO CHECK IN ────────────────────────
  //
  // This used to `return []` when nothing matched, and that single line is what
  // turned a missing key into a dead product surface: no rows, so the check in
  // page says "All done for today" on day one, so the first thing the daily loop
  // asks a new family to do is the one thing it will not let them do.
  //
  // Mapping asking_for_phone fixes today's version of it. This fixes the SHAPE
  // of it, which matters more, because the map has now fallen behind the
  // onboarding options twice and will again the next time somebody adds a
  // question: a family who answers something we have no slug for gets the four
  // common worries instead of an empty page.
  //
  // The four are a fair thing to ask anybody with a screen in the house, and a
  // parent who finds one irrelevant answers "going great" once and it rests. An
  // approximate question they can answer beats a perfect one they never see.
  // Exactly what was chosen at sign up, and nothing they did not (22 December
  // 2026). One tick used to be topped up to two, so a parent who said "Group
  // chats" was asked about bedtime on their first evening. The two starters are
  // for an answer with no slug.
  // Their own words go FIRST, because a parent who typed something rather than
  // tapping a tile has told us the thing they came here about.
  const chosen = [...ownLabel.keys(), ...mapped.filter(m => !ownLabel.has(m))]
  const slugs = chosen.length ? chosen : [...STARTER_SLUGS]
  if (slugs.length === 0) return []

  // ── PER CHILD, NOT PER FAMILY (2 September 2026) ─────────────────────────
  //
  // This used to refuse to run once the family had ANY concern. Setup adds the
  // other children before the first check in and seeds each of them as they
  // arrive, so by the time the primary child was looked at the family already
  // had rows, this returned nothing, and the primary fell through to the stock
  // list like everybody else. Justin, on his own account: "I'm not sure where
  // the first options are coming from? When we signed up I only selected 2."
  // He had, and the app had thrown them away. The guard is now the same one
  // seedChildBaseline uses: nothing for a child who already has a worry.
  const { data: child } = childId
    ? { data: { id: childId } }
    : await supabase
        .from('children')
        .select('id')
        .eq('parent_id', userId)
        .eq('is_primary', true)
        .maybeSingle()
  if (!child?.id) return []

  const { data: existing, error: readError } = await supabase
    .from('concerns')
    .select('id')
    .eq('user_id', userId)
    .eq('child_id', child.id)
    .limit(1)
  if (readError || (existing ?? []).length > 0) return []

  // ── A BASELINE IS AS OF YESTERDAY, AND THAT IS WHAT MAKES IT ANSWERABLE ───
  //
  // Justin, 18 August 2026: "when I get to check in it only allows me to check
  // in the first line then says done" and "the toggle also updated as done when
  // I do the first child."
  //
  // One cause, and it is a chain of three correct looking things:
  //
  //   1. these rows are stamped last_flagged_at = NOW, so today
  //   2. rating the FIRST line calls markFirstCheckIn, which sets
  //      profiles.first_checkin_at for the first time
  //   3. lib/checkin/today.ts then switches on its review rule, "do not ask
  //      about something flagged today", because a first check in now exists
  //
  // So the second page load filters out every remaining baseline row, for every
  // child at once, because they were all seeded today. One rating and the whole
  // family reads as done. The review rule is right, the seeding was wrong to
  // put the rows inside its window.
  //
  // Backdating one day says what a baseline actually is: where things stood
  // before today, which is exactly the thing a check in reviews. It is also the
  // same repair that was applied by hand to the live rows on 17 August, now
  // done at the source so it never needs applying again.
  const now = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  const { data: inserted, error } = await supabase
    .from('concerns')
    .insert(slugs.map(slug => ({
      user_id: userId,
      child_id: child.id,
      source: BASELINE_SOURCE,
      slug,
      // Their own words are the label when it is their own row, so the check in
      // asks about "getting off the Switch at teatime" rather than a slug.
      label: ownLabel.get(slug) ?? tappedLabel(slug),
      status: 'open',
      times_flagged: 1,
      last_flagged_at: now,
    })))
    .select('id, slug, label, times_flagged, last_flagged_at, child_id')

  if (error) return alreadyThere(supabase, userId, child.id as string)
  return (inserted ?? []) as BaselineConcern[]
}

/**
 * Give ONE child their own starting worries, so they appear at the next check
 * in.
 *
 * ── WHY A SECOND FUNCTION AND NOT A PARAMETER ───────────────────────────────
 *
 * Justin, 14 August 2026, on the check in reading done: "may be done for other
 * child as this will need to be child by child so part of the set up list will
 * need to have add other children."
 *
 * The live database showed the whole of it. All 27 concerns on the account
 * belong to Teo; Olga, added later, has none at all. So even once the rung
 * counts children separately, Olga can never be asked about anything, because
 * seedBaselineConcerns above refuses to run for a family that already has
 * concerns. That guard is right and must stay: it is what stops a real ledger
 * being conjured behind a family who have been using the product for months.
 *
 * This asks the narrower question, per child rather than per family, so a child
 * added in month three gets the same start as a child added on day one.
 *
 * Idempotent the same way, on the same principle: it does nothing for a child
 * who already has a worry of their own.
 */
/** What this child's first check in asks about: their parent's answers where
 *  there are any, the stock openers where there are not. All of them, in
 *  the order they were ticked: the check in already asks three a day (DAILY_CAP
 *  in lib/checkin/today), so a fourth tick waits its turn. Cut to three here it
 *  was thrown away for good. */
function pickSlugs(worrySlugs?: string[]): string[] {
  const named = (worrySlugs ?? [])
    .map(s => String(s).trim())
    .filter(Boolean)
    .filter((s, i, all) => all.indexOf(s) === i)
  return named.length ? named : [...STARTER_SLUGS]
}

export async function seedChildBaseline(
  supabase: SupabaseClient,
  userId: string,
  childId: string,
  /** The worries the parent actually named for THIS child, if they were asked.
   *
   *  ── WHY THIS ARGUMENT EXISTS (11 September 2026) ────────────────────────
   *
   *  Justin: "when we do check in for new second child we have no reference of
   *  issues to add to check in, how are we starting that? maybe we should just
   *  have the questionaire for second child."
   *
   *  He had spotted the real shape of it. seedBaselineConcerns reads the
   *  parent's onboarding answers, but those are reserved for the PRIMARY child,
   *  so every child after the first fell through to this function and got the
   *  same stock two: bedtime screens and coming off screens. A parent with a
   *  six year old and a fifteen year old was asked identical questions about
   *  both, which is the app telling them it has not been listening.
   *
   *  Given worries, they are used. Given none, the stock two remain, because a
   *  child added in a hurry still needs something to be asked about tomorrow
   *  and two rows is a far better failure than an empty check in. */
  worrySlugs?: string[],
  /** What the parent TYPED when they picked Something else, if anything.
   *
   *  ── WHY THIS ARGUMENT EXISTS (11 September 2026) ────────────────────────
   *
   *  Justin, adding Teo: "this is where they free type the thing that's
   *  worrying them and there was no option for this when clicking something
   *  else on multi child."
   *
   *  Exactly right, and it was the last piece of the same gap. The first child
   *  has been able to type their own worry since the starter quiz, and it goes
   *  through resolveWorry so a typo never becomes a permanent title. Every
   *  child after the first could TAP Something else and then had nowhere to
   *  say what the something was, so the tap carried no information at all:
   *  the catch all has no slug on purpose, so it mapped to nothing and the
   *  child was seeded as if the parent had picked two fewer things.
   *
   *  Resolved the same way as the first child's, so a parent who types "wont
   *  get off the switch" lands on our coming off screens row, with our
   *  spelling and the scripts already written for it, and a parent who types
   *  something genuinely their own keeps their words. */
  ownWords?: string | null,
): Promise<BaselineConcern[]> {
  const { data: existing, error: readError } = await supabase
    .from('concerns')
    .select('id')
    .eq('user_id', userId)
    .eq('child_id', childId)
    .limit(1)
  if (readError || (existing ?? []).length > 0) return []

  // Backdated one day, for the reason spelled out in seedBaselineConcerns
  // above: a row stamped today is inside the check in's own review window, so
  // the first rating of the day would filter this child's remaining rows away
  // and read as done.
  const now = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()

  // Their own words go FIRST, for the same reason they do for the first child:
  // a parent who typed something rather than tapping a tile has told us the
  // thing they actually came here about.
  //
  // It ADDS to the three rather than pushing one off. Justin's rule is that
  // Something else is not one of the three, it is the door to naming your own,
  // so a parent who tapped three tiles and then typed a fourth thing must not
  // silently lose one of the three they tapped. Four is the ceiling because
  // the tiles are capped at three and there is only ever one typed line.
  const own = new Map(resolveOwn(ownWords).map(o => [o.slug, o.label]))
  const tapped = own.size && !(worrySlugs ?? []).length ? [] : pickSlugs(worrySlugs)
  const slugs = [...own.keys(), ...tapped.filter(sl => !own.has(sl))]

  const { data: inserted, error } = await supabase
    .from('concerns')
    .insert(slugs.map(slug => ({
      user_id: userId,
      child_id: childId,
      source: BASELINE_SOURCE,
      slug,
      label: own.get(slug) ?? tappedLabel(slug),
      status: 'open',
      times_flagged: 1,
      last_flagged_at: now,
    })))
    .select('id, slug, label, times_flagged, last_flagged_at, child_id')

  if (error) return alreadyThere(supabase, userId, childId)
  return (inserted ?? []) as BaselineConcern[]
}
