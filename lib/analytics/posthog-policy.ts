// WHAT POSTHOG IS ALLOWED TO SEE.
//
// Justin, 21 October 2026: "Add post hog." The plan, and the why of every rule
// below, is plans/2026-10-21-posthog-plan.md. The short version: gum (PR 1376)
// tells us what Google shows; this tells us what a parent does after the
// click, which page sent them to the stage check and how far they got.
//
// Every event passes through cleanEvent before it leaves the browser (it is
// PostHog's before_send), so this file is the one place the promise is kept:
//
//   1. Only the public pages. An allowlist, not a blocklist, so a new route is
//      private until someone decides otherwise. The child app (/k), the family
//      codes (/home-code, /r, /m), the dashboard, onboarding and auth are
//      never on it. We are pre DPIA, and a child's page is not ours to count.
//   2. Only the events named here, and for our own events only the
//      properties named here, plus the ones PostHog needs to accept them.
//      Never a name, an age, an answer or an email.
//   3. Every URL cleaned. Query strings go, apart from utm_* and ref, so a
//      school code or a video link token never leaves. An internal URL whose
//      path is not public is cut to the bare host.
//
// Pure and dependency free, so `npm run posthog-test` runs it under plain node.

import type { CaptureResult } from 'posthog-js'

import { isAiSource } from './ai-source'

/** The public pages: the home page and the marketing group, the stage check first. */
export const TRACKED_PATHS = [
  '/starter-pack',
  '/scripts',
  '/pathway',
  '/passport',
  '/five-questions',
  '/evidence',
  '/free',
  '/guides',
  '/get-started',
  '/join',
  '/kids-app',
  '/agreement',
  '/digi-squad',
  '/ban-workarounds',
  '/digitalwellbeing',
  '/contact',
  '/privacy',
  '/terms',
  // The app safety pages (19 November 2026): the hub, and every
  // /is-<app>-safe and /is-<app>-safe-for-<age>-year-old page, matched by
  // TRACKED_PATTERN below because there are two hundred of them.
  '/app-safety-guide',
  // The school parent pack (22 November 2026). Its ?school= is stripped like
  // every query; the school arrives as utm_campaign, which is kept.
  '/schools/parent-pack',
  // The age question hubs (28 November 2026). Their age pages,
  // /should-my-<age>-year-old-have-a-phone and
  // /how-much-screen-time-for-a-<age>-year-old, match TRACKED_PATTERN.
  '/should-my-child-have-a-phone',
  '/how-much-screen-time-should-a-child-have',
] as const

/** Public pages that come in families too large to list one by one. */
export const TRACKED_PATTERN = /^\/(?:is-[a-z0-9-]+-safe(?:-for-\d{1,2}-year-old)?|should-my-\d{1,2}-year-old-have-a-phone|how-much-screen-time-for-an?-\d{1,2}-year-old)$/

/** The stage check's steps, the only values stage_check_step may carry. */
export const STAGE_CHECK_STEPS = ['intro', 'q1', 'q2', 'q4', 'nights', 'news', 'cost', 'reassure', 'result', 'account'] as const

/** Why the account step refused to go on: a fixed word, never the message, which can carry the address. */
export const ACCOUNT_ERROR_KINDS = ['invalid_email', 'short_password', 'exists', 'offline', 'other'] as const

/** Our own events and the properties each may carry. */
const OWN_EVENTS: Record<string, string[]> = {
  stage_check_step: ['step'],
  account_created: [],
  // 14 December 2026: thirty parents reached their plan, three opened the
  // account step and none finished it, and nothing said where they stopped.
  // The email beat passed (no address, only that it happened), and which
  // kind of refusal the step gave. plans/2026-12-14-share-and-signup-plan.md.
  account_email_saved: [],
  account_error: ['kind'],
  // Justin, 2 November 2026: "a way to track clicks". Where a click went
  // (cleaned like every other URL here) and, when the element carries one,
  // its data-track label, so five homepage buttons that all go to the stage
  // check can be told apart. Never the link's text: on the stage check
  // result the text can carry the child's name.
  link_click: ['to', 'label'],
  // Justin, 19 November 2026: see AI search traffic. Fired once, on the first
  // public page of a visit that came from an AI answer engine. The value is a
  // short name from AI_SOURCES (lib/analytics/ai-source.ts), never a URL.
  ai_referral: ['ai_source'],
  // The free check on an app page was finished. Which app, and nothing else:
  // never the child's age, the answers or the result.
  mini_check_done: ['app'],
}

/**
 * Properties registered once per visit and carried on every event after it, so
 * a stage check step can be read by where the visit came from. Each must be
 * checked here: a value that fails is dropped, the event is kept.
 */
