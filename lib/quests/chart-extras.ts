// The friendly parts of the star chart that are not jobs (Justin, 1 December
// 2026): the starter set, the month's Happy News decoration, and the Planet
// Friend's weekly bubble.

import { STAGE_OUTCOMES } from '@/lib/content/stage-outcomes'
import { STAGE_CHARACTERS } from '@/lib/content/stage-characters'
import { AGE_BAND_TO_STAGE, type StageKey } from '@/lib/quests/game-picks'
import type { JobBand } from '@/lib/quests/job-time'

// ── Start with the basics ────────────────────────────────────────────────
//
// "Have the basic common jobs added as default." Offered in one tap on an
// empty chart rather than added silently, because the after school ones hold
// the screen timer and a parent should choose that, not discover it.
export type StarterJob = { title: string; emoji: string; band?: JobBand; blocks_screens: boolean; schedule: 'weekdays' | 'daily' | 'weekend'; schedule_days?: number[] }

export const STARTER_JOBS: StarterJob[] = [
  { title: 'Shoes, coat and bag away', emoji: '👟', band: 'after_school', blocks_screens: true, schedule: 'weekdays' },
  { title: 'Reading record', emoji: '📖', band: 'after_school', blocks_screens: true, schedule: 'weekdays' },
  { title: 'Check homework', emoji: '✅', band: 'after_school', blocks_screens: true, schedule: 'weekdays' },
  { title: 'Bedroom tidy', emoji: '🛏️', band: 'evening', blocks_screens: false, schedule: 'daily' },
  // Justin, 1 December 2026: teeth are twice a day for every child, and laying
  // and clearing the table belong to every child from four up, which is every
  // child here. So the starter set carries them rather than leaving a parent
  // to think of them.
  { title: 'Brush teeth, morning', emoji: '🦷', band: 'morning', blocks_screens: false, schedule: 'daily' },
  { title: 'Lay the table', emoji: '🍽️', band: 'evening', blocks_screens: false, schedule: 'daily' },
  { title: 'Help clear the table after dinner', emoji: '🧽', band: 'evening', blocks_screens: false, schedule: 'daily' },
  { title: 'Dirty clothes in the wash basket', emoji: '🧺', band: 'evening', blocks_screens: false, schedule: 'daily' },
  // The night before a school day: Sunday to Thursday.
  { title: 'Uniform ready for tomorrow', emoji: '👕', band: 'evening', blocks_screens: false, schedule: 'daily', schedule_days: [0, 1, 2, 3, 4] },
  { title: 'Brush teeth, night', emoji: '🦷', band: 'evening', blocks_screens: false, schedule: 'daily' },
  // The weekend pair: out of the house, and play that is not a screen.
  { title: 'An hour outside', emoji: '🌳', blocks_screens: false, schedule: 'weekend' },
  { title: 'Play time, no screens', emoji: '🧩', blocks_screens: false, schedule: 'weekend' },
]

// ── The month's decoration ───────────────────────────────────────────────
//
// "The happy news design needs to be there for each week, so if in December
// some happy news type decoration." Three drawn motifs a month, flanking the
// week line on the sheet. Drawn in components/quests/ChartDecor.tsx.
export type DecorMotif = 'holly' | 'cane' | 'gift' | 'stocking' | 'snowman' | 'bell' | 'snowflake' | 'tree' | 'bauble' | 'heart' | 'flower' | 'drop' | 'sun' | 'lolly' | 'leaf' | 'pencil' | 'pumpkin' | 'sparkle' | 'star'

const MONTH_DECOR: DecorMotif[][] = [
  ['snowflake', 'star', 'snowflake'],   // January
  ['heart', 'star', 'heart'],           // February
  ['flower', 'drop', 'flower'],         // March
  ['drop', 'flower', 'sun'],            // April
  ['flower', 'sun', 'flower'],          // May
  ['sun', 'star', 'sun'],               // June
  ['sun', 'lolly', 'sun'],              // July
  ['lolly', 'sun', 'lolly'],            // August
  ['leaf', 'pencil', 'leaf'],           // September
  ['leaf', 'pumpkin', 'leaf'],          // October
  ['sparkle', 'leaf', 'sparkle'],       // November
  ['snowflake', 'tree', 'bauble'],      // December
]

/**
 * The motifs for a chart week (a Monday, YYYY-MM-DD). The month is the one
 * most of the week falls in, read off its Thursday: the week beginning Monday
 * 30 November is six days of December, and Justin, looking at that sheet,
 * asked "where is the December Christmas theme".
 */
export function decorForWeek(week: string): DecorMotif[] {
  return MONTH_DECOR[chartMonth(week)]
}

// ── The month's theme ────────────────────────────────────────────────────
//
// "Make sure themes for each month with happy news type decoration on print
// out and app" (Justin, 1 December 2026). Every month has its own name, its
// three motifs and its own run of title colours, all from the Happy News
// crayon set, so January's sheet is frosty, October's is pumpkin and ink and
// December's is Christmas. The colours are named here and turned into tokens
// where they are drawn, so this file stays free of the palette.
export type ThemeColour = 'coral' | 'sky' | 'butterDark' | 'green' | 'ink'
export type MonthTheme = { name: string; motifs: DecorMotif[]; title: ThemeColour[]; /** More of the month's drawings, for the corners of the sheet. */ extras: DecorMotif[] }

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const MONTH_TITLE: ThemeColour[][] = [
  ['sky', 'ink', 'sky', 'green'],            // January: frost
  ['coral', 'ink', 'coral', 'butterDark'],   // February: hearts
  ['green', 'butterDark', 'sky'],            // March: first flowers
  ['sky', 'green', 'butterDark', 'coral'],   // April: showers
  ['butterDark', 'green', 'coral'],          // May: blossom
  ['butterDark', 'coral', 'sky'],            // June: sunshine
  ['coral', 'butterDark', 'sky'],            // July: ice lollies
  ['sky', 'coral', 'butterDark'],            // August: holidays
  ['butterDark', 'green', 'ink'],            // September: back to school
  ['coral', 'ink', 'butterDark'],            // October: pumpkins
  ['butterDark', 'coral', 'ink'],            // November: sparklers
  ['coral', 'green', 'butterDark'],          // December: Christmas
]

