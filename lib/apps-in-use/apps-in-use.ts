// THE APPS A CHILD USES, and the settings for their age (Justin, 22 December
// 2026: "develop system in app that somehow works out what app they might be
// using and alerts them to correct age related settings").
//
// WE ASK, WE NEVER WATCH. A phone does not let us see a child's apps, and
// reading them is not how we work, so everything here starts from something
// the parent told us: an app they ticked, an app they asked DiGi about, a set
// up walk they started. No line in this file may say "we noticed" or "we
// detected".
//
// Pure, so every rule is a unit test (lib/apps-in-use/apps-in-use.test.ts).
// The rows are child_apps (migration 443), device_setup_walks (413) and
// child_app_checks (415).

import { APPS, appBySlug } from '@/lib/app-safety/apps'
import type { AppEntry } from '@/lib/app-safety/types'
import type { AgeBand } from '@/lib/content/stages'
import { ageFromDob } from '@/lib/children/age'
import { asBand, platformByKey, recheckDue, setupHref, stepsFor, walkSummary } from '@/lib/setup-with-me/walk'

export type AppAnswer = 'uses' | 'not_yet'
export interface ChildAppRow { app_slug: string; answer: AppAnswer; age_band: string | null; answered_at: string }
export interface WalkRow { platform_key: string; steps_done: string[]; steps_skipped: string[]; finished_at: string | null; updated_at?: string | null }
export interface CheckRow { app_slug: string; checked_at: string }
export interface ChildFacts { id: string; name: string | null; age_band: string | null; date_of_birth?: string | null }

/**
 * Where the settings are for one app.
 *   under_age  the maker sets a higher minimum age and has no route for a younger child
 *   todo half set agreed   the walk, from not started to finished
 *   new_age    finished, but this age has something the walk did not cover
 *   update     finished, then the maker shipped a big update
 */
export type AppState = 'under_age' | 'todo' | 'half' | 'set' | 'agreed' | 'new_age' | 'update'

/** YouTube Kids is set up inside the YouTube walk. Every other app is its own. */
export function walkKeyFor(slug: string): string | null {
  const key = slug === 'youtube-kids' ? 'youtube' : slug
  return platformByKey(key) ? key : null
}

// The order the picker offers apps in, by age. The first ten apps parents look
// up on our site (lib/app-safety/home-apps.ts) lead, with younger children's
// apps first for the youngest. It is an order for finding a name quickly and
// never a ranking of risk. The rest follow behind "Show more".
const FIRST: Record<'young' | 'middle' | 'older', string[]> = {
  young: ['youtube-kids', 'youtube', 'roblox', 'minecraft', 'netflix', 'toca-boca', 'spotify', 'whatsapp', 'among-us', 'fortnite', 'pinterest', 'tiktok'],
  middle: ['roblox', 'youtube', 'whatsapp', 'minecraft', 'fortnite', 'tiktok', 'snapchat', 'spotify', 'pinterest', 'among-us', 'instagram', 'netflix'],
  older: ['whatsapp', 'snapchat', 'tiktok', 'instagram', 'youtube', 'roblox', 'discord', 'fortnite', 'spotify', 'chatgpt', 'pinterest', 'ea-sports-fc'],
}

export function pickerApps(band: AgeBand | null): { slug: string; name: string; first: boolean }[] {
  const lead = band === '4-7' ? FIRST.young : band === '13-15' || band === '16+' ? FIRST.older : FIRST.middle
  const rest = APPS.map(a => a.slug).filter(s => !lead.includes(s))
    .sort((a, b) => appBySlug(a)!.name.localeCompare(appBySlug(b)!.name))
  return [
    ...lead.map(slug => ({ slug, name: appBySlug(slug)!.name, first: true })),
    ...rest.map(slug => ({ slug, name: appBySlug(slug)!.name, first: false })),
  ]
}

/**
 * The maker's minimum age is above this child's band, and the maker offers no
 * way in for a younger child. YouTube and others do (`underAge`), so for those
 * the settings are the right place to start.
 */
function makerSaysOlder(app: AppEntry, band: AgeBand | null): boolean {
  return Boolean(app.minAge.value && app.minAge.value >= 13 && app.minAge.basis !== 'rating' &&
    !app.underAge.text && (band === '4-7' || band === '8-10'))
}

