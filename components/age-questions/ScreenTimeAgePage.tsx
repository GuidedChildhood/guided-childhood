import Link from 'next/link'
import LandingUtm from '@/components/analytics/LandingUtm'

import { SITE_URL } from '@/lib/config/site'
import { JsonLd, faqPage } from '@/lib/seo/json-ld'
import { appBySlug } from '@/lib/app-safety/apps'
import { ageHref } from '@/lib/app-safety/age-keepers'
import { appPageTitle, appPath } from '@/lib/app-safety/content'
import { DEVICE_ISSUES } from '@/lib/content/device-issues'
import { GUIDES } from '@/lib/content/guides'
import { SOURCES } from '@/lib/age-questions/shared'
import { SCREEN_NOTES, guidanceAdvice, guidanceLine, hasAppAgePage, screenChanges, screenFaqs, screenStageLine } from '@/lib/age-questions/screen-time'
import { PHONE_AGES, SCREEN_AGES, SCREEN_HUB_PATH, ageCheckHref, phonePath, phoneTitle, screenPath, screenTitle, type ScreenAge } from '@/lib/age-questions/paths'

import StageStart from '@/components/marketing/StageStart'
import { START_LABELS, worriesForAgePage } from '@/lib/seo/stage-start'
import { AgeRow, Breadcrumb, Faqs, H1, H2, H3, LEAD, LINK, MoreLinks, NextStep, P, SMALL, ScriptLinks, Sources, WRAP } from './parts'

// /how-much-screen-time-for-a-<age>-year-old. Static, server rendered. The
// first sentence says plainly what UK guidance does and does not set at this
// age (lib/age-questions/screen-time.ts), then the pathway.

