// The After school list (Justin, 30 November 2026).
//
// "add individual bits for homework so per child a bit different like maths
// TTRS so we can detail for them to tick off each day... print out for fridge
// so before they watch TV... it releases then the use of watching TV or being
// on their gadgets. It needs to be super simple to use."
//
// NOTHING NEW UNDERNEATH. Every job added on the page is an ordinary
// family_quests row: weekdays, band after_school, blocks_screens on unless the
// parent turns it off. The screen gate that already exists
// (app/api/quests/time/start, 'chores first') then holds the timer until each
// one is approved today, so the list is wired into the real economy rather
// than sitting beside it. This file holds only what the page, the print and the
// photo route need to agree on: the chips, which jobs count as the list, the
// week's dates, and how a read of the photo is matched back to real jobs.

import { COUNTDOWN_ROOM } from '@/lib/quests/chart-extras'

export type ListChip = { title: string; emoji: string }

/** Homework first, because that is the half that differs child to child. */
export const HOMEWORK_CHIPS: ListChip[] = [
  // The plain one first. "Homework before TV" is the commonest rule in the
  // house and it used to need typing.
  { title: 'Homework', emoji: '📚' },
  { title: 'Reading record', emoji: '📖' },
  { title: 'Times Tables Rock Stars', emoji: '🎸' },
  { title: 'Spelling', emoji: '🔤' },
  { title: 'Phonics', emoji: '🗣️' },
  { title: 'Handwriting', emoji: '✍️' },
  { title: 'Check Google Classroom', emoji: '💻' },
  { title: 'Check homework', emoji: '✅' },
]

/** The first thing in the door, and the jobs that keep a house running. */
export const HOME_CHIPS: ListChip[] = [
  { title: 'Shoes, coat and bag away', emoji: '👟' },
  { title: 'Water bottle by the sink', emoji: '💧' },
  { title: 'Bedroom tidy', emoji: '🛏️' },
  { title: 'Help a brother or sister', emoji: '💛' },
]

/** One star each: the list is a habit, not a pay rise. A parent can change it on Manage jobs. */
export const LIST_JOB_STARS = 1

/** The emoji a chip carries, or a plain star for anything typed. */
export function emojiForTitle(title: string): string {
  const key = norm(title)
  return [...HOMEWORK_CHIPS, ...HOME_CHIPS].find(c => norm(c.title) === key)?.emoji ?? '⭐'
}

export type ListQuest = {
  id: string
  title: string
  emoji?: string | null
  child_id: string | null
  band?: string | null
  blocks_screens?: boolean | null
  /** A bonus job: an extra, in the pink band at the foot of the chart (migration 423). */
  is_bonus?: boolean | null
  schedule?: string | null
  created_at?: string | null
  /** The parent's own order (migration 417). Unset falls back to date added. */
  sort_order?: number | null
}

/**
 * The order jobs are listed in everywhere: the parent's own order first, then
 * the date added. One comparison, so the chart in the app, the A4 sheet, the
 * photo reader and the child's app can never disagree about which row is which.
 */
export function byChartOrder(a: Pick<ListQuest, 'sort_order' | 'created_at'>, b: Pick<ListQuest, 'sort_order' | 'created_at'>): number {
  const d = (a.sort_order ?? 1e9) - (b.sort_order ?? 1e9)
  return d !== 0 ? d : String(a.created_at ?? '').localeCompare(String(b.created_at ?? ''))
}

/**
 * Which of a family's live jobs make up one child's After school list.
 *
 * Anything placed in the after school band, plus anything already marked as
 * before screens, because a parent who flagged "Homework before screens" on
 * Manage jobs last month has already started this list and should find it here
 * rather than add it twice. One off jobs are left out: the list is the shape of
 * every school day, and a one off is a Tuesday.
 */
export function listFor<T extends ListQuest>(quests: T[], childId: string): T[] {
  return quests
    .filter(q => q.child_id === childId || q.child_id === null)
    .filter(q => q.schedule !== 'once')
    .filter(q => chartSlot(q) === 'after')
    .sort(byChartOrder)
}

