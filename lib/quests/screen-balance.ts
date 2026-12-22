import { holidayAdjustedMinutes, type Region } from '@/lib/learning/holidays'
// The DiGi screen time balance insight for the parent. A calm, evidence led
// read on how this child's screen time sits for their age, and what a healthy
// balance looks like around it. Never an allow or deny, never a hard limit:
// DiGi always returns a calibrated pathway. The guidance leans on where the
// science has settled, that the number matters less than what screens
// displace (sleep, movement, real play) and the time of day they land.
//
// The star economy already builds the balance in: stars come from real world
// quests and buy screen time, so a child earning well is a child in balance.
// This card names that, gives an age appropriate steer, and nudges gently on
// pacing and on winding down before bed.

export type BalanceTone = 'good' | 'pace' | 'evening'

type BandGuide = { label: string; dailyMins: number; line: string }

// Soft daily steers for recreational screen time. They are OUR steers, set at
// or under the published figures, and the copy says "our guide" for that reason.
//
// What the published guidance gives, each line read at the body's own pages on
// 21 December 2026:
//   - WHO, physical activity, sedentary behaviour and sleep for children under
//     5 (2019, current): screen time not recommended before 2; ages 2 to 4,
//     sedentary screen time "no more than 1 hour; less is better". A cap.
//   - Department for Education and DHSC, Best Start in Life (England, 26 March
//     2026): under 2s avoid screens except shared activities; 2 to 5, "Try to
//     keep it to 1 hour a day. Less if possible." The parent page is worded as
//     a try, the press release and the expert report as "no more than".
//   - Canadian 24-Hour Movement Guidelines, ages 5 to 17 (2016, current): "No
//     more than 2 hours per day of recreational screen time". A cap, and one
//     flat figure for the whole band.
//   - WHO, ages 5 to 17 (2020): limit recreational screen time, with
//     "insufficient evidence to set a precise threshold". No figure.
//   - American Academy of Pediatrics, "Digital Ecosystems, Children, and
//     Adolescents" (Pediatrics, 20 January 2026): replaces the 2016 statements
//     (1 hour for ages 2 to 5, consistent limits from 6) and gives no daily
//     figure. Read on AAP's own news page and parent explainer; the statement
//     text itself sits behind a wall we could not open.
//
// No longer cited: the RCPCH 2019 guide (no single limit). RCPCH archived it
// in 2026 and "does not currently formally endorse resources on screen time".
// Australia's 5 to 17 guideline also says 2 hours, but we could not confirm at
// the source that it is current, so it stays off the panel.
//
// WHAT THAT MEANS FOR THE NUMBERS BELOW. Be plain about it:
//   - 60 for ages 4 and 5 is the WHO and UK hour.
//   - 120 for 13 and up is Canada's figure.
//   - 60 at 6 and 7, 75 and 90 are ours. No body steps the figure up by age
//     between 5 and 17, so those steps are a product judgement that sits under
//     the one published figure. They are defensible as "at or under", never as
//     "what the guidance says for an eight year old".
//   - The holiday uplift takes 120 to 150, past every published figure. That
//     was decided knowingly on 31 July 2026 and is why no copy may claim the
//     guide always sits under the guidance.
// The UK has promised screen use advice for ages 5 to 18 "in the New Year"
// (DfE, 17 December 2026). Re-read this block when it lands.
const BAND: Record<string, BandGuide> = {
  '4-7': { label: '4 to 7', dailyMins: 60, line: 'Around an hour of screen a day sits comfortably at this age, with plenty of real play around it.' },
  '8-10': { label: '8 to 10', dailyMins: 75, line: 'Up to an hour or so a day works well here, best balanced with movement, making and time outside.' },
  '11-13': { label: '11 to 13', dailyMins: 90, line: 'Around an hour and a half a day is our guide here, with sleep, activity and real friendships still coming first.' },
  '13-15': { label: '13 to 15', dailyMins: 120, line: 'The focus now shifts from the clock to the balance: what the screen adds, and what it might be crowding out.' },
  '16+': { label: '16 plus', dailyMins: 120, line: 'This is the age to hand more of the balance to them, with you as the steady guide rather than the timer.' },
}