/** Does this age's advice differ on a step the family already answered? */
function adviceMoved(slug: string, from: AgeBand | null, to: AgeBand | null, done: string[]): boolean {
  const platform = platformByKey(walkKeyFor(slug))
  if (!platform || !from || !to || from === to) return false
  return platform.steps.some(s => done.includes(s.id) && (s.byBand?.[from] ?? '') !== (s.byBand?.[to] ?? ''))
}

export interface AppStatus { slug: string; name: string; state: AppState; note: string; cta: string; href: string; done: number; total: number }

export function appStatus(
  row: Pick<ChildAppRow, 'app_slug' | 'age_band'>, child: ChildFacts, walk: WalkRow | null, today: Date = new Date(),
): AppStatus | null {
  const app = appBySlug(row.app_slug)
  const key = walkKeyFor(row.app_slug)
  const platform = platformByKey(key)
  if (!app || !platform || !key) return null
  const band = asBand(child.age_band)
  const steps = stepsFor(platform, band)
  const sum = walkSummary(steps, walk)
  const base = { slug: app.slug, name: app.name, done: sum.done + sum.skipped, total: sum.total }
  const plain = setupHref(key, { child: child.id })
  const again = setupHref(key, { child: child.id, recheck: true })

  if (!walk?.finished_at) {
    // The walk page opens on the maker's age rule for this child, and points
    // to the pathway for the ask. Never a verdict here either.
    if (makerSaysOlder(app, band)) {
      return { ...base, state: 'under_age', note: `${app.minAge.rule}`, cta: 'See what helps', href: plain }
    }
    return base.done > 0
      ? { ...base, state: 'half', note: `${base.done} of ${base.total} steps done`, cta: 'Carry on', href: plain }
      : { ...base, state: 'todo', note: `About ${platform.minutes} minutes, side by side`, cta: 'Set it up', href: plain }
  }
  if (!sum.finished) return { ...base, state: 'new_age', note: 'Something new for their age', cta: 'Have a look', href: plain }
  if (adviceMoved(app.slug, asBand(row.age_band), band, walk.steps_done)) {
    return { ...base, state: 'new_age', note: 'The advice changes at this age', cta: 'Have a look', href: again }
  }
  const update = recheckDue(key, walk.finished_at, today)
  if (update) return { ...base, state: 'update', note: `Worth a check after ${update.name}`, cta: 'Check it', href: again }
  return sum.done > 0
    ? { ...base, state: 'set', note: 'Settings in place', cta: 'Look again', href: plain }
    : { ...base, state: 'agreed', note: 'Agreed together', cta: 'Look again', href: plain }
}

/** Not yet is a decision, and it holds until the child is in the next age band. */
export function notYetStillHolds(row: Pick<ChildAppRow, 'answer' | 'age_band'>, band: string | null): boolean {
  return row.answer === 'not_yet' && (!row.age_band || !band || row.age_band === band)
}

/** Apps the parent asked DiGi about, with no answer yet on whether the child has them. */
export function unanswered(checks: CheckRow[], rows: ChildAppRow[], band: string | null): CheckRow[] {
  return checks.filter(c => {
    if (!appBySlug(c.app_slug) || !walkKeyFor(c.app_slug)) return false
    const row = rows.find(r => r.app_slug === c.app_slug)
    return !row || (row.answer === 'not_yet' && !notYetStillHolds(row, band))
  })
}

// ── THE ALERT ────────────────────────────────────────────────────────────

export const APP_ALERT_SOURCE = 'app_settings:'
const DAY = 86_400_000
/** Days to leave a parent alone after they tick an app, or stop half way. */
export const WAIT = { todo: 3, half: 5, asked: 7 } as const
/** An app asked about longer ago than this is old news. */
const ASKED_UNTIL = 60

export interface AppAlert { source: string; title: string; body: string; cta: string; href: string; reason: string }

// Apps where strangers can reach a child come before the rest, because that is
// the setting that matters most for the least effort.
const CATEGORY_ORDER = ['social', 'messaging', 'ai', 'gaming', 'video', 'creative', 'music']
const STATE_ORDER = ['birthday', 'new_age', 'update', 'half', 'under_age', 'todo', 'asked'] as const
type Why = (typeof STATE_ORDER)[number]

/**
 * The one app worth an alert today, or null. Each app and reason is said once,
 * ever: `said` holds the sources already raised. How OFTEN DiGi may speak is
 * not decided here, the cap in lib/digi/moment.ts does that.
 */