/** Is this title already on the child's list? Case and spacing never double a job. */
export function onList(quests: ListQuest[], childId: string, title: string): boolean {
  const key = norm(title)
  return listFor(quests, childId).some(q => norm(q.title) === key)
}

export function norm(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
}

// ── The week on the fridge ───────────────────────────────────────────────

export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const
/** The whole chart week, Monday first, as the photo reader names the days. */
export const WEEK_DAYS = [...WEEKDAYS, 'Saturday', 'Sunday'] as const

/** All seven dates of the star week beginning `monday`, Monday first. */
export function weekDates(monday: string): string[] {
  return [0, 1, 2, 3, 4, 5, 6].map(i => {
    const d = new Date(`${monday}T12:00:00Z`)
    d.setUTCDate(d.getUTCDate() + i)
    return d.toISOString().slice(0, 10)
  })
}

/** The five school day dates of the week beginning `monday` (YYYY-MM-DD). */
export function weekdayDates(monday: string): string[] {
  return [0, 1, 2, 3, 4].map(i => {
    const d = new Date(`${monday}T12:00:00Z`)
    d.setUTCDate(d.getUTCDate() + i)
    return d.toISOString().slice(0, 10)
  })
}

// ── Reading the photo back into ticks ────────────────────────────────────

/** What the vision call is allowed to return, and nothing else. */
export type ChartRead = {
  readable: boolean
  rows: { row: number; title: string; days: boolean[] }[]
}

export type ProposedTick = { quest_id: string; title: string; date: string; day: string }

/**
 * Turn the model's read into ticks we could save, against the real list.
 *
 * Matched by the printed title first, then by row number, because the list can
 * change between printing on Sunday and the photo on Thursday and a moved row
 * must never tick the wrong job. Only days up to today count (a filled box for
 * Friday on a Wednesday is a child getting ahead of themselves, not a done
 * job), and anything already approved is left out so confirming twice changes
 * nothing.
 */
export function proposeTicks(
  read: ChartRead,
  list: { id: string; title: string }[],
  weekDates: string[],
  today: string,
  alreadyApproved: Set<string>,
): ProposedTick[] {
  if (!read.readable) return []
  const out: ProposedTick[] = []
  const used = new Set<string>()
  for (const r of read.rows) {
    const byTitle = list.find(j => !used.has(j.id) && norm(j.title) === norm(r.title))
    const byRow = !byTitle && Number.isInteger(r.row) ? list[r.row - 1] : undefined
    const job = byTitle ?? (byRow && !used.has(byRow.id) ? byRow : undefined)
    if (!job) continue
    used.add(job.id)
    r.days.slice(0, weekDates.length).forEach((filled, i) => {
      const date = weekDates[i]
      if (!filled || !date || date > today) return
      if (alreadyApproved.has(`${job.id}|${date}`)) return
      out.push({ quest_id: job.id, title: job.title, date, day: WEEK_DAYS[i] ?? '' })
    })
  }
  return out
}

/**
 * Defensive parse of the model's JSON. Anything off shape reads as unreadable.
 *
 * Two sheets can be in the photo. The weekly chart gives seven days a row.
 * The day sheet (children.chart_style 'day') has one circle a job, so its
 * rows carry `done`, and a done job is a tick for today and no other day:
 * `todayIndex` is Monday 0. Either way what comes out is the same shape, so
 * proposeTicks and the parent's confirm never know which paper it was.
 */
