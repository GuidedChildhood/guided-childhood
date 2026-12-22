// THE FAMILY ONLINE SAFETY PLAN (DiGi feature E, 30 November 2026).
//
// Justin: "one living page per child: devices and accounts, apps (from C's
// checks), settings done (from D), the hard conversations had and scripts used,
// safety lessons finished, and the one next step. Progress the parent can see
// on the way to sixteen, tied to the Passport stamps, never a score that shames
// and never a red warning wall."
//
// So this file holds no counting of its own. It takes what the loader read from
// rows that already exist and decides two things: the ONE next step, and
// whether the page is empty. Pure, so both are unit tests
// (lib/safety-plan/plan.test.ts).
//
// NEVER A SCORE. There is no percentage, no total out of anything and no
// colour that means bad. What is not done yet is simply not listed as done.

import type { AppStatus } from '@/lib/apps-in-use/apps-in-use'

export interface PlanDevice {
  id: string
  label: string
  /** The walk for it, when there is one (lib/setup-with-me). */
  walkKey: string | null
  /** done, agreed, or null when the settings are not done yet. */
  status: 'done' | 'agreed' | null
  /** Steps ticked in a half finished walk, so the plan can say "4 of 9". */
  walkDone: number
  walkTotal: number
  /** A big update since the walk was finished: its name. */
  recheck: string | null
}

export interface PlanInput {
  childName: string | null
  childId: string | null
  devices: PlanDevice[]
  /** Accounts and the broadband, walked without a screen in the house. */
  accounts: { key: string; name: string; status: 'done' | 'agreed' | null }[]
  apps: { slug: string; name: string; checkedAt: string }[]
  /** The apps the parent told us the child uses. Absent before migration 443. */
  appsInUse?: AppStatus[]
  scripts: { title: string; usedAt: string }[]
  lessons: { done: number; total: number; nextTitle: string | null; href: string; recent: string[] }
  agreement: { exists: boolean; signed: boolean }
  /** Stage numbers 1 to 5 with a stamp in the passport. */
  stamped: number[]
  /** The child's current stage, 1 to 5. */
  stage: number
}

export interface NextStep {
  title: string
  why: string
  href: string
  cta: string
}

const name = (n: string | null) => (n && n !== 'Your child' ? n : 'your child')

/**
 * The one next step. Ordered by what protects most for least effort, and
 * phrased as something to do together, never as something wrong.
 */
export function nextStep(p: PlanInput): NextStep {
  const who = name(p.childName)
  const q = p.childId ? `child=${p.childId}` : ''
  const withQ = (path: string, extra = '') => {
    const parts = [extra, q].filter(Boolean).join('&')
    return parts ? `${path}?${parts}` : path
  }

  if (p.devices.length === 0 && p.accounts.length === 0) {
    return {
      title: `Add the screen ${who} uses most`,
      why: 'The plan starts with what is actually in your house. One screen is enough to begin.',
      href: withQ('/dashboard/devices'),
      cta: 'Add a screen',
    }
  }

  const half = p.devices.find(d => !d.status && d.walkKey && d.walkDone > 0)
  if (half) {
    return {
      title: `Finish setting up ${half.label}`,
      why: `You are ${half.walkDone} of ${half.walkTotal} steps in. It picks up where you left off.`,
      href: withQ(`/dashboard/devices/setup/${half.walkKey}`, `device=${half.id}`),
      cta: 'Carry on',
    }
  }

  const unset = p.devices.find(d => !d.status && d.walkKey)
  if (unset) {
    return {
      title: `Set up ${unset.label} with DiGi`,
      why: `One step at a time, matched to ${who}'s age, in about ten minutes.`,
      href: withQ(`/dashboard/devices/setup/${unset.walkKey}`, `device=${unset.id}`),
      cta: 'Start',
    }
  }

  const recheck = p.devices.find(d => d.recheck && d.walkKey)
  if (recheck) {
    return {
      title: `Recheck ${recheck.label} after ${recheck.recheck}`,
      why: 'Big updates can move menus. A few minutes keeps the settings where you put them.',
      href: withQ(`/dashboard/devices/setup/${recheck.walkKey}`, `device=${recheck.id}`),
      cta: 'Recheck',
    }
  }

  // An app only makes a next step when there is a setting to put in place. One
  // the maker says is for older children is a talk, and stays in its own list.
  const app = p.appsInUse?.find(a => ['new_age', 'update', 'half', 'todo'].includes(a.state))
  if (app) {
    return {
      title: app.state === 'half' ? `Finish setting up ${app.name}` : app.state === 'todo' ? `Set up ${app.name} with ${who}` : `Go through ${app.name} again`,
      why: app.state === 'half' ? `You are ${app.done} of ${app.total} steps in. It picks up where you left off.` : `${app.note}.`,
      href: app.href,
      cta: app.cta,
    }
  }

  if (!p.agreement.exists) {
    return {
      title: `Write your family agreement with ${who}`,
      why: 'The settings hold the line; the agreement is the line you chose together.',
      href: '/dashboard/agreement',
      cta: 'Start the agreement',
    }
  }

  if (p.appsInUse?.length === 0) {
    return {
      title: `Tell DiGi which apps ${who} uses`,
      why: 'Tap the ones you know about, and the right settings for their age come up one at a time.',
      href: withQ('/dashboard/apps'),
      cta: 'Pick the apps',
    }
  }

  if (p.lessons.nextTitle) {
    return {
      title: `Next lesson: ${p.lessons.nextTitle}`,
      why: `Ten minutes in ${who}'s own app, and a question for tea.`,
      href: p.lessons.href,
      cta: 'See the lesson',
    }
  }

  if (p.scripts.length === 0) {
    return {
      title: 'Have one of the hard conversations',
      why: 'The words for it are ready, so you are not making it up on the spot.',
      href: '/dashboard/scripts',
      cta: 'Find the words',
    }
  }

  return {
    title: 'Ask DiGi before the next app',
    why: `When ${who} asks for something new, DiGi gives you the real risks at their age and a plan in steps.`,
    href: '/dashboard/digi',
    cta: 'Open DiGi',
  }
}

/** Nothing anywhere yet: the page shows one first step and nothing else. */
export function isEmptyPlan(p: PlanInput): boolean {
  return p.devices.length === 0 && p.accounts.length === 0 && p.apps.length === 0 && !p.appsInUse?.length &&
    p.scripts.length === 0 && p.lessons.done === 0 && !p.agreement.exists && p.stamped.length === 0
}

/** The five passport pages on the way to sixteen, in words, never a number. */
export const STAGE_PAGES = [
  { num: 1, name: 'Foundation', ages: '4 to 7' },
  { num: 2, name: 'Builder', ages: '8 to 10' },
  { num: 3, name: 'Explorer', ages: '11 to 13' },
  { num: 4, name: 'Shaper', ages: '13 to 15' },
  { num: 5, name: 'Independent', ages: '16' },
] as const

/**
 * stamped: the passport page is stamped. here: the stage they are in now.
 * earlier: an age they were past before the family started, which is neither
 * a stamp nor a miss, so it is drawn plainly and never as a gap.
 */
export type StageState = 'stamped' | 'here' | 'earlier' | 'ahead'
export function stageStates(p: Pick<PlanInput, 'stamped' | 'stage'>): StageState[] {
  return STAGE_PAGES.map(s =>
    p.stamped.includes(s.num) ? 'stamped' : s.num === p.stage ? 'here' : s.num < p.stage ? 'earlier' : 'ahead')
}