// The published guidance the age guides sit beside, surfaced so the app can
// show its working rather than assert a bare number. Every note uses the
// body's own term and its own strength of wording (a cap reads as a cap).
// Only guidance that is current goes here: see the block above BAND for what
// was dropped on 21 December 2026 and why. Two rows share a body, so anything
// that renders the list keys on body and year together.
export const SCREEN_GUIDE_SOURCES = [
  { body: 'World Health Organization', year: 2019, note: 'Under 5s. Not recommended before 2, then no more than 1 hour of sedentary screen time, less is better' },
  { body: 'Department for Education and DHSC', year: 2026, note: 'England, ages 2 to 5. Try to keep it to 1 hour a day, less if possible' },
  { body: 'Canadian 24-Hour Movement Guidelines', year: 2016, note: 'Ages 5 to 17. No more than 2 hours a day of recreational screen time' },
  { body: 'World Health Organization', year: 2020, note: 'Ages 5 to 17. Limit recreational screen time, with no figure set' },
  { body: 'American Academy of Pediatrics', year: 2026, note: 'No daily figure. Its 2026 statement replaced the 2016 hour limits' },
] as const

// Where a day's recreational screen sits against the age guide. The balance
// graphs colour the bars from this, and DiGi reads the same call when deciding
// whether to gently prompt: 'under' and 'healthy' need no nudge, 'over' and
// 'well_over' are the ones DiGi acts on, always as a calibrated pathway and
// never as a block.
export type ScreenStatus = 'under' | 'healthy' | 'over' | 'well_over'

// The status of any daily figure against any daily guide, so the whole week
// and each single device type read on the same four step scale.
export function statusForGuide(guide: number, dailyMins: number): ScreenStatus {
  if (guide <= 0) return 'healthy'
  if (dailyMins < guide * 0.5) return 'under'
  if (dailyMins <= guide) return 'healthy'
  if (dailyMins <= guide * 1.5) return 'over'
  return 'well_over'
}

export function screenStatusForAge(ageBand: string | null, dailyMins: number): ScreenStatus {
  return statusForGuide(recommendedDailyMinutes(ageBand), dailyMins)
}

// A healthy split of the daily guide across the four device types, shifting
// with age: younger leans to watching together and making things, with barely
// any phone; older hands more of the day to social and gaming as the skills to
// handle them are built. Calibrated steers, never hard caps, and the parts sum
// to the age daily guide so the types and the whole tell one story. Keyed to
// the same activity buckets the balance report groups devices into (a phone is
// social, a TV is watching, a console is gaming, an iPad leans watching).
export type BalanceBucketKey = 'gaming' | 'watching' | 'social' | 'learning'
// For the youngest bands social and phone is deliberately zero, not a small
// slice. We do not want the report handing a four year old a "recommended 3m a
// day" of phone: at these ages any phone or social use is worth a parent's eye,
// so the freed share goes to making and learning, the thing we do want to grow.
const BUCKET_SHARE: Record<string, Record<BalanceBucketKey, number>> = {
  '4-7':   { watching: 0.45, learning: 0.40, gaming: 0.15, social: 0.00 },
  '8-10':  { watching: 0.35, learning: 0.40, gaming: 0.25, social: 0.00 },
  '11-13': { watching: 0.30, learning: 0.25, gaming: 0.25, social: 0.20 },
  '13-15': { watching: 0.25, learning: 0.20, gaming: 0.25, social: 0.30 },
  '16+':   { watching: 0.25, learning: 0.20, gaming: 0.20, social: 0.35 },
}

// Which buckets we want kept in check (screen that tends to displace real play)
// and which we want to see grow (making and learning). The family wall treats
// them differently: an empty builder is an invitation to do more, never a green
// pass, and a keeper over its guide, or any phone at an age where the guide is
// zero, is the thing that flags.
export type BucketKind = 'keep' | 'build'
export const BUCKET_KIND: Record<BalanceBucketKey, BucketKind> = {
  social: 'keep', watching: 'keep', gaming: 'keep', learning: 'build',
}

// The status of one bucket on the family wall. Builders and keepers read on
// different scales. 'grow' invites a builder upward. 'flag' is the loud one: a
// keeper well over its guide, or, for the young ages, any phone and social use
// at all, since the guide there is zero by design.
export type BucketStatus = 'grow' | 'good' | 'watch' | 'flag'