export function parseChartRead(raw: string, todayIndex = -1): ChartRead {
  try {
    const match = raw.match(/\{[\s\S]*\}/)
    if (!match) return { readable: false, rows: [] }
    const j = JSON.parse(match[0]) as { readable?: unknown; rows?: unknown; layout?: unknown }
    if (j.readable !== true || !Array.isArray(j.rows)) return { readable: false, rows: [] }
    const day = j.layout === 'day'
    if (day && (todayIndex < 0 || todayIndex > 6)) return { readable: false, rows: [] }
    const rows = j.rows.slice(0, 20).flatMap(r => {
      const o = r as { row?: unknown; title?: unknown; days?: unknown; done?: unknown }
      if (!day && !Array.isArray(o.days)) return []
      return [{
        row: Number(o.row),
        title: String(o.title ?? '').slice(0, 120),
        days: day ? [0, 1, 2, 3, 4, 5, 6].map(i => i === todayIndex && o.done === true) : (o.days as unknown[]).slice(0, 7).map(d => d === true),
      }]
    })
    return { readable: true, rows }
  } catch {
    return { readable: false, rows: [] }
  }
}

// ── The one chart (round 2, Justin, 30 November 2026 evening) ─────────────
//
// "This all needs to be one beautiful chart... all job just starting with
// after school section." Every recurring job the child has, on one A4 sheet:
// the After school list first, because that is the part screens wait on, then
// everything else, then a bonus row. Monday first, each column a day.

export const CHART_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

/** Which of Monday to Sunday a job is due on, by the same rule as questDueToday. */
export function chartDays(schedule: string | null | undefined, scheduleDays?: number[] | null): boolean[] {
  return CHART_DAYS.map((_, i) => {
    const js = (i + 1) % 7 // Monday first here, Sunday 0 in Date
    if (scheduleDays && scheduleDays.length > 0) return scheduleDays.includes(js)
    if (schedule === 'weekdays') return i < 5
    if (schedule === 'weekend') return i >= 5
    return true
  })
}

export type ChartRow = { id: string; title: string; emoji?: string | null; days: boolean[] }
export type ChartSlot = 'morning' | 'after' | 'evening' | 'other' | 'bonus'
export type ChartSection = { key: ChartSlot; title: string; rows: ChartRow[] }

/**
 * The row that stands in the bonus band while a child has no bonus job of
 * their own. It is not a job, so it cannot be ticked or read off a photo.
 */
export const BONUS_PLACEHOLDER_ID = 'bonus'

/** The sections holding real jobs only: what the apps list, tick and reorder. */
export function jobSections(sections: ChartSection[]): ChartSection[] {
  return sections
    .map(s => ({ ...s, rows: s.rows.filter(r => r.id !== BONUS_PLACEHOLDER_ID) }))
    .filter(s => s.rows.length > 0)
}

type ChartQuest = ListQuest & { schedule_days?: number[] | null }

/**
 * The most rows one A4 holds. Twelve read best, but Justin's own children
 * reached 13 and 14 the day the starter set grew (1 December 2026: "raise the
 * chart to 14 rows"), and a chart that drops a child's last jobs on paper is
 * worse than one with smaller stars.
 */
export const CHART_MAX_ROWS = 14

/**
 * The sections, in the order a day runs (Justin, 1 December 2026: "should be
 * time order, noting after school, evening"). The title is what prints.
 */
export const CHART_SLOTS: { key: ChartSlot; title: string }[] = [
  { key: 'morning', title: 'Before school' },
  { key: 'after', title: 'After school' },
  { key: 'evening', title: 'Before bed' },
  { key: 'other', title: 'Any time' },
  // Extras, any day (Justin, 1 December 2026: time outside "could be any day
  // so bonus I think"). Real jobs like every other row: they tick in both
  // apps and count to stars, the timer and the passport.
  { key: 'bonus', title: 'Bonus stars' },
]

/**
 * Which part of the day a job sits in. The band the parent chose decides it.
 * A job with no band that holds screens belongs after school, because that is
 * when screens are asked for; anything else is an any time job.
 */
export function chartSlot(q: Pick<ListQuest, 'band' | 'blocks_screens' | 'is_bonus'>): ChartSlot {
  if (q.is_bonus === true) return 'bonus'
  if (q.band === 'morning') return 'morning'
  if (q.band === 'evening') return 'evening'
  if (q.band === 'after_school' || q.blocks_screens === true) return 'after'
  return 'other'
}

