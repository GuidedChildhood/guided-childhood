import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'
import {
  schoolTokens, buildChecklist, schoolKindWords, statusChip, dateLine, longDate, londonToday,
  areaLabel, concernWords, CONSENT, CHECKER_DISCLAIMER, OGL_LINE, OFSTED_CAVEAT,
  type ChecklistItem, type Tone,
} from '@gc/shared/schools-checker'
import { RSHE_2026 } from '@gc/shared/schools-rshe-2026'
import PrintButton from '@/components/PrintButton'
import OpenFoldsOnPrint from '@/components/OpenFoldsOnPrint'
import { getSchool, getLatestInspection, getRequirements, type Inspection, type School } from '@/lib/checker/data'
import SelfTick from './SelfTick'
import Tally from './Tally'
import EmailForm from './EmailForm'

// ONE SCHOOL'S CHECKLIST (Requirement checker, Phase 1, 1 December 2026).
//
// Top to bottom (spec 2.1): the school, its latest Ofsted inspection stated
// neutrally, what needs to be in place grouped by topic, how Guided Childhood
// helps (computed, only where a mapping exists), the actions, the small print.
//
// NEVER INDEXED, NEVER IN THE SITEMAP, NEVER IN MARKETING (spec 2.3, the brief:
// never rank or shame schools). robots noindex below; app/sitemap.ts lists
// /check only. Nothing on the page names or counts another school.
//
// THE OFSTED PANEL IS OFSTED'S WORDS, NOTHING ELSE. Report card areas in the
// order and the words Ofsted publishes, all set the same way: no colour per
// outcome, no score, no comparison. A school last inspected under the previous
// framework gets the date, the type and the report link, and never its old
// single word grade (Justin, decision 1, 1 December 2026).

export const revalidate = 3600

type Params = { params: Promise<{ urn: string }> }

function parseUrn(raw: string): number | null {
  return /^\d{5,7}$/.test(raw) ? Number(raw) : null
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const urn = parseUrn((await params).urn)
  const school = urn ? await getSchool(urn) : null
  return {
    title: school ? `${school.name}: requirement checklist` : 'Requirement checklist',
    robots: { index: false, follow: false },
  }
}

const eyebrow: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)',
}
const body: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6,
}
const card: React.CSSProperties = {
  background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '22px',
}
const CHIP: Record<Tone, React.CSSProperties> = {
  firm: { background: 'var(--tint-sage)', color: 'var(--sage-ink)', borderColor: 'var(--sage-ink)' },
  soft: { background: 'var(--tint-blue)', color: 'var(--ink)', borderColor: 'transparent' },
  coming: { background: 'var(--tint-butter)', color: 'var(--stage-1-text)', borderColor: 'var(--terracotta)' },
}
const PHASE_WORDS: Record<string, string> = {
  Primary: 'Primary', Secondary: 'Secondary', Special: 'Special school', Nursery: 'Nursery school', 'Alternative provision': 'Alternative provision',
}
const MI_AS_AT = '2026-10-31'

