import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'
import { TOPICS, type Topic } from '@gc/shared/schools-checker'
import { countAreaSchools, getRequirements } from '@/lib/checker/data'
import { CHECKER_AREAS, SCHOOLS_BASE, areaBySlug, areaDescription, areaMetaTitle } from '@/lib/checker/guides'
import { Breadcrumb, CheckSearch, GuideFoot, JsonLd, PilotCard, PUBLISHER, SourceLink, body, breadcrumbLd, card, eyebrow, h2, seoMetadata } from '../../GuideKit'

// ONE PAGE PER LOCAL AUTHORITY IN THE CHECKER'S REGION (1 December 2026).
//
// For the head who searches "online safety requirements schools Somerset".
// Built from the checker's own data: how many open schools its directory
// holds in the area, by phase, and the topics its register covers. Until the
// directory is loaded it shows the sourced counts from Ofsted's management
// information instead (facts B1 and B2).
//
// What it never does: name a school, show any school's grade, rank schools,
// or set one area against another or against England. It reads counts only;
// scripts/check-schools-checker-seo.mjs fails if this file ever reads an
// inspection.

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const revalidate = 3600

export function generateStaticParams() {
  return CHECKER_AREAS.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Params) {
  const area = areaBySlug((await params).slug)
  if (!area) return {}
  return seoMetadata({ path: `/check/area/${area.slug}`, title: areaMetaTitle(area), description: areaDescription(area), type: 'website' })
}

const PHASE_WORDS: Record<string, string> = {
  Primary: 'primary', Secondary: 'secondary', Special: 'special', Nursery: 'nursery', 'Alternative provision': 'alternative provision', 'All-through': 'all through', Other: 'other',
}

/** Topics that have a plain guide of their own. */
const TOPIC_GUIDE: Partial<Record<Topic, string>> = {
  online_safety: '/check/ofsted-online-safety',
  rshe: '/check/rshe-online-safety',
  phones: '/check/mobile-phones-in-schools',
  ofsted: '/check/ofsted-online-safety',
}

export default async function AreaPage({ params }: Params) {
  const area = areaBySlug((await params).slug)
  if (!area) notFound()
  const [live, register] = await Promise.all([countAreaSchools(area.name), getRequirements()])
  const path = `/check/area/${area.slug}`

  const ld = [
    breadcrumbLd([{ name: 'Online safety checklist', path: '/check' }, { name: `Schools in ${area.name}`, path }]),
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: areaMetaTitle(area),
      description: areaDescription(area),
      url: `${SCHOOLS_BASE}${path}`,
      about: { '@type': 'AdministrativeArea', name: area.name },
      publisher: PUBLISHER,
    },
  ]

  return (
    <main style={{ minHeight: '70vh', background: 'var(--cream)', padding: PAGE_SHELL }}>
      <JsonLd data={ld} />
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <Breadcrumb here={`Schools in ${area.name}`} />
        <p style={{ ...eyebrow, marginBottom: '12px' }}>For heads, DSLs and PSHE leads in {area.name}</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.hero, color: 'var(--ink)', marginBottom: 'var(--space-4)', textWrap: 'balance' }}>
          What schools in {area.name} need in place for online safety
        </h1>
        <p style={{ ...body, fontSize: PAGE.lead.fontSize, marginBottom: 'var(--space-5)', maxWidth: '640px' }}>
          The rules are national, so a school in {area.name} answers to the same lines as any school in England. The online safety checklist turns them into one plain list for your school, with the date and the official source for every line.
        </p>

        <CheckSearch heading={`Find your school in ${area.name}`} />

        <section style={{ marginTop: 'var(--space-6)' }}>
          <h2 style={h2}>The schools it covers</h2>
          {live ? (
            <p style={{ ...body, color: 'var(--ink)' }}>
              The checklist covers <strong>{live.total}</strong> open state funded schools in {area.name}:{' '}
              {live.byPhase.map((p, i) => (
                <span key={p.phase}>{i > 0 && (i === live.byPhase.length - 1 ? ' and ' : ', ')}{p.count} {PHASE_WORDS[p.phase] ?? p.phase.toLowerCase()}</span>
              ))}.
            </p>
          ) : (
            <p style={{ ...body, color: 'var(--ink)' }}>
              Ofsted&rsquo;s data lists <strong>{area.openSchools}</strong> open state funded schools in {area.name}, and the checklist is built for every one of them.
            </p>
          )}
          <p style={{ ...body, marginTop: 'var(--space-3)' }}>
            In Ofsted&rsquo;s data as at 31 October 2026, {area.reportCards} of the {area.openSchools} open schools had a published report card inspection under the renewed framework. The others are still on an earlier inspection, or not yet inspected. Ofsted publishes no schedule, so the visit could come in any term, and the useful thing is to have your evidence ready now.
          </p>
          <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: 'var(--space-3)' }}>
            Counts only. We never name a school, show a grade or compare one place with another. Source: <SourceLink k="ofstedMi" />
          </p>
        </section>

        <section style={{ marginTop: 'var(--space-6)' }}>
          <h2 style={h2}>What the checklist covers</h2>
          <p style={{ ...body, marginBottom: 'var(--space-3)' }}>
            {register.length > 0
              ? `${register.length} lines in all, grouped like this. Your school sees only the ones that apply to its phase and type.`
              : 'The lines are grouped like this. Your school sees only the ones that apply to its phase and type.'}
          </p>
          <ul style={{ ...card, listStyle: 'none', margin: 0, padding: 0, overflow: 'hidden' }}>
            {TOPICS.map((t, i) => {
              const guide = TOPIC_GUIDE[t.id]
              return (
                <li key={t.id} style={{ borderTop: i ? '1px solid var(--border)' : 'none', padding: '14px 18px', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1) var(--space-3)', alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{t.title}</span>
                  {guide && <Link href={guide} style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink)', textUnderlineOffset: '3px' }}>Plain guide ›</Link>}
                </li>
              )
            })}
          </ul>
        </section>

        <PilotCard />
        <GuideFoot current={path} />
      </div>
    </main>
  )
}
