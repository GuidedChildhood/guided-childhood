import { SITE_URL } from '@/lib/config/site'
import { GUIDES, withIssue } from '@/lib/content/guides'
import { APPS } from '@/lib/app-safety/apps'
import { appFaqs } from '@/lib/app-safety/app-faqs'
import { banFaq } from '@/lib/app-safety/ban-2027'
import { HUB_PATH, appPath, directAnswer, leadControl, minAgeLine, ratingsLine } from '@/lib/app-safety/content'
import { PHONE_HUB, SCREEN_HUB } from '@/lib/age-questions/hubs'
import { PHONE_AGES, PHONE_HUB_PATH, SCREEN_AGES, SCREEN_HUB_PATH, phonePath, phoneTitle, screenPath, screenTitle } from '@/lib/age-questions/paths'
import { PHONE_NOTES } from '@/lib/age-questions/phone'
import { SCREEN_NOTES, guidanceAdvice, guidanceLine } from '@/lib/age-questions/screen-time'
import { SOURCES } from '@/lib/age-questions/shared'

// /llms-full.txt: THE ANSWERS THEMSELVES, FOR AI ANSWER ENGINES.
//
// 28 November 2026. /llms.txt is the map: what the site is and which pages
// matter. This is the companion the llms.txt convention (llmstxt.org) names:
// the content in plain text, so ChatGPT, Perplexity, Claude, Gemini and
// Copilot can quote an answer with its source without crawling 300 pages.
//
// Every line is built from the same data the pages show (lib/app-safety and
// lib/content/guides.ts), so it cannot say anything the page does not. The
// paid scripts are named only by the guide pages, never printed here.

export const dynamic = 'force-static'

const url = (path: string) => `${SITE_URL}${path}`

export function GET() {
  const lines: string[] = [
    '# Guided Childhood: answers for parents',
    '',
    '> Plain answers to the screen, phone and app questions UK parents ask, from Guided Childhood. Every app fact links to the company, rating body or store page it came from. Advice is given as a pathway for a child\'s age, never a yes or no. Each answer ends at a free three question stage check: ' + url('/starter-pack'),
    '',
    `The map of the site is at ${url('/llms.txt')}.`,
    '',
    '## Guides',
    '',
  ]

  for (const g of GUIDES) {
    const { issue } = withIssue(g)
    lines.push(
      `### ${g.question}`,
      '',
      `${g.ages}. ${url(`/guides/${g.slug}`)}`,
      '',
      g.intro,
      '',
      ...(g.steps ? [`${g.steps.q}`, ...g.steps.items.map((s, i) => `${i + 1}. ${s.title}. ${s.body}`), ''] : []),
      g.why ? `${g.why.q} ${g.why.a}` : `Why it keeps happening: ${issue.mechanism}`,
      '',
      `What works: ${issue.response}`,
      '',
      `With a younger child: ${issue.prevent}`,
      '',
      `Source: ${issue.source.name}, ${issue.source.url}`,
      '',
    )
  }

  // The age question pages (28 November 2026), from lib/age-questions: the
  // same words the pages show, the scripts named only by their pages.
  lines.push('## Should my child have a phone? By age', '', `${url(PHONE_HUB_PATH)}`, '', PHONE_HUB.answer, '')
  for (const age of PHONE_AGES) {
    const n = PHONE_NOTES[age]
    lines.push(
      `### ${phoneTitle(age)}`,
      '',
      url(phonePath(age)),
      '',
      n.answer,
      '',
      `Usually ready for: ${n.readyFor}`,
      '',
      `First, the family agreement: ${n.agreement}`,
      '',
      `Where the phone sleeps: ${n.sleeps}`,
      '',
      `Which apps wait: ${n.waits}`,
      '',
      `Next step: ${n.next}`,
      '',
    )
  }
  lines.push(
    '## How much screen time? By age',
    '',
    `${url(SCREEN_HUB_PATH)}`,
    '',
    SCREEN_HUB.answer,
    '',
    `Sources: ${[SOURCES.under5s, SOURCES.under5sNews, SOURCES.cmo, SOURCES.rcpch].map(s => `${s.label}, ${s.url}`).join('; ')}`,
    '',
  )
  for (const age of SCREEN_AGES) {
    const n = SCREEN_NOTES[age]
    lines.push(
      `### ${screenTitle(age)}`,
      '',
      url(screenPath(age)),
      '',
      n.answer,
      '',
      `UK guidance: ${guidanceLine(age)} ${guidanceAdvice(age)}`,
      '',
      `What matters more than minutes: ${n.matters.text}`,
      '',
      `When it ends: ${n.ending}`,
      '',
      `Sleep: ${n.sleep}`,
      '',
      `Next step: ${n.next}`,
      '',
    )
  }

  lines.push('## App safety guide', '', `Every app, with a page for each age from 6 to 15: ${url(HUB_PATH)}`, '')

  for (const a of APPS) {
    const control = leadControl(a)
    lines.push(
      `### Is ${a.name} safe for children?`,
      '',
      `${url(appPath(a.slug))}, checked ${a.checked}.`,
      '',
      `${a.whatItIs}`,
      '',
      directAnswer(a, null),
      '',
      `Minimum age: ${minAgeLine(a)} Source: ${a.minAge.sourceUrl}`,
      '',
      `Ratings: ${ratingsLine(a)}`,
      '',
      'What to know:',
      ...a.risks.map(r => `- ${r.title}: ${r.detail} (${r.sourceUrl})`),
      '',
      'Settings:',
      ...a.controls.map(c => `- ${c.name}: ${c.what} (${c.sourceUrl})`),
      '',
      ...(control ? [`Start with: ${control}.`, ''] : []),
      ...[banFaq(a), ...appFaqs(a.slug)].flatMap(f => f ? [`Q: ${f.q}`, `A: ${f.a} (${f.sourceUrl})`, ''] : []),
    )
  }

  lines.push('## Contact', '', '- hello@guidedchildhood.com', '')

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