export function bucketBalanceStatus(kind: BucketKind, guideDaily: number, actualDaily: number): BucketStatus {
  if (kind === 'build') {
    return actualDaily >= Math.max(1, guideDaily) ? 'good' : 'grow'
  }
  if (guideDaily <= 0) return actualDaily > 0 ? 'flag' : 'good'
  if (actualDaily <= guideDaily) return 'good'
  if (actualDaily <= guideDaily * 1.5) return 'watch'
  return 'flag'
}

// The recommended daily minutes for each device type at this age. Reads as the
// per type version of recommendedDailyMinutes.
export function bucketDailyGuide(ageBand: string | null): Record<BalanceBucketKey, number> {
  const daily = recommendedDailyMinutes(ageBand)
  const share = (ageBand && BUCKET_SHARE[ageBand]) || BUCKET_SHARE['8-10']
  return {
    gaming: Math.round(daily * share.gaming),
    watching: Math.round(daily * share.watching),
    social: Math.round(daily * share.social),
    learning: Math.round(daily * share.learning),
  }
}

function guideFor(ageBand: string | null): BandGuide {
  return (ageBand && BAND[ageBand]) || BAND['8-10']
}

// The one source of truth for the age banded daily guide, so the timer, the
// child's screen and the parent's card all read the same number. A soft
// steer, never a hard cap.
/**
 * The healthy daily guide for this child, relaxed if it is the school holidays.
 *
 * Holiday awareness is the DEFAULT rather than something each caller opts into,
 * and that is the important half. Sixteen places read this to answer "what is
 * healthy today", and an opt in would have left every one of them quietly
 * holding a term time number through six weeks of summer until somebody
 * remembered to go back. Same reasoning the star bank used when the weekly reset
 * landed: change the meaning where it is computed, and every read site is right
 * without being touched.
 *
 * `on` exists so a report about a past week is judged by the calendar that week
 * actually had, not by today's.
 *
 * Region defaults to the UK, which is where the families are today. A US family
 * gets UK windows until their region is set, and the summer overlap means that
 * is mostly right and never harmful: the failure mode is a slightly generous
 * number for a few days, not a wrong one.
 */
export function recommendedDailyMinutes(
  ageBand: string | null,
  opts: { on?: Date; region?: Region } = {},
): number {
  return holidayAdjustedMinutes(guideFor(ageBand).dailyMins, opts.on ?? new Date(), opts.region ?? 'uk')
}

// ── THE BASE, AND WHY IT SITS BELOW THE GUIDE ───────────────────────────────
//
// Justin, 9 September 2026: "we need to calculate with the star system in mind
// so we can boost the amount built into our quest system, so we suggest an
// amount lower than recorded, as when we improve balance habits in the platform
// we allow more scope."
//
// The guide above is a ceiling, and a ceiling handed over at the start of the
// day is just a limit with extra steps. So the day opens on a BASE, two thirds
// of the guide, which is theirs without doing anything, and the last third
// arrives with the jobs, the reading and the time outside. The guide stays the
// most we ever steer to, so the product never suggests more screen than the
// evidence behind BAND supports.
//
// TWO THIRDS, and not a rounder fraction, because the remaining third has to be
// a real day's work and not a token. On the live product the average job is
// worth 1.8 stars and a star buys five minutes, so the gap for an eight year
// old is 25 minutes, about three jobs. Big enough to mean something by bedtime,
// small enough that a quiet Tuesday is not a punishment.
//
// It is also the honest end of the range. The 2026 Ofcom passive metering panel
// puts eight to fourteens at three hours thirty six minutes a day of phone,
// tablet and computer. Our guide is already far below that and the base is
// lower still, which is the point: we are not describing what happens, we are
// naming what to aim at.
export const BASE_SHARE = 2 / 3

/**
 * The minutes a child starts the day with, before a single star.
 *
 * Rounded to the nearest five so it reads as a decision rather than as the
 * output of a formula, and so the number on the fridge matches the number in
 * the app.
 */
export function baseDailyMinutes(
  ageBand: string | null,
  opts: { on?: Date; region?: Region } = {},
): number {
  return Math.round((recommendedDailyMinutes(ageBand, opts) * BASE_SHARE) / 5) * 5
}