const VISIT_KEYS: Record<string, (v: unknown) => boolean> = {
  ai_source: isAiSource,
}

/** A data-track label: short, lower case, words joined by hyphens. */
export const TRACK_LABEL = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** PostHog's own events we want. Anything else (autocapture, exceptions, surveys) is dropped. */
const SDK_EVENTS = new Set(['$pageview', '$pageleave'])

/**
 * PostHog's own properties without a $: the project key and the anonymous
 * visit id. Strip these and PostHog refuses the event.
 */
const SDK_KEYS = new Set(['token', 'distinct_id'])

/** Query parameters that say where a visit came from, and nothing about who. */
const KEPT_PARAMS = /^(utm_[a-z]+|ref)$/

/** Property keys that carry a URL or a path, wherever PostHog puts them. */
const URL_KEY = /(url|referrer|pathname|href)$/i

export function isTrackedPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, '') || '/'
  if (path === '/') return true
  if (TRACKED_PATTERN.test(path)) return true
  return TRACKED_PATHS.some(p => path === p || path.startsWith(`${p}/`))
}

/**
 * One URL or path, cleaned. Our own: kept as path plus utm and ref when the
 * path is public, the bare host when it is not. Someone else's (a referrer
 * from Google or LinkedIn): origin and path, no query.
 */
export function cleanUrl(value: string, ownHost: string): string {
  if (!value || value === '$direct') return value
  const isPath = value.startsWith('/')
  let u: URL
  try { u = new URL(value, `https://${ownHost}`) } catch { return '' }
  const own = isPath || u.host === ownHost
  if (!own) return `${u.origin}${u.pathname}`
  if (!isTrackedPath(u.pathname)) return isPath ? '' : u.origin
  const kept = [...u.searchParams.entries()].filter(([k]) => KEPT_PARAMS.test(k))
  const query = kept.length ? `?${new URLSearchParams(kept)}` : ''
  return isPath ? `${u.pathname}${query}` : `${u.origin}${u.pathname}${query}`
}

function cleanProps(props: Record<string, unknown> | undefined, ownHost: string) {
  if (!props) return props
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(props)) {
    out[k] = typeof v === 'string' && URL_KEY.test(k) ? cleanUrl(v, ownHost) : v
  }
  return out
}

/** The path an event happened on, or null when it cannot be told (then it is dropped). */
function pageOf(props: Record<string, unknown>, ownHost: string): string | null {
  if (typeof props.$current_url === 'string') {
    try { return new URL(props.$current_url, `https://${ownHost}`).pathname } catch { return null }
  }
  return typeof props.$pathname === 'string' ? props.$pathname : null
}

/**
 * PostHog's before_send. Returns null to drop the event. The page it happened
 * on must be public; the event must be one we named; our own events keep only
 * their named properties plus PostHog's own $ ones.
 */
export function cleanEvent(event: CaptureResult | null, ownHost: string): CaptureResult | null {
  if (!event) return null
  const props = event.properties || {}
  if (!isTrackedPath(pageOf(props, ownHost))) return null

  let properties = Object.fromEntries(Object.entries(props).filter(([k, v]) => !(k in VISIT_KEYS) || VISIT_KEYS[k](v)))
  if (event.event === 'ai_referral' && !isAiSource(properties.ai_source)) return null
  if (!SDK_EVENTS.has(event.event)) {
    const allowed = OWN_EVENTS[event.event]
    if (!allowed) return null
    properties = Object.fromEntries(Object.entries(properties).filter(([k]) => k.startsWith('$') || SDK_KEYS.has(k) || k in VISIT_KEYS || allowed.includes(k)))
    if (event.event === 'stage_check_step' && !(STAGE_CHECK_STEPS as readonly unknown[]).includes(properties.step)) return null
    if (event.event === 'account_error' && !(ACCOUNT_ERROR_KINDS as readonly unknown[]).includes(properties.kind)) return null
    if (event.event === 'mini_check_done' && (typeof properties.app !== 'string' || !/^[a-z0-9-]{1,30}$/.test(properties.app))) return null
    if (event.event === 'link_click') {
      const { to, label } = properties
      if (label !== undefined && (typeof label !== 'string' || label.length > 40 || !TRACK_LABEL.test(label))) return null
      if (to !== undefined && typeof to !== 'string') return null
      properties = { ...properties, ...(typeof to === 'string' ? { to: cleanUrl(to, ownHost) } : {}) }
    }
  }

  return {
    ...event,
    properties: cleanProps(properties, ownHost) as CaptureResult['properties'],
    $set: cleanProps(event.$set, ownHost),
    $set_once: cleanProps(event.$set_once, ownHost),
  }
}
