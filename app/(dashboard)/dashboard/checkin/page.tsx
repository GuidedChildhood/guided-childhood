import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import ConcernCheckIn from '@/components/daily/ConcernCheckIn'
import ConcernAcknowledge from '@/components/daily/ConcernAcknowledge'
import AddMomentHere from '@/components/daily/AddMomentHere'
import { getTodayCheckIn } from '@/lib/checkin/today'
import { londonDateOf } from '@/lib/push/evening'
import { londonToday } from '@/lib/pathway/today'
import FirstFive from '@/components/setup/FirstFive'
import { firstConcern, owedFirstFive, type FirstConcern } from '@/lib/setup/first-five'

export const dynamic = 'force-dynamic'

// ── THE CHECK IN, ON ITS OWN PAGE AT LAST ───────────────────────────────────
//
// Justin, 13 August 2026: "check in going to wrong section both on the welcome
// from DiGi link and the top of things to do today... the check is the 1 to 10
// we designed, where has that gone? That is the check in page... check in is
// different from moments."
//
// Nothing had been lost. The five word card was exactly where it was built,
// rendered above the moments deck on /dashboard/daily, and all three links to
// it pointed at /dashboard/daily#checkin. So every route to the check in
// dropped a parent onto the moments page and asked them to find it, and on a
// phone the deck is what fills the screen.
//
// The fix is the separation he is naming. A reading and a moment are the two
// things this product keeps most carefully apart: one asks how it is going,
// the other asks what happened. They were sharing a screen and a URL, so they
// read as one step and the first rung of the day looked like it went to the
// wrong place, because it did.
// ── ONE CHILD AT A TIME (18 August 2026) ────────────────────────────────────
//
// Justin, after doing one line for Olgie and being told the day was done:
// "the check in needs to be done for each child ... show both Olgie and Teo
// clearly showing name, and make sure we have to do the check in for each
// child's issues before it clears." Then: "maybe the parent runs through one
// child first then says done, onto next child?"
//
// That second shape is the one built, and it is the better of the two. A single
// list of every child's worries is eight rows on a phone with a name to check
// before each answer and no point at which anything is finished. One child's
// four, then the next child's four, is two short jobs, and it matches how the
// rest of the app already works now that ?child= means "which child" everywhere.
export default async function CheckInPage({
  searchParams,
}: { searchParams: Promise<{ child?: string }> }) {
  const { child: childParam } = await searchParams
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')

  const { rows, baseline, queue, childId, childName, acknowledge, tracking } = await getTodayCheckIn(supabase, user.id, childParam)

  // ── THE FIRST CHECK IN: DID THE WORDS WORK? (22 December 2026) ───────────
  //
  // A new parent is given words and asked how they went, on the one worry they
  // named first. Every door here (the path, the evening message, DiGi) leads to
  // the same place, so the question lives on this page. A parent who has not
  // been given the words yet is sent to them: never asked first.
  const { data: me } = await supabase.from('profiles').select('onboarding_complete, first_checkin_at, plan_choice, onboarding_answers, created_at').eq('id', user.id).maybeSingle()
  if (owedFirstFive(me)) {
    const [{ data: mine }, { data: kids }] = await Promise.all([
      supabase.from('concerns').select('id, slug, label, status, times_flagged, child_id').eq('user_id', user.id),
      supabase.from('children').select('id, name').eq('parent_id', user.id),
    ])
    const concern = firstConcern((mine ?? []) as FirstConcern[], me?.onboarding_answers)
    if (concern) {
      const { data: seen } = await supabase.from('profiles').select('concerns_confirmed_at').eq('id', user.id).maybeSingle()
      // Only on the day they join. A worry with no script behind it has no words
      // to be given, and that parent still gets their check in from tomorrow.
      const joinedToday = Boolean(me?.created_at) && londonDateOf(me!.created_at as string) === londonToday()
      if (!seen?.concerns_confirmed_at && joinedToday) redirect('/dashboard/setup')
      const whose = (mine ?? []).find(c => c.id === concern.id)?.child_id
      const name = ((kids ?? []).find(k => k.id === whose) ?? (kids ?? [])[0])?.name?.trim() ?? ''
      return (
        <FirstFive
          concern={{ id: concern.id, label: concern.label.trim() }}
          childName={name && name.toLowerCase() !== 'your child' ? name : null}
          words={null}
          start="ask"
        />
      )
    }
  }

  // ── DAY ONE IS ITS OWN SCREEN, AND IT RETURNS EARLY ──────────────────────
  //
  // Justin, 17 September 2026: "it's just to acknowledge first concerns raised
  // so seems overkill to ask them to do a check in maybe we should just
  // acknowledge they are added to solve first and are on next day".
  //
  // Everything below this line belongs to a reading: the child switcher, last
  // night's script, the redirect that keeps ?child= honest. None of it applies
  // to a list you are agreeing to rather than scoring, and every child is shown
  // at once, so the page stops here rather than threading a second mode through
  // all of it.
  if (acknowledge) {
    return (
      <div style={{ background: 'var(--cream)', minHeight: '100dvh' }}>
        <div style={{ maxWidth: 480, margin: '0 auto', padding: '20px 20px 40px' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 8px' }}>
            Today · first thing
          </p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 4.5vw, 2.1rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.15, color: 'var(--ink)', margin: '0 0 14px' }}>
            Heard. These are on your tracker
          </h1>
          <ConcernAcknowledge groups={acknowledge.children} />
        </div>
      </div>
    )
  }

  // Last night's words, unrated. Justin, 5 September 2026, from the loop
  // review: close the loop from words to outcome. A script opened in the last
  // day and a half for this child (or the household) with no worked rating
  // yet is asked about here, one tap, and the answer lands on the row the
  // scripts already keep (script_completions.worked), so this script, this
  // worry and this movement can be read together later.
  let lastNight: { sortOrder: number; title: string } | null = null
  try {
    const since = new Date(Date.now() - 36 * 3600000).toISOString()
    const { data: recent } = await supabase
      .from('script_completions').select('script_sort_order, child_id, worked, completed_at')
      .eq('user_id', user.id).gte('completed_at', since).is('worked', null)
      .order('completed_at', { ascending: false }).limit(8)
    const mine = (recent ?? []).find(r => r.child_id === childId || r.child_id === null)
    // A script already sitting with its worry below is asked about there, once.
    if (mine && !rows.some(r => r.script?.sortOrder === mine.script_sort_order)) {
      const { data: s } = await supabase.from('scripts').select('title').eq('sort_order', mine.script_sort_order).maybeSingle()
      lastNight = { sortOrder: mine.script_sort_order as number, title: (s?.title as string | null) ?? 'the words you opened' }
    }
  } catch { /* no question rather than a broken check in */ }

  // ── THE URL SAYS WHOSE CHECK IN THIS IS ───────────────────────────────────
  //
  // Justin: "when it finishes it goes to the next child, which is right, but
  // the toggle should then highlight that it is on Olgie."
  //
  // The loader picks the next child with something outstanding, which is the
  // behaviour he wants. It did it WITHOUT telling the URL, so the page said
  // "How is it going with Olgie?" while ?child= still named Teo, or named
  // nobody, and the switcher in the layout reads the URL. So the heading and
  // the pills disagreed, and the pills are the thing a parent trusts to tell
  // them where they are.
  //
  // Redirecting makes the URL the single truth, the same rule as everywhere
  // else. Guarded on childId being real and different, so there is no loop: the
  // next load arrives with the param already matching and falls straight
  // through.
  if (childId && childParam !== childId) redirect(`/dashboard/checkin?child=${childId}`)

  const nextChild = queue.find(k => k.id !== childId) ?? null

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100dvh' }}>
      <div style={{ maxWidth: 480, margin: '0 auto', padding: '20px 20px 40px' }}>

        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 8px' }}>
          Today · first thing
        </p>
        {/* THE NAME, BIG, NOT A SUFFIX. It used to sit as "· Olgie" in grey
            beside each row, which is readable only if you go looking. A parent
            answering five questions about a child needs to know whose day they
            are describing before the first one, not per line. */}
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 4.5vw, 2.1rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.15, color: 'var(--ink)', margin: '0 0 6px' }}>
          {childName
            ? (baseline ? `Where things are with ${childName}` : `How is it going with ${childName}?`)
            : (baseline ? 'Where things are now' : 'How is it going?')}
        </h1>

        {/* ── THE ONES NOT ON THIS SCREEN ARE STILL OURS ─────────────────
            Justin, 18 September 2026: "so how do we deal with more than 3 so
            users know we are on it?"

            The cap is right and it is what created the doubt. A parent who
            named seven things and is shown three has every reason to think the
            other four were quietly dropped, and there was nothing on the page
            saying otherwise.

            The promise is only worth making because the rotation makes it true:
            rows come back longest unasked first, so everything comes round and
            nothing falls off the bottom. Said once, here, in the same breath as
            the number being asked. */}
        {rows.length > 0 && tracking.waiting > 0 && (
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 14px' }}>
            {rows.length} today. The other {tracking.waiting === 1 ? 'one' : tracking.waiting} we are tracking for{' '}
            {childName ?? 'them'} {tracking.waiting === 1 ? 'comes' : 'come'} round over the next few days, longest
            unasked first, so nothing gets dropped.
          </p>
        )}

        {/* Only when there is genuinely a queue. On a one child family this
            whole line is noise about a choice that does not exist. */}
        {queue.length > 1 && (
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 18px' }}>
            {queue.length} children to check in on · {childName ?? 'this one'} first
          </p>
        )}
        {queue.length <= 1 && <div style={{ height: '12px' }} />}

        {/* Keyed by CHILD, so the card remounts when the check in hands over.
            Justin, red penning: Tray's first ever card arrived wearing Jody's
            three gold stars and a Saved. The database was clean, every score
            landed on Jody, but the client component survives the ?child=
            navigation at the same tree position, so whatever answer state the
            bundle keeps can bleed across children. A key makes React throw the
            whole instance away at the border: fresh child, fresh card, nothing
            carried, whichever bundle the phone cached. */}
        {rows.length > 0 ? (
          <ConcernCheckIn key={childId ?? 'none'} baseline={baseline} concerns={rows} childName={childName} childId={childId} nextChild={nextChild} lastNight={lastNight} />
        ) : (
          // NOTHING TO CHECK IN ON IS NOT A FAILURE, and it must not read as
          // one. A family who has answered everything today lands here from a
          // link they tapped a minute ago, so it says so and offers the next
          // real thing rather than an empty page.
          <div style={{
            background: '#fff', border: 'var(--edge)',
            borderRadius: 'var(--radius-card)', padding: '26px 22px', textAlign: 'center',
          }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', margin: '0 0 6px' }}>
              {tracking.waiting > 0 ? "That is today's check in done" : 'All done for today'}
            </p>
            {/* WAITING IS NOT DROPPED, AND THIS IS WHERE THAT GETS SAID.
                "Nothing is waiting on you" is true of today and false of the
                list, and this is the screen a parent reads as the final word.
                With four still to come round, saying nothing is waiting is the
                sentence that loses their trust in the tracker. */}
            {tracking.waiting > 0 && (
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 12px' }}>
                {tracking.waiting} more {tracking.waiting === 1 ? 'is' : 'are'} on {childName ?? 'their'}
                {childName ? "'s" : ''} tracker. We are still on {tracking.waiting === 1 ? 'it' : 'those'} and will ask
                over the next few days, longest unasked first, so nothing gets dropped.
              </p>
            )}
            {/* ── ANYTHING ELSE TODAY ──────────────────────────────────────
                Justin, 17 September 2026: "if any more moments to add so we
                keep addressing the issues and helping until they go away."

                The check in asks about what we already know. This is the only
                door in the loop for the thing that happened an hour ago and is
                not on any list yet, and it belongs at the END, when a parent
                has just been reminded what the app is keeping an eye on. The
                deck already exists; this is a doorway to it, not a new
                surface. */}
            {/* WHAT HAPPENS AFTER YOU ADD ONE, SAID PLAINLY.
                Justin, 18 September 2026: "here should say after add any new
                something that happened."

                It used to say we would start working on it, which is true and
                says nothing about when. A parent adding something at nine in
                the morning has no idea whether they should sit here waiting for
                a script or go to work. Now the sentence carries the timing, and
                the timing is the promise: it joins the list, and the next check
                in asks about it like everything else. */}
            {/* ── ADD ANY NEW MOMENTS, IN HIS WORDS ────────────────────────
                Justin, 18 September 2026: "it should say add any new moments
                as copy and then [an] add moments [control] so they can add a
                new moment to go on check in and fall into [the routine] each
                day until it gets 5 stars."

                Two changes, and the second is the one that matters. The words
                now name the thing the rest of the product calls a moment,
                rather than "something that happened", which was a different
                name for the same object on the one screen that asks for it.

                And the control is HERE rather than a link to the deck. Sending
                a parent to another page to add the thing they are being asked
                about is how a question becomes a chore, and the sheet is the
                same one the Moment button opens everywhere else, so nothing new
                was invented to do it. */}
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 18px' }}>
              {tracking.waiting > 0 ? '' : 'Nothing is waiting on you. '}Add any new moments from today and they go on
              the tracker with the rest, then each check in asks how they are going until they reach five stars.
            </p>
            <p style={{ margin: '0 0 18px' }}>
              <AddMomentHere />
            </p>
            <Link href="/dashboard" style={{
              display: 'inline-flex', padding: '12px 20px', background: 'var(--terracotta)',
              color: 'var(--ink)', borderRadius: 'var(--radius-tile)', textDecoration: 'none',
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
              boxShadow: '0 4px 0 var(--terracotta-dark)',
            }}>
              Back to today
            </Link>
          </div>
        )}

        {rows.length > 0 && (
          <p style={{ textAlign: 'center', marginTop: '18px' }}>
            <Link href="/dashboard" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', textDecoration: 'none', letterSpacing: '0.06em' }}>
              Back to today
            </Link>
          </p>
        )}
      </div>
    </div>
  )
}
