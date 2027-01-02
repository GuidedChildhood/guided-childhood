'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { isFounderRate, rateWords } from '@/lib/paywall/rate'

// The trial's voice on Home, in its three honest registers.
//
// Justin, 8 August: four days free with the limits as before, "but a count
// down then", and the best techniques to land the founder rate at the end.
// The techniques used here are the honest ones, because the dishonest ones
// (fake scarcity, guilt copy, hidden endings) are exactly what this product
// exists to argue against:
//
//   1. THE COUNTDOWN IS REAL. Days while days are the truthful unit, then
//      hours and minutes IN WORDS inside the last day. It counts to the
//      actual trial_ends_at, never to midnight theatre, and it is never
//      punctuated like a clock (see timeLeftWords below for why that matters).
//   2. THE EVIDENCE IS THEIRS. The strongest close is what their own four
//      days already built: jobs ticked, the streak. Numbers from their real
//      week, never invented, shown only when they are not zero.
//   3. THE SCARCITY IS TRUE. The founder rate genuinely stops at 50 families,
//      enforced in the Stripe checkout, and the upgrade page shows the live
//      seats count. This banner may say capped at 50; only the page with the
//      real count says how many are left.
//   4. THE ENDING IS SAID PLAINLY. Nothing is deleted and the copy says so,
//      but it no longer says the daily habit stays free, because it does not.
//      Migration 187 closed the free tier and the middleware locks the whole
//      dashboard on day five. Promising a soft landing the product does not
//      give is worse than the news it was trying to soften.
//
// ── AND IT SPEAKS TO THE PATH THEY TOOK ─────────────────────────────────────
//
// Justin, 14 August 2026: the founder rate is claimed at sign up, with a card,
// and the no card path holds no place. So this banner cannot go on offering
// founder places to somebody who declined one four days ago. planChoice is why
// it knows.

// HOW LONG IS LEFT, IN WORDS.
//
// Justin, 16 September 2026, with a photo of this banner reading "Free days
// end in 22:27": "the English is not right here if we are giving a time".
//
// He is right, and it is worse than clumsy. 22:27 in mono with a colon is the
// shape of a CLOCK, so a parent reads it as twenty seven minutes past ten at
// night and works out they have until bedtime. They actually had most of a
// day. The one number on this card that decides whether somebody pays is the
// one that can be read as its own opposite.
//
// A duration is never punctuated like a time of day. It gets its units said
// out loud, which is also how anybody would say it in the kitchen.
//
// Minutes are dropped above three hours on purpose: at twenty two hours the
// twenty seven minutes are noise, and a number that precise about something
// this far off reads as pressure rather than information.
export function timeLeftWords(msLeft: number): string {
  if (msLeft <= 0) return 'less than a minute'
  const totalMinutes = Math.floor(msLeft / 60_000)
  if (totalMinutes < 1) return 'less than a minute'
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  if (h === 0) return `${m} ${m === 1 ? 'minute' : 'minutes'}`
  const hours = `${h} ${h === 1 ? 'hour' : 'hours'}`
  if (h >= 3 || m === 0) return hours
  return `${hours} and ${m} ${m === 1 ? 'minute' : 'minutes'}`
}

