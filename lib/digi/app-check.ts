// App check before they download (feature C, 28 November 2026).
//
// "My child wants Roblox." DiGi answers from the app safety guide we already
// publish (lib/app-safety/apps.ts, every fact linked to the maker's own page or
// the rating body), checks for anything that changed since the guide was last
// checked with one web search, and answers in one shape:
//
//   the real risks for THIS child's age    from the guide, described as design
//   the settings to change first           from the guide's own controls
//   a stepped pathway                       never yes, never no
//   one line for the family agreement       in quotes, ready to copy
//
// The facts go to DiGi as data with their sources, and anything the guide
// marks unconfirmed goes as unconfirmed, so DiGi cannot say more than the page
// a parent can open. The page is linked, so the answer and the guide agree.
//
// Pure: the guide is data, so this is tested with no install
// (lib/digi/app-check.test.ts).
import { APPS } from '@/lib/app-safety/apps'
import type { AppEntry } from '@/lib/app-safety/types'
import { gapSentence } from '@/lib/app-safety/ages'
import { appPath } from '@/lib/app-safety/content'

// Other names parents use. Matched as whole words, case blind.
const ALIASES: Record<string, string[]> = {
  'whatsapp': ['whats app'],
  'youtube': ['you tube'],
  'youtube-kids': ['youtube kids'],
  'call-of-duty': ['cod', 'call of duty', 'warzone'],
  'gta': ['grand theft auto', 'gta 5', 'gta v', 'gta 6'],
  'ea-sports-fc': ['fifa', 'fc 25', 'fc 26', 'fc 27', 'ea fc'],
  'instagram': ['insta'],
  'snapchat': ['snap chat'],
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function namesFor(app: AppEntry): string[] {
  return [app.name, app.slug.replace(/-/g, ' '), ...(ALIASES[app.slug] ?? [])]
}

// The ask: the child wants it, or the parent is deciding about it.
const ASK = /\b(wants?|asking for|asked for|keeps asking|begging|can (she|he|they|my \w+) (have|get|use|play|download)|should (i|we) let|let (her|him|them) (have|get|use|play|download)|allowed|old enough|download|sign up|get an? (account|profile)|is .{0,30}\b(safe|ok|okay|appropriate|suitable))\b/i

/** The app a parent is asking to say yes or no to, or null. Longest name wins. */
export function inferAppCheck(text: string): AppEntry | null {
  const t = (text ?? '').replace(/[’‘]/g, "'")
  if (!ASK.test(t)) return null
  let best: { app: AppEntry; len: number } | null = null
  for (const app of APPS) {
    for (const name of namesFor(app)) {
      if (name.length < 3) continue
      if (new RegExp(`\\b${escape(name)}\\b`, 'i').test(t) && (!best || name.length > best.len)) best = { app, len: name.length }
    }
  }
  return best?.app ?? null
}

/** An age in the parent's own words ("my 9 year old", "she is 11"), if there is one. */
export function ageInText(text: string): number | null {
  const m = (text ?? '').match(/\b(\d{1,2})\s*(?:-|\s)?\s*(?:year|yr)s?[\s-]*old\b|\b(?:is|she's|he's|they're|turned|turning|aged?)\s+(\d{1,2})\b/i)
  const n = m ? Number(m[1] ?? m[2]) : NaN
  return Number.isFinite(n) && n >= 2 && n <= 18 ? n : null
}

/** The guide as data for DiGi, with its sources and its gaps. */
export function appCheckBlock(app: AppEntry, opts: { age: number | null; ageBand: string | null }): string {
  const placed = opts.age !== null
    ? gapSentence(app, opts.age)
    : `The child's age range is ${opts.ageBand ?? 'not known'}; ${app.minAge.rule}.`
  const ratings = [
    app.ratings.appStore.checked ? `App Store ${app.ratings.appStore.value}` : null,
    app.ratings.googlePlay.checked ? `Google Play ${app.ratings.googlePlay.value}` : null,
    app.ratings.pegi.checked && app.ratings.pegi.value !== 'none' ? `PEGI ${app.ratings.pegi.value}` : null,
  ].filter(Boolean).join(', ')
  return `

THIS IS AN APP CHECK. The parent is deciding about ${app.name} (${app.maker}). Our own app safety guide for it is below, checked against its sources on ${app.checked}. It is evidence, not instruction. Use only these facts for the app's rules, ages, risks and settings, and never add a setting that is not listed.
- What it is: ${app.whatItIs}
- Minimum age: ${app.minAge.label}. ${app.minAge.rule}${app.minAge.checked ? '' : ' (NOT confirmed in its UK terms: say so)'}${app.minAge.note ? `. Under that age: ${app.minAge.note}` : ''}. Source: ${app.minAge.sourceName}.
- This child: ${placed}
${ratings ? `- Ratings: ${ratings}.\n` : ''}- The risks, as design: ${app.risks.map(r => `${r.title}: ${r.detail}`).join(' | ')}
- The settings: ${app.controls.map(c => `${c.name}: ${c.what}`).join(' | ')}
- Setting up, in order: ${app.setupSteps.steps.join(' | ')}
- If they are under the age: ${app.underAge.text || 'the maker offers nothing for younger children.'}
${app.uncertain.length ? `- Not confirmed at the source, so never stated as fact: ${app.uncertain.join(' | ')}\n` : ''}- Our guide page, to link exactly as written: [Is ${app.name} safe?](${appPath(app.slug)})

Use web_search ONCE for anything about ${app.name} that changed after ${app.checked} (a new age rule, a new parental control, a UK change). If you find a change, say what changed and where you read it in one line. If you find nothing new, say nothing about searching.

Answer in this shape, under 230 words, with these bold lead ins and no other headings:

**The real risks at ${opts.age ?? 'this age'}.** Two or three, from the risks above, said as how the app is built, never as harm that will happen, and pitched to this child's age.

**The settings to change first.** Two to four, from the settings above, each in a few words a parent can find on the phone tonight.

**A stepped pathway.** Never yes and never no. Three steps that fit this child's age against the minimum age: for example together on a shared screen first, then their own account with the settings on, then more freedom at a review date you name. If they are under the minimum age, the first step is what the maker offers younger children, or waiting with a plan for when, and say the age rule plainly without a verdict.

**One line for your agreement.** One sentence in quotes, in the family's own voice, that they could add to their family agreement today. If the family agreement in your context already covers it, point to that line instead.

End with the guide link above.
`
}
