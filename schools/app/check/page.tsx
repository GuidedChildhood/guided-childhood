import type { Metadata } from 'next'
import Link from 'next/link'
import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'
import { CHECKER_REGION, CHECKER_DISCLAIMER, OGL_LINE, outwardCode, looksLikePostcode } from '@gc/shared/schools-checker'
import { searchSchools } from '@/lib/checker/data'
import AreaWaitlist from './AreaWaitlist'
import { CHECKER_AREAS, CHECKER_GUIDES, CHECKER_GUIDES_LIVE } from '@/lib/checker/guides'

// THE REQUIREMENT CHECKER, THE DOOR (Phase 1, 1 December 2026).
//
// One box: school name or postcode. A GET form, so it works with no script,
// the back button behaves, and a result list can be bookmarked. Results show
// name, area, phase and the first half of the postcode, and NEVER a grade:
// nothing on this page compares one school with another (spec 2.3).
//
// This page is indexable and in the sitemap. The school pages it links to are
// not (app/check/[urn]/page.tsx). Search runs on the server only, needs three
// characters and returns twenty at most, so the directory cannot be pulled
// out of it in one go (spec risk 10).

export const metadata: Metadata = {
  title: 'Free online safety checklist for schools: what your school needs in place',
  description: 'Find your school and get a plain checklist of what it needs in place for online safety, RSHE, phones, filtering and monitoring, with the date and the official source for every line. Free, no sign up.',
  alternates: { canonical: 'https://schools.guidedchildhood.com/check' },
}

export const dynamic = 'force-dynamic'

const eyebrow: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)',
}
const body: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.65,
}

const PHASE_WORDS: Record<string, string> = {
  Primary: 'Primary', Secondary: 'Secondary', Special: 'Special school', Nursery: 'Nursery school', 'Alternative provision': 'Alternative provision',
}

function regionList(): string {
  const las = CHECKER_REGION.localAuthorities
  return `${las.slice(0, -1).join(', ')} and ${las[las.length - 1]}`
}