/**
 * The child's chart, in sections by time of day, each in the parent's order,
 * then one bonus row. One offs and "School:" lesson records are never jobs on
 * a weekly chart (see lib/quests/chart-jobs.ts). An empty section is left out.
 */
export function chartSectionsFor(quests: ChartQuest[], childId: string): ChartSection[] {
  const mine = quests
    .filter(q => q.child_id === childId || q.child_id === null)
    .filter(q => q.schedule !== 'once' && !/^school:/i.test(q.title.trim()))
    .sort(byChartOrder)
  const toRow = (q: ChartQuest): ChartRow => ({ id: q.id, title: q.title, emoji: q.emoji, days: chartDays(q.schedule, q.schedule_days) })
  const sections: ChartSection[] = []
  let room = CHART_MAX_ROWS
  for (const slot of CHART_SLOTS) {
    const rows = mine.filter(q => chartSlot(q) === slot.key).slice(0, room).map(toRow)
    room -= rows.length
    if (rows.length) sections.push({ key: slot.key, title: slot.title, rows })
  }
  // A child with no bonus job of their own still gets the band, as an
  // invitation: one row that is the child's to enjoy and is never a tick.
  if (!sections.some(s => s.key === 'bonus')) {
    sections.push({ key: 'bonus', title: 'Bonus stars', rows: [{ id: BONUS_PLACEHOLDER_ID, title: 'Kind deed', emoji: '💛', days: CHART_DAYS.map(() => true) }] })
  }
  return sections
}

/**
 * Row height and star box size on the chart, in container widths. One copy, so
 * the cut out star sheet cuts stars the exact size of the boxes they go in.
 */
/** What the one line foot of the big picture chart frees for the rows, in container widths. */
export const PICTURE_FOOT_ROOM = 4

