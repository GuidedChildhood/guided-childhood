import NoteOffer from '@/components/marketing/NoteOffer'
import { noteForGuide } from '@/lib/email/note-plan'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'
import { SITE_URL } from '@/lib/config/site'
import { DEFAULT_SHARE_IMAGE, absoluteUrl, pageMetadata } from '@/lib/seo/meta'
import { FOUNDER_AUTHOR, JsonLd, faqPage } from '@/lib/seo/json-ld'
import { GUIDES, guideBySlug, relatedGuides, STAGE_CHECK_HOOK } from '@/lib/content/guides'
import { appBySlug } from '@/lib/app-safety/apps'
import { HUB_PATH, appPageTitle, appPath } from '@/lib/app-safety/content'
import StageStart from '@/components/marketing/StageStart'
import AuthorCard from '@/components/app-safety/AuthorCard'
import GuideSheet from '@/components/problem-sheets/GuideSheet'
import { sheetTitle } from '@/lib/problem-sheets/list'
import GuideScript from '@/components/guides/GuideScript'
import { scriptFor } from '@/lib/content/guide-script'
import { START_LABELS, WORRY_FOR_ISSUE } from '@/lib/seo/stage-start'
import { getTaster, type Taster } from '@/lib/magnets/tasters'

// One guide. Everything below the intro comes from the guide's DEVICE_ISSUES
// entry, so a fix to the advice there reaches DiGi, the dashboard and this
// page together. The scripts are named and locked, never shown: they are the
// paid part (plans/2026-11-02-guides-plan.md).

export function generateStaticParams() {
  return GUIDES.map(g => ({ slug: g.slug }))
}

export const dynamicParams = false

// A rewritten guide shows one script, read from the database when the page is
// built. Rebuilt once a day, so a script edited in the library reaches the
// guide without a deploy.
export const revalidate = 86400

// The script read itself lives in lib/content/guide-script.ts, shared with
// /kids-app.

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guideBySlug(slug)
  if (!guide) return {}
  return pageMetadata({
    title: guide.question,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: 'article',
  })
}

