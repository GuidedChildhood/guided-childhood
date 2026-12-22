import Link from 'next/link'
import InShort from '@/components/InShort'
import PrintButton from '@/components/PrintButton'
import { CURRICULUM, positionCode } from '@gc/shared/schools-curriculum'
import {
  NEW_CURRICULUM, NEW_CURRICULUM_COUNTS, NEW_CURRICULUM_SOURCES, NEW_CURRICULUM_STATUS, NEW_CURRICULUM_STRANDS,
  type NewCurriculumRow, type NewCurriculumVerdict,
} from '@gc/shared/schools-new-curriculum'
import CoverageBar from '@gc/shared/components/CoverageBar'
import { PAGE_SHELL } from '@gc/shared/page-scale'

export const metadata = {
  // Titles under 60 and descriptions under 160 characters, and a canonical on
  // every open page (search review, 21 December 2026): past those lengths a
  // search result cuts the line or writes its own.
  title: { absolute: 'The new national curriculum, mapped to this scheme' },
  description: 'The consultation on a new national curriculum, line by line in the Department\'s own words, with the lessons in this scheme that already teach each one.',
  alternates: { canonical: 'https://schools.guidedchildhood.com/hub/new-curriculum-mapping' },
}

// THE NEW CURRICULUM MAP (30 November 2026). The government's consultation
// on a new national curriculum puts misinformation, algorithms, AI made
// content and financial literacy into statutory teaching from September
// 2028. A head reading the news wants to know one thing: are we covered?
// This page quotes the Department's own announcement, line by line, and
// answers each line the way the computing map does. The data lives in
// shared/schools-new-curriculum.ts, and scripts/check-new-curriculum-map.mjs
// holds every taught claim to words in the named lessons' slides.
//
// It is labelled a consultation on its face, because it is one. When the
// programmes of study publish (summer 2027) the rows are redone against them.

const VERDICT: Record<NewCurriculumVerdict, { label: string; mark: string; fg: string; bg: string }> = {
  FULL:        { label: 'Taught now',        mark: '✓', fg: 'var(--green-dark)',      bg: 'var(--green-lt)' },
  PARTIAL:     { label: 'Part taught',       mark: '◐', fg: 'var(--terracotta-dark)', bg: 'var(--terracotta-lt)' },
  YOUR_SCHEME: { label: 'Another subject',   mark: '→', fg: 'var(--ink-muted)',       bg: 'var(--butter-lt)' }, // design-ok: the same three marks as the computing map's legend, so a lead reading both reads one key
}

const mono: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)',
}
const body: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.6,
}
const h2: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)',
  color: 'var(--ink)', letterSpacing: '-0.01em', margin: '0 0 6px',
}
const card: React.CSSProperties = {
  background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: 'var(--radius-card)',
  padding: '22px 24px',
}

const TITLE_OF = new Map(CURRICULUM.map(m => [m.moduleId, m.title]))

function Mark({ verdict }: { verdict: NewCurriculumVerdict }) {
  const v = VERDICT[verdict]
  return (
    <span aria-hidden style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: '26px', height: '26px', flexShrink: 0, borderRadius: '9px',
      background: v.bg, color: v.fg, border: '1px solid var(--border)',
      fontSize: 'var(--text-sm)', fontWeight: 700, lineHeight: 1,
    }}>
      {v.mark}
    </span>
  )
}

function Row({ r }: { r: NewCurriculumRow }) {
  const v = VERDICT[r.verdict]
  const src = NEW_CURRICULUM_SOURCES[r.source]
  return (
    <li className="gc-avoid-break" style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start', padding: 'var(--space-3) 0', borderTop: '1px solid var(--border)' }}>
      <Mark verdict={r.verdict} />
      <div style={{ minWidth: 0, flex: '1 1 auto' }}>
        <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'baseline', flexWrap: 'wrap', marginBottom: '5px' }}>
          <span style={{ ...mono, color: v.fg }}>{v.label}</span>
          <span style={{ ...mono, color: 'var(--ink-light)', letterSpacing: '0.08em' }}>{r.stage}</span>
        </div>
        {/* The Department's words, verbatim, so the audit trail holds. */}
        <p style={{ ...body, margin: '0 0 4px' }}>&ldquo;{r.quote}&rdquo;</p>
        <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: '0 0 8px' }}>
          {r.speaker ? `${r.speaker}, ` : ''}<a href={src.url} style={{ color: 'var(--ink-muted)' }}>{src.publisher}, {src.date}</a>
        </p>
        {r.modules.length > 0 && (
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: r.note ? '8px' : 0 }}>
            {r.modules.map(id => (
              <span key={id} style={{
                fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 600,
                padding: '4px 11px', borderRadius: 'var(--radius-pill)', lineHeight: 1.5,
                border: '1px solid var(--border)', background: 'var(--white)', color: 'var(--ink-soft)',
              }}>
                {positionCode(id)} {TITLE_OF.get(id) ?? id}
              </span>
            ))}
          </div>
        )}
        {r.note && <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: 0 }}>{r.note}</p>}
      </div>
    </li>
  )
}

