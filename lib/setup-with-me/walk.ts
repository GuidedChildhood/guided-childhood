// The walk: which steps a family sees, what is left, when DiGi checks back.
//
// Pure, so every rule here is a unit test with no install
// (lib/setup-with-me/setup.test.ts).
//
// THE STEPPED PATHWAY, NEVER LOCK EVERYTHING. A step carries the bands it is
// for, so a fifteen year old's walk has no content slider set to Minimal and a
// six year old's has no messages setting they are years from needing. Every
// step can be answered "not for us yet", which is a family decision and not a
// failure, and the walk still finishes. What it never offers is one button that
// turns every control to its tightest.

import type { AgeBand } from '@/lib/content/stages'
import type { AgreementTopic, MajorUpdate, SetupPlatform, SetupStep } from './types'
import { GUIDE_PLATFORMS } from './from-guide'
import { MORE_GUIDE_PLATFORMS } from './from-guide-more'
import { VERIFIED_PLATFORMS, MAJOR_UPDATES } from './verified'

export const PLATFORMS: SetupPlatform[] = [...VERIFIED_PLATFORMS, ...GUIDE_PLATFORMS, ...MORE_GUIDE_PLATFORMS]

export function platformByKey(key: string | null | undefined): SetupPlatform | null {
  if (!key) return null
  return PLATFORMS.find(p => p.key === key) ?? null
}

/** The walk for a device_guides key, when we have one. */
export function platformForGuide(guideKey: string | null | undefined): SetupPlatform | null {
  return platformByKey(guideKey)
}

const BANDS: AgeBand[] = ['4-7', '8-10', '11-13', '13-15', '16+']
export function asBand(v: string | null | undefined): AgeBand | null {
  return (BANDS as string[]).includes(v ?? '') ? (v as AgeBand) : null
}

/** The steps for this child, in order. No band known shows every step. */
export function stepsFor(platform: SetupPlatform, band: AgeBand | null, variant: string | null = null): SetupStep[] {
  return platform.steps.filter(s =>
    (!band || !s.bands || s.bands.includes(band)) &&
    (!platform.variants || s.variant === variant))
}

/** A variant key this platform has, or null. */
export function asVariant(platform: SetupPlatform, v: string | null | undefined): string | null {
  return platform.variants?.find(x => x.key === v)?.key ?? null
}

/** The agreement columns a step can quote. Read from family_agreements. */
export interface AgreementTerms {
  bedroom_rule_time?: string | null
  bedroom_rule_location?: string | null
  social_media_terms?: string | null
  extra_agreements?: string | null
  when_things_go_wrong?: string | null
}

/**
 * The family's own words this step carries out, or null.
 *
 * Only ever their words, quoted. A step with no matching term says nothing
 * about the agreement rather than inventing a rule for them.
 */
export function agreementLine(topic: AgreementTopic | undefined, terms: AgreementTerms | null): string | null {
  if (!topic || !terms) return null
  const clean = (s: string | null | undefined) => (s ?? '').trim()
  if (topic === 'bedtime') {
    const t = clean(terms.bedroom_rule_time)
    return t ? `Screens off by ${t}` : null
  }
  if (topic === 'bedroom') {
    const t = clean(terms.bedroom_rule_location)
    return t || null
  }
  if (topic === 'social') return clean(terms.social_media_terms) || null
  // Spending and contact have no column of their own, so they only quote the
  // extras when the family wrote about it there.
  const extra = clean(terms.extra_agreements)
  const words = topic === 'spending' ? /\b(spend|money|buy|purchase|robux|v.?bucks|pocket)/i : /\b(chat|message|friends?|strangers?|contact|online friends)\b/i
  if (!extra) return null
  const sentence = extra.split(/(?<=[.!?])\s+/).find(s => words.test(s))
  return sentence ? sentence.trim() : null
}

export interface WalkState {
  steps_done: string[]
  steps_skipped: string[]
  finished_at: string | null
}