export default function ScreenTimeAgePage({ age }: { age: ScreenAge }) {
  const n = SCREEN_NOTES[age]
  const title = screenTitle(age)
  const qa = screenFaqs(age)
  const url = `${SITE_URL}${screenPath(age)}`
  const { changes } = screenChanges(age)
  const issues = n.issues.map(k => DEVICE_ISSUES.find(i => i.key === k)).filter(i => i !== undefined)
  const guides = n.guides.map(s => GUIDES.find(g => g.slug === s)).filter(g => g !== undefined)
  const apps = n.apps.map(appBySlug).filter(a => a !== null)
  const check = ageCheckHref(age, 'wont_put_down')
  const under5 = age <= 5

  return (
    <main style={WRAP}>
      <LandingUtm />
      <JsonLd data={[
        faqPage(qa),
        {
          '@context': 'https://schema.org', '@type': 'Article', headline: title, description: n.answer, dateModified: '2026-11-28',
          mainEntityOfPage: url, author: { '@id': `${SITE_URL}/#organization` }, publisher: { '@id': `${SITE_URL}/#organization` },
          citation: n.sources.map(k => SOURCES[k].url),
        },
        {
          '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'How much screen time should a child have?', item: `${SITE_URL}${SCREEN_HUB_PATH}` },
            { '@type': 'ListItem', position: 2, name: `Age ${age}`, item: url },
          ],
        },
      ]} />

      <Breadcrumb hub={SCREEN_HUB_PATH} hubLabel="Screen time by age" age={age} />
      <h1 style={H1}>{title}</h1>
      <p style={LEAD}>{n.answer}</p>
      <AgeRow ages={SCREEN_AGES} current={age} href={screenPath} label="Other ages" />

      {/* The check's worry question, asked here (30 November 2026): the page knows
          the age, so one tap opens the check on question two with both. */}
      <StageStart kind="worry" age={age} topic="screens" worries={worriesForAgePage('screen', age)} track={START_LABELS.screen} />

      <section aria-labelledby="guidance" style={{ marginTop: '36px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(18px, 4vw, 24px)' }}>
        <h2 id="guidance" style={{ ...H2, margin: '0 0 10px', fontSize: 'var(--text-xl)' }}>What UK guidance says at {age}</h2>
        <p style={P}>{guidanceLine(age)}</p>
        <p style={{ ...P, marginBottom: '8px' }}>{guidanceAdvice(age)}</p>
        <p style={{ ...SMALL, margin: 0 }}>
          {under5
            ? <>Read it at <a href={SOURCES.under5s.url} rel="noopener" target="_blank" style={LINK}>Best Start in Life</a> and the <a href={SOURCES.under5sNews.url} rel="noopener" target="_blank" style={LINK}>Department for Education announcement</a>.</>
            : <>Read the <a href={SOURCES.cmo.url} rel="noopener" target="_blank" style={LINK}>Chief Medical Officers&apos; advice</a> and the <a href={SOURCES.rcpch.url} rel="noopener" target="_blank" style={LINK}>RCPCH resources page</a>.</>}
        </p>
      </section>

      <section aria-labelledby="matters">
        <h2 id="matters" style={H2}>What matters more than minutes at {age}</h2>
        <h3 style={H3}>{n.matters.title}</h3>
        <p style={P}>{n.matters.text}</p>
        <h3 style={{ ...H3, marginTop: '22px' }}>What they are doing</h3>
        <p style={P}>{n.doing}</p>
        <h3 style={{ ...H3, marginTop: '22px' }}>Sleep</h3>
        <p style={P}>{n.sleep}</p>
      </section>

      <section aria-labelledby="ending">
        <h2 id="ending" style={H2}>When screen time ends</h2>
        <p style={P}>{n.ending}</p>
        <p style={{ ...P, marginBottom: '8px' }}>The words for it, word for word, written for this stage:</p>
        <ScriptLinks keys={n.scripts} track="screen-age-script" />
      </section>

      <section aria-labelledby="comes-up">
        <h2 id="comes-up" style={H2}>What comes up at {age}</h2>
        <p style={P}>The screen problems parents of {age} year olds raise most, and what works for each.</p>
        <div>
          {issues.map(i => {
            const guide = GUIDES.find(g => g.issueKey === i.key)
            return (
              <div key={i.key} style={{ padding: '16px 0', borderTop: '1px solid var(--border)' }}>
                <h3 style={H3}>{i.name}</h3>
                <p style={{ ...P, margin: guide ? '0 0 6px' : 0 }}>{i.response}</p>
                {guide && <Link href={`/guides/${guide.slug}`} data-track="screen-age-guide" style={{ ...LINK, ...SMALL, fontWeight: 700, color: 'var(--ink)' }}>Read the guide: {guide.question}</Link>}
              </div>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="earned">
        <h2 id="earned" style={H2}>Time they earn, on rules you set</h2>
        <p style={P}>
          In Guided Childhood your child has their own app, the star quest. Jobs earn stars, stars buy screen time at a rate you choose, and protected times such as bedtime and meals cannot be bought at any price. You can also give a small amount of time that is theirs every day, so the screen never becomes the only prize.
          {under5 ? ' At this age the paper star chart on the fridge does the same job without a device.' : ''}
        </p>
        <p style={{ ...P, margin: 0 }}>
          <Link href="/kids-app" style={LINK}>How the star quest works</Link>
          <span aria-hidden style={{ margin: '0 10px', color: 'var(--ink-muted)' }}>·</span>
          <Link href="/agreement" style={LINK}>The family agreement</Link>
        </p>
      </section>

      <section aria-labelledby="changes">
        <h2 id="changes" style={H2}>What changes at {age}</h2>
        <p style={P}>{changes}</p>
        <p style={SMALL}>{screenStageLine(age)}</p>
      </section>

      {apps.length > 0 && (
        <section aria-labelledby="apps">
          <h2 id="apps" style={{ ...H2, fontSize: 'var(--text-xl)' }}>The apps {age} year olds use most</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {apps.map(a => (
              <li key={a.slug}>
                <Link href={hasAppAgePage(age) ? ageHref(a.slug, age) : appPath(a.slug)} data-track="screen-age-app" style={LINK}>
                  {hasAppAgePage(age) ? appPageTitle(a, age) : appPageTitle(a)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Faqs items={qa} />

      <NextStep heading={`The next step at ${age}`} next={n.next} href={check} track="screen-age-cta" />

      <MoreLinks links={[
        ...guides.map(g => ({ href: `/guides/${g.slug}`, label: g.question })),
        ...((PHONE_AGES as readonly number[]).includes(age) ? [{ href: phonePath(age), label: phoneTitle(age) }] : []),
        ...SCREEN_AGES.filter(a => a !== age && Math.abs(a - age) === 1).map(a => ({ href: screenPath(a), label: screenTitle(a) })),
        { href: SCREEN_HUB_PATH, label: 'How much screen time should a child have? Every age' },
      ]} />

      <Sources keys={n.sources} extra={issues.map(i => ({ label: i.source.name, url: i.source.url }))} />
    </main>
  )
}