export default function TrialCountdown({
  trialEndsAt,
  ended,
  trialDays,
  planChoice = null,
  tier = null,
  jobsTicked = 0,
  streakCount = 0,
  keepsLine = null,
  firstDaysLine = null,
}: {
  /** ISO timestamp of the trial's real end. Null only when ended is true. */
  trialEndsAt: string | null
  /** The after state: trial over, no subscription. */
  ended: boolean
  /** TRIAL_DAYS from lib/access, so this copy can never disagree with the gate. */
  trialDays: number
  /**
   * Which of the two paths they took at sign up: 'founder', 'free', or null
   * while the choice is still owed. It decides whether the founder rate is
   * mentioned at all, because on the no card path there is no place to hold.
   */
  planChoice?: string | null
  /** profiles.subscription_tier, so a standard card trial is not told it is on the founder rate. */
  tier?: string | null
  /** Their own numbers, for the honest close. Zero hides the line. */
  jobsTicked?: number
  streakCount?: number
  /**
   * What this family has made, from lib/paywall/what-you-keep keepsLine: set
   * only after the first check in or first script, and never on the founder
   * path. This is the ask repeating at the moment THE-STORY section 9 names.
   */
  keepsLine?: string | null
  /** Day one against now in the parent's own words, on either path (lib/working/first-days.ts). */
  firstDaysLine?: string | null
}) {
  // Ticks once a minute inside the last day. null means more than a day out,
  // so the banner speaks in days and nothing re-renders on a clock.
  const [msLeft, setMsLeft] = useState<number | null>(null)

  useEffect(() => {
    if (ended || !trialEndsAt) return
    const target = new Date(trialEndsAt).getTime()
    const read = () => {
      const left = target - Date.now()
      setMsLeft(left <= 86_400_000 ? Math.max(0, left) : null)
    }
    read()
    const id = setInterval(read, 60_000)
    return () => clearInterval(id)
  }, [ended, trialEndsAt])

  // A card is on file and a place is held, so this banner is a reassurance
  // rather than an offer. Nothing here asks them to buy something they have
  // already bought, and nothing offers a founder place to the parent who
  // declined one at sign up.
  const isFounderPath = planChoice === 'founder'
  // A card trial on the standard tier (the founder door once the 50 are gone)
  // is still a card trial, but it is not £7.99. The webhook writes the door
  // as plan_choice and the price as subscription_tier; the copy reads both.
  const rateShort = rateWords(tier)
  const rate = isFounderRate(tier) ? `${rateShort}, held for life` : rateShort

  const evidence = jobsTicked > 0 || streakCount > 1
    ? [
        jobsTicked > 0 ? `${jobsTicked} ${jobsTicked === 1 ? 'job' : 'jobs'} ticked` : null,
        streakCount > 1 ? `a ${streakCount} day streak` : null,
      ].filter(Boolean).join(' and ')
    : null

  // Their own record, in one line, above the price. Never on the founder
  // path, where there is nothing left to ask for.
  // A reading, not an ask, so it shows to a founder with a card on file too.
  const firstDays = (color: string) => firstDaysLine ? (
    <p style={{ fontSize: 'var(--text-base)', color, fontWeight: 700, lineHeight: 1.5, margin: '6px 0 0' }}>
      {firstDaysLine}
    </p>
  ) : null
  const keeps = (color: string, margin = '6px 0 0') => keepsLine && !isFounderPath ? (
    <p style={{ fontSize: 'var(--text-base)', color, fontWeight: 700, lineHeight: 1.5, margin }}>
      {keepsLine}
    </p>
  ) : null

  if (ended) {
    return (
      <div style={{ background: 'var(--deep-teal)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '16px 18px', marginBottom: '18px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--white)', marginBottom: '4px' }}>
          {/* Justin, 8 August 2026: "should it be has?"
              No, and the reason his ear snagged is worth keeping. The subject
              is "days", which is plural, so "have" is the correct agreement
              and "has" would be wrong. What is actually off is the verb: a
              stretch of time does not finish, it ends. People finish things.
              So "have finished" reads stilted, and a stilted sentence is the
              kind you reread wondering if it is broken. "Are over" is plain,
              it is what anybody would say out loud, and it matches "Full
              access ends in" on the card this one replaces. */}
          Your {trialDays} free days are over
        </div>
        {firstDays('var(--white)')}
        {keeps('#fff', '6px 0 8px')}
        <p style={{ fontSize: 'var(--text-base)', color: 'rgba(255,255,255,0.8)', lineHeight: 1.55, margin: '0 0 12px' }}>
          {evidence
            ? `Your family has built ${evidence} since you joined. `
            : ''}
          Nothing is deleted. Everything your family has done is saved and comes straight back the moment you join{isFounderPath ? `, at your rate of ${rate}` : ': £12.99 a month or £99 a year'}.
        </p>
        <Link href="/dashboard/upgrade" style={{ display: 'inline-flex', background: 'var(--terracotta)', color: 'var(--ink)', borderRadius: 'var(--radius-tile)', padding: '10px 18px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', boxShadow: '0 3px 0 var(--terracotta-dark)' }}>
          {isFounderPath ? 'See the founder rate' : 'See the plans'}
        </Link>
      </div>
    )
  }

  // Inside the last day: how long is left, in words, refreshed once a minute.
  if (msLeft !== null) {
    const left = timeLeftWords(msLeft)
    return (
      <div style={{ background: 'var(--terracotta-lt)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '14px 18px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
            {/* "Your", because it is this family's trial and not a shop
                wide sale, and the whole phrase in the display face: the mono
                numerals were half of what made it look like a clock. */}
            ⏳ Your free days end in {left}
          </span>
          {!isFounderPath && (
            <Link href="/dashboard/upgrade" style={{ flexShrink: 0, background: 'var(--terracotta)', color: 'var(--ink)', borderRadius: 'var(--radius-tile)', padding: '9px 15px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', boxShadow: '0 3px 0 var(--terracotta-dark)' }}>
              Keep it all
            </Link>
          )}
        </div>
        {firstDays('var(--ink)')}
        {keeps('var(--ink)')}
        <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '6px 0 0' }}>
          {evidence ? `${evidence[0].toUpperCase()}${evidence.slice(1)} so far. ` : ''}
          {isFounderPath
            ? `After today your membership at ${rateShort} starts and everything opens up: unlimited DiGi and every script. Nothing to do, and cancelling before then still costs nothing.`
            : 'After today the app waits until you join. £12.99 a month or £99 a year, and everything you have done is saved.'}
        </p>
      </div>
    )
  }

  // Days out: calm, warm, and counting.
  const daysLeft = trialEndsAt
    ? Math.max(1, Math.ceil((new Date(trialEndsAt).getTime() - Date.now()) / 86_400_000))
    : trialDays
  return (
    <div style={{ background: 'var(--terracotta-lt)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '14px 18px', marginBottom: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
          ✨ Free {daysLeft === 1 ? 'day' : 'days'} · {daysLeft} left
        </span>
        {/* A REAL BUTTON, NOT A MONO TEXT LINK, and Justin found this by
            trying to buy his own product: "I signed up again but there is no
            clear way to sign up and pay."
            The route existed. It was "See membership" set in the mono label
            face at the smallest size in the system, sitting where an eyebrow
            usually goes, which is the styling this app uses for captions a
            parent is meant to skim past. So the one control on Home that takes
            money was drawn to be ignored, and it worked.
            The last day branch above already uses a proper chunky button. This
            is the same offer four days earlier, and there is no argument for
            making it harder to accept while somebody is still keen. */}
        {!isFounderPath && (
          <Link href="/dashboard/upgrade" style={{ flexShrink: 0, background: 'var(--terracotta)', color: 'var(--ink)', borderRadius: 'var(--radius-tile)', padding: '9px 15px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', boxShadow: '0 3px 0 var(--terracotta-dark)' }}>
            See the plans
          </Link>
        )}
      </div>
      {firstDays('var(--ink)')}
        {keeps('var(--ink)')}
      {/* The price and the cap belong here rather than only at the end. A
          parent deciding on day one cannot decide on nothing, and the founder
          rate is the one offer in the product with a real deadline attached to
          it: fifty families, enforced in checkout, gone for ever after that. */}
      <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '6px 0 0' }}>
        {isFounderPath
          ? `Your place is held. DiGi has a daily limit and a starter set of scripts for these ${trialDays} days, then ${rateShort} starts and everything opens up. Cancel any time before and pay nothing.`
          : `DiGi has a daily limit and a starter set of scripts for these ${trialDays} days. When they end the app waits until you join, at £12.99 a month or £99 a year.`}
      </p>
    </div>
  )
}
