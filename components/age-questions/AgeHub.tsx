import Link from 'next/link'
import LandingUtm from '@/components/analytics/LandingUtm'

import { SITE_URL } from '@/lib/config/site'
import { GUIDES } from '@/lib/content/guides'
import { JsonLd, faqPage } from '@/lib/seo/json-ld'
import { PHONE_HUB, SCREEN_HUB } from '@/lib/age-questions/hubs'
import { PHONE_NOTES } from '@/lib/age-questions/phone'
import { SCREEN_NOTES } from '@/lib/age-questions/screen-time'
import { PHONE_AGES, PHONE_HUB_PATH, SCREEN_AGES, SCREEN_HUB_PATH, phonePath, phoneTitle, screenPath, screenTitle } from '@/lib/age-questions/paths'
import type { SourceKey } from '@/lib/age-questions/shared'

import { Faqs, H1, H2, LEAD, LINK, MoreLinks, NextStep, P, SMALL, Sources, WRAP } from './parts'

// The two hubs: the question without an age, answered in the first sentence,
// then every age as a card that says the step for that year in a few words.

type Hub = {
  kind: 'phone' | 'screen'
  path: string
  copy: typeof PHONE_HUB | typeof SCREEN_HUB
  ages: readonly number[]
  label: (age: number) => string
  href: (age: number) => string
  title: (age: number) => string
  next: string
  more: { href: string; label: string }[]
  sources: SourceKey[]
}

function guideLinks(slugs: string[]): { href: string; label: string }[] {
  return slugs.flatMap(s => {
    const g = GUIDES.find(x => x.slug === s)
    return g ? [{ href: `/guides/${g.slug}`, label: g.question }] : []
  })
}

const HUBS: Record<'phone' | 'screen', Hub> = {
  phone: {
    kind: 'phone', path: PHONE_HUB_PATH, copy: PHONE_HUB, ages: PHONE_AGES,
    label: a => PHONE_NOTES[a as keyof typeof PHONE_NOTES].hubLabel, href: phonePath, title: phoneTitle,
    next: 'Pick your child\'s age above and read what to have in place first. If the phone is close, write down together what it would be for.',
    more: [
      ...guideLinks(['when-should-my-child-get-a-phone', 'phone-in-bedroom-at-night', 'what-age-social-media', 'class-whatsapp-group']),
      { href: SCREEN_HUB_PATH, label: SCREEN_HUB.title },
      { href: '/app-safety-guide', label: 'Is it safe for my child? Every app, by age' },
    ],
    sources: ['ofcom'],
  },
  screen: {
    kind: 'screen', path: SCREEN_HUB_PATH, copy: SCREEN_HUB, ages: SCREEN_AGES,
    label: a => SCREEN_NOTES[a as keyof typeof SCREEN_NOTES].hubLabel, href: screenPath, title: screenTitle,
    next: 'Pick your child\'s age above and read what matters more than minutes that year. Tonight, agree where the screens sleep.',
    more: [
      ...guideLinks(['screen-time-arguments', 'meltdown-when-screen-time-ends', 'angry-after-screen-time', 'teenager-screen-time-battle']),
      { href: PHONE_HUB_PATH, label: PHONE_HUB.title },
      { href: '/kids-app', label: 'How the star quest works: jobs earn stars, stars buy screen time' },
    ],
    sources: ['under5s', 'under5sNews', 'cmo', 'rcpch'],
  },
}

export default function AgeHub({ kind }: { kind: 'phone' | 'screen' }) {
  const hub = HUBS[kind]
  const url = `${SITE_URL}${hub.path}`
  return (
    <main style={WRAP}>
      <LandingUtm />
      <JsonLd data={[
        faqPage(hub.copy.faqs),
        {
          '@context': 'https://schema.org', '@type': 'CollectionPage', name: hub.copy.title, description: hub.copy.description, url,
          publisher: { '@id': `${SITE_URL}/#organization` },
          hasPart: hub.ages.map(a => ({ '@type': 'WebPage', name: hub.title(a), url: `${SITE_URL}${hub.href(a)}` })),
        },
      ]} />

      <nav aria-label="Breadcrumb" style={{ ...SMALL, marginBottom: '22px' }}>
        <Link href="/guides" style={LINK}>Guides</Link>
        <span aria-hidden style={{ margin: '0 8px' }}>/</span>
        <span>{kind === 'phone' ? 'Phone by age' : 'Screen time by age'}</span>
      </nav>
      <h1 style={H1}>{hub.copy.title}</h1>
      <p style={LEAD}>{hub.copy.answer}</p>

      <section aria-labelledby="ages">
        <h2 id="ages" style={{ ...H2, marginTop: '36px' }}>Pick your child&apos;s age</h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
          {hub.ages.map(a => (
            <li key={a}>
              <Link href={hub.href(a)} data-track={`${kind}-hub-age`} style={{ display: 'block', height: '100%', minHeight: '88px', padding: '14px 16px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '14px', textDecoration: 'none', boxSizing: 'border-box' }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', marginBottom: '4px' }}>Age {a}</span>
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', lineHeight: 1.45, color: 'var(--ink-soft)' }}>{hub.label(a)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {kind === 'phone' ? (
        <section aria-labelledby="first">
          <h2 id="first" style={H2}>Three things first, at any age</h2>
          <p style={P}>A family agreement you write together. Where the phone sleeps at night, outside the bedroom, the adults&apos; phones too. And the promise, said out loud, that telling you about a problem online will never cost them the phone.</p>
          <p style={{ ...P, margin: 0 }}><Link href="/agreement" style={LINK}>The family agreement</Link> is one page you write and sign together.</p>
        </section>
      ) : (
        <section aria-labelledby="guidance">
          <h2 id="guidance" style={H2}>What UK guidance does and does not say</h2>
          <p style={P}>For under 5s, the Department for Education&apos;s guidance of March 2026 says to try to keep screen time to one hour a day for children aged 2 to 5, less if possible, to avoid screens in the hour before bed, and to keep bedrooms and mealtimes free from screens. For children under 2 it says to avoid screens apart from shared activities with family.</p>
          <p style={P}>For school age children there is no UK number. The UK Chief Medical Officers found the research &quot;insufficiently conclusive&quot; in 2019 to set guidelines on how much screen use is best, and advised screen free meal times and leaving phones outside the bedroom at bedtime. The Royal College of Paediatrics and Child Health sets no number either: its 2019 guide has been superseded and archived, and it does not currently formally endorse any screen time resources.</p>
        </section>
      )}

      <Faqs items={hub.copy.faqs} />

      <NextStep heading="The next step" next={hub.next} href={`/starter-pack?worry=${kind === 'phone' ? 'asking_for_phone' : 'wont_put_down'}`} track={`${kind}-hub-cta`} />

      <MoreLinks links={hub.more} />
      <Sources keys={hub.sources} />
    </main>
  )
}
