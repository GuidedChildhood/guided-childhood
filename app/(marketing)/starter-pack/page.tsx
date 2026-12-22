'use client'
import { pickFlow, argumentSums } from '@/lib/starter/felt-flow'
import { useState, useEffect, useRef, type ReactNode, type CSSProperties } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { createClient, isSupabaseConfigured, NOT_CONFIGURED_MESSAGE, networkAuthMessage } from '@/lib/supabase/client'
// ── LOADED WHEN THEY ARE NEEDED, NOT BEFORE ─────────────────────────────────
//
// The reveal (764 lines, GSAP and ScrollTrigger, eight subcomponents, the
// product mocks), the saving screen and the provider buttons all shipped in
// the first bundle of this page, before a parent had answered question one.
// Found in the speed review of 13 September 2026. They now load when the quiz
// reaches them. No server render for these three: this page is a client
// component and every one of them appears only after a tap.
const ResultScreen = dynamic(() => import('./ResultScreen'), { ssr: false })
const ProviderButtons = dynamic(() => import('@/components/auth/ProviderButtons'), { ssr: false })
const SavingPathway = dynamic(() => import('@/components/starter/SavingPathway'), { ssr: false })
import { writeStarterSetup, keepPendingSetup, takePendingSetup, clearPendingSetup, type PendingSetup } from '@/lib/starter/finish-setup'
import { enabledProviders } from '@/lib/auth/providers'
import { rememberStarterNext, starterNext, takeAfterSignupHref } from '@/lib/starter/next'
import { bandForYears, YOUNGEST_AGE } from '@/lib/children/age'
import { appHandoff } from '@/lib/app-safety/handoff'
import { track } from '@/components/Analytics'
import { readUtm, VIA_PARAM, VIA_LINK } from '@/lib/video/utm'
import { hasUtm } from '@gc/shared/utm'
import { takeLandingUtm } from '@/lib/video/landing-utm'
import WorryPicker from '@/components/onboarding/WorryPicker'
import WhatWeAreNot from '@/components/marketing/WhatWeAreNot'
import { WORRIES, CATCH_ALL_ID, challengeFor, toWorryIds, worryLabel } from '@/lib/onboarding/worries'
import {
  FEELING_OPTIONS,
  TIME_COMMITMENT_OPTIONS,
  getStageFromAgeBand,
  type AgeBand,
  type ChallengeId,
  type FeelingId,
  type TimeCommitmentId,
  type StarterAnswers,
} from '@/lib/content/stages'

// ── THE ACCOUNT COMES LAST (10 September 2026) ────────────────────────────
//
// Every advert we run says "Three questions. No sign up." (app/page.tsx). The
// second screen of this flow used to be Create your account, with a name, an
// email and a password, before a single question about the child. That is the
// funnel's headline claim broken at the first step, and THE-STORY puts the
// whole route to 4,000 a month through this one page.
//
// It was front loaded in July (commit 619150bc) for a good reason: the old
// flow asked about the child twice, once here and once in a separate
// onboarding. Asking once is still right. Asking once at the END costs nothing,
// because the answers are already held in state and in localStorage.
//
// Calm Sleep, Brilliant and Life Reset all do it this way: the questions, then
// the personalised result, then the account framed as the thing that saves it.
// See plans/2026-09-10-starter-account-last.md for the numbers.
type Step = 'intro' | 'q1' | 'q2' | 'q4' | 'nights' | 'news' | 'cost' | 'reassure' | 'result' | 'account'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'] as const

// Seventeen years back, newest first, because a parent scrolling for a nine
// year old should not pass 2009 on the way. The product runs from four to
// sixteen and one spare year each side covers a child who is nearly either.
const THIS_YEAR = new Date().getFullYear()
const BIRTH_YEARS = Array.from({ length: 18 }, (_, i) => THIS_YEAR - i)

// The six drawn concern icons that used to live here went with the six option
// grid on 9 September 2026. The quiz asks the nine worries now, from
// lib/onboarding/worries, drawn by components/onboarding/WorryIcon, so there
// is one hand and one list for the quiz, the setup wizard and the fixture.


const STAGE_ACCENT: Record<number, { bold: string; text: string }> = {
  1: { bold: 'var(--stage-1-bold)', text: 'var(--stage-1-text)' },
  2: { bold: 'var(--stage-2-bold)', text: 'var(--stage-2-text)' },
  3: { bold: 'var(--stage-3-bold)', text: 'var(--stage-3-text)' },
  4: { bold: 'var(--stage-4-bold)', text: 'var(--stage-4-text)' },
  5: { bold: 'var(--stage-5-bold)', text: 'var(--stage-5-text)' },
}

// The stage an age belongs to, for the colour of its button on question one.
// The same bands the pathway uses: 4 to 7, 8 to 10, 11 to 12, 13 to 15, 16.
const stageOfAge = (years: number) => (years <= 7 ? 1 : years <= 10 ? 2 : years <= 12 ? 3 : years <= 15 ? 4 : 5)

// The felt cost screens share one eyebrow and one button (19 December 2026).
const feltEyebrow: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 12,
}
const feltButton: React.CSSProperties = {
  width: '100%', padding: '16px 22px', borderRadius: 'var(--radius-btn)', border: 'none', cursor: 'pointer',
  background: 'var(--terracotta)', color: 'var(--ink)', boxShadow: '0 5px 0 var(--terracotta-dark)',
  fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
}