export type DayAllowance = {
  /** Theirs at the start of the day, unearned. */
  base: number
  /** What the day's stars have added, never past the guide. */
  earned: number
  /** What they can actually use today. */
  allowed: number
  /** The ceiling the guide sets, for the bar to draw against. */
  guide: number
  /** True once the day has been earned all the way up. */
  atGuide: boolean
}

/**
 * Today's minutes, as base plus what the day has added, capped at the guide.
 *
 * The cap is the load bearing part and it is deliberately not negotiable here:
 * a strong week can make a child rich in stars, and without this the product
 * would cheerfully recommend four hours because they tidied their room a lot.
 * Stars beyond the guide are not lost, they stay in the bank for the things
 * the bank is for.
 */
export function dayAllowance(
  ageBand: string | null,
  earnedMins: number,
  opts: { on?: Date; region?: Region } = {},
): DayAllowance {
  const guide = recommendedDailyMinutes(ageBand, opts)
  const base = baseDailyMinutes(ageBand, opts)
  const earned = Math.max(0, Math.min(earnedMins, guide - base))
  return { base, earned, allowed: base + earned, guide, atGuide: base + earned >= guide }
}

/** The term time number, for copy that needs to say what normally applies. */
export function termTimeDailyMinutes(ageBand: string | null): number {
  return guideFor(ageBand).dailyMins
}

/**
 * The term time base, for the same reason: copy that has to name a number.
 *
 * Marketing and the fridge sheet want a figure that does not move under the
 * reader, so they take this rather than baseDailyMinutes, which relaxes through
 * the holidays. The rounding lives here and not at the call site so the number
 * on a printed sheet is the number in the app.
 */
export function termTimeBaseMinutes(ageBand: string | null): number {
  return Math.round((termTimeDailyMinutes(ageBand) * BASE_SHARE) / 5) * 5
}

export function bandLabelFor(ageBand: string | null): string {
  return guideFor(ageBand).label
}

export type BalanceInsight = {
  headline: string
  body: string
  tone: BalanceTone
  // The age guide, surfaced so the card can draw the balance as a slim bar:
  // the recommended screen slice against the rest of a child's waking day
  // (real play, people, sleep). A rough shape, never a hard split.
  guideMins: number
  bandLabel: string
}

// A child's waking day, in minutes, used only to size the balance bar so the
// screen slice reads as one part of a full day, not the whole of it. Rough by
// design: the point is the shape, not a precise clock.
export const WAKING_DAY_MINS = 13 * 60

// The week, as two plain tallies: screen minutes used, and minutes earned by
// real jobs and play. No score.
//
// This used to return a 0 to 100 "balance" figure: 100 inside the guide, less
// the further over, softened by a 0.4 cushion for minutes that were earned.
// Justin, 15 November 2026, chose two plain tallies instead. The figure was
// ours alone. No guideline body gives a screen to real world ratio (WHO 2020
// declined even a screen threshold for ages 5 to 17), the review most often
// quoted for one calls the idea that green time buffers screen time
// "preliminary" (Oswald et al 2020), and THE-STORY rules out composite scores
// because a parent asking where a number came from deserves an answer.
//
// The tone is still read, and is deliberately simple: inside our guide, or
// past it. Earning never moves it, because nothing we can cite says it should.
// The guide itself is our own steer set under the published guidance, which
// is why the lines below say "our guide" and never "healthy".
export type WeekBalance = {
  screenMins: number
  earnedMins: number
  guideMins: number
  tone: 'healthy' | 'watch' | 'quiet'
  line: string
}

export function weekBalance(opts: { screenMins: number; earnedMins: number; ageBands: (string | null)[] }): WeekBalance {
  const bands = opts.ageBands.length ? opts.ageBands : [null]
  const guideMins = bands.reduce((s, b) => s + recommendedDailyMinutes(b) * 7, 0)
  const screenMins = Math.max(0, Math.round(opts.screenMins))
  const earnedMins = Math.max(0, Math.round(opts.earnedMins))

  const tone: WeekBalance['tone'] =
    screenMins === 0 && earnedMins === 0 ? 'quiet'
    : guideMins <= 0 || screenMins <= guideMins ? 'healthy'
    : 'watch'

  const line =
    tone === 'quiet' ? 'A quiet week on the numbers, which is completely fine. They fill in again as the quests start flowing.'
    : tone === 'healthy' ? 'Screen time sat inside our guide for your children this week. What matters more than the clock is what the week had room for: sleep, moving about and time together.'
    : 'Screen ran a little ahead of our guide this week. No alarm, just worth a glance, since what screens crowd out matters more than the clock itself.'

  return { screenMins, earnedMins, guideMins, tone, line }
}

