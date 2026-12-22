'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { starterNext, SETUP_HREF } from '@/lib/starter/next'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Celebration from '@/components/ui/Celebration'
import { STAGES, getStageFromAgeBand, type ChallengeId, type FeelingId } from '@/lib/content/stages'
import { CATCH_ALL_ID, worryLabel } from '@/lib/onboarding/worries'
import WorryAnswers from '@/components/starter/WorryAnswers'
import Fold from '@/components/starter/Fold'
import StickyJoin from '@/components/starter/StickyJoin'
import { Passport, Fixes, DigiLearns } from '@/components/starter/InsideBlocks'
import { STAGE_CHARACTERS } from '@/lib/content/stage-characters'
import PassportCover from '@/components/passport/PassportCover'
import { STAGE_OUTCOMES } from '@/lib/content/stage-outcomes'
import { TRY_LESSONS } from '@/lib/content/try-lessons'
import KnownProblems from '@/components/starter/KnownProblems'
import BiggerThanThis from '@/components/starter/BiggerThanThis'
import ShareStage from '@/components/starter/ShareStage'
import CourseOffer from '@/components/starter/CourseOffer'
import { courseForAge } from '@/lib/courses/registry'
import { needsHelpFirst } from '@/lib/concerns/risk'
import MethodIcon, { METHOD, type MethodId } from '@/components/starter/MethodIcon'
import { termTimeDailyMinutes, termTimeBaseMinutes } from '@/lib/quests/screen-balance'
import { MockJars } from './Mocks'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// THE REVEAL: the page that explains the platform.
//
// Justin, 2 September 2026, with the old reveal on his phone: "text does not
// seem UX quality and this bit all overlaps on phone. Remake with really
// simple to read fonts, Mobbin and Apple UX level, and introduce exactly how
// the platform works: the problems we solve and how, especially how DiGi
// works, the daily routine (not every day a task), settings for devices,
// managing time, reaching balance, social media and every online problem
// solved from 4 to 16, helps parents, child app included which teaches
// social media use responsibly."
//
// The old page listed things: eleven feature cards, four mono chapter chips,
// a counting numbers strip. It never said how the platform works. This one
// is written the way the references on Mobbin are (Hers "How it works",
// Gentler Streak, Withings): one picture of the real product beside a few
// plain sentences, one idea per section, body text at 17px, the mono face
// kept for the smallest labels only. Every claim here is already true in the
// product, so the proof path is a tap away once they step in.
//
// Order, Justin, 25 November 2026 (plans/2026-11-25-ready-before-16-plan.md):
// lead with the curriculum and the Passport, "ready before 16". The headline,
// what this stage means, three things a child at this stage should understand
// (quoted from the lessons, lib/content/stage-outcomes.ts), one conversation
// for this week with a gap for the child's own reason, what happens next and
// its one door, then what you get, one service a line. Their worries, the
// Passport, the balance and DiGi follow, then the door at the foot. None of
// the top is drawn when helpFirst: a parent whose typed worry tripped the risk
// gate reads the help first, exactly as before. The door also rides along the
// bottom once they have read past the first screen.

type Props = {
  stage: ReturnType<typeof getStageFromAgeBand>
  accent: { bold: string; text: string }
  challenge: ChallengeId
  /** The worry the parent actually ticked first, in their own words. The
   *  `challenge` above is the pathway key it maps to, which is what the
   *  content is filed under; this is what they typed themselves and what we
   *  read back to them. Optional: answers saved before 9 September 2026 have
   *  only the key. */
  worry?: string | null
  /** Every worry they ticked, most pressing first. The section that answers
   *  them needs the whole list, not just the one the pathway opens on. */
  worries?: string[]
  /** What they typed into Something else, in their own words.
   *
   *  It was captured in the quiz, written to onboarding_answers.challenge_other
   *  and then never passed here, so a parent who typed "speaking on phone a lot
   *  as friend has a new one" was shown a card headed "Something else". We
   *  asked them to tell us and then read our own label back at them. */
  worryOther?: string
  feeling: FeelingId
  email?: string
  needsConfirm?: boolean
  /**
   * Open the account step, for a parent who does not have one yet.
   *
   * The account moved to the END of this flow on 10 September 2026, so this
   * page is now the sell rather than a receipt: it is read in full, by anyone,
   * with no session. When this is given, every door on the page opens the
   * account step instead of walking into a dashboard that does not exist yet.
   * See plans/2026-09-10-starter-account-last.md.
   */
  onJoin?: () => void
  childName?: string
  /** The child's age in whole years, from question one. Decides the topic
   *  course offered (lib/courses/registry.ts). A run saved before the age
   *  question has none, and falls back to the stage's youngest age. */
  ageYears?: number | null
  /** Felt cost flow only: nights a week a screen ends in an argument, as the
   *  parent told us on question three. Null in the old flow or when not sure. */
  nights?: number | null
  /** The script for the worry they ticked first, read from the library while
   *  the plan is being built. Null until it arrives, or when there is none. */
  words?: { title: string; sayThis: string; notThis: string } | null
}

const WRAP: React.CSSProperties = { maxWidth: 640, margin: '0 auto', padding: '0 20px' }
const EYEBROW: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: 10,
}
const H2: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 5.2vw, 2.1rem)', fontWeight: 900,
  letterSpacing: '-0.025em', color: 'var(--ink)', lineHeight: 1.12, margin: '0 0 12px',
}
const LEAD: React.CSSProperties = {
  fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: '0 0 22px',
}
const BODY: React.CSSProperties = {
  fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: 0,
}
const SECTION: React.CSSProperties = { marginTop: 'clamp(56px, 10vw, 84px)', scrollMarginTop: 18 }

// The doors out of the reveal. They NAVIGATE for a parent who already has an
// account, and ACT for one who does not, because the account step now lives at
// the end of this flow rather than in front of it: see
// plans/2026-09-10-starter-account-last.md.
function Door({ href, label, big = false, style, onClick }: { href: string; label: string; big?: boolean; style?: React.CSSProperties; onClick?: () => void }) {
  const look: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    padding: big ? '17px 28px' : '12px 20px', borderRadius: big ? 16 : 100,
    background: 'var(--terracotta)', color: 'var(--ink)', textDecoration: 'none',
    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: big ? 'var(--text-md)' : 'var(--text-base)',
    letterSpacing: '-0.01em', boxShadow: big ? '0 5px 0 var(--terracotta-dark)' : '0 3px 0 var(--terracotta-dark)',
    // The big door is full width, so it may wrap at Larger Text rather
    // than push its arrow off the phone (check-larger-text).
    whiteSpace: big ? 'normal' : 'nowrap', textAlign: 'center',
    ...style,
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} style={{ ...look, border: 'none', cursor: 'pointer' }}>
        {label} <span aria-hidden>→</span>
      </button>
    )
  }
  return (
    <Link href={href} style={look}>
      {label} <span aria-hidden>→</span>
    </Link>
  )
}

