import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import HappyIcon from '@/components/kid/HappyIcon'
import PlanChooser from '@/components/upgrade/PlanChooser'
import WhatYouAreBuying from '@/components/upgrade/WhatYouAreBuying'
import ChatbotCompare from '@/components/upgrade/ChatbotCompare'
import WhatYouKeep from '@/components/upgrade/WhatYouKeep'
import { getWhatYouKeep, KEEP_FALLBACK } from '@/lib/paywall/what-you-keep'
import CheckoutError from '@/components/upgrade/CheckoutError'
import { hasPaidPlan, inTrial, trialDaysLeft, founderStillOffered } from '@/lib/access'
import { getPrintable } from '@/lib/printables/registry'
import { getFounderCount, FOUNDER_CAP } from '@/lib/stripe'
import SchoolCodeBox from '@/components/school/SchoolCodeBox'

// What a parent calls the page they were heading for. Only the ones somebody
// actually gets bounced off, in their words rather than the route's: nobody
// taps "tracker" thinking "/dashboard/tracker".
const PAGE_NAMES: Record<string, string> = {
  '/dashboard/scripts': 'The scripts',
  '/dashboard/digi': 'DiGi',
  '/dashboard/lessons': 'The lessons',
  '/dashboard/pathway': 'The passport',
  '/dashboard/printables': 'The printables',
  '/dashboard/quests': 'The quest board',
  '/dashboard/tracker': 'The wellbeing tracker',
  '/dashboard/agreement': 'The family agreement',
  '/dashboard/daily': 'Your day',
  '/dashboard/moments': 'The moments',
  '/dashboard/learning': 'What school is doing',
  '/dashboard/homework': 'The homework helper',
  '/dashboard/insights': 'Your insights',
  '/dashboard/passport': 'The passport',
  '/dashboard/road': 'The passport',
  '/dashboard/week': 'Your week',
  '/dashboard': 'Your home page',
}

/** The friendliest name for a path, matching the longest prefix that fits. */
function pageNameFor(path: string | undefined): string | null {
  if (!path || !path.startsWith('/dashboard')) return null
  const hit = Object.keys(PAGE_NAMES)
    .filter(k => path === k || path.startsWith(k + '/'))
    .sort((a, b) => b.length - a.length)[0]
  return hit ? PAGE_NAMES[hit] : null
}

// The count comes from Stripe now, through lib/stripe, which is the same
// source the checkout gate and the public counter read.
//
// It used to count profiles rows with is_founder and active, and that is a
// different number. A founder inside their four free days reads 'active' here
// only once the webhook has landed, and any row the webhook missed is a place
// this page believes is still free while the checkout route, counting
// subscriptions, refuses it. A counter that says 12 left and a button that
// says sold out is worse than either answer on its own.