export default function StarterPackPage() {
  // QUESTION ONE FIRST, FOR EVERYONE NEW (26 November 2026). Duolingo, Vevo and
  // Mobbin all saw more people start when the explainer screen went and the
  // first tap was the first answer; Justin asked for the flow to be built on
  // what those apps do. The intro screen still exists for the welcome back
  // card and for starting over, which is where a returning parent needs it.
  const [step, setStep] = useState<Step>('q1')
  // The stage check start, counted once (EVERY START, COUNTED, further down).
  const startCounted = useRef(false)
  const startNeedsTap = useRef(false)
  // The query string as the visitor arrived, read once. The ?src= effect
  // below takes src and via out of the address bar, and the restore effect
  // still needs to know they were there.
  const arrival = useRef<URLSearchParams | null>(null)
  const arrivedWith = () => (arrival.current ??= new URLSearchParams(window.location.search))
  const [ageBand, setAgeBand] = useState<AgeBand | null>(null)
  // ── MONTH AND YEAR, NOT A BAND ──────────────────────────────────────────────
  //
  // Justin, 13 August 2026: "is it best to ask the stage or are we going to ask
  // for month and year of child birth like we do internally... could that be a
  // barrier to set up, we can say why."
  //
  // The birthday, and the code already agreed before he asked. children
  // .date_of_birth exists, lib/children/age.ts derives the band from it, and
  // lib/learning/term.ts needs the real date for the 31 August cutoff: without
  // it the app cannot say which school year a child is in and refuses to guess.
  // A band is a VIEW of the birthday, so asking for the band means asking for
  // something we cannot use and then asking again later as a chore, which is
  // exactly what the birthday setup step was.
  //
  // ON THE BARRIER, WHICH IS THE REAL QUESTION. A date is a heavier ask than a
  // chip, so this is month and year only, two taps on a phone, no day. Nobody
  // has to remember anything or dig out a certificate, it cannot be got wrong,
  // and it is visibly less than a full date of birth, which is what makes
  // people hesitate. The reason is said on the screen rather than assumed,
  // because an unexplained date question at signup is where a parent stops.
  //
  // It also stops a child silently ageing out of a band nobody updated.
  const [dobMonth, setDobMonth] = useState<number | null>(null)
  const [dobYear, setDobYear] = useState<number | null>(null)
  // ── ONE TAP FIRST, THE BIRTHDAY AT THE SAVE (14 November 2026) ──────────────
  //
  // The month and year question above was right about what we need and wrong
  // about when to ask it. The first paid adverts (round 1, 12 to 14 November)
  // brought 136 parents to this page and not one of them answered question
  // one: a stranger from an advert promised "three questions, no sign up" was
  // met with a name box and two dropdowns before getting anything back.
  // Justin: "Pause and fix it".
  //
  // So question one is their age, one tap, which is all the stage needs. The
  // birth month is asked on the save screen, where the parent has seen their
  // pathway and is making the account anyway, which is also where THE-STORY
  // always put it ("date of birth, asked once at signup"). With the age and
  // the month the year is exact, so the school year still comes out right.
  const [ageYears, setAgeYears] = useState<number | null>(null)
  // Once the parent touches the birthday on the save screen it stays on that
  // screen, so a choice does not make the box it was made in disappear.
  const [birthdayHere, setBirthdayHere] = useState(false)
  // ── THE WORRIES THE PARENT TICKED ─────────────────────────────────────────
  //
  // Justin, 9 September 2026, on the live quiz: "You said we were changing to
  // 9 here still only 6? Also not happy new design?"
  //
  // He had seen the nine worries land on the setup screen after sign up and
  // reasonably expected them here. They had not arrived because this screen
  // kept its own older copy of the same question, so the same parent was asked
  // what was hard twice, in two vocabularies, either side of a card payment.
  // Asked which way he wanted it, he chose: ask once, here, before they pay.
  //
  // So `picks` now holds WORRY ids from lib/onboarding/worries, the parent's
  // own words, and the two values below are DERIVED from them. ChallengeId
  // stays exactly as it was, because it is not the parent's vocabulary any
  // more, it is the routing key every stage's challengeActions is written
  // against. The parent sees their words, the pathway sees a key it has
  // content for, and neither has to know about the other.
  const [picks, setPicks] = useState<string[]>([])
  // Their own words, when Something else is ticked. Kept even while the tile is
  // off, so unticking by accident does not wipe what they typed.
  const [worryOther, setWorryOther] = useState('')
  const challenge = challengeFor(picks[0])
  // Every worry ticked, as pathway keys, most pressing first and deduped.
  // Three worries can share one key (bedtime, mornings and will not put it
  // down are all screens_takeover), so this is shorter than picks and that is
  // correct: it is what the pathway starts on, not what the parent said.
  const concerns = Array.from(new Set(picks.map(p => challengeFor(p)).filter((c): c is ChallengeId => c !== null)))
  // The feeling question was dropped (age, concerns and usage are the ones
  // that drive the first fixes). A calm default keeps the reveal copy working
  // without asking for it.
  const [feeling, setFeeling] = useState<FeelingId | null>('unsure')
  const [timeCommitment, setTimeCommitment] = useState<TimeCommitmentId | null>(null)
  const [email, setEmail] = useState('')
  // ── THE PARENT'S OWN FIRST NAME (11 September 2026) ───────────────────────
  //
  // Justin, asked whether the starter pack should collect one: "yes".
  //
  // This state has existed all along and nothing has ever set it: the old
  // account form had a name box, the box was removed, and what was left was a
  // variable restored from localStorage, sent to the lead capture as
  // `name: null` every single time, and rendered nowhere.
  //
  // The cost of the missing box showed up in Justin's own inbox. With no name
  // passed at signup, handle_new_user falls back to the part of the email
  // before the @, so the welcome opened "Thank you for joining, justin+1234."
  // Every CTA on the product routes here, so that is every future family.
  //
  // OPTIONAL, not required. This is the last screen between a convinced parent
  // and the product, and a form that refuses to submit costs more than a
  // missing name ever could. A visible box gets filled in by most people, and
  // the greeting drops the name gracefully for anyone who skips it
  // (lib/email/parent-name), so skipping is a supported answer rather than a
  // hole.
  const [name, setName] = useState('')
  const [childName, setChildName] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [savingEmail, setSavingEmail] = useState(false)
  /** True once the account exists, so the reveal stops offering to make one. */
  const [accountMade, setAccountMade] = useState(false)
  // ── THE EMAIL FIRST, ON ITS OWN (14 December 2026) ────────────────────────
  //
  // 19 November to 14 December, UK: about thirty parents reached their plan,
  // three tapped Save, none made an account, and one was gone from this screen
  // in thirteen seconds. It opened on a birth month, a name, an email and a
  // password all at once. And because the email was only ever typed beside the
  // password, a parent who wanted the plan kept but would not make a password
  // left us nothing at all: no lead, no way back.
  //
  // So the screen asks one thing first. The email alone, one button (Citi Bike
  // and Cal AI on Mobbin: "What's your email?", one box, one line of why). The
  // lead is saved with their answers the moment it is given, and the password
  // comes on the next beat. True once the email has been kept.
  // plans/2026-12-14-share-and-signup-plan.md.
  const [emailKept, setEmailKept] = useState(false)
  // The one optional box on the email beat: a weekly tip. Never ticked for them.
  const [tips, setTips] = useState(false)
  // True once the account exists and needs email confirmation before they can
  // step into the platform (only when Confirm email is switched on in
  // Supabase). With it off, a session is created and this stays false.
  const [needsConfirm, setNeedsConfirm] = useState(false)
  const supabase = createClient()
  // A parent who has already been through the quiz on this device. We greet
  // them by name of intent rather than making them start Q1 over again.
  const [returning, setReturning] = useState(false)
  // ── THE SCHOOL THAT SENT THEM (migration 353) ─────────────────────────
  //
  // A family arriving from a school newsletter link (/s/<code>) sees one line
  // naming their school, so the page they land on matches the newsletter that
  // sent them. The name comes from the server, read from the cookie the link
  // set, never from the address bar: ?school only says there is one to ask
  // about, so the other visitors cost no request.
  // Each step of the stage check by its name and nothing else, so PostHog can
  // show where parents stop (lib/analytics/posthog-policy.ts says why only
  // the name). Does nothing until NEXT_PUBLIC_POSTHOG_KEY is set.
  // Not on the way back from a provider (?finish=1): the screen there is
  // Saving, but the step still starts on q1, and every Google sign up was
  // adding a question one that never happened (27 November 2026).
  const [schoolName, setSchoolName] = useState<string | null>(null)
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has('school')) return
    fetch('/api/school-link')
      .then(r => (r.ok ? r.json() : null))
      .then(j => { if (typeof j?.name === 'string') setSchoolName(j.name) })
      .catch(() => { /* the page reads the same without it */ })
  }, [])
  const [restored, setRestored] = useState(false)
  // Nor before the page has worked out where this visit starts, nor on a
  // question two nobody has tapped (21 December 2026). A link from an app or
  // age page (?age=) opens on question two, and the event used to fire on load:
  // first a question one that was never shown, then a question two with no
  // answer behind it. From 19 to 21 December that was 135 of the 140 visitors
  // PostHog showed on question two, nearly all desktop, direct and outside the
  // UK, against 5 who had tapped an age, so the funnel said 3 in 100 went on
  // when 4 of those 5 did. The handed off question two is now sent on its
  // first tap (tappedOnQ2), the same rule the start count already keeps.
  const stepHeld = useRef(false)
  const stepNow = useRef<Step>('q1')
  useEffect(() => { stepNow.current = step }, [step])
  // True when a page handed over the worry as well as the age.
  const [carried, setCarried] = useState(false)
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('finish') === '1') return
    if (!restored) return
    stepHeld.current = startNeedsTap.current && (step === 'q2' || step === 'q4' || step === 'nights')
    if (stepHeld.current) return
    track('stage_check_step', { step })
  }, [step, restored])
  // Set when a visit from a post or an ad skips the intro (see STRAIGHT TO
  // QUESTION ONE below), so question one can carry the promise the intro made.
  // True when this visit picked up a half finished quiz from an earlier one,
  // which is when Not you? Start fresh is shown beside the question count.
  const [resumed, setResumed] = useState(false)
  // True only while we are landing back from Google or Apple. The page draws a
  // different screen for it, because the alternative is a parent who has just
  // signed in watching question one flash up at them.
  const [finishing, setFinishing] = useState(false)

  // ── ALREADY ONE OF OURS ──────────────────────────────────────────────────
  //
  // Justin, 15 October 2026: the starter pack link "needs to be clever enough
  // to know if already has an account". The email links now route through
  // /api/go/starter, which sends a member home; this catches every other way
  // a signed in parent lands here (the website, a shared link, a bookmark).
  //
  // Justin, 21 October 2026, opening it signed in: it showed the quiz filled
  // in with his child's name, which is strange for someone who has done it.
  // So a member gets a welcome back card INSTEAD of the quiz, wherever the
  // quiz had got to. Still not a redirect: a parent may have tapped the link
  // to check a second child, or be showing a friend on their own phone, and
  // the card has a door for each.
  //
  // getSession first because it reads the cookie and costs no request, so a
  // visitor who has never signed in sees the page at once. Only a session is
  // worth the round trip to confirm it and fetch the children's names.
  const [member, setMember] = useState<{ childNames: string[] } | null>(null)
  const [authChecked, setAuthChecked] = useState(false)
  useEffect(() => {
    // FIRST, before anything reads it: keep or clear ?next= (lib/starter/next.ts).
    rememberStarterNext()
    if (new URLSearchParams(window.location.search).get('finish') === '1') return
    // ?preview=member shows the card without a session, the same dev only
    // hook as ?preview=result, so the layout can be checked at 390 and 1280.
    if (process.env.NODE_ENV !== 'production' && new URLSearchParams(window.location.search).get('preview') === 'member') {
      setMember({ childNames: ['Ava'] })
      setAuthChecked(true)
      return
    }
    ;(async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (!session) return
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return
        // A member sent here with somewhere to go (a lesson a school shared,
        // the agreement page) goes there, rather than to a card asking which
        // of two doors they meant. They already told us.
        const next = starterNext()
        if (next) { window.location.replace(takeAfterSignupHref()); return }
        const { data: kids } = await supabase.from('children').select('name').eq('parent_id', user.id).order('is_primary', { ascending: false })
        setMember({ childNames: (kids ?? []).map(k => (k.name ?? '').trim()).filter(Boolean) })
      } catch { /* reads as signed out, which shows the normal page */ }
      finally { setAuthChecked(true) }
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── NOT YOU? START FRESH ──────────────────────────────────────────────────
  //
  // A shared family laptop or a borrowed phone: the next person must never
  // open this page to someone else's child's name. Every gc_starter_ key goes
  // (progress, answers, email, names, the provider blob) and the state goes
  // back to a first visit. A member is signed out of THIS browser only
  // (scope local), so the parent's own phone stays signed in.
  async function startFresh() {
    if (member) {
      try { await supabase.auth.signOut({ scope: 'local' }) } catch { /* the card still goes */ }
      setMember(null)
    }
    try {
      Object.keys(localStorage).filter(k => k.startsWith('gc_starter_')).forEach(k => localStorage.removeItem(k))
    } catch { /* private mode */ }
    resetChild()
    setEmail(''); setName(''); setPassword('')
    setReturning(false); setResumed(false)
    setStep('intro')
    window.scrollTo({ top: 0 })
  }

  // A brother or sister starts from a blank quiz, but the parent is the same
  // person, so their name and email stay and they are not asked twice.
  function resetChild() {
    setAgeBand(null); setAgeYears(null); setBirthdayHere(false); setDobMonth(null); setDobYear(null)
    setPicks([]); setWorryOther(''); setFeeling('unsure'); setTimeCommitment(null)
    setChildName('')
  }

  const stage = ageBand ? getStageFromAgeBand(ageBand) : null
  // Is there a faster way in on this deployment? Only the copy needs to know;
  // ProviderButtons decides for itself whether to draw anything.
  const oneTap = enabledProviders().length > 0

  // ── COMING BACK FROM A PROVIDER ──────────────────────────────────────────
  //
  // ProviderButtons sends the parent to /auth/callback with this page and
  // ?finish=1 as the destination, so the code lands here with a live session
  // and no React state whatsoever. Everything the write through needs was put
  // in one blob the instant before the browser left.
  //
  // The session is checked rather than assumed. /auth/callback already sends a
  // failed exchange to /login, so arriving here without one should not happen,
  // and "should not happen" is exactly the case that writes a child row against
  // nobody if it is not looked at.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('finish') !== '1') return
    setFinishing(true)
    let cancelled = false
    ;(async () => {
      const pending = takePendingSetup()
      // The round trip cleared React state, so the child's name comes back off
      // the blob. Without this the screen says "your pathway" to a parent who
      // has been reading their child's name on every screen up to here.
      if (pending?.childName) setChildName(pending.childName)
      // Their own name too, for the same reason: the round trip cleared it,
      // and finish-setup writes it to the profile a few lines below.
      if (pending?.parentName) setName(pending.parentName)
      const { data: { user } } = await supabase.auth.getUser()
      if (cancelled) return
      if (!user) {
        // No session, so there is nothing to write and nothing to save. Send
        // them to sign in rather than leave them on a screen that says saving.
        clearPendingSetup()
        window.location.replace('/login?error=auth')
        return
      }
      if (pending) await writeStarterSetup(supabase, pending)
      if (cancelled) return
      // replace, not href: back from the Setup Quest should reach the site,
      // never bounce through this screen and run the write again. The Setup
      // Quest unless the page that sent them asked for somewhere else.
      window.location.replace(takeAfterSignupHref())
    })()
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Resume mid-quiz progress on refresh or return visit, instead of losing
  // everything and starting over at Q1.
  useEffect(() => {
    // Dev only: /starter-pack?preview=result renders the reveal with a
    // fixture family, so it can be checked without running the quiz.
    // Landing back from a provider: the effect above owns this render and is
    // about to navigate away. Restoring a half finished quiz underneath it only
    // repaints a screen nobody sees.
    if (new URLSearchParams(window.location.search).get('finish') === '1') return
    if (process.env.NODE_ENV !== 'production' && new URLSearchParams(window.location.search).get('preview') === 'result') {
      setAgeBand('11-13'); setPicks(['mood_after_screens']); setTimeCommitment('5min'); setChildName('Ava'); setStep('result'); setRestored(true)
      return
    }
    try {
      // Only a run stopped ON a question is a half finished quiz. Until
      // 21 October 2026 progress was also written on the intro and on the
      // account step, so a parent who had finished, or only looked, came back
      // to question one already filled in with their child's name and no
      // welcome back, because any saved progress hid the finished run. A
      // record like that is thrown away here, and the save below no longer
      // writes one.
      const raw = localStorage.getItem('gc_starter_progress')
      const QUIZ_STEPS = ['q1', 'q2', 'q4', 'nights', 'details', 'q3', 'email']
      const saved = raw && QUIZ_STEPS.includes((JSON.parse(raw) as { step?: string }).step ?? '') ? raw : null
      if (raw && !saved) localStorage.removeItem('gc_starter_progress')
      if (saved) {
        const parsed = JSON.parse(saved) as { step: Step | 'details' | 'q3' | 'email'; ageBand: AgeBand | null; ageYears?: number | null; dobMonth?: number | null; dobYear?: number | null; picks?: string[]; worryOther?: string; challenge?: ChallengeId | null; feeling: FeelingId | null; timeCommitment: TimeCommitmentId | null }
        // Not you? Start fresh is for somebody who really did answer something
        // here before. A saved run with no answer in it (the save writes the
        // moment question one shows) is a visit, not a person, and a new parent
        // from an advert was being asked "Not you?" on their first screen.
        if (parsed.ageBand || parsed.picks?.length) setResumed(true)
        if (parsed.ageBand) setAgeBand(parsed.ageBand)
        if (parsed.ageYears) setAgeYears(parsed.ageYears)
        // A parent part way through keeps the birthday they already gave, and
        // an older saved run has no birthday at all, which is why the band is
        // restored on its own line above rather than derived from this.
        if (parsed.dobMonth) setDobMonth(parsed.dobMonth)
        if (parsed.dobYear) setDobYear(parsed.dobYear)
        // toWorryIds carries a run saved before 9 September 2026 forward: back
        // then `picks` held the old six ids, so a parent who was mid quiz when
        // this shipped lands on the tile they would have picked today rather
        // than on an empty grid.
        if (parsed.picks?.length) setPicks(toWorryIds(parsed.picks))
        else if (parsed.challenge) setPicks(toWorryIds([parsed.challenge]))
        if (parsed.worryOther) setWorryOther(parsed.worryOther)
        if (parsed.feeling) setFeeling(parsed.feeling)
        if (parsed.timeCommitment) setTimeCommitment(parsed.timeCommitment)
        // A saved step from the old order can name a screen that no longer
        // exists (details, q3, email). Those resume at the first question
        // rather than at a blank page, and their answers are still restored
        // above, so nobody who was mid quiz when this shipped loses anything.
        const LIVE: Step[] = ['intro', 'q1', 'q2', 'q4', 'nights']
        if (parsed.step && (LIVE as string[]).includes(parsed.step)) setStep(parsed.step as Step)
        else if (parsed.step) setStep('q1')
      }
      // A saved email plus a completed answer set means they have finished the
      // quiz here before. Hydrate those answers so See my pathway can render
      // the result, and offer to take them straight there or to sign in, so
      // returning lands them in the right place, not back at Q1.
      const savedEmail = localStorage.getItem('gc_starter_email')
      const savedName = localStorage.getItem('gc_starter_name')
      const savedChildName = localStorage.getItem('gc_starter_child_name')
      const savedAnswers = localStorage.getItem('gc_starter_answers')
      if (savedEmail) setEmail(savedEmail)
      if (savedName) setName(savedName)
      if (savedChildName) setChildName(savedChildName)
      if (savedEmail && savedAnswers && !saved) {
        try {
          const a = JSON.parse(savedAnswers) as StarterAnswers
          if (a.ageBand) setAgeBand(a.ageBand)
          if (a.worryOther) setWorryOther(a.worryOther)
          if (a.worries?.length) setPicks(toWorryIds(a.worries))
          else if (a.concerns?.length) setPicks(toWorryIds(a.concerns))
          else if (a.challenge) setPicks(toWorryIds([a.challenge]))
          if (a.feeling) setFeeling(a.feeling)
          if (a.timeCommitment) setTimeCommitment(a.timeCommitment)
          setReturning(true)
          // The welcome back card lives on the intro screen.
          setStep('intro')
        } catch {}
      }
      // Question one is now where every new visit opens (the step's first
      // value above), so the old jump for visits from a post is not needed.

      // ── FROM AN APP PAGE (27 November 2026) ──────────────────────────────
      // A parent who found "Is TikTok safe for a 12 year old" has told Google
      // the age and the app already. 51 visits to the app pages from 24 to 27
      // November and not one reached this check, which opened blank and asked
      // the age again. ?age= skips question one; ?app= ticks the worry that
      // app belongs to. Never over saved progress or a finished run.
      if (!saved && !(savedEmail && savedAnswers)) {
        const hand = appHandoff(arrivedWith())
        if (hand.worries.length) setPicks(hand.worries)
        if (hand.tapped) setCarried(true)
        if (hand.age != null) {
          setAgeYears(hand.age)
          setDobYear(null)
          setAgeBand(bandForYears(hand.age))
          // Opened on question two with no tap, so the start waits for one
          // (see EVERY START, COUNTED below).
          startNeedsTap.current = true
          // They tapped their worry on the page that sent them, so question
          // two would ask it again (22 December 2026). In December about 28 of
          // 32 visits from app pages reached question two and some 18 stopped
          // there. Straight to question three, which says what they picked and
          // lets them change it. pickFlow, not `flow`, which is not set yet.
          if (hand.tapped) setStep(pickFlow(window.location.search) === 'felt' ? 'nights' : 'q4')
          else setStep('q2')
        }
      }
    } catch {}
    setRestored(true)
  }, [])

  // Save progress after every answer, not just at the end, so a refresh or
  // an accidental close does not throw away answers already given.
  // Only while on a question: see the note on the restore above.
  useEffect(() => {
    if (!restored || (step !== 'q1' && step !== 'q2' && step !== 'q4' && step !== 'nights')) return
    try {
      localStorage.setItem('gc_starter_progress', JSON.stringify({ step, ageBand, ageYears, dobMonth, dobYear, picks, worryOther, feeling, timeCommitment }))
    } catch {}
  }, [restored, step, ageBand, ageYears, dobMonth, dobYear, picks, worryOther, feeling, timeCommitment])

  // ── ?src= AND THE UTMs, READ (migrations 379 and 388) ───────────────────
  //
  // Printed and published pieces carry /starter-pack?src=<code> (the Planet
  // Post went to print with src=planet-post-1), and until now nothing read it.
  // Posted once on arrival: a live code is counted and remembered exactly as
  // /v/<code> would be. The param then leaves the address bar, so a reload or
  // a copied link is not a second follow.
  //
  // Since 388 the post's UTMs are posted with it, or on their own, so the
  // count and the sign up keep which platform and which post sent them. They
  // stay in the address bar for PostHog's $pageview; only src and via go.
  // via=v means /v/<code> has counted this visit already, so nothing is posted.
  useEffect(() => {
    const params = new URLSearchParams(arrivedWith())
    const src = params.get('src')
    const counted = params.get(VIA_PARAM) === VIA_LINK
    // No source on this address: the UTMs a guide page landed with, if any
    // (components/analytics/LandingUtm.tsx). Taken either way so they count once.
    const landed = takeLandingUtm()
    const utm = !src && !counted && !hasUtm(readUtm(params)) && landed ? readUtm(new URLSearchParams(landed)) : readUtm(params)
    if (!counted && (src || hasUtm(utm))) {
      fetch('/api/video-link/follow', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ src, utm }), keepalive: true,
      }).catch(() => {})
    }
    if (!src && !params.has(VIA_PARAM)) return
    params.delete('src')
    params.delete(VIA_PARAM)
    const rest = params.toString()
    window.history.replaceState(window.history.state, '', window.location.pathname + (rest ? `?${rest}` : '') + window.location.hash)
  }, [])

  // ── EVERY START, COUNTED (migrations 372 and 379) ────────────────────────
  //
  // The first answer is the stage check begun. Posted once per visit; the
  // server counts it against the link that sent the visitor, or against a
  // referral link, a school link or no link at all, once per browser per
  // follow. It is how the founder page reads checks per channel, the Friday
  // number, rather than views.
  //
  // A visit from a guide, an age page or an app page (?age=) skips question
  // one and opens on question two with no tap. Counting that on load made
  // every crawler that renders those links a start: 1810 in a week against
  // about 7 finished checks (review board, 18 December 2026). So a handed off
  // visit counts on its first tap on question two instead. lib/video/human.ts
  // has the server's half.
  const countStart = () => {
    if (startCounted.current) return
    startCounted.current = true
    // The window shape goes with it so the route can leave out the automated
    // visits that look like a browser (lib/video/human.ts looksLikeFarm).
    let outsideReferrer = false
    try { outsideReferrer = !!document.referrer && new URL(document.referrer).host !== window.location.host } catch {}
    fetch('/api/video-link/started', {
      method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ screenWidth: window.screen.width, viewportHeight: window.innerHeight, outsideReferrer }),
    }).catch(() => {})
  }
  useEffect(() => {
    if ((step !== 'q2' && step !== 'q4' && step !== 'nights') || startNeedsTap.current) return
    countStart()
  }, [step])
  const tappedOnQ2 = () => {
    if (startNeedsTap.current) countStart()
    if (stepHeld.current) {
      stepHeld.current = false
      // Question two was answered on the page that sent them, so it counts too.
      track('stage_check_step', { step: 'q2' })
      if (stepNow.current !== 'q2') track('stage_check_step', { step: stepNow.current })
    }
    startNeedsTap.current = false
  }

  // And the two steps after it (migration 398): their pathway reached, and the
  // save screen opened. Round 1 of the paid adverts had 8 starts and no
  // accounts, and this is what says where they stop. The server counts each
  // once per browser per follow, and only after a counted start.
  const stepsCounted = useRef<Set<string>>(new Set())
  useEffect(() => {
    const name = step === 'result' ? 'pathway' : step === 'account' ? 'save' : null
    if (!name || accountMade || stepsCounted.current.has(name)) return
    stepsCounted.current.add(name)
    fetch('/api/video-link/step', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ step: name }) }).catch(() => {})
  }, [step, accountMade])

  useEffect(() => {
    if (step === 'result' && ageBand && challenge && feeling && timeCommitment) {
      // `worries` is what the parent actually said and what setup reads back.
      // `challenge` and `concerns` are derived and still written, so every
      // pathway reader that has only ever known ChallengeId keeps working.
      const answers: StarterAnswers = { ageBand, challenge, concerns, worries: picks, worryOther: worryOther.trim() || undefined, feeling, timeCommitment }
      try {
        localStorage.setItem('gc_starter_answers', JSON.stringify(answers))
        localStorage.removeItem('gc_starter_progress')
      } catch {}
    }
  }, [step, ageBand, challenge, concerns, picks, worryOther, feeling, timeCommitment])

  // ── THE BUILD, LINE BY LINE, ON EVERY PHONE (25 September 2026) ─────────
  //
  // Justin: "it used to flash up line by line that it was building the
  // pathway, but now it just puts all the text there." The three lines were
  // revealed by a CSS keyframe, and globals.css switches every animation off
  // when a phone asks for reduced motion, so on those phones all three landed
  // at once and the beat that shows real work happening was gone. The reveal is
  // a timer now, which reduced motion does not touch: each line still arrives
  // in turn, and only the small slide up is dropped for those phones.
  const [built, setBuilt] = useState(0)
  // ── THE FELT COST FLOW (19 December 2026, lib/starter/felt-flow.ts) ─────────
  // Which flow this visit gets is decided after mount, so the server render
  // and the first paint agree. nights is the one new answer: how many nights a
  // week a screen ends in an argument, null until asked or when not sure.
  // The words for the worry they put first (lib/starter/worry-words.ts), asked
  // for as soon as there is an age and a worry, so they are here before the
  // result is. Keyed, so a changed answer never shows the last one's words.
  const [words, setWords] = useState<{ key: string; title: string; sayThis: string; notThis: string } | null>(null)
  const firstPick = picks[0]
  const stageNo = stage?.id
  const wantWords = step === 'q4' || step === 'nights' || step === 'reassure' || step === 'result'
  useEffect(() => {
    if (!wantWords || !firstPick || !stageNo || firstPick === CATCH_ALL_ID) return
    let on = true
    fetch(`/api/starter/words?worry=${encodeURIComponent(firstPick)}&stage=${stageNo}`)
      .then(r => (r.ok ? r.json() : null))
      .then(j => { if (on && j?.words) setWords({ key: `${firstPick}:${stageNo}`, ...j.words }) })
      .catch(() => { /* the stage's own script shows instead */ })
    return () => { on = false }
  }, [wantWords, firstPick, stageNo])
  const [flow, setFlow] = useState<'felt' | 'classic'>('classic')
  const [nights, setNights] = useState<number | null>(null)
  useEffect(() => { setFlow(pickFlow(window.location.search)) }, [])
  // The question after the worries: nights in the felt flow, time in the old.
  const afterWorries: Step = flow === 'felt' ? 'nights' : 'q4'
  function chooseNights(n: number | null) {
    tappedOnQ2()
    setNights(n)
    // Ten minutes is the pace every page promises; setup still lets them change it.
    const pace = timeCommitment ?? '10min'
    setTimeCommitment(pace)
    captureLead({ ageBand, concerns: picks, challenge, feeling, timeCommitment: pace, nightsPerWeek: n })
    // No hard news for a parent with no arguments, or who is not sure.
    setTimeout(() => setStep(n ? 'news' : 'reassure'), 280)
  }
  useEffect(() => {
    if (step !== 'reassure') return
    setBuilt(0)
    const timers = [150, 950, 1750].map((ms, i) => setTimeout(() => setBuilt(i + 1), ms))
    const t = setTimeout(() => setStep('result'), 2900)
    return () => { clearTimeout(t); timers.forEach(clearTimeout) }
  }, [step])

  function selectAge(band: AgeBand) {
    setAgeBand(band)
    setTimeout(() => setStep(carried && picks.length ? afterWorries : 'q2'), 280)
  }

  /** The first of the month they were born, which is all we ask for and all the
   *  school year cutoff needs. Stored as YYYY-MM-DD because every reader of
   *  date_of_birth slices the first ten characters. Since 14 November the year
   *  usually comes from the age they tapped plus the month given at the save:
   *  a child who is nine and born in a month already reached this year was
   *  born nine years ago, otherwise ten. A parent resuming an older run keeps
   *  the year they typed. */
  const birthYear = dobYear ?? (ageYears != null && dobMonth != null
    ? THIS_YEAR - ageYears - (dobMonth <= new Date().getMonth() + 1 ? 0 : 1)
    : null)
  const dob = dobMonth != null && birthYear != null
    ? `${birthYear}-${String(dobMonth).padStart(2, '0')}-01`
    : null

  /** Question one: their age, one tap, then on to the worries. */
  function chooseAge(years: number) {
    // The page that sent them answered question two, so it is counted here.
    if (carried && picks.length) track('stage_check_step', { step: 'q2' })
    // A tapped age is a real answer, so question two counts the start on arrival.
    startNeedsTap.current = false
    setAgeYears(years)
    setDobYear(null)
    setAgeBand(bandForYears(years))
    setTimeout(() => setStep(carried && picks.length ? afterWorries : 'q2'), 280)
  }

  // Tap adds or removes a worry. The first one ticked is the one tomorrow
  // opens on, said once on that tile and once under the grid.
  //
  // The old "Start with this" control is gone. It sat on every ticked tile
  // except the first, so a parent who ticked three was looking at three tiles
  // all appearing to claim they were the starting point. Justin, 9 September
  // 2026: "says start here on several icons which does not make sense."
  // Untick and retick changes the order, which is two taps and needs no
  // chrome on nine tiles to explain.
  function toggleChallenge(c: string) {
    tappedOnQ2()
    setPicks(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])
  }
  function selectTimeCommitment(t: TimeCommitmentId) {
    tappedOnQ2()
    setTimeCommitment(t)
    // The lead is saved with whatever we have, which at this point is the
    // answers and no email. finishSetup does NOT run here any more: there is no
    // account yet, and there will not be one until the parent has read their
    // pathway and chosen to save it.
    captureLead({ ageBand, concerns: picks, challenge, feeling, timeCommitment: t })
    setTimeout(() => setStep('reassure'), 280)
  }

  // What the lead carries: the answers, never the typed worry. One copy, so the
  // email beat and the account beat send the same thing. captureLead({}) after
  // sign up used to replace whatever was saved with the name alone.
  function leadAnswers(): Record<string, unknown> {
    return { ageBand, concerns: picks, challenge, feeling, timeCommitment, ...(nights != null ? { nightsPerWeek: nights } : {}) }
  }

  // The first beat of the account step. A valid email is all it needs: the
  // lead is written (and Justin's phone pinged) without waiting, and the
  // screen moves on to the password. Nothing here can fail in front of the
  // parent, because the lead is best effort and the account is the next beat.
  function keepEmail() {
    const clean = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setEmailError('Please enter a valid email so we can save your pathway.')
      track('account_error', { kind: 'invalid_email' })
      return
    }
    setEmailError('')
    setEmailKept(true)
    track('account_email_saved')
    captureLead(leadAnswers(), { send: true, tips })
    window.scrollTo({ top: 0 })
  }

  // Save the lead server side, best effort, keyed by email. Never blocks the
  // flow, and returns immediately when there is no email, which is the normal
  // case for a new parent now that the account comes last: the first time we
  // have an email is the moment they save the pathway, and the founder ping
  // fires then. A returning parent still has theirs in localStorage, so their
  // answers keep updating the same lead row as they go.
  async function captureLead(extra: Record<string, unknown>, ask: { send?: boolean; tips?: boolean } = {}) {
    const clean = email.trim().toLowerCase()
    if (!clean) return
    try { localStorage.setItem('gc_starter_email', clean) } catch {}
    try {
      await fetch('/api/starter/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: clean,
          answers: { name: name.trim() || null, ...extra },
          stageId: stage ? String(stage.id) : null,
          ...ask,
        }),
      })
    } catch { /* lead capture is best effort */ }
  }

  // The LAST screen now: the account, once the pathway has been built and read.
  //
  // It used to be the first, which broke the promise in every advert we run
  // ("Three questions. No sign up.") and spent a parent's patience before they
  // had been asked anything about their child. The order is the questions, the
  // build beat, the pathway, and only then this. See
  // plans/2026-09-10-starter-account-last.md.
  //
  // Everything it needs is already in hand: the answers are in state, and
  // finishSetup writes them through the moment the session exists.
  async function submitAccount() {
    const clean = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setEmailError('Please enter a valid email so we can save your pathway.')
      track('account_error', { kind: 'invalid_email' })
      setEmailKept(false)
      return
    }
    if (password.length < 8) {
      setEmailError('Choose a password of at least 8 characters.')
      track('account_error', { kind: 'short_password' })
      return
    }
    setEmailError('')

    // NEXT_PUBLIC values are baked in at build time, so a build made without
    // them points at placeholder.supabase.co, a domain that does not exist, and
    // every request dies in the browser. The login form has said so in words
    // since August. This screen, the first one a new customer meets, said
    // "Failed to fetch".
    if (!isSupabaseConfigured()) {
      setEmailError(NOT_CONFIGURED_MESSAGE)
      return
    }

    setSavingEmail(true)
    try { localStorage.setItem('gc_starter_email', clean) } catch {}

    // Create the account up front, the one click that sets it all up. With
    // Confirm email off a session is established now and they walk straight in
    // at the end; with it on the account is made and they confirm by email
    // before stepping in.
    const { data, error } = await supabase.auth.signUp({
      email: clean,
      password,
      // The name goes in the AUTH METADATA, because that is the only thing
      // handle_new_user (migration 001) reads: it takes
      // raw_user_meta_data->>'full_name' and falls back to the part of the
      // email before the @. Setting profiles.full_name afterwards would work
      // too and finish-setup does it as well, but this is the one that stops
      // the wrong value ever being written in the first place.
      //
      // Omitted entirely when they skipped the box, rather than sent as an
      // empty string, so the column stays null and the greeting knows it does
      // not have a name.
      options: {
        // The confirm link lands on /auth/callback, which honours next the
        // same way (lib/auth/safe-next.ts). Only sent when there is one, so
        // every other sign up confirms exactly as before.
        emailRedirectTo: `${window.location.origin}/auth/callback${starterNext() ? `?next=${encodeURIComponent(starterNext()!)}` : ''}`,
        ...(name.trim() ? { data: { full_name: name.trim() } } : {}),
      },
    })
    if (error) {
      const msg = error.message.toLowerCase()
      // A dead fetch is not an answer about this account, so it must never be
      // shown as one. Everything else Supabase says is a real reply.
      const offline = networkAuthMessage(error.message)
      const exists = msg.includes('already registered') || msg.includes('already been registered')
      // Which kind of refusal, never what it said: the message can carry the
      // address. This is how we see where a parent stops on this screen.
      track('account_error', { kind: offline ? 'offline' : exists ? 'exists' : 'other' })
      setEmailError(
        offline ??
        (msg.includes('already registered') || msg.includes('already been registered')
          ? 'That email already has an account. Sign in and your pathway is waiting.'
          : error.message)
      )
      setSavingEmail(false)
      return
    }
    await captureLead(leadAnswers())
    track('account_created')

    // With confirmation off a session exists now, so the answers are written
    // through and they walk into the product. With it on there is no session
    // yet: the reveal says check your email, and the old onboarding is the
    // fallback that writes the answers once they are in.
    if (!data.session) {
      setNeedsConfirm(true)
      setAccountMade(true)
      setSavingEmail(false)
      setStep('result')
      return
    }

    await finishSetup()
    // Tell Justin a new account exists (lib/ops/signup-alert.ts). The Google,
    // Apple and confirm by email ways in do this in /auth/callback; this way
    // never goes there. Fire and forget: the parent never waits on it.
    fetch('/api/signup/notify', { method: 'POST', keepalive: true }).catch(() => {})
    setSavingEmail(false)
    window.location.href = takeAfterSignupHref()
  }

  // Everything the write through needs, gathered from state in one place, so
  // the password path and the return from Google hand over exactly the same
  // thing. See lib/starter/finish-setup.ts for why the birthday has to travel
  // with it rather than be looked up from the older keys.
  function pendingNow(): PendingSetup {
    return { ageBand, challenge, picks, worryOther, feeling, timeCommitment, childName, parentName: name.trim(), dob, ageYears }
  }

  // Write the account through: onboarding complete, the trial, the child. One
  // copy of it, in lib/starter/finish-setup.ts, called from both ways in.
  async function finishSetup() {
    await writeStarterSetup(supabase, pendingNow())
  }

  // submitEmail, the end of quiz email screen from the older order, was
  // deleted here on 10 September 2026 along with its screen. The account
  // step does its job now, at the same point in the flow, and it captures
  // the lead through the same route (captureLead).

  // THREE QUESTIONS, AND THE BUILD BEAT IS NOT ONE OF THEM.
  //
  // This read "Question 3 of 4" on the Building your pathway screen, which is
  // wrong twice over: there are three questions now that the feeling one is
  // gone, and the build beat is not a question at all. A counter that keeps
  // counting while nothing is being asked is how a parent starts wondering
  // what they missed.
  // The bar counts the three questions, and the account step comes AFTER all
  // of them, so it shows full rather than empty. An empty bar at the moment a
  // parent has answered everything reads as "you have done nothing yet", which
  // is the opposite of what has just happened.
  // The welcome back card stands in for whatever step the page restored, so a
  // member never sees the quiz behind it. Until we know whether this is a
  // member, a visit with saved history shows nothing rather than the wrong
  // screen for a beat; a first visit has none, so it never waits.
  const showCard = !!member || (returning && step === 'intro')
  const holding = !authChecked && (resumed || returning)
  const progress = showCard || holding ? 0 : step === 'q1' ? 1 : step === 'q2' ? 2 : step === 'q4' || step === 'nights' ? 3 : step === 'account' ? 3 : 0

  if (step === 'result' && stage && ageBand && challenge) {
    return (
      <ResultScreen
        stage={stage}
        accent={STAGE_ACCENT[stage.id]}
        challenge={challenge}
        worry={picks[0] ?? null}
        worries={picks}
        worryOther={worryOther.trim() || undefined}
        feeling={feeling!}
        onJoin={accountMade ? undefined : () => { setStep('account'); window.scrollTo({ top: 0 }) }}
        email={email}
        needsConfirm={needsConfirm}
        childName={childName.trim()}
        ageYears={ageYears}
        nights={flow === 'felt' ? nights : null}
        words={words && words.key === `${picks[0]}:${stage.id}` ? words : null}
      />
    )
  }

  // Landing back from Google or Apple. One beat, in the words of the thing they
  // just did, rather than the quiz reappearing behind them. The screen lives in
  // its own file because walking the funnel never reaches it: see
  // components/starter/SavingPathway.tsx and /dev/starter-finishing.
  if (finishing) return <SavingPathway childName={childName} />


  // The birth month, asked on the account step (14 November 2026). Lifted out
  // of the screen so it can sit in either beat: see where it is drawn.
  const birthMonthBox = (!dob || birthdayHere) ? (
              <div style={{ marginBottom: '18px' }}>
                <label htmlFor="birth-month" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                  {childName.trim() ? `Which month was ${childName.trim()} born?` : 'Which month were they born?'} Optional
                </label>
                {/* It was always optional (nothing here can refuse to go on) but
                    nothing said so, and it is the first thing on the screen. */}
                <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-sm)', lineHeight: 1.55, margin: '0 0 10px' }}>
                  Just the month, so lessons match their school year. You can skip it.
                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <select
                    id="birth-month"
                    className="input"
                    value={dobMonth ?? ''}
                    onChange={e => { setBirthdayHere(true); setDobMonth(e.target.value ? Number(e.target.value) : null) }}
                    style={{ flex: 1, minWidth: 0, fontSize: 'var(--text-md)' }}
                  >
                    <option value="">Month</option>
                    {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
                  </select>
                  {ageYears == null && (
                    <select
                      className="input"
                      aria-label="Birth year"
                      value={dobYear ?? ''}
                      onChange={e => { setBirthdayHere(true); setDobYear(e.target.value ? Number(e.target.value) : null) }}
                      style={{ flex: 1, minWidth: 0, fontSize: 'var(--text-md)' }}
                    >
                      <option value="">Year</option>
                      {BIRTH_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  )}
                </div>
              </div>
  ) : null

  return (
    <div style={{ minHeight: '100dvh', background: '#fff', display: 'flex', flexDirection: 'column' }}>
      {/* Segmented progress at the very top, one bar per question, the way
          the best onboarding flows show real momentum rather than a vague
          creeping line (Chime, Nextdoor and the like). */}
      <div style={{ display: 'flex', gap: '4px', padding: '8px 10px 0', flexShrink: 0 }} aria-hidden="true">
        {[1, 2, 3].map(n => (
          <div key={n} style={{ flex: 1, height: '4px', borderRadius: '4px', background: 'var(--border)', overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: '4px',
              background: 'var(--terracotta)',
              // The news and the sums come after all three questions, so the bar stays full.
              width: progress >= n || step === 'news' || step === 'cost' ? '100%' : '0%',
              transition: 'width 0.35s ease',
            }} />
          </div>
        ))}
      </div>

      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '32px 24px 48px', maxWidth: '520px', margin: '0 auto', width: '100%',
      }}>
        <style>{`
          @keyframes stepIn {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes gentleFloat {
            0%, 100% { transform: translateY(0); }
            50%      { transform: translateY(-8px); }
          }
        `}</style>
        {progress > 0 && (
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12,
            marginBottom: '36px', animation: 'stepIn 0.45s ease both',
          }}>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
              letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ink-muted)',
            }}>
              {/* "Last step", not "Question 3 of 3" (27 November 2026): the save
                  screen comes after three questions, and repeating the third
                  number read as the quiz starting again. 34 parents reached a
                  plan from 24 to 27 November, 5 opened this screen, 1 saved. */}
              {step === 'account' ? 'Last step' : `Question ${progress} of 3`}
            </span>
            {/* A quiz picked up from an earlier visit may be someone else's
                child on a shared device. */}
            {resumed && step !== 'account' && <StartFreshLink onClick={startFresh} />}
          </div>
        )}
        <div key={showCard ? 'card' : step} style={{ animation: 'stepIn 0.45s ease both', visibility: holding ? 'hidden' : undefined }}>

        {/* Welcome back. A signed in parent first, wherever the quiz had got
            to, then a parent who finished here before without signing in.
            One card shape for both: two doors and a way out for whoever is
            actually holding the phone. */}
        {showCard && member && (
          <WelcomeBackCard
            line={`You are signed in, so ${member.childNames.length === 1 ? `${member.childNames[0]}'s pathway is` : 'your pathway is'} waiting in the app.`}
            primary={{ label: pathwayLabel(member.childNames), href: '/dashboard' }}
            // The way the product adds a child: the add child form on the
            // quests page, opened for them (QuestManager reads ?add_child).
            secondary={{ label: 'Check another child', href: '/dashboard/quests?add_child=' }}
            onStartFresh={startFresh}
          />
        )}
        {showCard && !member && (
          <WelcomeBackCard
            line={<>{childName.trim() ? `${childName.trim()}’s plan` : 'Your plan'} is saved{email ? <> to <span style={{ color: 'var(--ink)', fontWeight: 700 }}>{email}</span></> : ''}.</>}
            primary={{ label: childName.trim() ? `See ${childName.trim()}’s plan again` : 'See your plan again', onClick: () => { setReturning(false); setStep('result') } }}
            secondary={{ label: 'Start for another child', onClick: () => { resetChild(); setReturning(false); setStep('q1') } }}
            // No address in the link (6 November 2026): ?from=starter tells the
            // login form to fill the email from gc_starter_email, which this
            // page saved on this device, so it is still typed only once.
            signInHref={email ? '/login?from=starter' : '/login'}
            onStartFresh={startFresh}
          />
        )}

        {/* Intro — the story of what happens */}
        {step === 'intro' && !showCard && (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <img src="/digi-squad/DiGi-star-3d.png" alt="" width={72} height={72} style={{ animation: 'gentleFloat 3.5s ease-in-out infinite' }} />
            </div>
            {schoolName && (
              <p data-school-welcome style={{
                fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
                letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-soft)',
                textAlign: 'center', margin: '0 0 10px',
              }}>
                For families at {schoolName}
              </p>
            )}
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4.5vw, 2.4rem)',
              fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1,
              color: 'var(--ink)', marginBottom: '10px', textAlign: 'center',
            }}>
              Your free stage check
            </h1>
            {/* The words the posts use (funnel audit, fix 4). The four free
                days are told on the account screen, where they apply, not
                here before the parent has seen anything. */}
            <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-base)', marginBottom: '30px', lineHeight: 1.6, textAlign: 'center' }}>
              Three questions, two minutes. See your child&apos;s stage before you make an account.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
              {[
                { n: '1', title: 'Tell us about your child', sub: 'Their age and the screen battle you are facing right now' },
                { n: '2', title: 'We build their pathway', sub: 'A plan for their exact age, step by step to a confident, capable 16' },
                { n: '3', title: 'Start tonight, free', sub: 'The words to say, lessons for their age, and a plan for both of you' },
              ].map(item => (
                <div key={item.n} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-tile)', padding: '16px 18px' }}>
                  <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'var(--terracotta)', color: 'var(--ink)', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--text-xs)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>{item.n}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{item.title}</div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: '2px', lineHeight: 1.5 }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep('q1')}
              className="btn btn-gold"
              style={{ width: '100%', justifyContent: 'center', fontSize: 'var(--text-base)', padding: '17px' }}
            >
              Start, it is free
            </button>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', textAlign: 'center', marginTop: '14px', letterSpacing: '0.06em' }}>
              No commitment. Built on the research.
            </p>
            <WhatWeAreNot />
          </>
        )}

        {/* The account, at the END, framed by what it saves.
            The parent has just watched their child's pathway being built and
            read the whole of it. Now it asks for the least that can make an
            account: an email and a password, plus a first name they may skip.

            The name came OUT of this form on the reasoning that an email only
            form converts 12 to 18 points better than name and email, and that
            reasoning holds for a REQUIRED field. What it missed is that the
            name does not disappear when you stop asking: handle_new_user
            writes the part of the email before the @ into it instead, so the
            welcome greeted Justin as justin+1234. An optional box asks without
            demanding, and the greeting is written to cope with an empty one,
            so the conversion argument and the email are both satisfied. */}
        {step === 'account' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '18px' }}>
              <img src="/digi-squad/DiGi-star-3d.png" alt="" width={60} height={60} style={{ animation: 'gentleFloat 3.5s ease-in-out infinite' }} />
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 4.5vw, 2.4rem)',
              fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1,
              color: 'var(--ink)', marginBottom: '10px', textAlign: 'center',
            }}>
              {emailKept ? 'Saved. One last thing.' : 'Where shall we send it?'}
            </h1>
            <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-base)', marginBottom: '24px', lineHeight: 1.6, textAlign: 'center' }}>
              {/* The line has to tell the truth in whichever state ships. With a
                  provider switched on it is one tap, and "two boxes" is then a
                  worse promise than the one we are actually making. Found by
                  walking the screen with the flag on, which is the only way it
                  could have been found. */}
              {/* It said "two boxes" and there are three of them now, one of
                  which is optional. Rather than argue that two is the number
                  that counts because the third can be skipped, the line stops
                  counting: it names what is asked for, which stays true
                  whatever the form does next. This whole day has been about
                  screens that say things that are nearly true. */}
              {/* "Four days free", not "four days of everything" (19 November
                  2026, Justin chose it): the free days carry the starter
                  scripts and DiGi on a daily limit (lib/access.ts), which is
                  what FreeDoor and the upgrade page already say. */}
              {/* Two beats since 14 December 2026 (see emailKept above): the
                  email alone, then the password. Each line says only what its
                  own beat asks for. */}
              {emailKept ? 'Choose a password and step straight in. Your plan is kept either way.'
                : 'We’ll email you the words now and keep the rest of the plan. Free for four days, no card.'}
            </p>

            {/* Above the email, not below it. The Mobbin sweep of account
                creation is split: Strava, monday.com and Finimize put the
                providers first, Zocdoc and Swarm bury them under the form. The
                whole value of one tap is that it is the fast way, and a fast
                way printed below the slow way is decoration.

                Draws nothing at all until a provider is switched on, so this
                screen is byte for byte what merged in PR 1036 until then. */}
            {/* THE BIRTHDAY, ASKED HERE (14 November 2026). Question one is
                their age now, one tap; the month is what turns that into a
                real birthday and so a real school year (the 31 August cutoff,
                lib/learning/term.ts). Above the providers so the one tap way in
                carries it too. A select, not a box: nothing here can refuse to
                go on (scripts/check-starter-order.mjs). Shown only while the
                birthday is still missing. */}
            {/* On the second beat for everyone (22 December 2026). Above the
                providers it was the first thing on the screen: a question about
                the child before anything had been saved for the parent. A
                Google sign up is asked in setup instead. */}
            {!emailKept && (
              <ProviderButtons
                redirectTo="/starter-pack?finish=1"
                onBeforeRedirect={() => keepPendingSetup(pendingNow())}
              />
            )}

            {!emailKept ? (
              <>
                <label htmlFor="save-email" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                  Your email
                </label>
                <input
                  id="save-email"
                  className="input"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={e => { setEmail(e.target.value); if (emailError) setEmailError('') }}
                  onKeyDown={e => { if (e.key === 'Enter') keepEmail() }}
                  style={{ fontSize: 'var(--text-md)', marginBottom: emailError ? '10px' : '16px' }}
                />
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: 44, marginBottom: '14px', fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.4, cursor: 'pointer' }}>
                  <input type="checkbox" checked={tips} onChange={e => setTips(e.target.checked)} style={{ width: 22, height: 22, flexShrink: 0, accentColor: 'var(--ink)' }} />
                  <span>Send me one thing to try each week too</span>
                </label>
              </>
            ) : (
              <>
                {/* What was kept, and a way to put it right. A parent who
                    mistyped finds out here, not from an email that never
                    comes. */}
                <p data-kept-email style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '4px 10px', background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-tile)', padding: '10px 14px', margin: '0 0 16px', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.5, overflowWrap: 'anywhere' }}>
                  <span>Kept for {email.trim().toLowerCase()}</span>
                  <button type="button" onClick={() => { setEmailKept(false); setEmailError('') }} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '10px 4px', minHeight: 44, fontFamily: 'inherit', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink)', textDecoration: 'underline' }}>
                    Change
                  </button>
                </p>
                <input
                  className="input"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Create a password"
                  aria-label="Create a password, at least 8 characters"
                  autoFocus
                  value={password}
                  onChange={e => { setPassword(e.target.value); if (emailError) setEmailError('') }}
                  onKeyDown={e => { if (e.key === 'Enter') submitAccount() }}
                  style={{ fontSize: 'var(--text-md)', marginBottom: '12px' }}
                />
                {/* Optional: nothing checks it, and the button works without
                    it. Under the password now, because the password is the one
                    thing this beat needs. */}
                <input
                  className="input"
                  type="text"
                  autoComplete="given-name"
                  placeholder="Your first name"
                  aria-label="Your first name, optional"
                  maxLength={40}
                  value={name}
                  onChange={e => { setName(e.target.value); try { localStorage.setItem('gc_starter_name', e.target.value.trim()) } catch {} }}
                  style={{ fontSize: 'var(--text-md)', marginBottom: '16px' }}
                />
                {birthMonthBox}
              </>
            )}
            {emailError && (
              <p role="alert" style={{ color: 'var(--terracotta-dark)', fontSize: 'var(--text-sm)', textAlign: 'center', marginBottom: '14px', lineHeight: 1.5 }}>
                {emailError}
              </p>
            )}

            <button
              onClick={emailKept ? submitAccount : keepEmail}
              disabled={savingEmail}
              className="btn btn-gold"
              data-track={emailKept ? 'account-step-in' : 'account-keep-email'}
              style={{ width: '100%', justifyContent: 'center', fontSize: 'var(--text-base)', padding: '17px', opacity: savingEmail ? 0.7 : 1 }}
            >
              {savingEmail ? 'One moment...' : emailKept ? 'Save it and step in' : 'Email me my plan'}
            </button>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', textAlign: 'center', marginTop: '14px', letterSpacing: '0.05em', lineHeight: 1.6 }}>
              No card. You can stop the emails any time.
            </p>
            <button onClick={() => setStep('result')} style={{ marginTop: '10px', width: '100%', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', letterSpacing: '0.06em', padding: '8px 0' }}>
              ← Back
            </button>
          </>
        )}

        {/* The build beat: the wait is used to show real work happening, the
            way the best onboarding flows earn the pause instead of spinning a
            blank loader. Three steps tick in, then it moves to the result. */}
        {step === 'reassure' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
              <img src="/digi-squad/DiGi-star-3d.png" alt="" width={72} height={72} style={{ animation: 'gentleFloat 2.5s ease-in-out infinite' }} />
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 4.5vw, 2.2rem)',
              fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: '18px',
            }}>
              {childName.trim() ? `Building ${childName.trim()}’s plan.` : 'Building your child’s plan.'}
            </h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '360px', margin: '0 auto 20px' }}>
              {[
                { t: 'Finding their stage' },
                { t: 'Picking the words for tonight' },
                { t: 'Mapping each step to 16' },
              ].map((row, i) => (
                <div key={row.t} className="build-row" data-built={i < built ? 'yes' : 'no'} style={{
                  display: 'flex', alignItems: 'center', gap: '11px', textAlign: 'left',
                  background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-tile)',
                  padding: '12px 15px',
                  visibility: i < built ? 'visible' : 'hidden',
                  animation: i < built ? 'buildIn 0.5s ease' : 'none',
                }}>
                  <span style={{
                    width: 22, height: 22, borderRadius: '50%', flexShrink: 0, background: 'var(--tint-sage)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2D5016', fontSize: 'var(--text-sm)', fontWeight: 800,
                  }}>✓</span>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--ink)' }}>{row.t}</span>
                </div>
              ))}
            </div>
            {/* Honest reassurance, no invented numbers: this really is the
                thing parents raise most about growing up today. */}
            <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-sm)', lineHeight: 1.6, maxWidth: '360px', margin: '0 auto' }}>
              You are far from alone. Screens are the hardest daily battle most UK parents name, and there is a calm way through.
            </p>
            {/* THE LINES ARE THE CONTENT, NOT THE ANIMATION. Which lines show
                is decided by the timer above (built), so a phone with reduced
                motion still sees them arrive one at a time; the keyframe is
                only the slide up, and reduced motion drops just that. */}
            <style>{`
              @keyframes buildIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
              @media (prefers-reduced-motion: reduce) {
                .build-row { animation: none !important; transform: none !important; }
              }
            `}</style>
          </div>
        )}

        {/* Q1: their age, one tap (14 November 2026, see ageYears above) */}
        {step === 'q1' && !showCard && (
          <>
            {/* THE PROMISE, FOR A PARENT WHO NEVER SAW THE INTRO (24 November
                2026). Since tracking began on 19 November every visit from an
                ad landed here, on a bare question with no word of what it is
                for, and none tapped an age. Justin: "3 yes". The intro's
                promise, said once, only to the visits that skipped it. */}
            {/* Said by DiGi, the way Duo opens with one line ("Just 7 quick
                questions before we start your first lesson!"). One line of what
                this is for, now that every new visit opens here. */}
            {/* WHAT THIS IS, AND WHAT THE THREE QUESTIONS BUY (15 December 2026).
                In the thirty days to 15 December about 1,700 visits opened on
                this screen and about 470 tapped an age. The old line said how
                many questions there were and that it was free, but never what
                Guided Childhood is or what a parent holds at the end. Justin:
                "someone gets to the starter page and wonders what they are
                actually entering the info for". So the one line story comes
                first, then the three things the result screen really shows
                (the stage, the words, the plan), then the question. Kept to
                a height that leaves every age button on a phone's first
                screen. */}
            {/* TIDIED, 15 December 2026 (Justin: "clearer and more simple how it
                explains what they get", "a brief note of the problem we
                solve", "better colours and look of stage colours"). One line
                of the problem, one of what we do, then three short ticks at the
                size the result screen uses. The speech bubble box went: three
                boxes above a question was the clutter. */}
            <div data-q1-promise style={{ marginBottom: '22px' }}>
              <p style={{
                fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
                letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-soft)', margin: '0 0 10px',
              }}>
                Guided Childhood, ages 4 to 16
              </p>
              <p style={{ margin: '0 0 6px', color: 'var(--ink-soft)', fontSize: 'var(--text-base)', lineHeight: 1.45 }}>
                Screens are a daily fight, and the first phone is coming.
              </p>
              <p style={{
                margin: '0 0 16px', color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: 'clamp(1.15rem, 3.4vw, 1.4rem)', letterSpacing: '-0.02em', lineHeight: 1.25, maxWidth: '30ch',
              }}>
                {/* The one line story as of 17 December 2026 (THE-STORY.md section 1,
                    PR 2060): each step, the first phone whenever it comes, then
                    social media at 16, ten minutes at a time. It was "by sixteen,
                    ten minutes a day", which the homepage no longer says. */}
                We get your child ready for each step: their first phone, then social media at 16. Ten minutes at a time.
              </p>
              <p style={{ margin: '0 0 8px', color: 'var(--ink-soft)', fontSize: 'var(--text-sm)', fontWeight: 700 }}>
                Three questions, no sign up. You get, free:
              </p>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px' }}>
                {[
                  'Your child’s stage',
                  'The words, settings and timer for your biggest worry',
                  'A check in until it is sorted',
                ].map(line => (
                  <li key={line} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--ink)', fontSize: 'var(--text-base)', fontWeight: 600, lineHeight: 1.3 }}>
                    <span aria-hidden="true" style={{
                      width: 24, height: 24, borderRadius: '50%', background: 'var(--stage-1-bold)', color: 'var(--ink)',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 900, flexShrink: 0,
                    }}>✓</span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 4.5vw, 2.4rem)',
              fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1,
              color: 'var(--ink)', marginBottom: '14px',
            }}>
              How old is your child?
            </h1>
            {/* Optional, and above the ages so the tap that moves on comes
                last. Nothing waits on it: a parent who skips it is called
                "your child" until the save screen, which asks again. */}
            <input
              className="input"
              type="text"
              autoComplete="off"
              aria-label="Your child's first name, if you like"
              placeholder="Their first name, if you like"
              value={childName}
              onChange={e => { setChildName(e.target.value); try { localStorage.setItem('gc_starter_child_name', e.target.value.trim()) } catch {} }}
              style={{ fontSize: 'var(--text-md)', marginBottom: '16px' }}
            />
            <div role="group" aria-label="Their age" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '8px', marginBottom: '12px' }}>
              {Array.from({ length: 16 - YOUNGEST_AGE + 1 }, (_, i) => YOUNGEST_AGE + i).map(years => (
                <button
                  key={years}
                  type="button"
                  onClick={() => chooseAge(years)}
                  aria-pressed={ageYears === years}
                  style={{
                    minHeight: 52, borderRadius: 'var(--radius-tile)', cursor: 'pointer',
                    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)',
                    color: 'var(--ink)',
                    // Each age wears its stage's colour, so the five stages
                    // are on the screen before anyone has explained them.
                    background: ageYears === years ? `var(--stage-${stageOfAge(years)}-bold)` : `color-mix(in srgb, var(--stage-${stageOfAge(years)}-bold) 38%, white)`,
                    border: ageYears === years ? '2.5px solid var(--ink)' : `1.5px solid var(--stage-${stageOfAge(years)}-bold)`,
                  }}
                >
                  {years}
                </button>
              ))}
            </div>
            <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-sm)', lineHeight: 1.5, margin: '0 0 6px' }}>
              We start at {YOUNGEST_AGE}, the age the first stage is written for.
            </p>

            {/* THE STAGE IS NOT ANNOUNCED HERE ANY MORE.

                Justin, 13 August 2026, walking his own signup: "it just flashes
                stage but should be a little slower". Then, in the same message:
                "and actually it says stage here so we do not even need to flash
                up stage on previous age entry."

                Asked which he meant, he chose to drop it. He is right, and the
                reason is that a card which appeared and animated for under a
                second was doing the WORST version of both jobs. It was too fast
                to read, so it never actually told a parent what the stage was,
                and it spent the reveal anyway, so by the time the result screen
                named the stage properly it was old news.

                A stage is worth one moment, not two, and the moment it is worth
                is the one where there is room to say what it means. That screen
                already exists and already says it. So the birthday screen goes
                back to being a birthday screen, and the reveal lands once, on
                the screen built for it. */}

            {/* SIBLINGS, SAID PROPERLY. This was a grey line at the bottom that
                read as small print, so a parent with three children could not
                tell whether this product was for one of them. */}
            <div style={{
              display: 'flex', alignItems: 'flex-start', gap: '11px',
              background: 'var(--cream)', border: '1.5px solid var(--border)',
              borderRadius: 'var(--radius-tile)', padding: '13px 15px', marginTop: '16px',
            }}>
              <p style={{ margin: 0, fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--ink)' }}>More than one child?</strong> Start with whoever is on your mind today. You can add their brothers and sisters as soon as you are in, each with their own stage.
              </p>
            </div>
          </>
        )}

        {/* Q2 — Challenge (multi select, most pressing first) */}
        {step === 'q2' && !showCard && (
          <>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 4.5vw, 2.4rem)',
              fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1,
              color: 'var(--ink)', marginBottom: '10px',
            }}>
              What would you like help with?
            </h1>
            {/* Justin, 16 November 2026: not off putting, and clear that we
                bring the solutions. The question used to ask what the family
                was dealing with, which a parent answers with a list of what is
                going wrong. It now asks what they would like help with, and
                says what each tick brings before they tick anything. */}
            <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-base)', marginBottom: '20px', lineHeight: 1.55 }}>
              Pick one or more. You can change it later.
            </p>

            {/* ── THE ONE QUESTION, ASKED HERE ──────────────────────────────
                The same grid the setup wizard draws, from the same list, in
                the same hand. It used to be a second, older copy of this
                question with six options and emoji, which is what Justin was
                looking at on 9 September 2026 when he asked why the nine had
                not arrived. There is one copy now: answer it here, and setup
                shows it back rather than asking again. */}
            <WorryPicker selected={picks} onToggle={toggleChallenge} primary={picks[0] ?? null} other={worryOther} onOther={setWorryOther} initial={6} />

            {/* What the marker on the first tile means, in words, once. */}
            {picks.length > 1 && (
              <p style={{
                marginTop: '14px', fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)', color: 'var(--ink-muted)',
                lineHeight: 1.6, letterSpacing: '0.02em',
              }}>
                {/* Their words, not our label. A parent who has just typed
                    their worry and watched the tile take it should not read a
                    sentence underneath calling it "Something else" again. */}
                We open on {picks[0] === CATCH_ALL_ID && worryOther.trim() ? worryOther.trim() : worryLabel(picks[0])} first. Untick it to start somewhere else.
              </p>
            )}

            {/* The other half of the promise, and the same words setup used to
                say at this point: this list is not a one time form. Moments,
                DiGi and Right now all raise a new worry the day it happens, so
                nothing here has to be right first time. */}
            <p style={{ marginTop: picks.length > 1 ? '10px' : '14px', color: 'var(--ink-muted)', fontSize: 'var(--text-sm)', lineHeight: 1.55 }}>
              {/* Justin, 16 November 2026: this is only the start. Both halves
                  are real: the age prompts (lib/push/flashpoint-heads-up.ts,
                  the age up cron) raise the next ones, and DiGi, Moments and
                  Right now write any new worry as a concern the day it comes
                  up. */}
              This is just the start. As your child grows we bring up the next ones for their age, like the first phone or group chats, and anything you mention to DiGi is added and tracked too.
            </p>

            {/* The sage "you are choosing where to start" note stood here
                until 9 September 2026. Its two jobs, that ticking one is not
                choosing against the rest and that the list stays open, are
                both said under the grid now, in the same words setup uses, so
                a third card saying it a third way was one more thing to read
                on a screen that should take fifteen seconds. */}

            {/* 19 December 2026: this button sat about 1,400px down a 660px
                phone screen, under the grid, three paragraphs and a card. In
                the week of 13 December 298 parents reached this question and 6
                reached the next one. It now stays in view at the foot of the
                screen from the first tick, and rests in its old place once the
                parent scrolls that far. */}
            <div style={{
              // Only once something is ticked: before that the bar and its
              // "not sure" line would cover a third of the grid on a phone.
              position: picks.length ? 'sticky' : 'static', bottom: 0, zIndex: 5,
              margin: '14px -8px 0', padding: '10px 8px calc(12px + env(safe-area-inset-bottom))',
              background: picks.length ? 'linear-gradient(to bottom, transparent, var(--white) 18px)' : 'none',
            }}>
            <button
              onClick={() => { if (picks.length > 0) { tappedOnQ2(); setStep(afterWorries) } }}
              disabled={picks.length === 0}
              style={{
                width: '100%',
                padding: '16px 22px', borderRadius: 'var(--radius-btn)', border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                background: picks.length ? 'var(--terracotta)' : 'var(--border)',
                color: picks.length ? 'var(--ink)' : 'var(--ink-muted)',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                cursor: picks.length ? 'pointer' : 'not-allowed',
                boxShadow: picks.length ? '0 5px 0 var(--terracotta-dark)' : 'none',
                transition: 'background 0.16s, box-shadow 0.16s',
              }}
            >
              {picks.length === 0 ? (
                'Tick what is going on'
              ) : (
                <>
                  <span>Next</span>
                  {picks.length > 1 && (
                    <span style={{
                      minWidth: '22px', height: '22px', padding: '0 7px', borderRadius: 'var(--radius-pill)',
                      background: 'rgba(26,26,46,0.16)', color: 'var(--ink)',
                      fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {picks.length}
                    </span>
                  )}
                  <span aria-hidden style={{ fontSize: 'var(--text-md)' }}>→</span>
                </>
              )}
            </button>
            {/* Not sure is a real answer (16 November 2026). We start on the
                one most families pick, and the journey asks again. */}
            {picks.length === 0 && (
              <button
                type="button"
                onClick={() => { tappedOnQ2(); setPicks(['wont_put_down']); setStep(afterWorries) }}
                style={{ marginTop: '10px', width: '100%', minHeight: 44, background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: 3 }}
              >
                Not sure yet? We will start on the most common one
              </button>
            )}
            </div>
            <button onClick={() => setStep('q1')} style={{ marginTop: '12px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', letterSpacing: '0.06em', padding: '8px 0', textAlign: 'left' }}>
              ← Back
            </button>
          </>
        )}

        {/* Q3, the feeling question, and the second email screen were both
            deleted on 10 September 2026. Neither had been reachable for
            some time: the worry tiles go straight to the time question,
            and the account step at the front made a later email ask
            redundant. Justin, asked directly, chose to take them out
            rather than leave two screens in the file that nobody could
            ever see. The feeling VALUE stays, defaulted to unsure, because
            the reveal copy reads it and the lead row carries it. */}
        {/* Q4 — Time commitment */}

        {/* ── THE FELT COST FLOW: QUESTION THREE, THE NEWS, THE SUMS ──────────
            Opal's order in our words (plans/2026-12-19-opal-onboarding-plan.md):
            one number the parent knows, a beat, what it adds up to, and the
            good news straight after so nobody is left holding the sum. Every
            figure is their own answer multiplied out, and the working is on
            the screen. */}
        {step === 'nights' && !showCard && (
          <>
            {carried && picks[0] && (
              <p data-carried style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0 10px', margin: '0 0 14px', fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.5 }}>
                <span>You picked: <strong>{worryLabel(picks[0])}</strong>. One more question, then your plan.</span>
                <button type="button" onClick={() => setStep('q2')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '10px 0', minHeight: 44, font: 'inherit', fontWeight: 700, color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Change this</button>
              </p>
            )}
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 4.5vw, 2.4rem)',
              fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1,
              color: 'var(--ink)', marginBottom: '10px',
            }}>
              How many nights a week does a screen end in an argument?
            </h1>
            <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-base)', marginBottom: '24px', lineHeight: 1.55 }}>
              A rough guess for a normal week is fine.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map(n => {
                const on = nights === n
                return (
                  <button
                    key={n}
                    onClick={() => chooseNights(n)}
                    aria-label={n === 1 ? '1 night a week' : `${n} nights a week`}
                    style={{
                      minHeight: 64, borderRadius: 'var(--radius-btn)', cursor: 'pointer',
                      background: on ? 'var(--terracotta)' : 'var(--white)',
                      border: `2px solid ${on ? 'var(--terracotta-dark)' : 'var(--ink)'}`,
                      boxShadow: `0 5px 0 ${on ? 'var(--terracotta-dark)' : 'var(--ink)'}`,
                      fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)',
                    }}
                  >
                    {n}
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              onClick={() => chooseNights(null)}
              style={{ marginTop: '18px', width: '100%', minHeight: 44, background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Not sure
            </button>
            <button onClick={() => setStep('q2')} style={{ marginTop: '12px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', letterSpacing: '0.06em', padding: '8px 0', textAlign: 'left' }}>
              ← Back
            </button>
          </>
        )}

        {step === 'news' && (
          <div style={{ textAlign: 'center' }}>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem, 6vw, 2.6rem)',
              fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.12,
              color: 'var(--ink)', margin: '0 auto 36px', maxWidth: '14em',
            }}>
              Some hard news, and some good news.
            </h1>
            <button onClick={() => setStep('cost')} style={feltButton}>
              Go on
            </button>
          </div>
        )}

        {step === 'cost' && nights != null && (() => {
          const sums = argumentSums(nights, ageYears)
          const who = childName.trim() || 'your child'
          return (
            <>
              <div style={feltEyebrow}>The hard news</div>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(3.2rem, 15vw, 4.6rem)', letterSpacing: '-0.03em', lineHeight: 1, color: 'var(--ink)', margin: '0 0 8px' }}>
                {sums.perYear.toLocaleString('en-GB')}
              </p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.3, color: 'var(--ink)', margin: '0 0 10px' }}>
                About {sums.perYear.toLocaleString('en-GB')} screen arguments a year.
              </h1>
              <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-base)', lineHeight: 1.55, margin: 0 }}>
                {sums.toSixteen != null
                  ? `If nothing changes, that is about ${sums.toSixteen.toLocaleString('en-GB')} before ${who} is 16.`
                  : 'That is most of the evenings you have together.'}
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', lineHeight: 1.6, letterSpacing: '0.02em', margin: '10px 0 0' }}>
                Your answer, multiplied out: {nights} {nights === 1 ? 'night' : 'nights'} a week, 52 weeks a year{sums.toSixteen != null ? `, ${sums.yearsLeft} years to go` : ''}.
              </p>

              {/* THE ONLY OUTSIDE FACT ON THIS SCREEN. Justin asked for a line
                  on what a year of arguing costs the child, the parent and the
                  family. The sources were opened on 19 December 2026 and none
                  of them carries it: nothing measures a yearly count, almost
                  nothing is about screens, and all of it is correlation. What
                  does stand is that this is common: Livingstone, Blum-Ross,
                  Pavlick and Olafsson (2018), Parenting for a Digital Future,
                  Survey Report 1, LSE, 2,032 UK parents of children 0 to 17. */}
              <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-sm)', lineHeight: 1.55, margin: '14px 0 0' }}>
                You are far from alone. In an LSE survey of 2,032 UK parents, screen time was one of the three biggest causes of conflict with a child.
              </p>

              <div style={{ background: 'var(--butter-lt)', border: '2px solid var(--ink)', borderRadius: 'var(--radius-card)', boxShadow: '0 5px 0 var(--ink)', padding: '18px 18px 20px', marginTop: '28px' }}>
                <div style={{ ...feltEyebrow, marginBottom: 8 }}>The good news</div>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', lineHeight: 1.4, color: 'var(--ink)', margin: '0 0 8px' }}>
                  It is nearly always the same argument, so one plan can end it.
                </p>
                <p style={{ color: 'var(--ink)', fontSize: 'var(--text-base)', lineHeight: 1.55, margin: 0 }}>
                  You get the words for tonight, and a plan you and {who} work on together, ten minutes at a time. Each day you tap how it went, so you can see it change.
                </p>
              </div>

              {/* In view from the start, for the reason question two's button
                  is: a button under the fold is a button nobody presses. */}
              <div style={{ position: 'sticky', bottom: 0, zIndex: 5, margin: '14px -8px 0', padding: '10px 8px calc(12px + env(safe-area-inset-bottom))', background: 'linear-gradient(to bottom, transparent, var(--white) 18px)' }}>
                <button onClick={() => setStep('reassure')} style={feltButton}>
                  Build {childName.trim() ? `${childName.trim()}’s` : 'my'} plan
                </button>
              </div>
            </>
          )
        })()}

        {step === 'q4' && !showCard && (
          <>
            {carried && picks[0] && (
              <p data-carried style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0 10px', margin: '0 0 14px', fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.5 }}>
                <span>You picked: <strong>{worryLabel(picks[0])}</strong>. One more question, then your plan.</span>
                <button type="button" onClick={() => setStep('q2')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '10px 0', minHeight: 44, font: 'inherit', fontWeight: 700, color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Change this</button>
              </p>
            )}
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 4.5vw, 2.4rem)',
              fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1,
              color: 'var(--ink)', marginBottom: '10px',
            }}>
              How much time can you give this each day?
            </h1>
            <p style={{ color: 'var(--ink)', fontSize: 'var(--text-base)', marginBottom: '32px', lineHeight: 1.55 }}>
              You can change it any time.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {TIME_COMMITMENT_OPTIONS.map(opt => {
                const on = timeCommitment === opt.value
                // ── TEN MINUTES IS THE RECOMMENDATION, AND IT SAYS SO ────────
                //
                // Justin, 13 August 2026: "this page should highlight the 10
                // minutes as recommended."
                //
                // The three read as equals with a faint tint on the middle one,
                // and "the pace most families use" is doing the persuading in
                // grey uppercase underneath, which is where a reader's eye goes
                // last. A parent picking blind here picks 5, and 5 minutes is
                // not enough day to build a habit on.
                //
                // Ten is also the number the whole product already promises:
                // the promise is ten minutes at a time and TASK_MINUTES
                // budgets the road to ten. So this is not a nudge invented for
                // the screen, it is the page finally agreeing with everything
                // else.
                const recommended = opt.value === '10min'
                return (
                  <button
                    key={opt.value}
                    onClick={() => selectTimeCommitment(opt.value)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '14px', width: '100%',
                      padding: '15px 16px',
                      background: recommended && !on ? 'var(--stage-1)' : '#fff',
                      border: `${recommended ? 2 : 1.5}px solid ${on || recommended ? 'var(--terracotta)' : 'var(--border)'}`,
                      borderRadius: 'var(--radius-btn)', cursor: 'pointer', textAlign: 'left',
                      boxShadow: on
                        ? '0 8px 22px rgba(220,88,50,0.18)'
                        : recommended ? '0 5px 0 var(--terracotta-dark)' : '0 1px 2px rgba(26,26,46,0.05)',
                      transition: 'border-color 0.15s, box-shadow 0.15s',
                    }}
                  >
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', letterSpacing: '-0.01em' }}>
                          {opt.label}
                        </span>
                        {recommended && (
                          <span style={{
                            fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
                            letterSpacing: '0.1em', textTransform: 'uppercase',
                            color: 'var(--ink)', background: 'var(--gold)',
                            borderRadius: 'var(--radius-pill)', padding: '3px 9px',
                          }}>
                            Recommended
                          </span>
                        )}
                      </span>
                      <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', marginTop: '2px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        {opt.sub}
                      </span>
                    </span>
                    <span style={{ color: on ? 'var(--terracotta)' : 'var(--ink-light)', fontSize: 'var(--text-xl)', flexShrink: 0, lineHeight: 1, fontWeight: 300 }}>›</span>
                  </button>
                )
              })}
            </div>
            <button onClick={() => setStep('q2')} style={{ marginTop: '24px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', letterSpacing: '0.06em', padding: '8px 0', textAlign: 'left' }}>
              ← Back
            </button>
          </>
        )}
        </div>
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────
   Result screen. The wow page. Five beats, in order:
   1. Reassure and name it (dark Sound familiar card + stage card)
   2. Your first week with us (day strip on a dotted path, DiGi walks it)
   3. What you get (feature flash cards)
   4. The pathway simulation (five stages, DiGi walks as you scroll)
   5. Save CTA (dark card, the one primary CTA)
   Spec: /plans/starter-result-wow-spec.md
