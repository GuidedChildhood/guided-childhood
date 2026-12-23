import Link from 'next/link'
import LandingUtm from '@/components/analytics/LandingUtm'

import { SITE_URL } from '@/lib/config/site'
import { JsonLd, faqPage } from '@/lib/seo/json-ld'
import { AGE_NOTES } from '@/lib/app-safety/ages'
import { appBySlug } from '@/lib/app-safety/apps'
import { ageHref } from '@/lib/app-safety/age-keepers'
import { appPageTitle } from '@/lib/app-safety/content'
import { GUIDES } from '@/lib/content/guides'
import { PHONE_NOTES, phoneFaqs, phoneStageLine, policyLine } from '@/lib/age-questions/phone'
import { PHONE_AGES, PHONE_HUB_PATH, SCREEN_AGES, ageCheckHref, phonePath, phoneTitle, screenPath, screenTitle, type PhoneAge } from '@/lib/age-questions/paths'

import StageStart from '@/components/marketing/StageStart'
import { START_LABELS, worriesForAgePage } from '@/lib/seo/stage-start'
import { AgeRow, Breadcrumb, Faqs, H1, H2, LEAD, LINK, MoreLinks, NextStep, P, SMALL, ScriptLinks, Sources, Step, WRAP } from './parts'

// /should-my-<age>-year-old-have-a-phone. Server rendered and static: every
// word a search engine or an AI tool reads is in the HTML. The answer is the
// first sentence, a pathway for the age, never a yes or a no.

export default function PhoneAgePage({ age }: { age: PhoneAge }) {
  const n = PHONE_NOTES[age]
  const title = phoneTitle(age)
  const qa = phoneFaqs(age)
  const url = `${SITE_URL}${phonePath(age)}`
  const apps = n.apps.map(appBySlug).filter(a => a !== null)
  const guides = n.guides.map(s => GUIDES.find(g => g.slug === s)).filter(g => g !== undefined)
  const check = ageCheckHref(age, 'asking_for_phone')
  const policy = policyLine(age)

  return (
    <main style={WRAP}>
      <LandingUtm />
      <JsonLd data={[
        faqPage(qa),
        {
          '@context': 'https://schema.org', '@type': 'Article', headline: title, description: n.answer, dateModified: '2026-12-23',
          mainEntityOfPage: url, author: { '@id': `${SITE_URL}/#organization` }, publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Should my child have a phone?', item: `${SITE_URL}${PHONE_HUB_PATH}` },
            { '@type': 'ListItem', position: 2, name: `Age ${age}`, item: url },
          ],
        },
      ]} />

      <Breadcrumb hub={PHONE_HUB_PATH} hubLabel="Phone by age" age={age} />
      <h1 style={H1}>{title}</h1>
      <p style={LEAD}>{n.answer}</p>
      <AgeRow ages={PHONE_AGES} current={age} href={phonePath} label="Other ages" />

      {/* The check's worry question, asked here (30 November 2026): the page knows
          the age, so one tap opens the check on question two with both. */}
      <StageStart kind="worry" age={age} topic="a phone" worries={worriesForAgePage('phone', age)} track={START_LABELS.phone} />

      <section aria-labelledby="ready">
        <h2 id="ready" style={H2}>What {age} year olds are usually ready for</h2>
        <p style={P}>{n.readyFor}</p>
        <p style={SMALL}>{phoneStageLine(age)}</p>
        <p style={P}>{policy.text} <a href={policy.url} rel="noopener" target="_blank" style={LINK}>{policy.label}</a>.</p>
      </section>

      <section aria-labelledby="first">
        <h2 id="first" style={H2}>What to have in place first</h2>
        <p style={P}>Whatever the phone, three things make it land on a plan rather than an argument.</p>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <Step n={1} title="The family agreement">
            <p style={P}>{n.agreement}</p>
            <p style={{ ...SMALL, margin: 0 }}><Link href="/agreement" style={LINK}>The family agreement</Link> is one page of screen rules you write and sign together.</p>
          </Step>
          <Step n={2} title="Where the phone sleeps">
            <p style={{ ...P, margin: 0 }}>{n.sleeps}</p>
          </Step>
          <Step n={3} title="The words for the first phone">
            <p style={{ ...P, marginBottom: '8px' }}>Word for word scripts for this moment, written for this stage.</p>
            <ScriptLinks keys={n.scripts} track="phone-age-script" />
          </Step>
        </ol>
      </section>

      <section aria-labelledby="apps">
        <h2 id="apps" style={H2}>Which apps wait at {age}</h2>
        <p style={P}>{n.waits}</p>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '8px' }}>
          {apps.map(a => (
            <li key={a.slug}>
              <Link href={ageHref(a.slug, age)} data-track="phone-age-app" style={{ display: 'block', minHeight: '64px', padding: '12px 14px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '14px', textDecoration: 'none' }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{appPageTitle(a, age)}</span>
                <span style={{ ...SMALL, fontSize: 'var(--text-xs)' }}>Its own minimum age: {a.minAge.checked ? a.minAge.label : 'see its terms'}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="changes">
        <h2 id="changes" style={H2}>What changes at {age}</h2>
        <p style={P}>{AGE_NOTES[age].changes}</p>
      </section>

      <section aria-labelledby="everyone">
        <h2 id="everyone" style={H2}>When they say everyone else has one</h2>
        <p style={P}>{n.everyone}</p>
      </section>

      <Faqs items={qa} />

      <NextStep heading={`The next step at ${age}`} next={n.next} href={check} track="phone-age-cta" />

      <MoreLinks links={[
        ...guides.map(g => ({ href: `/guides/${g.slug}`, label: g.question })),
        ...((SCREEN_AGES as readonly number[]).includes(age) ? [{ href: screenPath(age), label: screenTitle(age) }] : []),
        ...PHONE_AGES.filter(a => a !== age && Math.abs(a - age) === 1).map(a => ({ href: phonePath(a), label: phoneTitle(a) })),
        { href: PHONE_HUB_PATH, label: 'Should my child have a phone? Every age' },
      ]} />

      <Sources keys={n.sources} extra={apps.map(a => ({ label: a.minAge.sourceName, url: a.minAge.sourceUrl }))} />
    </main>
  )
}