export function dueAlert(input: {
  child: ChildFacts
  rows: ChildAppRow[]
  walks: WalkRow[]
  checks: CheckRow[]
  said: Iterable<string>
  now?: Date
}): AppAlert | null {
  const { child, rows, walks, checks } = input
  const now = input.now ?? new Date()
  const said = new Set(input.said)
  const band = asBand(child.age_band)
  const who = child.name && child.name !== 'Your child' ? child.name : 'your child'
  const Who = who === 'your child' ? 'Your child' : who
  const age = (iso: string) => (now.getTime() - new Date(iso).getTime()) / DAY
  const found: { why: Why; category: string; alert: AppAlert }[] = []
  const add = (why: Why, tag: string, app: AppEntry, a: Omit<AppAlert, 'source' | 'reason'>) => {
    const source = `${APP_ALERT_SOURCE}${child.id}:${app.slug}:${why}${tag ? `:${tag}` : ''}`
    if (!said.has(source)) found.push({ why, category: app.category, alert: { ...a, source, reason: `app settings, ${app.name}, ${why}` } })
  }

  for (const row of rows.filter(r => r.answer === 'uses')) {
    const app = appBySlug(row.app_slug)
    const walk = walks.find(w => w.platform_key === walkKeyFor(row.app_slug)) ?? null
    const s = appStatus(row, child, walk, now)
    if (!app || !s) continue

    // Reaching the maker's own minimum age. Only with a birthday to go on.
    const min = app.minAge.checked && app.minAge.basis !== 'rating' ? app.minAge.value : null
    const ageNow = ageFromDob(child.date_of_birth, now)
    const ageThen = ageFromDob(child.date_of_birth, new Date(row.answered_at))
    if (min && ageNow !== null && ageThen !== null && ageThen < min && ageNow >= min) {
      add('birthday', String(min), app, {
        title: `${Who} is ${ageNow}. Look at ${app.name} together`,
        body: `${app.minAge.rule}, so this is a good moment to go through the settings side by side. Check the birthday on the account is the real one first.`,
        cta: 'Look together', href: s.href,
      })
      continue
    }
    if (s.state === 'new_age') {
      add('new_age', band ?? '', app, {
        title: `${app.name}, now ${who} is older`,
        body: `What fits this age is different from when you set it up. Go through it together and agree what changes.`,
        cta: s.cta, href: s.href,
      })
    } else if (s.state === 'update') {
      add('update', s.note.replace(/^Worth a check after /, ''), app, {
        title: `Check ${app.name} after the update`,
        body: `${s.note}. Big updates can move menus. A few minutes keeps the settings where you put them.`,
        cta: s.cta, href: s.href,
      })
    } else if (s.state === 'half' && age(walk?.updated_at ?? row.answered_at) >= WAIT.half) {
      add('half', '', app, {
        title: `Finish ${app.name} with ${who}`,
        body: `You are ${s.done} of ${s.total} steps in. It picks up where you left off.`,
        cta: s.cta, href: s.href,
      })
    } else if (s.state === 'under_age' && age(row.answered_at) >= WAIT.todo) {
      add('under_age', '', app, {
        title: `${app.name} at ${who === 'your child' ? 'their' : `${who}’s`} age`,
        body: `You told us ${who} uses ${app.name}. ${app.minAge.rule}. Here is what that means and what helps, one step at a time.`,
        cta: s.cta, href: s.href,
      })
    } else if (s.state === 'todo' && age(row.answered_at) >= WAIT.todo) {
      const minutes = platformByKey(walkKeyFor(app.slug))!.minutes
      add('todo', '', app, {
        title: `Set up ${app.name} with ${who}?`,
        body: `You told us ${who} uses ${app.name}. The settings for their age take about ${minutes} minutes, one step at a time, side by side.`,
        cta: s.cta, href: s.href,
      })
    }
  }

  for (const c of unanswered(checks, rows, child.age_band)) {
    const days = age(c.checked_at)
    if (days < WAIT.asked || days > ASKED_UNTIL) continue
    const app = appBySlug(c.app_slug)!
    add('asked', '', app, {
      title: `Does ${who} have ${app.name} now?`,
      body: `You asked DiGi about it a little while ago. One tap tells us, and the right settings for their age come next.`,
      cta: 'Tell us', href: `/dashboard/apps?child=${child.id}`,
    })
  }

  found.sort((a, b) =>
    STATE_ORDER.indexOf(a.why) - STATE_ORDER.indexOf(b.why) ||
    CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category))
  return found[0]?.alert ?? null
}