export interface WalkSummary {
  total: number
  done: number
  skipped: number
  /** Index of the first step not yet answered, or total when all are. */
  next: number
  finished: boolean
}

/** Where the family is in this walk. A step counts once, done or skipped. */
export function walkSummary(steps: SetupStep[], state: WalkState | null): WalkSummary {
  const done = new Set(state?.steps_done ?? [])
  const skipped = new Set(state?.steps_skipped ?? [])
  let next = steps.findIndex(s => !done.has(s.id) && !skipped.has(s.id))
  if (next === -1) next = steps.length
  const doneCount = steps.filter(s => done.has(s.id)).length
  const skippedCount = steps.filter(s => !done.has(s.id) && skipped.has(s.id)).length
  return {
    total: steps.length,
    done: doneCount,
    skipped: skippedCount,
    next,
    finished: steps.length > 0 && doneCount + skippedCount === steps.length,
  }
}

/**
 * A walk only finishes with something real in it. A family who answered every
 * step "not for us yet" has made a decision, and it is recorded as agreed, the
 * same third answer the device page has had since migration 306, never as done.
 */
export function finishStatus(summary: WalkSummary): 'done' | 'agreed' | null {
  if (!summary.finished) return null
  return summary.done > 0 ? 'done' : 'agreed'
}

/** DiGi's check back, a few weeks after a walk is finished. */
export const CHECK_BACK_DAYS = 21

export function followupForWalk(opts: { platform: SetupPlatform; deviceLabel: string | null; childName: string | null }) {
  const who = opts.childName?.trim() || 'your child'
  const what = opts.deviceLabel?.trim() || opts.platform.name
  return {
    days: CHECK_BACK_DAYS,
    question: `How are the settings on ${what} holding up? Has ${who} found anything too tight, or a way round anything?`,
    context: `The ${opts.platform.name} settings you set up with DiGi three weeks ago.`,
    suggestion: `Set up ${opts.platform.name} step by step, matched to ${who}'s age.`,
    topic: 'device_setup',
  }
}

/** The offer that lands when a device is added that we have a walk for. */
export function offerForNewDevice(opts: { platform: SetupPlatform; deviceLabel: string; deviceId: string; childId: string | null }) {
  return {
    kind: 'tip' as const,
    title: `Set up ${opts.deviceLabel} with me?`,
    body: `One step at a time, matched to their age. About ${opts.platform.minutes} minutes, and you can stop and come back.`,
    href: setupHref(opts.platform.key, { device: opts.deviceId, child: opts.childId }),
    source: `setup_walk:${opts.deviceId}`,
  }
}

export function setupHref(key: string, opts: { device?: string | null; child?: string | null; recheck?: boolean } = {}): string {
  const qs = new URLSearchParams()
  if (opts.device) qs.set('device', opts.device)
  if (opts.child) qs.set('child', opts.child)
  if (opts.recheck) qs.set('recheck', '1')
  const q = qs.toString()
  return `/dashboard/devices/setup/${key}${q ? `?${q}` : ''}`
}

/**
 * The big update since this walk was finished, if one has shipped. Menus move
 * in big releases, so that is when a recheck is worth offering. Only updates in
 * MAJOR_UPDATES count, each with the maker's page that dates it.
 */
export function recheckDue(platformKey: string, finishedAt: string | null, today: Date = new Date()): MajorUpdate | null {
  if (!finishedAt) return null
  const finished = finishedAt.slice(0, 10)
  const now = today.toISOString().slice(0, 10)
  const due = MAJOR_UPDATES
    .filter(u => u.platform === platformKey && u.released > finished && u.released <= now)
    .sort((a, b) => b.released.localeCompare(a.released))
  return due[0] ?? null
}

/** "30 November 2026", for the source line under each step. */
export function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return `${d} ${months[m - 1]} ${y}`
}

// ── DiGi ─────────────────────────────────────────────────────────────────