export default async function UpgradePage(
  { searchParams }: { searchParams: Promise<{ sheet?: string; from?: string; error?: string }> },
) {
  // Which sheet sent them here, when a Print button did. The printables route
  // redirects a signed in parent without access to this page rather than
  // answering a whole browser tab with raw JSON, and it names the sheet so the
  // wall says what they were reaching for instead of being generic.
  const { sheet, from, error } = await searchParams
  const wantedSheet = sheet ? getPrintable(sheet)?.title ?? null : null
  // And which PAGE sent them, when the paywall in the middleware did. Same
  // reasoning as the sheet above: a parent bounced here off a tap knows what
  // they were reaching for, and a wall that cannot name it reads as the app
  // having lost their place rather than as a price.
  const wantedPage = pageNameFor(from)
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('subscription_status, subscription_tier, is_founder, trial_ends_at, plan_choice')
    .eq('id', user.id)
    .single()

  // Already unlocked (subscriber, live trial, or the founder). The old
  // silent redirect home made every Unlock link feel broken: you tapped
  // upgrade and just landed on Home with no explanation. Say it instead.
  // hasPaidPlan, NOT hasFullAccess. See lib/access.ts for the full argument:
  // hasFullAccess is true throughout the free days, so asking it here made this
  // page refuse to sell to every parent in their trial, which is the only
  // window where the founder offer has any urgency.
  if (hasPaidPlan(profile)) {
    return (
      <div style={{ maxWidth: '520px', margin: '0 auto', padding: '48px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: '2.6rem', marginBottom: '14px' }}>🎉</div>
        <p className="eyebrow" style={{ color: 'var(--terracotta)', marginBottom: '10px' }}>Nothing to unlock</p>
        <h1 style={{ fontSize: 'clamp(1.6rem, 5vw, 2.1rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '12px' }}>
          You already have everything.
        </h1>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.65, marginBottom: '28px' }}>
          Your account has full access: every stage, unlimited DiGi, every script, rehearsals, the tracker and the agreement builder. If a button sent you here, it was checking, and the answer is yes.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/dashboard" className="btn btn-gold" style={{ padding: '14px 24px', fontSize: 'var(--text-md)' }}>
            Back to home
          </Link>
          <Link
            href="/dashboard/settings"
            style={{
              display: 'inline-flex', alignItems: 'center', padding: '14px 24px',
              background: '#fff', color: 'var(--ink)', borderRadius: 'var(--radius-btn)', textDecoration: 'none',
              border: 'var(--edge)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)',
            }}
          >
            Manage my plan
          </Link>
        </div>
      </div>
    )
  }

  // ── PATH TWO NEVER SEES THE FOUNDER RATE ────────────────────────────────
  //
  // Justin, 14 August 2026, on the no card path: "When the 4 days end, the
  // account locks to a subscribe screen offering the standard prices (£12.99
  // monthly or £99 annual), NOT the founder rate. No founder place is held or
  // counted for this path."
  //
  // Which is what makes the founder rate mean anything. It is claimed by
  // putting a card down at sign up, that is the whole deal, and offering it
  // again four days later to somebody who declined it would make the words
  // "claimed at sign up" on the front page untrue and the counter meaningless.
  //
  // Only plan_choice 'free' is excluded, not everyone without a subscription.
  // A parent who has not been asked yet, or who abandoned the card form, has
  // taken nothing and is still owed the offer.
  const declinedFounder = !founderStillOffered(profile)
  const [founderCount, keep] = await Promise.all([
    declinedFounder ? FOUNDER_CAP : getFounderCount().catch(() => 0),
    getWhatYouKeep(supabase, user.id),
  ])
  const founderAvailable = !declinedFounder && founderCount < FOUNDER_CAP
  const founderRemaining = Math.max(0, FOUNDER_CAP - founderCount)

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '32px 20px' }}>
      {/* ── WHEN CHECKOUT COULD NOT START ────────────────────────────────────
          Justin, 13 August 2026, on a blank browser error at the founder
          button: "first we need to diagnose the link to founder member and
          subscriptions not working."

          The route already redirected here with ?error=founder_sold_out and
          this page had never read it, so a sold out founder place looked
          exactly like a broken button. Every reason is named now, in words a
          parent can act on, and the checkout route logs the technical detail
          for us rather than putting it on screen. */}
      {error && <CheckoutError reason={error} />}

      {/* ── WHERE THEY ACTUALLY ARE, AT THE TOP ──────────────────────────────
          Justin, 13 August 2026: "is there a countdown on top? We designed it
          for 4 days free, 3 days etc, then paywall."

          There was not, on this page. The countdown lives on Home, which is
          the page a parent reads when nothing is being asked of them, and the
          page that asks for money said nothing about the clock at all. So the
          one screen where the free days actually matter was the one screen
          that did not mention them.

          It reads trial_ends_at, the single field both doors set, so it cannot
          disagree with the Home countdown whichever door they took.

          Honest in both directions. Days remaining while they have them, and
          once they are gone it says so plainly rather than pretending there is
          still time, because a countdown that reads "0 days left" for ever is
          how a parent learns to ignore it. */}
      {inTrial(profile) ? (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: 'var(--stage-1)', border: 'var(--edge)', boxShadow: 'var(--lift)',
          borderRadius: 'var(--radius-btn)', padding: '13px 16px', marginBottom: '22px',
        }}>
          <span aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 'var(--radius-tile)', background: '#fff', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box' }}>
            <HappyIcon name="time" size={32} />
          </span>
          <span style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', fontWeight: 600, lineHeight: 1.4 }}>
            {trialDaysLeft(profile) === 1
              ? 'Last free day. Everything stays open if you join today.'
              : `${trialDaysLeft(profile)} free days left. The starter set is open until then, and a membership opens everything.`}
          </span>
        </div>
      ) : (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)',
          borderRadius: 'var(--radius-btn)', padding: '13px 16px', marginBottom: '22px',
        }}>
          <span aria-hidden="true" style={{ fontSize: 'var(--text-lg)', lineHeight: 1 }}>🔒</span>
          <span style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', fontWeight: 600, lineHeight: 1.4 }}>
            Your free days are up. Everything you have done is saved and comes straight back.
          </span>
        </div>
      )}

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <p className="eyebrow" style={{ marginBottom: '8px', color: 'var(--terracotta)' }}>Guided Childhood</p>
        <h1 style={{ fontSize: 'clamp(1.9rem, 6vw, 2.6rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.08, marginBottom: '12px' }}>
          Unlock the full pathway
        </h1>
        {wantedSheet && (
          <p style={{
            display: 'inline-block', background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)',
            borderRadius: 'var(--radius-tile)', padding: '10px 16px', margin: '0 0 14px',
            fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.5, fontWeight: 600,
          }}>
            🖨️ {wantedSheet} is a member sheet. Unlock below and it prints straight away.
          </p>
        )}
        {/* Named, and only when there is a name for it. A generic "you need to
            upgrade" makes a parent work out what they lost. */}
        {!wantedSheet && wantedPage && (
          <p style={{
            display: 'inline-block', background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)',
            borderRadius: 'var(--radius-tile)', padding: '10px 16px', margin: '0 0 14px',
            fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.5, fontWeight: 600,
          }}>
            {wantedPage} is part of the membership. Unlock below and you land straight back on it.
          </p>
        )}
        <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--text-lg)', maxWidth: '440px', margin: '0 auto' }}>
          A plan for your child from four to sixteen, the words for every hard moment, and DiGi checking back in with you. All five stages, unlimited DiGi and over 300 scripts.
        </p>
      </div>

      {/* What this family keeps, from their own rows, before any feature
          list. Review board, 16 October 2026 (paywall-ask-is-personal). The
          fallback is the honest one: nothing to name yet, and the next step. */}
      <WhatYouKeep
        keep={keep}
        fallback={KEEP_FALLBACK}
      />

      {/* The question a parent weighs at the price: why not a free chatbot.
          Justin, 28 November 2026, worried the product becomes "a push button
          on AI". Straight after what this family keeps and before any price,
          as a side by side table rather than a fourth paragraph block. The
          five line version stays on the home and choose screens
          (WhatAChatbotCannot). */}
      <ChatbotCompare />

      {/* One subscription, every child: the family framing the best family
          apps lead with. */}
      <div style={{ background: 'var(--tint-sage)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-tile)', padding: '14px 18px', marginBottom: '24px', textAlign: 'center' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', fontWeight: 600, color: 'var(--ink)' }}>
          One subscription covers every child, at every stage from 4 to 16.
        </span>
      </div>


      {/* Pricing */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>

        {/* Founder rate, the hero while spots remain */}
        {founderAvailable && (
          <div style={{
            background: 'var(--deep-teal)',
            borderRadius: 'var(--radius-card)',
            padding: '28px 24px',
            position: 'relative',
            overflow: 'hidden',
            border: 'var(--edge)',
            boxShadow: 'var(--lift)',
          }}>
            <div style={{
              position: 'absolute', top: 0, right: 0,
              background: 'var(--terracotta)', color: 'var(--ink)',
              fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '6px 16px', borderRadius: '0 22px 0 14px',
            }}>
              {founderRemaining} of {FOUNDER_CAP} left
            </div>

            <p className="eyebrow" style={{ color: 'var(--terracotta)', marginBottom: '10px' }}>Founder rate</p>
            <div style={{ marginBottom: '18px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.6rem', color: '#fff', letterSpacing: '-0.03em' }}>£7.99</span>
              <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 'var(--text-md)' }}> / month</span>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--terracotta)', marginTop: '4px' }}>
                Locked for life, never increases
              </div>
            </div>
            <ul style={{ margin: '0 0 22px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {[
                'Everything in the platform, for life at this rate',
                // The loop itself, named in the list rather than only in the
                // block above, because a parent skimming the ticks should see
                // the one thing they cannot get anywhere else.
                'Screen time they earn with jobs, reading and time outside',
                'All 5 stages as your child grows',
                'Unlimited DiGi conversations',
                // 342 in the table on 16 October 2026. It said "100 plus", which
                // undersold the library by more than two hundred.
                'Over 300 expert scripts',
                'Wellbeing tracker and the family agreement builder',
                // "Monthly live Pathway Session with Justin (from member 50)"
                // came off on 16 October 2026. The review board asked whether
                // it was a real thing he would run, and Justin said take it
                // off; it can come back once a first session is booked. A
                // promise on the page people pay from has to be one we keep,
                // so it goes rather than waiting for member 50 to find out it
                // was never planned.
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--terracotta)', fontSize: 'var(--text-md)', marginTop: '1px' }}>✓</span>
                  <span style={{ fontSize: 'var(--text-md)', color: 'rgba(255,255,255,0.85)', lineHeight: 1.5 }}>{item}</span>
                </li>
              ))}
            </ul>
            <form action="/api/stripe/checkout" method="POST">
              <input type="hidden" name="tier" value="founder" />
              <button type="submit" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', fontSize: 'var(--text-md)', padding: '16px' }}>
                Claim founder rate, £7.99 a month
              </button>
            </form>
            {/* Where free stops (Justin, 15 November 2026): the four days carry
                DiGi on a daily limit and the starter scripts (lib/access.ts
                inStarterTrial), and the plan lifts both. */}
            <p style={{ margin: '12px 0 0', fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5, textAlign: 'center' }}>
              The four free days carry DiGi a few times a day and the starter scripts. The plan lifts both.
            </p>
          </div>
        )}

        {/* Standard plans with the yearly and monthly toggle */}
        <PlanChooser heading={founderAvailable ? 'Or the standard rate' : 'Choose your plan'} />
      </div>

      {/* The full parts list and the outcome, after the price rather than
          before it (28 November 2026): a parent who is still reading here wants
          the detail, and the decision above it is no longer buried under
          eleven rows. */}
      <WhatYouAreBuying />

      {/* Fear remover: full access now, cancel any time, money back. The
          same job the trial timeline does on the best paywalls, in our
          money back model. */}
      <div style={{ background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)', padding: '20px 22px', marginBottom: '32px', boxShadow: 'var(--lift)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '14px' }}>
          No risk, here is exactly how it works
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {[
            { icon: '🔓', t: 'Today', d: 'Full access to everything the moment you join. Every stage, unlimited DiGi, every script.' },
            { icon: '✋', t: 'Any time', d: 'Cancel in a tap from Settings. No calls, no forms, no guilt.' },
            { icon: '↩', t: 'First 30 days', d: 'Not for you? Email us and we refund every penny, no questions asked.' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <span style={{
                width: '30px', height: '30px', borderRadius: '9px', flexShrink: 0,
                background: 'var(--tint-sage)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-md)',
              }}>{s.icon}</span>
              <span>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{s.t}</span>
                <span style={{ display: 'block', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, marginTop: '1px' }}>{s.d}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div style={{ borderTop: 'var(--edge)', paddingTop: '32px' }}>
        <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '20px', textAlign: 'center' }}>Common questions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            {
              q: 'Why pay when I can ask a chatbot for free?',
              a: 'For general advice, you should. What you pay for here is everything around the advice: DiGi remembers your family and checks back in, your child has their own app and takes part, the scripts are written in advance from the research, and there is a plan for every stage to sixteen. A chatbot answers the question you remember to ask.',
            },
            {
              q: 'Is this a ban on devices?',
              a: 'No. This is a pathway. The research is clear that restriction without education creates children who are less capable, not more protected. We prepare your child for the digital world, at the right pace for their age.',
            },
            {
              q: 'How much time does it take?',
              a: 'About ten minutes at a time is all it asks. Weekly actions, a quick DiGi conversation, and the tracker once a week. The platform moves even when you are busy.',
            },
            {
              q: 'What if my partner is not on board?',
              a: 'Start yourself. The scripts and DiGi give you the language. Often one good conversation opens the door. You can share access on any device.',
            },
            {
              q: 'Is it too late if my child already has a phone?',
              a: 'No. The algorithm conversation is just as important after the phone as before it. Stage 3 and 4 parents are often the ones who see the fastest change.',
            },
          ].map((faq, i) => (
            <div key={i} style={{ background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-tile)', padding: '18px 20px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-md)', marginBottom: '8px' }}>{faq.q}</div>
              <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-muted)', lineHeight: 1.6 }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* The school pass (27 November 2026), moved to the foot of the page and
          tucked into one line on 30 November: a family whose school pays may
          not need to pay at all, but everyone else should not be pitched a
          school service at the top of the upgrade page. */}
      <div style={{ marginTop: '28px' }}>
        <SchoolCodeBox compact />
      </div>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <Link href="/dashboard" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'none' }}>
          Back to dashboard
        </Link>
      </div>
    </div>
  )
}