// The corners. December has six drawings of its own; every other month
// dresses its corners in its three motifs and the Happy News standbys.
const MONTH_EXTRAS: Partial<Record<number, DecorMotif[]>> = {
  11: ['holly', 'gift', 'cane', 'snowman', 'stocking', 'bell'],
}
const STANDBYS: DecorMotif[] = ['star', 'heart', 'sparkle']

/** The theme for a chart week, by the month most of the week falls in. */
export function themeForWeek(week: string): MonthTheme {
  const m = chartMonth(week)
  return { name: MONTH_NAMES[m], motifs: MONTH_DECOR[m], title: MONTH_TITLE[m], extras: MONTH_EXTRAS[m] ?? [...new Set([...MONTH_DECOR[m], ...STANDBYS])] }
}

/** The month a chart week belongs to, January 0, read off its Thursday. */
export function chartMonth(week: string): number {
  const thursday = new Date(`${week}T12:00:00Z`)
  if (Number.isNaN(thursday.getTime())) return 0
  thursday.setUTCDate(thursday.getUTCDate() + 3)
  return thursday.getUTCMonth()
}

// ── The countdown ────────────────────────────────────────────────────────
//
// "If in December a countdown to Christmas, only days to go? Halloween month
// etc." (Justin, 1 December 2026). One small row under the day pills: how many
// sleeps are left on each day of this week, so the number is right whichever
// morning a child looks at the fridge. Add a day to this list and its month
// gets a countdown. The child's own birthday joins them when we hold a date of
// birth (migration 083): only its month and day are read, and whichever day
// comes soonest is the one the sheet counts down to.
const COUNTDOWNS: { month: number; day: number; label: string; motif: DecorMotif }[] = [
  { month: 9, day: 31, label: 'Sleeps to Halloween', motif: 'pumpkin' },
  { month: 11, day: 25, label: 'Sleeps to Christmas', motif: 'tree' },
]

/** Container widths the countdown row takes on the sheet. */
export const COUNTDOWN_ROOM = 5

export type ChartCountdown = { label: string; motif: DecorMotif; days: (number | null)[] }

/**
 * Sleeps left on each day of a chart week, Monday first: 0 on the day itself,
 * null once it has passed. Nothing unless the day falls within the month
 * before it, so a sheet only counts down to something a child can feel coming.
 */
export function countdownForWeek(week: string, dateOfBirth?: string | null): ChartCountdown | null {
  const monday = Date.parse(`${week}T12:00:00Z`)
  if (Number.isNaN(monday)) return null
  const born = /^\d{4}-(\d{2})-(\d{2})/.exec(dateOfBirth ?? '')
  const all = born
    ? [...COUNTDOWNS, { month: Number(born[1]) - 1, day: Number(born[2]), label: 'Sleeps to your birthday', motif: 'star' as DecorMotif }]
    : COUNTDOWNS
  let best: ChartCountdown | null = null
  let soonest = Infinity
  for (const c of all) {
    // The next time the day comes round, seen from this Monday.
    const year = new Date(monday).getUTCFullYear()
    let target = Date.UTC(year, c.month, c.day, 12)
    if (target < monday) target = Date.UTC(year + 1, c.month, c.day, 12)
    const days = Array.from({ length: 7 }, (_, i) => {
      const sleeps = Math.round((target - (monday + i * 86_400_000)) / 86_400_000)
      return sleeps >= 0 && sleeps <= 31 ? sleeps : null
    })
    const first = days.find(d => d !== null)
    if (first !== undefined && first !== null && first < soonest) { soonest = first; best = { label: c.label, motif: c.motif, days } }
  }
  return best
}

// ── The Planet Friend's bubble ───────────────────────────────────────────
//
// "Bubble text that encourages good online behaviour based on age." Never
// written for the chart: each line is an "I can..." outcome from a lesson at
// the child's own stage, quoted word for word from lib/content/stage-outcomes
// (which a guard holds to the lessons themselves), said by that stage's
// Planet Friend. A new one each week, in turn.
const STAGE_ID: Record<StageKey, 1 | 2 | 3 | 4 | 5> = { foundation: 1, builder: 2, explorer: 3, shaper: 4, independent: 5 }

export type ChartTip = { friend: string; img: string; line: string; lesson: string }

export function chartTip(ageBand: string | null | undefined, week: string): ChartTip {
  const stage = STAGE_ID[AGE_BAND_TO_STAGE[ageBand ?? ''] ?? 'builder']
  const friend = STAGE_CHARACTERS.find(c => c.stageId === stage) ?? STAGE_CHARACTERS[1]
  const lines = STAGE_OUTCOMES[stage]
  // Weeks since a fixed Monday, so every sheet printed for a week agrees.
  const n = Math.floor((Date.parse(`${week}T12:00:00Z`) - Date.parse('2026-01-05T12:00:00Z')) / (7 * 86_400_000))
  const pick = lines[((n % lines.length) + lines.length) % lines.length]
  return { friend: friend.name, img: friend.img, line: pick.outcome, lesson: pick.title }
}