const NAMES: Record<string, string[]> = {
  iphone: ['iphone', 'ipad', 'apple'],
  android: ['android', 'family link', 'samsung', 'pixel', 'google phone'],
  switch: ['switch', 'nintendo'],
  xbox: ['xbox'],
  playstation: ['playstation', 'ps5', 'ps4'],
  roblox: ['roblox'],
  youtube: ['youtube', 'youtube kids'],
  tiktok: ['tiktok', 'tik tok'],
  snapchat: ['snapchat', 'snap chat'],
  instagram: ['instagram', 'insta'],
  whatsapp: ['whatsapp', 'whats app'],
  minecraft: ['minecraft'],
  fortnite: ['fortnite'],
  discord: ['discord'],
  // Names a parent types that are not the app's listed name, and names that
  // would match an everyday word on their own (Kick, X).
  'character-ai': ['character.ai', 'character ai', 'c.ai'],
  'call-of-duty': ['call of duty', 'cod', 'warzone'],
  gta: ['gta', 'grand theft auto'],
  'ea-sports-fc': ['ea sports fc', 'ea fc', 'fifa'],
  'pokemon-go': ['pokemon go', 'pokémon go'],
  'apex-legends': ['apex legends', 'apex'],
  'genshin-impact': ['genshin'],
  'toca-boca': ['toca boca', 'toca life'],
  'x-twitter': ['twitter'],
  kick: ['kick.com', 'kick streaming', 'on kick'],
  gemini: ['gemini'],
  home_broadband: ['broadband', 'wifi', 'wi fi', 'router', 'bt', 'sky', 'virgin', 'talktalk'],
}

const SETUP_ASK = /\b(set ?up|setting up|parental controls?|controls on|lock (it )?down|restrict(ions)?|filters?|screen time settings|family pairing|family centre|family center|family link|how do i (turn on|set|limit|block|stop))\b/i

/** The walk a parent is asking how to set up, or null. */
export function inferSetupAsk(text: string): SetupPlatform | null {
  const t = (text ?? '').replace(/[’‘]/g, "'")
  if (!SETUP_ASK.test(t)) return null
  for (const p of PLATFORMS) {
    for (const n of NAMES[p.key] ?? [p.name.toLowerCase()]) {
      if (new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(t)) return p
    }
  }
  return null
}

/** The verified steps as data for DiGi, with the walk link it ends on. */
export function setupBlock(platform: SetupPlatform, band: AgeBand | null, href: string): string {
  // A walk with providers lists every provider's steps, each named, so DiGi can
  // answer for the one the parent says without guessing a path.
  const steps = platform.variants
    ? platform.steps.filter(s => !band || !s.bands || s.bands.includes(band))
    : stepsFor(platform, band)
  const variantName = (k?: string) => platform.variants?.find(v => v.key === k)?.name
  const lines = steps.map((s, i) => `${i + 1}. ${variantName(s.variant) ? `(${variantName(s.variant)}) ` : ''}${s.title}: ${s.path.join(' > ')}. ${s.detail}${band && s.byBand?.[band] ? ` ${s.byBand[band]}` : ''}`).join('\n')
  return `

THIS IS A SET UP ASK. The parent wants to set up ${platform.name} (${platform.maker}). These are our verified steps for a child in the ${band ?? 'unknown'} age range, each read at ${platform.maker}'s own help page. Use only these menu paths and never add a setting or a menu that is not listed: menus move, and a wrong path is the failure that hurts a family.
${lines}
What these settings do not do: ${platform.limits}

Answer in under 160 words. Say in one line what setting it up will do for this child at this age, name the first two steps by their titles, and then offer the walk, which shows one step per screen with the exact path and a tick: [Set it up with me](${href}). Never say it makes them safe, never say lock everything; it is a stepped pathway they can loosen at a review. If the family agreement in your context covers screens at night or spending, say which step carries it out.
`
}