──────────────────────────────────────────────────────────────── */

// ── THE WELCOME BACK CARD (21 October 2026) ─────────────────────────────────
//
// One shape for a signed in parent and for a parent who finished here before:
// DiGi, Welcome back, one line, the main door, the other door, and the quiet
// way out for whoever is actually holding the phone. Calm and short, the Good
// Inside reassurance screen rather than a dashboard: big text, nothing else.

type Door = { label: string; href?: string; onClick?: () => void }

function WelcomeBackCard({ line, primary, secondary, signInHref, onStartFresh }: {
  line: ReactNode
  primary: Door
  secondary: Door
  signInHref?: string
  onStartFresh: () => void
}) {
  const main: CSSProperties = { width: '100%', justifyContent: 'center', fontSize: 'var(--text-base)', padding: '17px' }
  const other: CSSProperties = {
    display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', marginTop: '14px',
    padding: '15px 20px', borderRadius: 'var(--radius-btn)', border: 'var(--edge)', background: 'var(--white)',
    boxShadow: '0 5px 0 var(--ink)', color: 'var(--ink)', textDecoration: 'none', cursor: 'pointer',
    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
  }
  const door = (d: Door, style: CSSProperties, className?: string) => d.href
    ? <Link href={d.href} className={className} style={style}>{d.label}</Link>
    : <button type="button" onClick={d.onClick} className={className} style={style}>{d.label}</button>
  return (
    <div data-welcome-back style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '18px' }}>
        <img src="/digi-squad/DiGi-star-3d.png" alt="" width={72} height={72} style={{ animation: 'gentleFloat 3.5s ease-in-out infinite' }} />
      </div>
      <h1 style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 4.5vw, 2.3rem)',
        fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1,
        color: 'var(--ink)', marginBottom: '10px',
      }}>
        Welcome back
      </h1>
      <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-base)', marginBottom: '28px', lineHeight: 1.6 }}>
        {line}
      </p>
      {door(primary, main, 'btn btn-gold')}
      {door(secondary, other)}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px 22px', marginTop: '22px' }}>
        {signInHref && (
          <Link href={signInHref} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-soft)', letterSpacing: '0.06em', padding: '8px 0', textDecoration: 'underline', textUnderlineOffset: 3 }}>
            Sign in to my account
          </Link>
        )}
        <StartFreshLink onClick={onStartFresh} />
      </div>
    </div>
  )
}

function StartFreshLink({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} data-start-fresh style={{
      background: 'none', border: 'none', cursor: 'pointer', padding: '8px 0',
      fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-soft)',
      letterSpacing: '0.06em', textDecoration: 'underline', textUnderlineOffset: 3, whiteSpace: 'nowrap',
    }}>
      Not you? Start fresh
    </button>
  )
}

/** The main door's words: the child by name when there is one, both when two. */
function pathwayLabel(names: string[]): string {
  if (names.length === 1) return `Go to ${names[0]}'s pathway`
  if (names.length === 2) return `Go to ${names[0]} and ${names[1]}'s pathways`
  if (names.length > 2) return "Go to your children's pathways"
  return 'Open my app'
}