// One expert grounded line for the week, chosen by the family's own week so it
// always reads as guidance meant for them. Attributed and dash free, in the
// spirit of the wellbeing experts the platform stands on. This is how the
// science gets relayed into the Friday update, week by week.
export type ExpertTip = { expert: string; tip: string }

export function expertWeekTip(signal: {
  balanceTone: WeekBalance['tone']
  activeDays: number
  questsApproved: number
  momentsDone: number
}): ExpertTip {
  if (signal.balanceTone === 'watch') {
    return { expert: 'Sue Atkins', tip: 'When screen time creeps up, the calm boundary said once beats the long negotiation. Set the offline win first, so screen goes back to being the reward it is meant to be.' }
  }
  if (signal.balanceTone === 'quiet' || signal.questsApproved === 0) {
    return { expert: 'Our research team', tip: 'A quiet week is not a failure, it is just a week. Connection comes before any chart, so start next week with one small thing you do together, not one more thing to tick.' }
  }
  if (signal.activeDays >= 5) {
    return { expert: 'Emotion coaching', tip: 'Showing up most days is the whole game. Name out loud what your child did well, because a child who feels seen for the effort keeps choosing it.' }
  }
  if (signal.momentsDone >= 2) {
    return { expert: 'Our research team', tip: 'You handled the hard moments with warmth this week, which is the real work. The repair matters more than getting it perfect in the moment.' }
  }
  return { expert: 'Our research team', tip: 'Two things are true this week: the routine is working, and it is allowed to be imperfect. Keep the warmth first and the rest follows.' }
}

export function screenBalanceInsight(opts: {
  childName: string
  ageBand: string | null
  minutesReady: number
  weekStars: number
  timerRunning: boolean
  hour: number | null
}): BalanceInsight {
  const { childName, ageBand, minutesReady, weekStars, timerRunning, hour } = opts
  const g = guideFor(ageBand)
  // The age guide reads mid sentence after "For age X," so it starts lower case.
  const line = g.line.charAt(0).toLowerCase() + g.line.slice(1)

  // The effort line: earning from real quests is the balance working, so name
  // it warmly when it is happening.
  const effort = weekStars > 0
    ? `${childName} earned ${weekStars} star${weekStars === 1 ? '' : 's'} from real quests this week, which is the balance doing its job. `
    : ''

  // Evening wind down takes priority once it is late, since time of day is one
  // of the clearest signals in the evidence.
  if (hour != null && hour >= 19) {
    return {
      tone: 'evening',
      headline: `Winding down time`,
      body: `${effort}It is getting late now, so here is my one thought for tonight. Screens settle a child best when they stop about an hour before bed, so I would bank ${childName}'s minutes for tomorrow. They will sleep the better for it.`,
      guideMins: g.dailyMins,
      bandLabel: g.label,
    }
  }

  // Pacing: lots banked is a good thing, not a bad one, but worth spreading so
  // it stays a treat rather than one long sitting. Framed as enjoyment, never
  // as a telling off.
  if (minutesReady > g.dailyMins * 2) {
    return {
      tone: 'pace',
      headline: `Plenty banked for ${childName}`,
      body: `${effort}${childName} has ${minutesReady} minutes saved up now, which is lovely to see. If it were me, I would spread it across the days rather than one long sitting, so it stays a treat. For age ${g.label}, ${line}`,
      guideMins: g.dailyMins,
      bandLabel: g.label,
    }
  }

  const nowLine = timerRunning ? `${childName} is enjoying some now, which is exactly what it is for. ` : ''
  return {
    tone: 'good',
    headline: `A healthy balance for ${childName}`,
    body: `${effort}${nowLine}For age ${g.label}, ${line} From where I am sitting you have the mix about right, screens as one part of a full day. Keep doing what you are doing.`,
    guideMins: g.dailyMins,
    bandLabel: g.label,
  }
}