export function chartSizing(sections: ChartSection[], countdown = false, pills = false, picture = false): { rowH: number; box: number; compact: boolean; lines: 1 | 2; font: number; labelCol: number; icon: number } {
  const rows = sections.reduce((n, s) => n + s.rows.length, 0)
  // What is left for job rows once the title, the day pills, a band per
  // section and the footer (the Planet Friend's bubble, then the three steps)
  // have theirs. A long chart gives up the bubble before it gives up
  // readable rows (Justin, 1 December 2026: the print "seems cramped").
  // Measured on the sheet, in container widths: 73.5 is what the page has
  // left after the title, week line, pills, day row and footer; each headed
  // section costs 7. The bonus row has no header of its own.
  // The big picture chart has no section bars: they are words a child who
  // cannot read walks past, and four of them took a third of the page from
  // the drawings. A thicker line between the groups does the same job.
  const groups = sections.filter(s => s.key !== 'bonus').length
  // In headed sections: a bar is 8.6, the picture chart's line and gap 2.2.
  const headed = picture ? groups * (2.2 / 8.6) : groups
  // A countdown week (sleeps to Christmas) gives a little room to that row.
  // Each bonus row is its own pink pill with a gap above it.
  const bonusRows = sections.find(s => s.key === 'bonus')?.rows.length ?? 0
  // MEASURED, NOT GUESSED (1 December 2026, evening). Everything on the
  // sheet that is not a job row was measured across nine charts, in these
  // same container widths: a headed section costs 8.6, not the 7 written
  // here before, and the pills under the title 6.6, not 5.5. With four
  // sections that was over six too generous, so the rows were squeezed
  // shorter than the size their words were set for and two line names ran
  // into the row below (Justin's screenshot of a nine job chart).
  let room = 72 - headed * 8.6 - (countdown ? COUNTDOWN_ROOM : 0) - Math.max(0, bonusRows - 1)
    // The "last week" and photo streak pills under the title take a line.
    - (pills ? 6.6 : 0)
  // THE BIG PICTURE CHART (Justin, 1 December 2026: "even bigger text, and
  // needs image, as he is 5 and can't fully read"). A child who cannot read
  // yet finds the job by its drawing, so the drawing is the row: up to twice
  // the size, with the words big beside it. It always counts as a full
  // chart, so it never carries the bubble, which is a sentence to read.
  // The bubble and the three written steps stay only on a chart so short
  // that its rows are already as tall as they get with them there. Any
  // longer and the rows take that room: it was a threshold of 4.6, which
  // left a seven job chart with smaller rows than a ten job one and a gap
  // under them.
  const ROW_CAP = picture ? 14 : 12.5
  const compact = picture || room / Math.max(1, rows) < ROW_CAP
  // A full chart gives up the bubble, and the room that frees is measured
  // on the sheet, not guessed: it was 14, which left a fifth of the page
  // empty under a thirteen job chart (Justin, 1 December 2026, holding the
  // print: "could the print out fill the page better"). It gives up the
  // three written steps too, for one line (the same evening: "for all charts
  // make as large text and stars as possible to colour in").
  if (compact) room += 29 + PICTURE_FOOT_ROOM
  const rowH = Math.min(ROW_CAP, room / Math.max(1, rows))

  // ONE TEXT SIZE FOR EVERY JOB (Justin, 1 December 2026, looking at a twelve
  // job chart: "text is too small on the last three, should all be uniform").
  // Each row used to shrink its own name to fit, so long names came out small
  // beside short ones and still lost their ends. Now the chart has one size,
  // and the name column grows to fit the longest name instead.
  //
  // AS LARGE AS THE ROW ALLOWS. The size is whichever is bigger of one line
  // or two: a row tall enough for two lines used to take two small ones even
  // when one big line fitted, which is how a nine job chart came out with
  // smaller words than a twelve job one.
  const iconSize = picture ? Math.min(10, rowH - 0.9) : Math.min(7, rowH - 1.2)
  const icon = iconSize + 1.3
  const longest = Math.max(1, ...sections.flatMap(s => s.rows.map(r => r.title.length + (s.key === 'bonus' ? 7 : 0))))
  const SHEET = 91
  // The words never take more than about half the sheet: the stars are what
  // a small hand colours in.
  // So the name column stops where a star could no longer be the size its
  // row allows, up to 6.5 wide; the words come down to fit, never the stars.
  // The big picture chart leans the other way: its words and drawing are
  // the point, so its stars aim a little smaller.
  const STAR_AIM = Math.min(rowH - 1, picture ? 4.6 : 6.5)
  const MAX_COL = Math.min(52, Math.floor(((SHEET - 7 * (STAR_AIM + 1.2)) / SHEET) * 100))
  const CAP = picture ? 4.8 : 4.2
  // Nunito at this weight runs about 0.56 of its size a letter; two lines
  // lose a little to where the words break.
  const need = (f: number, l: 1 | 2) => (l === 2 ? (longest * 0.56 * f) / 1.7 : longest * 0.56 * f) + icon + 1
  const best = (l: 1 | 2) => {
    let f = Math.min(CAP, (rowH - 0.8) / (l * 1.12))
    while (need(f, l) > SHEET * MAX_COL / 100 && f > 2) f -= 0.1
    return f
  }
  const one = best(1)
  const two = rowH >= 5.5 ? best(2) : 0
  const lines: 1 | 2 = two > one + 0.05 ? 2 : 1
  const font = lines === 2 ? two : one
  const labelCol = Math.min(MAX_COL, Math.max(30, Math.ceil((need(font, lines) / SHEET) * 100)))
  // A star box as big as its row and its column allow.
  const colW = (SHEET * (100 - labelCol) / 100 - 7 * 0.8) / 7
  const box = Math.max(3, Math.min(rowH - 1, 9, colW - 0.4))
  return { rowH, box, compact, lines, font, labelCol, icon: iconSize }
}

/**
 * The stars the week needs, per day, Monday first: one for every box on the
 * chart that day. Bonus stars are counted apart, because they print gold.
 */
export function starsNeeded(sections: ChartSection[]): { perDay: number[]; bonus: number } {
  const perDay = CHART_DAYS.map(() => 0)
  let bonus = 0
  for (const s of sections) for (const r of s.rows) r.days.forEach((due, i) => {
    if (!due) return
    if (s.key === 'bonus') bonus += 1
    else perDay[i] += 1
  })
  return { perDay, bonus }
}