/** The problem, in the parent's voice, above the thing we do about it.
 *
 *  ── WHY EVERY SECTION OPENS ON A PROBLEM ─────────────────────────────────
 *
 *  Justin, 9 September 2026: "remember it's problem and how we will solve it
 *  and solving it on this page, but we will cover it and how, if you agree
 *  that's the best hook for processing for user."
 *
 *  Agreed, and it is worth saying why rather than just doing it. A parent
 *  arrives at this page in one particular state: something went wrong in
 *  their house this week and they have just typed it into a quiz. They are
 *  not evaluating software. They are scanning for whether their own evening
 *  appears anywhere on the screen, and everything they read before it does is
 *  noise they have to push through.
 *
 *  Feature framing makes them do that pushing. "Devices, time and balance" is
 *  a category, so a parent has to translate it into their six o'clock before
 *  it means anything, and translation is work most people will not do on a
 *  phone. Problem framing hands them the recognition first: "Every evening is
 *  a negotiation" costs nothing to understand, and the sentence after it is
 *  read by someone who has already nodded.
 *
 *  So every section on this page is the same two beats in the same order:
 *  the problem in words a parent would actually use, then what we do about
 *  it. Four sections, one shape, so by the second one they know how to read
 *  the page and can skim for their own worry without missing the answer. */
function Problem({ children }: { children: React.ReactNode }) {
  return (
    <div className="wow-fu" style={{
      display: 'flex', gap: 10, alignItems: 'flex-start',
      // Coral rather than white, and the same chunky treatment every solution
      // card gets. It was the quietest element in each section on a page where
      // the answers all carried a 2px edge and a hard shadow, which is exactly
      // backwards: the recognition has to land before the answer means
      // anything.
      background: 'var(--stage-3)', border: 'var(--edge)', borderRadius: 'var(--radius-btn)',
      boxShadow: 'var(--lift-deep)',
      padding: '13px 16px', margin: '0 0 16px',
    }}>
      <span aria-hidden style={{
        flexShrink: 0, width: 26, height: 26, borderRadius: '50%',
        background: 'var(--stage-3-bold)', border: 'var(--edge)', boxSizing: 'border-box',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', color: 'var(--ink)',
      }}>?</span>
      <div style={{ minWidth: 0 }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
          letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-soft)',
          marginBottom: 3,
        }}>
          The problem
        </div>
        <p style={{
          margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: 'var(--text-md)', lineHeight: 1.4, color: 'var(--ink)',
        }}>
          {children}
        </p>
      </div>
    </div>
  )
}


/** A plain point: a bold first line and a sentence under it. */
function Point({ icon, title, children }: { icon: MethodId; title: string; children?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      {/* Was a system emoji at 20px. Those render in the operating system's own
          palette, so they were the only marks on the page not in our ink and
          butter, sitting directly beside the hand drawn WorryIcon and
          MethodIcon sets. Next to real drawings an emoji reads as a
          placeholder somebody meant to replace. */}
      <span aria-hidden style={{ flexShrink: 0, width: 40, height: 40, borderRadius: 'var(--radius-tile)', background: METHOD[icon].tint, border: 'var(--edge)', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        <MethodIcon id={icon} size={23} />
      </span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.3 }}>{title}</div>
        {children ? <p style={{ ...BODY, fontSize: 'var(--text-base)', marginTop: 3 }}>{children}</p> : null}
      </div>
    </div>
  )
}

/** A script line with its gaps drawn as gaps.
 *
 *  A square bracket in a script ("[their thing tomorrow, like football]") is
 *  where the parent puts THIS child's reason. A Mumsnet parent, 24 November
 *  2026: a reason about children in general is the one a sharp child argues
 *  with. Printed as plain brackets it read as a typo; drawn as a dashed gap it
 *  reads as something to fill. */
function WithGaps({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) => {
        if (!/^\[.*\]$/.test(part)) return <span key={i}>{part}</span>
        return (
          <span key={i} style={{
            display: 'inline', padding: '1px 6px', margin: '0 1px',
            background: 'var(--white)', border: '2px dashed var(--ink-soft)', borderRadius: 8,
            fontWeight: 700, color: 'var(--ink-soft)', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
          }}>
            <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Your own words here: </span>
            {part.slice(1, -1)}
          </span>
        )
      })}
    </>
  )
}

// ── WHAT YOU GET ─────────────────────────────────────────────────────────────
// The seven line list approved on 25 November became six problem then fix
// cards on 26 November, matching the homepage.
// PROBLEM, THEN THE FIX (Justin, 26 November 2026). The same six as the
// homepage, in the same order, worded for this child's stage, so the result
// and the homepage tell one story. Proof paths: 1 the lessons and /try, 2
// lib/quests/time-tiers.ts, 3 the Passport, 4 digi_conversations per child,
// 5 school reminders and lib/homework/help.ts (hints, never the answer), 6
// dashboard/devices and the two weekly device sweep.
function whatYouGet(they: string, ages: string): { icon: MethodId; problem: string; title: string; line: string }[] {
  return [
    { icon: 'lesson', problem: 'You hear what school covered about phones after it has happened.', title: 'Know what school teaches, and get there first', line: `Short lessons for ${ages.toLowerCase()} that follow the RSHE guidance schools use, done together at home.` },
    { icon: 'balance', problem: 'Policing screen time every evening.', title: 'A daily allowance and a timer you both see', line: 'Real jobs and outside time can earn extra minutes. Screen time ends because the timer says so, not because you are the bad guy.' },
    { icon: 'passport', problem: 'The phone and the apps arrive at once, and nothing before it felt like getting ready.', title: 'The road to 16, and a Passport they earn', line: `Every lesson ${they} finishes goes in their Passport, so you can see what they know rather than guess.` },
    { icon: 'digi', problem: 'Something comes up at eleven at night and there is nobody to ask.', title: 'Ask DiGi, and it remembers your family', line: 'Answers for their age that start from what you told it last week, never a yes or no.' },
    { icon: 'moment', problem: 'The PE kit, the trip letter, and the homework they forgot to mention.', title: 'The school week and homework in one place', line: 'School reminders land on the right day, and when they are stuck DiGi gives a hint, never the answer.' },
    { icon: 'kidapp', problem: 'Control apps that block everything and teach nothing.', title: 'Safe settings that grow with them', line: 'Step by step for the phone, tablet and console they have, loosening as they show they are ready.' },
  ]
}