const WRAP: CSSProperties = { maxWidth: '760px', margin: '0 auto', padding: '44px 16px 80px' }
// The ages line was butter on cream, about 1.7 to 1 contrast, and the source
// and "all guides" links were the dark butter at about 2.5 to 1: both under
// the 4.5 to 1 body text needs. Ink text, butter only as the underline, the
// same as the app safety pages (28 November 2026 quality pass).
const EYEBROW: CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 12px' }
const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.2, color: 'var(--ink)', margin: '40px 0 10px' }
const LIST_H2: CSSProperties = { ...H2, fontSize: 'var(--text-lg)', margin: '0 0 6px' }
const P: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 12px', maxWidth: '64ch' }
const LINK: CSSProperties = { color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }
const ROW_LINK: CSSProperties = { display: 'flex', alignItems: 'center', minHeight: '48px', padding: '10px 0', borderTop: '1px solid var(--border)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.35, color: 'var(--ink)', textDecoration: 'none' }

function LockIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <rect x="4" y="11" width="16" height="10" rx="2.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guideBySlug(slug)
  if (!guide) notFound()
  const { issue } = guide
  // A moment guide (Christmas morning) names the pages it builds on; those go
  // first under More guides, and the related list fills the rest.
  const links = guide.links ?? []
  const linked = new Set(links.map(l => l.href))
  const others = relatedGuides(guide, 6 + links.length).filter(g => !linked.has(`/guides/${g.slug}`)).slice(0, Math.max(0, 6 - links.length))
  // The printables that belong with this guide, live ones only (a taster on
  // hold has a noindex page and is not offered).
  const printables = (guide.printables ?? []).map(getTaster).filter(t => t !== null && t.status !== 'hold') as Taster[]
  const steps = guide.steps
  const apps = (guide.apps ?? []).map(appBySlug).filter(a => a !== null)
  // The page's own three sections as questions and answers, word for word as
  // shown, so an AI answer engine can quote the page whole (28 November 2026).
  // A moment guide says why in its own words, with its own question as the
  // heading; otherwise the plain wording of the issue's mechanism.
  const why = guide.why ?? { q: 'Why does this keep happening?', a: guide.plain?.mechanism ?? issue.mechanism }
  const works = guide.plain?.response ?? issue.response
  const younger = guide.plain?.prevent ?? issue.prevent
  // A rewritten guide (it sets `byAge`, `avoid` or `script`) carries the first
  // stage check question under the whole answer rather than under its first
  // paragraph, so the page reads as an answer before it reads as a door.
  const full = Boolean(guide.byAge || guide.avoid || guide.script)
  const script = guide.script ? await scriptFor(guide.script.id) : null
  const sheet = sheetTitle(guide.slug)
  // A guide may name the report its issue already cites. One link, not two.
  const extraSources = (guide.sources ?? []).filter(src => src.url !== issue.source.url)
  const stageStart = <StageStart kind="age" worry={WORRY_FOR_ISSUE[issue.key] ?? null} track={START_LABELS.guide} />
  const qa = [
    { q: guide.question, a: `${guide.intro} ${works}` },
    ...(steps ? [{ q: steps.q, a: steps.items.map(st => `${st.title}. ${st.body}`).join(' ') }] : []),
    ...(guide.byAge ? [{ q: guide.byAge.q, a: guide.byAge.items.map(i => `${i.age}: ${i.body}`).join(' ') }] : []),
    ...(guide.avoid ? [{ q: guide.avoid.q, a: guide.avoid.items.map(i => `${i.title}. ${i.body}`).join(' ') }] : []),
    why,
    { q: guide.youngerHeading ?? 'How can I get ahead of this with a younger child?', a: younger },
  ]

  return (
    <main style={WRAP}>
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.question,
          description: guide.description,
          // The founder as author, a published date and an image, as the app
          // pages have had since 10 December (search audit, 14 December 2026).
          // The guides were credited to the company alone, with no byline.
          datePublished: guide.published,
          dateModified: guide.updated,
          image: absoluteUrl(DEFAULT_SHARE_IMAGE),
          mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
          author: FOUNDER_AUTHOR,
          publisher: { '@id': `${SITE_URL}/#organization` },
          citation: issue.source.url,
        },
        faqPage(qa),
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Guides', item: `${SITE_URL}/guides` },
            { '@type': 'ListItem', position: 2, name: guide.question, item: `${SITE_URL}/guides/${guide.slug}` },
          ],
        },
      ]} />

      <p style={EYEBROW}>{guide.ages}</p>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 2.7rem)', letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 14px', color: 'var(--ink)' }}>
        {guide.question}
      </h1>
      <p style={{ ...P, fontSize: 'var(--text-lg)', color: 'var(--ink)' }}>{guide.intro}</p>

      {/* The answer first (28 November 2026 quality pass). "What works" sat
          under "Why it keeps happening", below the first screen on a phone,
          so a parent who came for the answer scrolled past theory to reach
          it. It now opens in a quiet panel straight under the intro. */}
      <section aria-labelledby="what-works" style={{ margin: '28px 0 0', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: 'clamp(18px, 4vw, 26px)' }}>
        <h2 id="what-works" style={{ ...H2, margin: '0 0 8px' }}>{guide.worksHeading ?? 'What works'}</h2>
        <p style={{ ...P, color: 'var(--ink)', margin: 0 }}>{works}</p>
      </section>

      {/* The stage check's first question, under the answer (30 November
          2026): a tap on the age carries it and this guide's worry into the
          check, which opens on question two (lib/seo/stage-start.ts). */}
      {!full && stageStart}

      {steps && (
        <section aria-labelledby="steps">
          <h2 id="steps" style={H2}>{steps.q}</h2>
          <ol style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {steps.items.map((st, i) => (
              <li key={st.title} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '18px 18px 16px' }}>
                <span aria-hidden style={{ flexShrink: 0, width: '32px', height: '32px', borderRadius: '50%', background: 'var(--terracotta-lt)', color: 'var(--ink)', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--text-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.3, color: 'var(--ink)', margin: '4px 0 6px' }}>{st.title}</h3>
                  <p style={{ ...P, margin: 0 }}>{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {sheet && script && <GuideSheet slug={guide.slug} title={sheet} />}

      {guide.byAge && (
        <section aria-labelledby="by-age">
          <h2 id="by-age" style={H2}>{guide.byAge.q}</h2>
          <dl style={{ margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {guide.byAge.items.map(item => (
              <div key={item.age} style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '16px 18px' }}>
                <dt style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 6px' }}>{item.age}</dt>
                <dd style={{ ...P, margin: 0 }}>{item.body}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {guide.avoid && (
        <section aria-labelledby="avoid">
          <h2 id="avoid" style={H2}>{guide.avoid.q}</h2>
          {guide.avoid.items.map(item => (
            <div key={item.title} style={{ margin: '14px 0 0' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.3, color: 'var(--ink)', margin: '0 0 4px' }}>{item.title}</h3>
              <p style={{ ...P, margin: 0 }}>{item.body}</p>
            </div>
          ))}
        </section>
      )}

      {script && guide.script && <GuideScript script={script} heading={guide.script.heading} />}

      <h2 style={H2}>{guide.why ? why.q : 'Why it keeps happening'}</h2>
      <p style={P}>{why.a}</p>

      <h2 style={H2}>{guide.youngerHeading ?? 'If your child is younger'}</h2>
      <p style={P}>{younger}</p>

      <p style={{ ...P, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: '18px' }}>
        {extraSources.length > 0 ? 'Sources' : 'Source'}: <a href={issue.source.url} target="_blank" rel="noopener noreferrer" style={LINK}>{issue.source.name}</a>
        {extraSources.map(src => (
          <span key={src.url}>; <a href={src.url} target="_blank" rel="noopener noreferrer" style={LINK}>{src.name}</a></span>
        ))}.
      </p>

      {/* Who wrote it, straight under the source (14 December 2026). The
          checked date moved from the source line into the card. */}
      <AuthorCard checked={new Date(`${guide.updated}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} />

      {full && stageStart}

      {apps.length > 0 && (
        <nav aria-labelledby="guide-apps" style={{ marginTop: '40px' }}>
          <h2 id="guide-apps" style={LIST_H2}>The apps this comes up with</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {apps.map(a => (
              <li key={a.slug}>
                <Link href={appPath(a.slug)} data-track={`guide-app-${a.slug}`} style={ROW_LINK}>{appPageTitle(a)}</Link>
              </li>
            ))}
            <li><Link href={HUB_PATH} style={{ ...ROW_LINK, fontFamily: 'inherit', fontWeight: 700, fontSize: 'var(--text-sm)', textDecoration: 'underline', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }}>Every app, by age</Link></li>
          </ul>
        </nav>
      )}

      {printables.length > 0 && (
        <nav aria-labelledby="print-it" style={{ marginTop: '36px' }}>
          <h2 id="print-it" style={LIST_H2}>Free to print and do together</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {printables.map(t => (
              <li key={t.slug}>
                <Link href={`/free/${t.slug}`} data-track={`guide-printable-${guide.slug}`} style={ROW_LINK}>{t.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {others.length + links.length > 0 && (
        <nav aria-labelledby="more-guides" style={{ marginTop: '36px' }}>
          <h2 id="more-guides" style={LIST_H2}>More guides</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {links.map(l => (
              <li key={l.href}>
                <Link href={l.href} data-track={`guide-link-${guide.slug}`} style={ROW_LINK}>{l.label}</Link>
              </li>
            ))}
            {others.map(g => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} style={ROW_LINK}>{g.question}</Link>
              </li>
            ))}
            <li><Link href="/guides" style={{ ...ROW_LINK, fontFamily: 'inherit', fontWeight: 700, fontSize: 'var(--text-sm)', textDecoration: 'underline', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }}>All guides</Link></li>
          </ul>
        </nav>
      )}

      <div style={{ marginTop: 40 }}><NoteOffer from="guide" show={noteForGuide(guide.issueKey)} /></div>

      {/* The page ends at the stage check (28 November 2026 quality pass):
          the related links sat after it, so the last thing on every guide
          was a list of other questions rather than the next step. */}
      <section aria-labelledby="in-the-app" style={{ marginTop: '40px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '22px 20px' }}>
        <h2 id="in-the-app" style={{ ...H2, margin: '0 0 6px', fontSize: 'var(--text-lg)' }}>The words to say, inside Guided Childhood</h2>
        <p style={{ ...P, fontSize: 'var(--text-sm)' }}>
          These are word for word scripts in the app for exactly this moment, matched to your child&apos;s stage.
        </p>
        <ul style={{ listStyle: 'none', padding: 0, margin: '6px 0 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {issue.proof.scripts.filter(title => title !== script?.title).map(title => (
            <li key={title} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px 14px', color: 'var(--ink)', fontWeight: 700, fontSize: 'var(--text-sm)', lineHeight: 1.4 }}>
              <span style={{ color: 'var(--terracotta)' }}><LockIcon /></span>
              {title}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Find your child's stage" style={{ marginTop: '16px', background: 'var(--ink)', color: 'var(--white)', borderRadius: 'var(--radius-card)', padding: 'clamp(24px, 5vw, 32px) 22px', textAlign: 'center' }}>
        {/* The hook's question as the heading, its promise as the quiet line:
            as one centred block it broke as "Three / questions, no sign up". */}
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.25, margin: '0 0 6px' }}>{STAGE_CHECK_HOOK.split('? ')[0]}?</p>
        <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.5, color: 'rgba(255,255,255,0.78)', margin: '0 0 18px' }}>{STAGE_CHECK_HOOK.split('? ').slice(1).join('? ')}</p>
        <Link href="/starter-pack" data-track={`guide-${guide.slug}`} className="btn btn-gold" style={{ fontSize: 'var(--text-base)', padding: '14px 28px' }}>
          Start the stage check
        </Link>
      </section>


    </main>
  )
}