// ── The photo streak (round 4, Justin: "yes photo streak works") ──────────

function mondayBefore(week: string, weeks = 1): string {
  const d = new Date(`${week}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() - 7 * weeks)
  return d.toISOString().slice(0, 10)
}

/**
 * Sundays in a row: consecutive star weeks with a chart photo, counted back
 * from `throughWeek`. The week in hand is a grace week: until it is over, a
 * photo not yet taken does not break the run, so on a Wednesday the streak
 * still shows last week's count. A whole week missed restarts it at nothing,
 * quietly; there is no penalty anywhere for a week without a photo.
 */
export function photoStreak(weeks: string[], throughWeek: string): number {
  const have = new Set(weeks)
  let week = have.has(throughWeek) ? throughWeek : mondayBefore(throughWeek)
  let n = 0
  while (have.has(week)) { n += 1; week = mondayBefore(week) }
  return n
}

// ── The day sheet (Justin, 3 December 2026) ──────────────────────────────
//
// One day on one sheet for a child who cannot read yet: a row a job, one
// circle each, no week grid. The same jobs in the same order as the weekly
// chart, so the photo reader's row numbers mean the same thing on both.

/** When a job is due, in two words, or null when it is every day. */
export function dueLabel(days: boolean[]): string | null {
  if (days.every(Boolean)) return null
  const key = days.map(d => (d ? '1' : '0')).join('')
  if (key === '1111100') return 'School days'
  if (key === '0000011') return 'Weekends'
  return CHART_DAYS.filter((_, i) => days[i]).join(' ')
}

/**
 * Row height, words and drawing on the day sheet, in container widths.
 *
 * A container width is the sheet's CONTENT width, inside its padding, so an
 * A4 sheet is 155 of them tall, not 141 (the mistake the weekly chart made
 * once). The padding, the title and the foot take 32, and a 2.4 gap sits
 * round every group (1.6 of air and the group's 0.8 ink shadow). The screens bar counts as most of a row.
 */
export const DAY_SHEET_H = 155.4
export function daySizing(sections: ChartSection[]): { rowH: number; cap: number; textW: number; icon: number; circle: number } {
  const real = jobSections(sections)
  const rows = real.reduce((n, s) => n + s.rows.length, 0) + (real.some(s => s.key === 'after') ? 0.8 : 0)
  const room = DAY_SHEET_H - 32 - (real.length + 2) * 2.4
  const rowH = Math.min(17, room / Math.max(1, rows))
  // A job's picture is a small scene now (components/quests/JobPicture.tsx),
  // so it takes nearly the whole row.
  const icon = Math.min(12.5, rowH * 0.86)
  const circle = Math.min(10, rowH * 0.78)
  // Words get what the rail, the drawing, the circle and the gaps leave.
  return { rowH, cap: Math.min(5.8, rowH * 0.46), textW: 100 - 13 - icon - circle - 10.5, icon, circle }
}

/**
 * The size of one job's words. Short names all print at the cap, so the sheet
 * reads as one size; a long name wraps onto two lines rather than shrink to
 * fit one. `tag` is the small "School days" line, which takes a line's room.
 */
export function dayRowFont(title: string, tag: boolean, z: { rowH: number; cap: number; textW: number }): { font: number; lines: 1 | 2 } {
  const W = 0.6 // a Nunito 900 letter, as a share of its size
  const one = Math.min(z.cap, z.textW / (Math.max(1, title.length) * W))
  const tall = (z.rowH - (tag ? 4.4 : 1.6)) / 2.3
  const two = Math.min(z.cap, tall, z.textW / ((Math.ceil(title.length / 2) + 4) * W))
  // Two lines only when they are clearly bigger: one line reads faster.
  return two > one * 1.2 ? { font: two, lines: 2 } : { font: one, lines: 1 }
}