export default async function CheckSchoolPage({ params }: Params) {
  const urn = parseUrn((await params).urn)
  if (!urn) notFound()
  const [school, inspection, register] = await Promise.all([getSchool(urn), getLatestInspection(urn), getRequirements()])
  if (!school) notFound()

  const tokens = schoolTokens(school)
  const { groups, notForYou } = buildChecklist(register, tokens)
  const today = londonToday()
  const tickable = groups.flatMap(g => g.items).filter(i => i.applies !== 'context').map(i => i.req.id)
  const lastChecked = register.map(r => r.last_checked).filter(Boolean).sort().pop() ?? null

  return (
    <main className="gc-check" style={{ minHeight: '100vh', background: 'var(--cream)', padding: PAGE_SHELL }}>
      <style>{CSS}</style>
      <OpenFoldsOnPrint selector="details.gc-check-fold" />
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <p className="no-print" style={{ marginBottom: 'var(--space-4)' }}>
          <Link href="/check" style={{ ...body, color: 'var(--ink)', fontWeight: 700, textDecoration: 'none' }}>‹ Find another school</Link>
        </p>

        {/* ── Your school ─────────────────────────────────────────── */}
        <p style={{ ...eyebrow, marginBottom: '10px' }}>Requirement checklist</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.page, color: 'var(--ink)', marginBottom: 'var(--space-3)', textWrap: 'balance' }}>
          {school.name}
        </h1>
        <SchoolFacts school={school} />

        {/* ── Your latest Ofsted inspection ───────────────────────── */}
        <OfstedPanel inspection={inspection} />

        {/* ── Actions ─────────────────────────────────────────────── */}
        <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center', margin: 'var(--space-6) 0 var(--space-3)' }}>
          <PrintButton label="Print the checklist" />
          <a href="#email" className="btn btn-outline">Email it to me</a>
          <Link href="/pilot?src=checker" className="btn btn-outline">Start the free pilot</Link>
        </div>
        <Tally urn={urn} ids={tickable} />

        {/* ── What needs to be in place ───────────────────────────── */}
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.section, color: 'var(--ink)', margin: 'var(--space-6) 0 var(--space-2)' }}>
          What needs to be in place
        </h2>
        {register.length === 0 ? (
          <p style={body}>The checklist did not load just now. Refresh in a minute, or email hello@guidedchildhood.com and we will send it by hand.</p>
        ) : (
          <p style={{ ...body, marginBottom: 'var(--space-5)' }}>
            Lines for {schoolKindWords(tokens)}, from the official sources{lastChecked ? `, last checked on ${longDate(lastChecked)}` : ''}. Open any line for what to have ready, what Ofsted looks at and the source.
          </p>
        )}

        {groups.map(g => (
          <section key={g.topic} aria-labelledby={`g-${g.topic}`} style={{ marginBottom: 'var(--space-6)' }}>
            <h3 id={`g-${g.topic}`} style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', marginBottom: '4px' }}>{g.title}</h3>
            <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginBottom: 'var(--space-3)' }}>{g.intro}</p>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {g.items.map(item => <Item key={item.req.id} item={item} urn={urn} today={today} />)}
            </ol>
            {g.topic === 'rshe' && <RsheHelp tokens={tokens} />}
          </section>
        ))}

        {notForYou.length > 0 && (
          <details className="gc-check-fold no-print" style={{ ...card, marginBottom: 'var(--space-6)' }}>
            <summary style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', cursor: 'pointer', minHeight: '28px' }}>
              {notForYou.length} {notForYou.length === 1 ? 'line does' : 'lines do'} not apply to {schoolKindWords(tokens)}
            </summary>
            <ul style={{ ...body, fontSize: 'var(--text-sm)', margin: 'var(--space-3) 0 0', paddingLeft: '20px' }}>
              {notForYou.map(r => <li key={r.id} style={{ marginBottom: '6px' }}>{r.requirement}</li>)}
            </ul>
          </details>
        )}

        {/* ── Email it ────────────────────────────────────────────── */}
        <section id="email" className="no-print" aria-labelledby="email-h" style={{ marginBottom: 'var(--space-6)', scrollMarginTop: '24px' }}>
          <h2 id="email-h" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.section, color: 'var(--ink)', marginBottom: 'var(--space-2)' }}>Email me the checklist</h2>
          <p style={{ ...body, marginBottom: 'var(--space-3)' }}>A PDF of this checklist for {school.name}, to forward to governors or your safeguarding team.</p>
          <EmailForm urn={urn} schoolName={school.name} consentText={CONSENT.text} />
        </section>

        <section className="no-print" style={{ ...card, background: 'var(--tint-butter)', borderColor: 'var(--terracotta)', marginBottom: 'var(--space-6)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', marginBottom: '6px' }}>Want the online safety lessons done for you?</h2>
          <p style={{ ...body, marginBottom: 'var(--space-3)' }}>Guided Childhood Schools is the RSHE online safety scheme that goes home: lessons with the words to say, and a parent note so families hear what their child learned. Try two lessons free for a term.</p>
          <Link href="/pilot?src=checker" className="btn btn-gold">Start the free pilot</Link>
        </section>

        {/* ── Small print ─────────────────────────────────────────── */}
        <footer style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--space-4)' }}>
          <p style={{ ...body, fontSize: 'var(--text-sm)', marginBottom: '6px' }}>
            <strong style={{ color: 'var(--ink)' }}>{CHECKER_DISCLAIMER}</strong> Spotted something wrong? <a href={`mailto:hello@guidedchildhood.com?subject=${encodeURIComponent('Requirement checker correction')}`} style={{ color: 'var(--ink)', fontWeight: 700 }}>Tell us</a> and we will answer within two working days.
          </p>
          <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
            School details and inspections: Ofsted management information as at {longDate(MI_AS_AT)}. {OGL_LINE} Printed from schools.guidedchildhood.com/check.
          </p>
        </footer>
      </div>
    </main>
  )
}