export default function NewCurriculumMappingPage() {
  const c = NEW_CURRICULUM_COUNTS
  const st = NEW_CURRICULUM_STATUS
  return (
    <main style={{ minHeight: '100vh', background: 'var(--white)', padding: PAGE_SHELL }}>
      <style>{`@media print { .gc-avoid-break { break-inside: avoid; } }`}</style>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div className="gc-print-btn" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <Link href="/hub" style={{ ...mono, textDecoration: 'none' }}>← The Hub</Link>
          <PrintButton />
        </div>

        <div style={mono}>The new national curriculum: consultation of {st.consultation}</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', color: 'var(--ink)', margin: '6px 0 8px', letterSpacing: '-0.02em' }}>
          The new national curriculum, and what this scheme already teaches of it
        </h1>
        <p style={{ ...body, maxWidth: '640px', marginBottom: '6px' }}>
          The government has opened its consultation on a new national curriculum. It is published in{' '}
          {st.publication} and first taught from {st.firstTeaching}. Three of its new strands are the ones
          this scheme was built for: spotting misinformation, understanding AI, and managing money. Here is
          each line of what the government says it will teach, and what your pupils can already be taught.
        </p>

        <div style={{ margin: '0 0 22px' }}>
          <InShort points={[
            <>Every line quotes the Department for Education&rsquo;s own announcement, word for word.</>,
            <>It is a <b>consultation</b>, so these are the government&rsquo;s stated plans, not statutory wording yet.</>,
            <>Each &ldquo;taught&rdquo; claim is held to words that must appear in the lesson&rsquo;s slides.</>,
            <>Where something is missing, the row says what.</>,
          ]} />
        </div>

        <section style={{ ...card, marginBottom: '26px' }} className="gc-avoid-break">
          <h2 style={h2}>The {c.total} lines, in one sentence</h2>
          <p style={{ ...body, color: 'var(--ink-soft)', marginBottom: '6px' }}>
            {c.full} are taught now, {c.partial} are part taught with the missing piece named, and{' '}
            {c.yourScheme} belong to another subject, maths or the computing GCSE.
          </p>
          <div style={{ margin: '4px 0 14px' }}>
            <CoverageBar
              label={`${c.full} of ${c.total} lines taught now, ${c.partial} part taught, ${c.yourScheme} for another subject`}
              segments={[
                { value: c.full, color: 'var(--retro-green)', label: 'Taught now' },
                { value: c.partial, color: 'var(--terracotta)', label: 'Part taught' },
                { value: c.yourScheme, color: 'var(--stage-2-bold)', label: 'Another subject' },
              ]}
            />
          </div>
          <p style={{ ...body, color: 'var(--ink-muted)', marginBottom: 0, fontSize: 'var(--text-sm)' }}>
            Every lesson named here also sends one question home, so families hear what pupils hear.
            When the programmes of study publish in {st.publication}, this map is redone against their
            wording. Last reviewed {st.reviewed}.
          </p>
        </section>

        {NEW_CURRICULUM_STRANDS.map(strand => (
          <section key={strand.key} style={{ marginBottom: '30px' }}>
            <h2 style={{ ...h2, fontSize: 'var(--text-xl)', marginBottom: '2px' }}>{strand.title}</h2>
            <p style={{ ...mono, marginBottom: '6px', textTransform: 'none', letterSpacing: '0.04em' }}>{strand.lead}</p>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {NEW_CURRICULUM.filter(r => r.strand === strand.key).map(r => <Row key={r.id} r={r} />)}
            </ol>
          </section>
        ))}

        <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', maxWidth: '640px' }}>
          The statutory RSHE map, which is the scheme&rsquo;s main compliance document today, is at{' '}
          <Link href="/hub/rshe-mapping" style={{ color: 'var(--ink)' }}>Statutory coverage, requirement by requirement</Link>, and
          the current computing curriculum at{' '}
          <Link href="/hub/computing-mapping" style={{ color: 'var(--ink)' }}>the computing map</Link>.
        </p>
      </div>
    </main>
  )
}