/** Decision 2, 25 November 2026, word for word wherever the trial is first named. */
// Justin, 12 December 2026, after the plan reveal research: the trial said
// plainly beside the button, with the one reminder that answers "will it
// charge me" (the foot of the page has always promised the email).
const TRIAL_LINE = 'Free for 4 days. No card, and we email you before it ends.'


export default function ResultScreen({ stage, accent, challenge, worry, worries, worryOther, email, needsConfirm, childName, onJoin, ageYears, nights, words }: Props) {
  // The topic course for this age, if there is one. No age at all (a run saved
  // before question one asked it) reads Explorer as 11, its youngest year.
  const course = courseForAge(ageYears ?? (stage.ageBand === '11-13' ? 11 : null))
  // The account exists from the first screen, so stepping in opens setup,
  // which starts on the check in that becomes the baseline. Only a pending
  // email confirmation goes by the login door first.
  // A page that sent them here with ?next= (lib/starter/next.ts) gets them
  // back, through the login door too when the email still needs confirming.
  const next = starterNext()
  // No address in the link (6 November 2026): ?from=starter has the login form
  // fill the email from gc_starter_email, which the starter pack saved on this
  // device, so a URL never carries it into logs or history (funnel audit fix 8).
  const loginQuery = [email ? 'from=starter' : '', next ? `next=${encodeURIComponent(next)}` : ''].filter(Boolean).join('&')
  const enterHref = needsConfirm ? `/login${loginQuery ? `?${loginQuery}` : ''}` : (next ?? SETUP_HREF)
  const action = stage.challengeActions[challenge] ?? stage.action
  // Their words back, not ours. A parent who ticked "Bedtime screens" should
  // not be told we heard "Screens are taking over", even though that is the
  // pathway the two share. Falls back for answers saved before the quiz asked
  // in the parent's vocabulary.
  // Their words wherever they gave them. `worry` is the id they put first, so
  // when that is the catch all the label is our word "Something else", and
  // this string is what the product mocks show back: the check in row, the
  // progress bar and the question DiGi is asked. A parent who typed their own
  // worry and then watched a mock of OUR app call it "Something else" three
  // times has been shown the product forgetting them, on the screen where they
  // decide whether to pay.
  const ownFirst = (worryOther ?? '').trim()
  const concern = (worry === CATCH_ALL_ID && ownFirst)
    ? ownFirst
    : (worry ? worryLabel(worry) : '') || 'what you told us'
  // Their own words, every one they ticked, for the roll call card. Falls back
  // to the single derived label for answers saved before the quiz asked in the
  // parent's vocabulary.
  // Their own words wherever they gave them. The catch all used to be filtered
  // out of the roll call entirely, which meant the ONE worry a parent cared
  // enough about to type was the one worry this page never mentioned.
  const own = ownFirst
  // What they typed decides whether this page sells or helps. See
  // lib/concerns/risk for why the gate is deliberately crude.
  const helpFirst = needsHelpFirst(own)
  const told = (worries ?? [])
    .map(w => (w === CATCH_ALL_ID ? own : worryLabel(w)))
    .filter(Boolean)
  const kid = childName && childName.length > 1 ? childName : ''
  const they = kid || 'your child'
  const headline = kid ? `${kid}’s plan is ready.` : 'Your plan is ready.'
  const ages = stage.ageBand === '16+' ? '16 and up' : stage.ageBand.replace('-', ' to ')
  // The term time pair, so the number on this page is the number the app will
  // set and the fridge sheet will print. Term time rather than holiday relaxed:
  // a figure on a sales page should not move under the reader in August.
  const guide = termTimeDailyMinutes(stage.ageBand)
  const base = termTimeBaseMinutes(stage.ageBand)
  // What the road teaches at this stage, quoted from the lessons.
  const outcomes = STAGE_OUTCOMES[stage.id]
  const lower = (t: string) => t.charAt(0).toLowerCase() + t.slice(1)
  // The button names the next step too (Justin, 15 December 2026: "should save
  // Olga's plan and get check in to get started", then "so they know this is
  // getting started"). The save is the start. What follows it is
  // the first check in, one question about where things are right now.
  const joinLabel = onJoin ? `Save ${kid ? `${kid}’s` : 'my'} plan and get started` : needsConfirm ? 'Check your email' : 'Finish setting up'

  const rootRef = useRef<HTMLDivElement>(null)
  const [whole, setWhole] = useState(false)
  // Where free stops, and the sign in, drawn under whichever door is the
  // last one on screen (12 December 2026: with the plan folded the foot door
  // only shows once it is opened, so this follows What happens next).
  const priceAndSignIn = (
    <>
            <p style={{ textAlign: 'center', marginTop: 12, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.55 }}>
              {/* Where free stops, said plainly (Justin, 15 November 2026), in
                  a third of the words (22 December). No DiGi number here: it
                  lives in platform_config and this is a client screen. */}
              Free for four days, with DiGi a few times a day and the starter scripts. No card.
              Then <strong>£7.99 a month</strong> for the first fifty families, held for life, and £12.99
              after that. We email you before the four days end.
            </p>
            <p style={{ textAlign: 'center', marginTop: 8, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
              Already have an account? <Link href="/login" style={{ color: 'var(--terracotta-dark)', textDecoration: 'none', fontWeight: 700 }}>Sign in</Link>
            </p>
    </>
  )
  const progressRef = useRef<HTMLDivElement>(null)

  // ── ONE DOOR ON SCREEN, NEVER TWO ────────────────────────────────────────
  //
  // Until 13 September 2026 this page carried two floating doors at once: the
  // StickyJoin bar (10 September) and an older white pill with its own
  // IntersectionObserver, which nobody removed when the bar arrived. On a
  // phone the pill sat on top of the bar; at 1440 both were plainly visible,
  // stacked. The bar stays. It runs on a plain scroll listener for everyone,
  // reduced motion included, which was the only thing the pill still did.
  //
  // A parent who typed something frightening gets no floating door at all.
  // The real one is still at the end of the page. A sticky Finish setting up
  // riding over a block that names Childline is the product selling over the
  // top of a crisis, and there is no breakpoint where that is acceptable.
  // The pill honoured this and the bar did not, which was a second reason to
  // have one door rather than two.

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.wow-word', rootRef.current)
      if (words.length) {
        gsap.fromTo(words, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.08, delay: 0.1, clearProps: 'transform,opacity' })
      }
      if (progressRef.current) {
        gsap.fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.3 } })
      }
      // The Passport opens: the cover swings back on its spine, the page
      // settles, the stamp lands, then the three lines arrive. About a second
      // and a half, never in the way of reading (the words are there first
      // for anyone with reduced motion, who skips all of this).
      const cover = rootRef.current?.querySelector<HTMLElement>('.pp-cover')
      if (cover) {
        const tl = gsap.timeline({ delay: 0.6 })
        tl.fromTo(cover, { rotateY: 75, x: 40 }, { rotateY: 0, x: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform' })
          .fromTo('.pp-page', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity' }, '-=0.45')
          .fromTo('.pp-stamp', { opacity: 0, scale: 1.6 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.in', clearProps: 'opacity' }, '-=0.1')
          .fromTo('.pp-line', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out', stagger: 0.12, clearProps: 'transform,opacity' })
      }
      const fus = gsap.utils.toArray<HTMLElement>('.wow-fu', rootRef.current)
      if (fus.length) {
        gsap.set(fus, { opacity: 0, y: 22 })
        ScrollTrigger.batch(fus, { start: 'top 90%', once: true, onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity' }) })
      }
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} style={{ minHeight: '100dvh', background: 'var(--cream)', padding: '0 0 96px', fontFamily: 'var(--font-body)' }}>
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50 }}>
        <Celebration brief />
      </div>

      {/* ── THE DOOR, ALWAYS ON SCREEN ────────────────────────────────────
          The page was 9899px at 390 wide and the only way in was at the bottom
          of all of it, so a parent sold on screen three had nowhere to say yes.
          This is worth more than every word cut elsewhere on the page. Since 26
          November it shows from the first screen (Justin: a button always
          visible to get straight into the pathway), because the Mumsnet parents
          read the top and left without ever scrolling to it. It still steps
          aside over What happens next and at the foot, where the real buttons
          are, and never shows for a parent whose answers need help first.
          See StickyJoin. */}
      {!helpFirst && (
        <StickyJoin
          href={enterHref}
          onClick={onJoin}
          label={joinLabel}
          note={TRIAL_LINE}
          quietOver="ready-next"
          fromTop
        />
      )}
      {/* How far down the page they are, a hairline under the status bar. */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 60, pointerEvents: 'none' }} aria-hidden>
        <div ref={progressRef} style={{ height: '100%', background: 'var(--terracotta)', transform: 'scaleX(0)', transformOrigin: 'left' }} />
      </div>

      {/* ── The arrival ─────────────────────────────────────────────────── */}
      <div style={{ background: '#fff', borderBottom: '1.5px solid var(--border)', paddingTop: 'calc(env(safe-area-inset-top, 0px) + 22px)', paddingBottom: 30 }}>
        <div style={WRAP}>
          {/* ── WHY THIS ROW WRAPS ──────────────────────────────────────
              Justin's screenshot, 9 September 2026, on an iPhone: the stage
              pill clipped off the left edge and Get started clipped off the
              right. A nowrap pill plus a button, held apart by
              space-between, is wider than a phone once the stage name is
              long (STAGE 1 · FOUNDATION), and the whole page scrolled
              sideways to fit it. flexWrap lets the button drop to its own
              line instead, and minWidth 0 lets the pill shrink rather than
              force the row. */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 26, flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', background: accent.bold, color: accent.text, padding: '6px 12px', borderRadius: 'var(--radius-pill)' }}>
              Stage {stage.id} · {stage.name}
            </span>
            {/* The Get started button that used to sit here is gone. It fired
                before the page had made a single claim, and at 390 the row
                wrapped so it landed on its own line under the stage pill,
                reading as an orphan. The sticky bar carries the door from the
                moment they scroll, and the button at the end carries it after
                the argument. Two doors with one label, not three with three. */}
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 7.5vw, 2.9rem)', fontWeight: 900, letterSpacing: '-0.03em', color: 'var(--ink)', lineHeight: 1.08, margin: '0 0 14px' }}>
            {headline.split(' ').map((word, i, arr) => (
              <span key={i} className="wow-word" style={{ display: 'inline-block', whiteSpace: 'pre' }}>{word}{i < arr.length - 1 ? ' ' : ''}</span>
            ))}
          </h1>
          {!helpFirst && (
          /* ── THE WORDS, FOR THE WORRY THEY TICKED (22 December 2026) ──
              Question one promises them, and every parent of a ten year
              old was getting the bedroom phone script whatever they had
              ticked. Now the worry picks the script (lib/starter/
              worry-words.ts). It is the first thing under the headline:
              question one promises it, and three ticks and a save button
              used to come before it. The stage's own script stays as
              the fallback, named for what it is. */
          <section style={{ margin: '0 0 26px' }} aria-labelledby="ready-talk" data-words={words ? 'worry' : 'stage'}>
            <h2 id="ready-talk" className="wow-fu" style={H2}>{words ? 'Say this tonight' : stage.script.title}</h2>
            <div className="wow-fu" style={{ background: 'var(--white)', border: '2.5px solid var(--ink)', borderRadius: 'var(--radius-card)', overflow: 'hidden' }}>
              <div style={{ padding: 'clamp(16px, 4vw, 22px)', borderBottom: '1.5px solid var(--border)' }}>
                {!words && <div style={{ ...EYEBROW, marginBottom: 8 }}>Say this</div>}
                <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-md)', lineHeight: 1.6, color: 'var(--ink)', whiteSpace: 'pre-line' }}>
                  <WithGaps text={words ? words.sayThis : stage.script.sayThis} />
                  {!words && stage.script.theirReason && <> <WithGaps text={stage.script.theirReason} /></>}
                </p>
              </div>
              <div style={{ padding: 'clamp(16px, 4vw, 22px)', background: 'var(--cream)' }}>
                <div style={{ ...EYEBROW, color: 'var(--danger)', marginBottom: 8 }}>Not this</div>
                <p style={{ ...BODY, whiteSpace: 'pre-line' }}>{words ? words.notThis : stage.script.notThis}</p>
              </div>
            </div>
            {(words ? words.sayThis : `${stage.script.sayThis} ${stage.script.theirReason ?? ''}`).includes('[') && (
              <p style={{ ...BODY, fontSize: 'var(--text-base)', color: 'var(--ink)', margin: '14px 0 0' }}>
                Fill the gap with something about {they}, not children in general. A reason that belongs to them is much harder to argue with.
              </p>
            )}
          </section>
          )}
          <p className="wow-fu" style={{ ...LEAD, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: 0 }}>
            {helpFirst
              ? 'You told us what is going wrong. Please read the box below first.'
              // Justin, 25 November 2026: the message is ready before 16. It
              // replaced "Start with the first card", which pointed at a card
              // that is no longer first. Then, 26 November, the same day: for
              // a seven year old that line read as a teen product ("looks like
              // they need to be 16"). So the younger stages hear about now and
              // the older ones hear about 16.
              // Justin, 12 December 2026: ages 4 to 16, ready for the ban.
              // Ban neutral, the gov.uk date only (see AnnouncementBar): the
              // rules say when, we say how to get ready for it. The younger
              // stages still hear about now first, never a teen product.
              : stage.id <= 2
                ? 'Ten minutes at a time, together, from now to 16. Start small, while habits are still forming.'
                : 'From 26 May 2027, social media waits until 16. This gets them ready for the day it opens, ten minutes at a time, together.'}
          </p>
          {/* ── THE REVEAL, ABOVE THE FOLD (12 December 2026) ─────────────
              Justin: the first page they see must be really clear, solve
              their problem and say how. The plan reveal research
              (plans/2026-12-12-plan-ready-screen-rework.md) found the best
              apps do three things above the fold: read the parent's own
              answers back, show the road with a you are here, and keep one
              button. So: three ticks, their worry word for word first, then
              the curriculum promise and the end of the fight, and the five
              stage road to 16 with this stage marked. Every line has a proof
              path a tap inside the product. */}
          {!helpFirst && (
            <>
              <ul className="wow-fu" aria-label="Built from your answers" style={{ listStyle: 'none', padding: 0, margin: '22px 0 0', display: 'grid', gap: 12 }}>
                {[
                  concern !== 'what you told us' ? <>You told us: <strong style={{ fontWeight: 800 }}>{concern}</strong>. Your plan starts there.</> : null,
                  // Justin, 12 December 2026: "ages 11 to 12" alone read as if the
                  // lessons stop there. Say the whole road, then where they start.
                  <>Lessons from 4 to 16 that follow the RSHE guidance schools use{stage.id < STAGES.length ? `, starting at ${lower(stage.ages)}` : ''}, so you know what school teaches before it does.</>,
                  <>No more policing every evening: jobs earn stars, stars become screen time, on a timer you both see.</>,
                ].filter(Boolean).map((line, i) => (
                  <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span aria-hidden style={{ flexShrink: 0, width: 26, height: 26, marginTop: 1, borderRadius: '50%', background: accent.bold, color: accent.text, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 'var(--text-sm)' }}>✓</span>
                    <span style={{ ...BODY, color: 'var(--ink)' }}>{line}</span>
                  </li>
                ))}
              </ul>
              {/* ── THE PASSPORT OPENS (Justin, 12 December 2026) ────────────
                  "A burgundy opening animation of passport with each character
                  stamped in page and ticks of what achieved." The app's own
                  cover (components/passport/PassportCover) opens onto this
                  child's stage page: their Planet Friend as the stamp, and the
                  three things the stage's lessons teach, quoted from
                  lib/content/stage-outcomes. Honest about where they are: a
                  family that has just arrived has stamped nothing, so the
                  stamp lands as the space it will fill and the ticks are
                  empty boxes, never achievements they have not made. */}
              <div className="wow-fu" style={{ marginTop: 24, paddingTop: 18, borderTop: '1.5px solid var(--border)' }}>
                <div style={{ ...EYEBROW, marginBottom: 12 }}>The Passport, from 4 to 16</div>
                <div className="pp-spread" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', gap: 0, perspective: 900 }}>
                  {/* Wraps (12 December 2026): at iOS Larger Text the page beside
                      a 128px cover ran 11px off a 390 screen (check-larger-text).
                      Below about 190px of room the page drops under the cover. */}
                  <div className="pp-cover" style={{ flexShrink: 0, transformOrigin: 'right center', zIndex: 2 }}>
                    <PassportCover kid={kid} width={128} tilt={0} />
                  </div>
                  <div className="pp-page" style={{ flex: '1 1 190px', minWidth: 0, overflowWrap: 'anywhere', background: 'var(--white)', border: '1.5px solid var(--passport-foil-rule)', borderLeft: 'none', borderRadius: '0 14px 14px 0', padding: '12px 12px 12px 14px', boxShadow: 'inset 8px 0 14px -10px rgba(26,26,46,0.35), 0 10px 24px rgba(26,26,46,0.12)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {(() => { const f = STAGE_CHARACTERS.find(c => c.stageId === stage.id); return f ? (
                        <span className="pp-stamp" style={{ flexShrink: 0, width: 52, height: 52, borderRadius: '50%', border: '2px dashed var(--passport-cover)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-8deg)' }}>
                          <Image src={f.img} alt={`${f.name}, the friend for this stage`} width={40} height={40} sizes="40px" style={{ width: 40, height: 40, objectFit: 'contain' }} />
                        </span>
                      ) : null })()}
                      <span style={{ minWidth: 0 }}>
                        <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--passport-cover)' }}>Stage {stage.id} of {STAGES.length}</span>
                        <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.2 }}>{stage.name}, {lower(stage.ages)}</span>
                      </span>
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', margin: '10px 0 6px' }}>Stamped when {kid || 'they'} can say:</div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 6 }}>
                      {outcomes.slice(0, 3).map(o => (
                        <li key={o.moduleId} className="pp-line" style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 'var(--text-sm)', color: 'var(--ink)', lineHeight: 1.35 }}>
                          <span aria-hidden style={{ flexShrink: 0, width: 16, height: 16, marginTop: 1, borderRadius: 4, border: '1.5px solid var(--passport-cover)' }} />
                          <span style={{ minWidth: 0 }}>{o.outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p style={{ ...BODY, fontSize: 'var(--text-base)', color: 'var(--ink-soft)', marginTop: 12 }}>
                  {kid || 'Your child'} is at {stage.name}: {lower(stage.focus)}. One page a stage, all the way to 16.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── YOUR BEFORE AND AFTER (19 December 2026) ────────────────────────
          The proof we can keep today, said plainly: the number they gave is
          the before, the first check in sets the starting point the product
          measures from, and the daily tap is how they see it move. No claim
          about other families until we hold their numbers
          (plans/2026-12-19-opal-onboarding-plan.md). */}
      {nights != null && nights > 0 && (
        <div style={WRAP}>
          <section style={SECTION} aria-labelledby="ready-before">
            <div className="wow-fu" style={EYEBROW}>Your before and after</div>
            <h2 id="ready-before" className="wow-fu" style={H2}>See it change for yourself.</h2>
            <div className="wow-fu" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '16px 16px 18px' }}>
                <div style={{ ...EYEBROW, color: 'var(--ink-soft)', marginBottom: 6 }}>Today</div>
                <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', lineHeight: 1, color: 'var(--ink)' }}>{nights}</p>
                <p style={{ ...BODY, fontSize: 'var(--text-base)', color: 'var(--ink)', margin: '6px 0 0' }}>{nights === 1 ? 'night' : 'nights'} a week end in an argument</p>
              </div>
              <div style={{ background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '16px 16px 18px' }}>
                <div style={{ ...EYEBROW, color: 'var(--ink-soft)', marginBottom: 6 }}>Day 4</div>
                <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', lineHeight: 1, color: 'var(--ink)' }}>?</p>
                <p style={{ ...BODY, fontSize: 'var(--text-base)', color: 'var(--ink)', margin: '6px 0 0' }}>yours to fill in, one tap a day</p>
              </div>
            </div>
            <p className="wow-fu" style={{ ...BODY, fontSize: 'var(--text-base)', margin: '14px 0 0' }}>
              Your first check in sets the starting point. Tap how each day went, and you see day one next to where you are before the free days end.
            </p>
          </section>
        </div>
      )}

      {/* ── THE CURRICULUM, THE CONVERSATION, WHAT HAPPENS NEXT ─────────────
          Justin, 25 November 2026: lead with the curriculum. Never drawn when
          helpFirst, so the help a frightened parent needs stays the first
          thing under the headline. */}
      {!helpFirst && (
        <div style={WRAP}>
          {/* ── WHAT HAPPENS NEXT (24 November 2026, rewritten 25 November) ──
              The ten Mumsnet parents who reached this page read for 25 to 90
              seconds and left, and the one who wrote back said she "wasn't
              sure where it was heading" (plans/2026-11-24-mumsnet-replies-
              weighed.md). Three short steps, then the one real next step.
              Step 3 led with jobs and the timer until Justin's ready before 16
              decision; it now leads with the lessons and the Passport, and the
              balance waits in What you get. Step 2 is the trial line, word for
              word, because this is the first place the page names the trial. */}
          <div id="ready-next" className="wow-fu" style={{ ...SECTION, background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', padding: '18px 18px 20px' }}>
            <div style={{ ...EYEBROW, marginBottom: 10 }}>What happens next</div>
            <ol style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'grid', gap: 10 }}>
              {[
                ['Tonight', 'Try the conversation above.'],
                ['Save the plan', TRIAL_LINE],
                // Justin, 12 December 2026: say how little it asks of them. The
                // check in is the one habit; moments, the record, the lessons
                // and the Passport all hang off it (THE-STORY section 6).
                ['Then, a check in on your phone', 'We drive it from there. Every moment you sort is saved, and the lessons fill their Passport stage by stage, mapped to what school teaches.'],
              ].map(([title, line], i) => (
                <li key={title} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span aria-hidden style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', background: 'var(--ink)', color: 'var(--white)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.3 }}>{title}</div>
                    <p style={{ ...BODY, fontSize: 'var(--text-base)', color: 'var(--ink)', marginTop: 2 }}>{line}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Door
              href={enterHref}
              onClick={onJoin}
              label={joinLabel}
              style={{ display: 'flex', width: '100%' }}
            />
            {!whole && !needsConfirm && priceAndSignIn}
          </div>

        </div>
      )}

      <div style={WRAP}>
        {/* ── THE WHOLE PLAN, ONE TAP AWAY (12 December 2026) ─────────────
            Justin's goal: the page simplified and the problem solved, for the
            most sign ups. The reveal research found the best apps show one
            short reveal, one real piece of the plan (here, this week's
            conversation), the trial and one button, and keep the rest a step
            away rather than in the way. So the six problems, the worries
            answered, the Passport, the balance and DiGi now open from one row
            instead of filling eight more screens. Nothing is cut, as with
            Fold. A parent whose worry tripped the risk gate gets all of it
            open, help first, exactly as before. */}
        {!helpFirst && (
          <button
            type="button" onClick={() => setWhole(v => !v)} aria-expanded={whole} aria-controls="ready-whole"
            style={{ ...SECTION, marginTop: 28, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, textAlign: 'left', cursor: 'pointer', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '16px 18px', minHeight: 64 }}
          >
            <span style={{ minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{whole ? 'Hide the whole plan' : 'See the whole plan'}</span>
              <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>Every problem and what we do about it, the Passport, the timer and DiGi.</span>
            </span>
            <span aria-hidden style={{ fontSize: 'var(--text-lg)', color: 'var(--ink-muted)', transform: whole ? 'rotate(90deg)' : 'none' }}>›</span>
          </button>
        )}
        {(helpFirst || whole) && (
          <div id="ready-whole">
          {/* ── WHAT YOU GET ───────────────────────────────────────────────
              Justin, 26 November 2026, on the live page: the starter page more
              than the homepage. So the six problem then fix cards come first,
              straight under the headline, in the homepage's order
              (whatYouGet above). The lessons' three outcomes sit inside card
              one rather than in a section of their own. */}
          {!helpFirst && (
          <section style={SECTION} aria-labelledby="ready-get">
            <div className="wow-fu" style={EYEBROW}>Stage {stage.id} plan for {they}</div>
            <h2 id="ready-get" className="wow-fu" style={H2}>Six problems, and what we do about each.</h2>
            {/* minmax(0, 1fr), not the auto track: at Larger Text the try
                button's one line set the track wider than the phone and every
                card went 280px off the edge (check-larger-text). */}
            <ol style={{ listStyle: 'none', margin: '18px 0 0', padding: 0, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 14 }}>
              {whatYouGet(they, stage.ages).map((w, i) => (
                <li key={w.title} className="wow-fu" style={{ background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '14px 16px' }}>
                  <p style={{ margin: '0 0 10px', fontStyle: 'italic', fontWeight: 600, fontSize: 'var(--text-base)', lineHeight: 1.45, color: 'var(--ink-soft)' }}>{w.problem}</p>
                  {/* Less text (Justin, 26 November): the problem and the fix's
                      name carry each card; only the first keeps its line. */}
                  <Point icon={w.icon} title={w.title}>{i === 0 ? w.line : null}</Point>
                  {i === 0 && outcomes.length > 0 && (
                    // The lessons' own outcomes, quoted (stage-outcomes.ts).
                    <ul id="ready-understand" style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: 8 }}>
                      {outcomes.map(o => (
                        <li key={o.moduleId} style={{ background: 'var(--butter-lt)', borderRadius: 'var(--radius-tile)', padding: '10px 12px' }}>
                          <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.35, color: 'var(--ink)' }}>&ldquo;{o.outcome}&rdquo;</p>
                          <p style={{ margin: '4px 0 0', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.4 }}>Lesson: {o.title}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                  {i === 0 && (
                    // Opens in a new tab so this result, with everything the
                    // parent told us, is still here when they come back.
                    <a href={`/try/${TRY_LESSONS[stage.id]}`} target="_blank" rel="noopener" data-track={`result-try-${stage.id}`} className="btn-outline" style={{ marginTop: 12, minHeight: 44, display: 'inline-flex', alignItems: 'center', maxWidth: '100%', whiteSpace: 'normal', textAlign: 'center' }}>
                      Try a lesson for {stage.ages.toLowerCase()}
                    </a>
                  )}
                </li>
              ))}
            </ol>
            <p className="wow-fu" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.45, margin: '22px 0 0' }}>
              Not a blocking app. We never read their chats.
            </p>
            <p className="wow-fu" style={{ ...BODY, fontSize: 'var(--text-base)', margin: '6px 0 0' }}>{TRIAL_LINE}</p>
          </section>
          )}
        {/* ── What you told us ──────────────────────────────────────────
            Justin, 9 September 2026, with the reveal on his phone: "no black,
            these needs proper Happy News style."

            It was a deep espresso card (var(--deep-teal), #2E2818) carrying
            white type, and on a cream page it reads as a black slab. It was
            also the only dark block in the product and it landed directly
            under the hero, so the first thing a parent met after "Alma's
            pathway is built" was a black box.

            It is now a butter strip in the house hand: ink on butter, chunky
            border, hard shadow, their worries as chips rather than a stacked
            list. Same words, a third of the height, and it reads as good news
            rather than a warning.

            It also sits INSIDE the answers section now rather than being a
            section of its own, because naming the worries and answering them
            is one thought, and splitting it across two cards was what made a
            parent scroll past their own words to find the reply. */}

        {/* ── Your worries, and what we do about each ───────────────────
            This is the last screen before the price and the only question a
            parent is really asking is whether this deals with THEIR problem.
            Everything else on the page is secondary to that, so it comes
            first and it comes with the roll call attached. */}
        {/* ── Every worry they named, answered ─────────────────────────
            Justin, 9 September 2026: "though we redesigned and simplify this
            page with the problems and what we do to fix?" It never did. The
            page explained the platform and never once named the thing they
            walked in with. This is the last screen before the price, and the
            only question a parent is really asking here is whether this deals
            with THEIR problem, so it is answered before anything else. */}
        <section style={SECTION}>
          {helpFirst && <BiggerThanThis kid={kid} urgent />}
          <div className="wow-fu" style={EYEBROW}>What we do about it</div>
          <h2 className="wow-fu" style={H2}>
            {worries?.filter(w => w !== CATCH_ALL_ID).length === 1
              ? 'Your worry, and what we actually do about it.'
              : 'Your worries, and what we actually do about each one.'}
          </h2>
          {/* The line under the heading used to read "Not what we are. What
              happens, and the part of the product it happens in." That is a
              design note about our own positioning, and it asks a parent to
              think about us rather than about their evening. This says what
              the chips underneath every card actually mean, which is the one
              thing a first time reader cannot guess. */}
          {/* The line that sat here explained how to read the cards ("each
              card names the problem, then the four things we do about it").
              Instructions for reading a card are a sign the card needs
              explaining, and these do not: the problem is the heading and the
              four things are labelled. Cut for an easier read, 15 October 2026. */}
          <div style={{ height: 6 }} />

          {/* The You told us card went, 14 November 2026: it counted the
              worries the cards underneath already name, and the page had to
              get shorter. */}

          {/* Order matters more than it looks. Default is ticked worries, then
              help, then the worry they typed: a parent who typed something
              frightening must not have to scroll PAST a marketing card to
              reach a phone number. When the gate fires it goes to the very
              top, above the heading. */}
          <WorryAnswers worryIds={worries ?? (worry ? [worry] : [])} own={own} tonight={action} yourPhone={stage.yourPhone} helpFirst={helpFirst} />

          {/* ── GOOD TO KNOW: TWO ROWS, THE DETAIL ONE TAP AWAY ────────────
              Justin, 13 September 2026, with the other parents card and the
              safeguarding card in his screenshot: keep the first part, "fold
              the other parts like attached to make super efficient and
              simple, happy news style, Apple UX quality."

              Both cards were printed in full under the worry cards, so the
              answer a parent came for was followed by two more screens before
              the page moved on. Monzo's What we'll do next puts the promise
              in full and then a Good to know group of icon rows, the detail
              behind each. Same here. Nothing is cut (see Fold for why).

              The visible line on each row is chosen so a parent scanning past
              still gets the one fact that matters: the other parents row
              carries the nine in ten, and the safeguarding row carries
              Childline and 999. The URGENT version of the safeguarding block,
              for a parent whose typed worry trips lib/concerns/risk, is not
              here: it leads the page, open, above the heading, as before.
              scripts/check-starter-fold.mjs holds all three of those. */}
          {!helpFirst && (
            <div className="wow-fu" style={{ marginTop: 26 }}>
              <div style={{ ...EYEBROW, marginBottom: 2 }}>Good to know</div>
              <Fold happy="friends" tint="var(--stage-3)" label="You are not the only one" line="9 in 10 parents argue about screen time.">
                <KnownProblems inRow />
              </Fold>
              <Fold happy="heart" tint="var(--tint-sage)" label="When it is bigger than this" line="Childline 0800 1111, any hour. 999 if not safe now.">
                <BiggerThanThis kid={kid} inRow />
              </Fold>
            </div>
          )}
        </section>

        {/* ── THE MIDDLE OF THE PAGE, IN PICTURES (14 November 2026) ────
            Justin, on this page: "super slick and much less wordy and
            obvious", show what we offer and solve, the passport that gets
            them safe, ready and taught, and DiGi with how it learns. It was
            three sections of sentences (how it works, devices and time, also
            included) at about 6,400px on a phone. Now four blocks, a picture
            and a few words each. See components/starter/InsideBlocks.

            Nothing honest was cut. The time number, where it comes from, the
            three kinds of time and the "we do not read the device" disclosure
            all sit one tap in, under the stars, because a parent paying for
            the star system should be able to read them before they do. */}
        {/* ── THE TOPIC COURSE (16 November 2026) ──────────────────────────
            A week of short emails on the moment this age is heading into, for
            a parent who wants it. After the answers to their own worries and
            before the platform, so it reads as help, and never above the help
            a parent whose typed worry tripped the risk gate needs first. */}
        {course && !helpFirst && (
          <div style={SECTION}><CourseOffer course={course} stageId={stage.id} email={email} kid={kid} /></div>
        )}

        <div style={SECTION}><Passport here={stage.id} kid={kid} /></div>

        <div style={SECTION}>
          <Fixes
            kid={kid || 'Your child'}
            concern={concern}
            afterStars={
              <Fold label={`How the time works, and the ${base} minute start`} tone="card">
                <div style={{ ...EYEBROW, marginBottom: 6 }}>Our steer for ages {ages}</div>
                <p style={{ ...BODY, color: 'var(--ink)', margin: '0 0 6px' }}>
                  <strong>{base} minutes to start the day.</strong> A starting point, not a safe limit.
                </p>
                <p style={{ ...BODY, color: 'var(--ink)', margin: '0 0 12px' }}>
                  Theirs at breakfast, without asking. The day reaches {guide} minutes, and the last {guide - base} arrive with jobs, reading and time outside. Both numbers are yours to move.
                </p>
                {/* Said rather than implied: there is no medical threshold
                    behind the number, and our own sources say so. Each line
                    read at the source on 21 December 2026: the UK Chief
                    Medical Officers 2019 (live on GOV.UK), the AAP news
                    release and parent explainer of January 2026, and Best
                    Start in Life for the one UK figure, which only the
                    youngest band can be told about. */}
                <p style={{ ...BODY, color: 'var(--ink-soft)', margin: '0 0 16px' }}>
                  The UK Chief Medical Officers looked at the research in 2019 and found it &quot;insufficiently conclusive&quot; to set guidelines on how much screen use is best. The American Academy of Pediatrics replaced its earlier guidance in 2026, gives no daily figure now, and asks each family to make its own plan, which is what this is.{stage.ageBand === '4-7' ? ' The one UK figure is for ages 2 to 5, where the guidance for England says try to keep it to an hour a day.' : ''} What the evidence is clearer about is sleep, meals and time outside, which is why those are the parts nobody can buy.
                </p>
                <div style={{ margin: '4px 0 16px' }}><MockJars /></div>
                <div style={{ display: 'grid', gap: 16 }}>
                  <Point icon="checkin" title="Planned, not won">Most of the day is theirs before they do anything. Nobody has to win the first hour back.</Point>
                  <Point icon="digi" title="If the mood is the worry, start without the stars">Use the check in and the scripts for a fortnight first. A child who feels they have to earn a good evening will not thank you for a chart.</Point>
                  <Point icon="balance" title="Protected time nobody can buy">Bedtime, meals and school hours are off the table at any price.</Point>
                </div>
                {/* Before they pay, not in week two: this is manual, and it is
                    not a secret file on the child. */}
                <div style={{
                  background: 'var(--terracotta-lt)', border: '2px solid var(--terracotta)',
                  borderRadius: 'var(--radius-card)', padding: '16px 18px', marginTop: 18,
                }}>
                  <div style={{ ...EYEBROW, marginBottom: 6 }}>How the time is counted</div>
                  <p style={{ ...BODY, color: 'var(--ink)', margin: 0 }}>
                    {`We do not read the device. ${they.charAt(0).toUpperCase() + they.slice(1)} asks in their own app, one tap agrees it. That is why it covers a Switch, a telly and a cousin's iPad, which no screen time app can see.`}
                  </p>
                  <p style={{ ...BODY, color: 'var(--ink)', margin: '14px 0 0' }}>
                    The check in is not a secret file kept on {they}, and we would not build one. If you
                    are not willing for {they} to know you are keeping it, this is the wrong tool.
                  </p>
                  <p style={{ ...BODY, color: 'var(--ink)', margin: '14px 0 0' }}>
                    Because {they} tells us, this works when you are working with them rather than around them. If you think a device is being used secretly at night, that is a different problem, and taking it out of the bedroom will do more than any app.
                  </p>
                </div>
              </Fold>
            }
          />
        </div>

        <div style={SECTION}><DigiLearns /></div>

          </div>
        )}

        {(whole || helpFirst || needsConfirm) && (
          <>
        {/* ── The door ─────────────────────────────────────────────────── */}
        <div id="chapter-cta" className="wow-fu" style={{ ...SECTION, background: '#fff', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '30px 22px', boxShadow: '0 6px 24px rgba(26,26,46,0.07)' }}>
          <div style={EYEBROW}>{needsConfirm ? 'One last step' : `Stage ${stage.id} · ${stage.name}`}</div>
          <h2 style={{ ...H2, fontSize: 'clamp(1.6rem, 5.2vw, 2.1rem)' }}>{needsConfirm ? 'Check your email' : 'Ready when you are'}</h2>
          <p style={{ ...LEAD, marginBottom: 20 }}>
            {needsConfirm
              ? 'We sent a link to confirm your email. Tap it, then step straight in. Everything you have just told us is saved.'
              : 'Setting up takes a couple of minutes and starts with one question about where things are right now.'}
          </p>
          <Door
            href={enterHref}
            onClick={onJoin}
            label={onJoin ? `Save ${kid ? `${kid}’s` : 'my'} plan and get started` : needsConfirm ? 'I have confirmed, sign in' : 'Finish setting up'}
            big
            style={{ display: 'flex', width: '100%' }}
          />
          {/* ── WHAT HAPPENS ON DAY FIVE ──────────────────────────────────
              This said "Everything open for four days. No card needed to
              start." and stopped, in muted grey, under the button. A trial
              length with no word about what follows it is the shape of a
              countdown being hidden, and a parent who feels that later reads
              the whole page back as a sales trick.

              I wrote in an earlier pass that there was no price to state. That
              was wrong: /join, /terms and /pathway have all carried £7.99
              founder, £12.99 standard and £99 a year for weeks. This reveal
              was the only page in the funnel hiding a number the rest of the
              funnel shouts, which is worse than having no price at all,
              because a parent finishing setup then lands on /join and finds
              out we chose not to tell them.

              The numbers are duplicated as text rather than imported because
              the cap counter lives behind an async Stripe read on a server
              component and this screen is a client one. If they move, the
              guard in scripts/check-price-copy will fail. */}
          {priceAndSignIn}
        </div>
          </>
        )}

        {/* ── Send it on ───────────────────────────────────────────────────
            The share action (stage-result-share-action): after the door, so it
            never competes with it, and never for a parent whose own answer
            needs help first, for the same reason the sticky door hides then.
            See components/starter/ShareStage. */}
        {!helpFirst && <ShareStage member={!onJoin} />}
      </div>

    </div>
  )
}