function SchoolFacts({ school }: { school: School }) {
  const facts = [
    ['URN', String(school.urn)],
    ['Phase', school.phase ? PHASE_WORDS[school.phase] ?? school.phase : null],
    ['Type', school.establishment_type],
    ['Local authority', school.la_name],
    ['Pupils', school.pupils ? school.pupils.toLocaleString('en-GB') : null],
    ['Trust', school.trust_name],
  ].filter((f): f is [string, string] => !!f[1])
  return (
    <dl style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1) var(--space-4)', margin: '0 0 var(--space-5)' }}>
      {facts.map(([k, v]) => (
        <div key={k} style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'baseline' }}>
          <dt style={eyebrow}>{k}</dt>
          <dd style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink)' }}>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function OfstedPanel({ inspection }: { inspection: Inspection | null }) {
  return (
    <section aria-labelledby="ofsted-h" className="gc-print-card" style={card}>
      <h2 id="ofsted-h" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', marginBottom: 'var(--space-2)' }}>Your latest Ofsted inspection</h2>

      {!inspection && (
        <p style={body}>Ofsted has no published inspection for this school yet, which usually means it opened recently.</p>
      )}

      {inspection?.framework === 'report_card' && (
        <>
          <p style={{ ...body, marginBottom: 'var(--space-3)' }}>
            Report card inspection{inspection.inspection_start ? `, started ${longDate(inspection.inspection_start)}` : ''}{inspection.publication_date ? `, published ${longDate(inspection.publication_date)}` : ''}.
          </p>
          <dl className="gc-areas">
            {inspection.areas.map(a => (
              <div key={a.area}>
                <dt>{areaLabel(a.area)}</dt>
                <dd>{a.outcome}</dd>
              </div>
            ))}
          </dl>
          {concernWords(inspection.category_of_concern) && (
            <p style={{ ...body, marginTop: 'var(--space-3)' }}>Category of concern recorded by Ofsted: {concernWords(inspection.category_of_concern)}.</p>
          )}
        </>
      )}

      {inspection?.framework === 'previous' && (
        <p style={body}>
          Last inspected on {longDate(inspection.inspection_start)}, {inspection.previous_kind === 'ungraded' ? 'an ungraded inspection' : 'a graded inspection'}, under the previous framework. This school has not had a report card inspection yet.
        </p>
      )}

      {inspection?.relates_to_current_urn === false && (
        <p style={{ ...body, marginTop: 'var(--space-2)' }}>This inspection was of the school before it became an academy.</p>
      )}

      {inspection?.report_url && (
        <p style={{ marginTop: 'var(--space-3)' }}>
          <a href={inspection.report_url} target="_blank" rel="noopener noreferrer" style={{ ...body, color: 'var(--ink)', fontWeight: 800 }}>Read the report on Ofsted’s site ↗</a>
        </p>
      )}
      <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: 'var(--space-3)' }}>
        {inspection?.framework === 'report_card' ? `${OFSTED_CAVEAT} ` : ''}Data as of {longDate(inspection?.source_published ?? MI_AS_AT)}.
      </p>
    </section>
  )
}

function Item({ item, urn, today }: { item: ChecklistItem; urn: number; today: string }) {
  const { req, applies } = item
  const chip = statusChip(req, today)
  const when = dateLine(req, today)
  return (
    <li className="gc-print-card" style={{ ...card, padding: '18px 20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center', marginBottom: '10px' }}>
        <span className="gc-chip" style={CHIP[chip.tone]}>{chip.label}</span>
        {when && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--ink-soft)' }}>{when}</span>}
        {applies === 'context' && <span className="gc-chip" style={{ background: 'var(--app-bg)', color: 'var(--ink-soft)', borderColor: 'var(--border)' }}>For platforms or government, good to know</span>}
        {applies === 'check' && <span className="gc-chip" style={{ background: 'var(--app-bg)', color: 'var(--ink-soft)', borderColor: 'var(--border)' }}>Check whether this applies to your school</span>}
      </div>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.5 }}>{req.requirement}</p>

      <details className="gc-check-fold" style={{ marginTop: '10px' }}>
        <summary style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 800, color: 'var(--ink)', cursor: 'pointer', minHeight: '28px' }}>
          What to have ready, and the source
        </summary>
        <dl className="gc-detail">
          {req.evidence_to_show && <><dt>What to have ready</dt><dd>{req.evidence_to_show}</dd></>}
          {req.ofsted_looks_at && <><dt className="gc-screen-only">What Ofsted looks at</dt><dd className="gc-screen-only">{req.ofsted_looks_at}</dd></>}
          {req.applies_to_note && <><dt className="gc-screen-only">Who it applies to</dt><dd className="gc-screen-only">{req.applies_to_note}</dd></>}
          <dt>Source</dt>
          <dd><a href={req.source_url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', fontWeight: 700 }}>{req.source_title} ↗</a></dd>
          <dt className="gc-screen-only">Checked</dt>
          <dd className="gc-screen-only">
            {req.last_checked ? `Checked on ${longDate(req.last_checked)}` : 'Not checked yet'}
            {req.last_verified ? `. Reviewed by Justin Phillips on ${longDate(req.last_verified)}` : ''}.
          </dd>
        </dl>
      </details>

      {applies !== 'context' && <SelfTick urn={urn} id={req.id} />}
    </li>
  )
}

