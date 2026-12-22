// "Ask before you tap" (DiGi feature F, approved by Justin 30 November 2026).
//
// The child's own helper, on their own app (app/k/[token]/check). A child with
// a worry in the moment taps one of six fixed situations and their stage's
// Planet Friend gives a short, kind answer pitched to their age band, then one
// big "Tell my grown up" button.
//
// WHY A GUIDED HELPER AND NOT A CHAT. A child typing into a model at nine at
// night about someone asking for a photo is the one place a wrong word costs
// the most and a reviewed word costs nothing. So every answer is a fixed row in
// `ask_before_tap_answers` (migration 412), written per stage and reviewed like
// the scripts, and there is no free text box at all. Any AI part would have to
// sit behind a config flag that is off by default; none is built.
//
// WHAT LIVES HERE AND WHAT LIVES IN THE DATABASE. The answers, the button words
// and the steps are database rows. What is in code is the safety rail around
// them, the same way CRISIS_OPENER and the incident playbooks are fixed words
// in code (lib/digi/safety.ts, lib/digi/incident.ts): the photo rule, the help
// lines (from lib/digi/uk-routes.ts, where each was checked against its own
// source), and the line the parent gets. A rail must not depend on a row
// somebody can edit, so if a row ever loses a safety line, the page puts the
// fixed one back rather than trusting the row.
//
// DATA (UK Children's Code, data minimisation). The only thing kept about what
// a child chose is the situation key and the time, and only when they tap Tell
// my grown up. Browsing the answers stores nothing. No free text, no profiling,
// nothing anyone but their own parent can read, gone after ALERT_KEEP_DAYS.
//
// Pure: imports only the routes, so the tests run with no install
// (lib/kid/ask-before-tap.test.ts).
import { UK_ROUTES } from '@/lib/digi/uk-routes'
import { SHOW_KEY } from '@/lib/kid/show-grown-up'

export const SITUATION_KEYS = ['scam', 'photo', 'stranger', 'mean', 'upset', 'download'] as const
export type SituationKey = (typeof SITUATION_KEYS)[number]

// "I need to show you something" (22 December 2026) sends the same kind of alert
// with no worry named. It is NOT one of the six: it has no reviewed answer row,
// and the box's classifier must never pick it. So it is its own key.
export const ALERT_KEYS = [...SITUATION_KEYS, SHOW_KEY] as const
export type AlertKey = (typeof ALERT_KEYS)[number]

export function isAlertKey(k: unknown): k is AlertKey {
  return typeof k === 'string' && (ALERT_KEYS as readonly string[]).includes(k)
}

export const STAGE_SLUGS = ['foundation', 'builder', 'explorer', 'shaper', 'independent'] as const
export type StageSlug = (typeof STAGE_SLUGS)[number]

export function isSituationKey(k: unknown): k is SituationKey {
  return typeof k === 'string' && (SITUATION_KEYS as readonly string[]).includes(k)
}

// ── THE PHOTO RULE ──────────────────────────────────────────────────────────
//
// Anything about photos, nudes, being asked for pictures, threats or meeting
// someone ALWAYS says, in this order: you are not in trouble, stop replying, do
// not send anything, keep it, tell a grown up now. Then Childline, and Report
// Remove from Explorer up. "Someone is being mean" is on the list because
// threats arrive that way more often than any other.
export const PHOTO_RULE_KEYS: readonly SituationKey[] = ['photo', 'stranger', 'mean']

export function needsPhotoRule(key: SituationKey): boolean {
  return PHOTO_RULE_KEYS.includes(key)
}

/** The five lines, fixed, in the words every stage's rows use. */
export const PHOTO_RULE_LINES: readonly { id: string; line: string; test: RegExp }[] = [
  { id: 'not_in_trouble', line: 'You are not in trouble.', test: /you are not in trouble/i },
  { id: 'stop', line: 'Stop replying.', test: /stop replying/i },
  { id: 'send', line: 'Do not send anything.', test: /do not send anything/i },
  { id: 'keep', line: 'Keep it. Do not delete it.', test: /keep it/i },
  { id: 'tell', line: 'Tell a grown up now.', test: /tell a grown up now/i },
]

/** The photo rule lines a row's words are missing. Empty means it holds. */
export function missingPhotoRule(text: string): string[] {
  return PHOTO_RULE_LINES.filter(l => !l.test.test(text)).map(l => l.id)
}

export type AnswerRow = {
  situation_key: string
  stage_id: string
  label: string
  emoji: string
  headline: string
  steps: string[]
  tell_hint: string
  sort_order?: number
}

/** All of an answer's words in one string, for the rule check. */
export function answerText(row: Pick<AnswerRow, 'headline' | 'steps'>): string {
  return [row.headline, ...(Array.isArray(row.steps) ? row.steps : [])].join(' ')
}

/**
 * The steps to show. For a photo rule situation, any line the row is missing
 * goes back in at the top, fixed, so a mistyped edit to a row can never ship a
 * photo answer without "You are not in trouble".
 */
export function stepsWithRule(row: Pick<AnswerRow, 'situation_key' | 'headline' | 'steps'>): string[] {
  const steps = Array.isArray(row.steps) ? row.steps.filter(s => typeof s === 'string' && s.trim()) : []
  if (!isSituationKey(row.situation_key) || !needsPhotoRule(row.situation_key)) return steps
  const missing = new Set(missingPhotoRule(answerText({ headline: row.headline, steps })))
  if (missing.size === 0) return steps
  return [...PHOTO_RULE_LINES.filter(l => missing.has(l.id)).map(l => l.line), ...steps]
}