export default async function CheckPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams
  const q = (typeof query.q === 'string' ? query.q : '').trim().slice(0, 80)
  const searched = q.length > 0
  const tooShort = searched && q.length < 3
  const { hits, failed } = searched && !tooShort ? await searchSchools(q) : { hits: [], failed: false }

  return (
    <main style={{ minHeight: '70vh', background: 'var(--cream)', padding: PAGE_SHELL }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <p style={{ ...eyebrow, marginBottom: '12px' }}>Free online safety checklist for your school</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.hero, color: 'var(--ink)', marginBottom: 'var(--space-4)', textWrap: 'balance' }}>
          What your school needs in place for online safety, and where it says so.
        </h1>
        <p style={{ ...body, fontSize: PAGE.lead.fontSize, marginBottom: 'var(--space-5)', maxWidth: '620px' }}>
          Safeguarding, RSHE, phones, filtering and monitoring, what Ofsted looks at, and what is coming next. Every line has its date, what to have ready, and a link to the official source.
        </p>

        <form action="/check" method="get" role="search" style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
          <label htmlFor="checker-q" className="sr-only">School name or postcode</label>
          <input
            id="checker-q"
            name="q"
            className="input"
            defaultValue={q}
            placeholder="School name or postcode"
            autoComplete="off"
            minLength={3}
            maxLength={80}
            style={{ flex: '1 1 260px', fontSize: 'var(--text-md)', minHeight: '52px' }}
          />
          <button type="submit" className="btn btn-gold" style={{ minHeight: '52px', flex: '0 0 auto' }}>Find my school</button>
        </form>
        <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginBottom: 'var(--space-6)' }}>
          Starting with state funded schools in {regionList()}.
        </p>

        {tooShort && (
          <p role="status" style={{ ...body, marginBottom: 'var(--space-5)' }}>Type at least three letters of the name, or the first part of the postcode.</p>
        )}

        {failed && (
          <p role="status" style={{ ...body, marginBottom: 'var(--space-5)' }}>The search did not answer just now. Try again in a minute, or email hello@guidedchildhood.com with your school and we will send the checklist by hand.</p>
        )}

        {searched && !tooShort && !failed && hits.length > 0 && (
          <section aria-label="Schools found" style={{ marginBottom: 'var(--space-6)' }}>
            <p style={{ ...eyebrow, marginBottom: 'var(--space-2)' }}>{hits.length === 20 ? 'The first 20 matches' : `${hits.length} ${hits.length === 1 ? 'match' : 'matches'}`}</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-card)', overflow: 'hidden' }}>
              {hits.map((s, i) => (
                <li key={s.urn} style={{ borderTop: i ? '1px solid var(--border)' : 'none' }}>
                  <Link href={`/check/${s.urn}`} className="gc-check-row" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: '16px 18px', textDecoration: 'none', minHeight: '64px' }}>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.3 }}>{s.name}</span>
                      <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: '2px' }}>
                        {[s.phase ? PHASE_WORDS[s.phase] ?? s.phase : null, s.town, s.la_name, outwardCode(s.postcode)].filter(Boolean).join(', ')}
                      </span>
                    </span>
                    <span aria-hidden style={{ color: 'var(--ink-muted)', fontWeight: 900, fontSize: 'var(--text-lg)' }}>›</span>
                  </Link>
                </li>
              ))}
            </ul>
            <style>{`.gc-check-row:hover, .gc-check-row:focus-visible { background: var(--tint-butter); }`}</style>
          </section>
        )}

        {searched && !tooShort && !failed && hits.length === 0 && (
          <section aria-label="No school found" style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '24px', marginBottom: 'var(--space-6)' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', marginBottom: 'var(--space-2)' }}>
              {looksLikePostcode(q) ? `No school with a postcode starting ${q.toUpperCase()} yet` : `No school called “${q}” yet`}
            </h2>
            <p style={{ ...body, marginBottom: 'var(--space-4)' }}>
              We are starting in {CHECKER_REGION.name}: {regionList()}. If your school is there, try part of its name or its postcode. If it is somewhere else, leave your email and we will tell you when your area is in.
            </p>
            <AreaWaitlist defaultWhere={q} />
          </section>
        )}

        {!searched && (
          <section aria-label="What you get" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
            {[
              ['Only what applies to you', 'A primary sees primary lines, a secondary with a sixth form sees its own. Nothing about another school, ever.'],
              ['The source on every line', 'Each line links to the guidance or the law it comes from, with the date it was last checked.'],
              ['Yours to keep', 'Tick what you already have, print it for governors, or have it emailed as a PDF.'],
            ].map(([h, b]) => (
              <div key={h} style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '20px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', marginBottom: '6px' }}>{h}</h2>
                <p style={{ ...body, fontSize: 'var(--text-sm)' }}>{b}</p>
              </div>
            ))}
          </section>
        )}

        {/* The plain guides and the area pages (lib/checker/guides.ts), linked
            from here once the data gate opens, so search engines and readers
            can walk from the checker to every one of them. */}
        {!searched && CHECKER_GUIDES_LIVE && (
          <nav aria-label="Plain guides" style={{ marginBottom: 'var(--space-6)' }}>
            <p style={{ ...eyebrow, marginBottom: 'var(--space-2)' }}>Plain guides</p>
            <ul style={{ ...body, fontSize: 'var(--text-base)', margin: '0 0 var(--space-3)', paddingLeft: 'var(--space-4)', display: 'grid', gap: 'var(--space-1)' }}>
              {CHECKER_GUIDES.map(g => <li key={g.slug}><Link href={`/check/${g.slug}`} style={{ color: 'var(--ink)', fontWeight: 700 }}>{g.h1}</Link></li>)}
            </ul>
            <p style={{ ...body, fontSize: 'var(--text-sm)' }}>
              By area:{' '}
              {CHECKER_AREAS.map((a, i) => <span key={a.slug}>{i > 0 && ', '}<Link href={`/check/area/${a.slug}`} style={{ color: 'var(--ink)', fontWeight: 700 }}>{a.name}</Link></span>)}
            </p>
          </nav>
        )}

        <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
          {CHECKER_DISCLAIMER} {OGL_LINE}
        </p>
      </div>
    </main>
  )
}
