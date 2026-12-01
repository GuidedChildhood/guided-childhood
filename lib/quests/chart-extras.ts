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
export type StarterJob = { title: string; emoji: string; band: JobBand; blocks_screens: boolean; schedule: 'weekdays' | 'daily'; schedule_days?: number[] }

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
]

// ── The month's decoration ───────────────────────────────────────────────
//
// "The happy news design needs to be there for each week, so if in December
// some happy news type decoration." Three drawn motifs a month, flanking the
// week line on the sheet. Drawn in components/quests/ChartDecor.tsx.
export type DecorMotif = 'snowflake' | 'tree' | 'bauble' | 'heart' | 'flower' | 'drop' | 'sun' | 'lolly' | 'leaf' | 'pencil' | 'pumpkin' | 'sparkle' | 'star'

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
  const thursday = new Date(`${week}T12:00:00Z`)
  if (Number.isNaN(thursday.getTime())) return MONTH_DECOR[0]
  thursday.setUTCDate(thursday.getUTCDate() + 3)
  return MONTH_DECOR[thursday.getUTCMonth()]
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