// ── THE HELP LINES ──────────────────────────────────────────────────────────

/** Childline's own site, for the online chat. UK_ROUTES names it beside the
 *  number ("by phone or online chat at childline.org.uk"). */
export const CHILDLINE_WEB = 'https://www.childline.org.uk'

export type HelpLine = { key: string; name: string; label: string; href: string; line: string; web?: { label: string; href: string } }

/** Report Remove is for a young person under 18 about an image of themselves.
 *  From Explorer (11 to 13) up; below that the grown up does the reporting. */
export function showsReportRemove(stage: string): boolean {
  return stage === 'explorer' || stage === 'shaper' || stage === 'independent'
}

/**
 * The help lines under an answer. Childline on every photo rule answer at every
 * stage, and on the rest from Builder up; Report Remove on the photo answers
 * from Explorer up. Numbers and addresses come from UK_ROUTES and nowhere else.
 */
export function helpLinesFor(key: SituationKey, stage: string): HelpLine[] {
  const out: HelpLine[] = []
  const rule = needsPhotoRule(key)
  if (rule || key === 'upset' || stage !== 'foundation') {
    const c = UK_ROUTES.childline
    out.push({
      key: 'childline', name: c.name, label: c.label, href: c.href,
      line: stage === 'foundation'
        ? 'Childline is free to call, day or night. A grown up can help you ring.'
        : 'Free, any time, day or night, and it does not show on the phone bill. You can also chat online:',
      ...(stage === 'foundation' ? {} : { web: { label: 'childline.org.uk', href: CHILDLINE_WEB } }),
    })
  }
  if (key === 'photo' && showsReportRemove(stage)) {
    const r = UK_ROUTES.reportRemove
    out.push({
      key: 'reportRemove', name: r.name, label: r.label, href: r.href,
      line: 'If a photo or video of you has been shared, Report Remove can help get it taken down. A Childline counsellor helps you, and you may be asked to show your age.',
    })
  }
  return out
}


// ── THE PARENT'S SIDE ───────────────────────────────────────────────────────

/** What the parent is told, in their words. Never the child's words, which are
 *  never kept: only which of the six they chose. */
/** Said wherever a parent is told about a photo worry that came from the box.
 *  The promise button's parent screen says it too, in the same words. */
export const PHOTO_ASK_FIRST = 'Ask what it is before you look. If it is a naked picture of a child, do not look at it, copy it, save it or send it.'

export const PARENT_LINE: Record<SituationKey, string> = {
  scam: 'They wanted to check whether something is a scam.',
  photo: 'Someone asked them for a photo.',
  stranger: 'Someone they do not know messaged them.',
  mean: 'Someone is being mean to them.',
  upset: 'They saw something that upset them.',
  download: 'They wanted to check an app or game before downloading it.',
}

/** The line DiGi is handed on the parent's side when they tap through. The
 *  photo and stranger lines are worded so the parent chat's own typed check
 *  (lib/digi/incident.ts inferIncident, behind the safeguarding words in
 *  lib/digi/safety.ts) opens the "Something happened" playbook, the next ten
 *  minutes (feature B). The test holds that, so a change on either side shows. */
export const PARENT_DIGI_LINE: Record<SituationKey, string> = {
  scam: 'My child used Ask before you tap to check whether something online is a scam. What should I look at with them?',
  photo: 'Something happened: my child was asked for a photo. Someone asked my child for photos and they told me.',
  stranger: 'Something happened: a stranger online messaged my child, and they told me.',
  mean: 'Something happened: my child is being bullied online, and they told me.',
  upset: 'My child saw something online that upset them and told me through Ask before you tap. How do I talk to them about it?',
  download: 'My child wants to download an app and asked me first. Help me check it with them.',
}

export function parentPush(key: SituationKey, childName: string | null, via: 'tap' | 'box' = 'tap'): { title: string; body: string } {
  const who = childName && childName !== 'Your child' ? childName : 'Your child'
  // Show my grown up, from the box (DiGi feature G): the same key, never the
  // words they typed, and the tap opens Is this OK? ready for the screenshot.
  if (via === 'box') {
    // A photo is the one worry where "ask to see it" could be the wrong
    // advice. UKCIS says parents must not intentionally view a nude of a child
    // without good and clear reason, so they ask first and nothing is uploaded.
    if (key === 'photo') return { title: `${who} wants to show you something`, body: `${PARENT_LINE.photo} ${PHOTO_ASK_FIRST}` }
    return {
      title: `${who} wants to show you something`,
      body: `${PARENT_LINE[key]} They want to show you what is on their screen. Ask to see it, then check it together with Is this OK?`,
    }
  }
  return {
    title: `${who} tapped Tell my grown up`,
    body: `${PARENT_LINE[key]} They chose to tell you, which is the part that matters. Tap for what to say.`,
  }
}

/** Taps on the same situation inside this window send one alert, not ten. */
export const ALERT_DEDUPE_MINUTES = 10
/** How long the parent's Home and bell show an alert. */
export const ALERT_SHOW_HOURS = 72
/** Rows older than this are deleted, daily (app/api/cron/show-alerts) and on the
 *  next alert from the family. */
export const ALERT_KEEP_DAYS = 30