/** How Guided Childhood helps with the RSHE lines: computed from the guarded
 *  RSHE mapping (shared/schools-rshe-2026.ts), never a number typed in. */
function RsheHelp({ tokens }: { tokens: Set<string> }) {
  const phases = (['primary', 'secondary'] as const).filter(p => tokens.has(p))
  if (!phases.length) return null
  const lines = phases.map(p => {
    const items = RSHE_2026.filter(r => r.phase === p)
    const taught = items.filter(r => r.verdict === 'FULL').length
    return `${taught} of the ${items.length} online ${p} items`
  })
  return (
    <aside className="no-print" style={{ ...card, background: 'var(--tint-butter)', borderColor: 'var(--terracotta)', marginTop: 'var(--space-3)' }}>
      <p style={{ ...body, color: 'var(--ink)' }}>
        <strong>How Guided Childhood helps.</strong> Our lessons teach {lines.join(' and ')} in the RSHE guidance, each mapped line by line. <Link href="/hub/rshe-mapping" style={{ color: 'var(--ink)', fontWeight: 800 }}>See the mapping</Link>.
      </p>
    </aside>
  )
}

const CSS = `
  .gc-check .gc-chip { display: inline-block; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.04em; padding: 4px 10px; border-radius: var(--radius-pill); border: 1.5px solid; line-height: 1.4; }
  .gc-check .gc-areas { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0 24px; margin: 0; }
  .gc-check .gc-areas > div { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--border); }
  .gc-check .gc-areas dt { font-family: var(--font-body); font-size: var(--text-sm); color: var(--ink-soft); }
  .gc-check .gc-areas dd { margin: 0; font-family: var(--font-body); font-size: var(--text-sm); font-weight: 700; color: var(--ink); text-align: right; }
  .gc-check .gc-detail { display: grid; grid-template-columns: minmax(8rem, 11rem) 1fr; gap: 8px 16px; margin: 12px 0 0; font-family: var(--font-body); font-size: var(--text-sm); line-height: 1.55; }
  .gc-check .gc-detail dt { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-muted); padding-top: 2px; }
  .gc-check .gc-detail dd { margin: 0; color: var(--ink-soft); }
  @media (max-width: 560px) { .gc-check .gc-detail { grid-template-columns: 1fr; gap: 2px; } .gc-check .gc-detail dd { margin-bottom: 8px; } }
  .gc-check .gc-ticks { display: grid; grid-template-columns: repeat(3, minmax(0, max-content)); gap: var(--space-2); margin-top: 14px; }
  @media (max-width: 420px) { .gc-check .gc-ticks { grid-template-columns: repeat(3, 1fr); } .gc-check .gc-tick { padding: 8px 6px; } }
  .gc-check .gc-tick { font-family: var(--font-body); font-size: var(--text-sm); font-weight: 700; color: var(--ink); background: var(--white); border: 1.5px solid var(--border); border-radius: var(--radius-pill); padding: 8px 14px; min-height: 44px; cursor: pointer; }
  .gc-check .gc-tick:hover { border-color: var(--ink-light); }
  .gc-check .gc-tick.is-have { background: var(--tint-sage); border-color: var(--sage-ink); color: var(--sage-ink); }
  .gc-check .gc-tick.is-working { background: var(--tint-butter); border-color: var(--terracotta-dark); color: var(--stage-1-text); }
  .gc-check .gc-tick.is-not { background: var(--app-bg); border-color: var(--ink-soft); }
  @media print {
    .gc-check { background: var(--white) !important; padding: 0 !important; }
    .gc-check .gc-screen-only { display: none !important; }
    .gc-check ol > li { padding: 5pt 0 !important; border: none !important; border-bottom: 0.5pt solid var(--border) !important; border-radius: 0 !important; }
    .gc-check ol { gap: 0 !important; }
    .gc-check details > summary { display: none; }
    .gc-check .gc-detail { grid-template-columns: 7rem 1fr; gap: 1pt 8pt; margin-top: 3pt; }
    .gc-check section { margin-bottom: 14pt !important; }
    .gc-check details > summary { list-style: none; }
    .gc-check { --text-xs: 7.5pt; --text-sm: 9pt; --text-base: 10pt; --text-md: 10.5pt; --text-lg: 12pt; --text-xl: 14pt; }
  }
`
