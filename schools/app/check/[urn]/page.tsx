import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'
import {
  schoolTokens, buildChecklist, schoolKindWords, statusChip, dateLine, longDate, londonToday,
  areaLabel, concernWords, asksStatus, headlineOf, CONSENT, CHECKER_DISCLAIMER, OGL_LINE, OFSTED_CAVEAT,
  type ChecklistItem,
} from '@gc/shared/schools-checker'
import { RSHE_2026 } from '@gc/shared/schools-rshe-2026'
import { helpFor } from '@gc/shared/schools-checker-help'
import PrintButton from '@/components/PrintButton'
import OpenFoldsOnPrint from '@/components/OpenFoldsOnPrint'
import { getSchool, getLatestInspection, getRequirements, type Inspection, type School } from '@/lib/checker/data'
import Checklist, { type ChecklistRow, type ChecklistSection } from './Checklist'
import EmailForm from './EmailForm'

// ONE SCHOOL'S CHECKLIST (Requirement checker, Phase 1, 1 December 2026).
//
// Top to bottom (spec 2.1): the school, its latest Ofsted inspection stated
// neutrally, where the school stands by its own answers, what needs to be in
// place in folding sections, how Guided Childhood helps (computed, only where
// a mapping exists), the actions, the small print.
//
// QUICK FILL (2 December 2026, plans/week-of-2026-11-30-checker-quick-fill-plan.md).
// The checklist body is one client component, Checklist.tsx. This page picks
// the fields each row needs and hands them over; a database row never crosses
// to the browser whole.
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
    title: school ? `${school.name}: online safety checklist` : 'Online safety checklist',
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
  const phases = (['primary', 'secondary'] as const).filter(p => tokens.has(p))
  const sections: ChecklistSection[] = groups.map(g => ({
    topic: g.topic, title: g.title, intro: g.intro, rows: g.items.map(item => toRow(item, today, phases)),
  }))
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
        <p style={{ ...eyebrow, marginBottom: '10px' }}>Online safety checklist</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.page, color: 'var(--ink)', marginBottom: 'var(--space-3)', textWrap: 'balance' }}>
          {school.name}
        </h1>
        <SchoolFacts school={school} />

        {/* ── Your latest Ofsted inspection ───────────────────────── */}
        <OfstedPanel inspection={inspection} />

        {register.length === 0 ? (
          <>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.section, color: 'var(--ink)', margin: 'var(--space-6) 0 var(--space-2)' }}>
              What needs to be in place
            </h2>
            <p style={body}>The checklist did not load just now. Refresh in a minute, or email hello@guidedchildhood.com and we will send it by hand.</p>
          </>
        ) : (
          <Checklist
            urn={urn}
            sections={sections}
            printedOn={longDate(today)}
            // Keys on the three passed in elements: they cross from the server as
            // lazy references, and React asks for a key when one lands among siblings.
            after={{ rshe: <RsheHelp key="rshe-help" tokens={tokens} /> }}
            actions={
              <div key="actions" className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center', margin: '0 0 var(--space-5)' }}>
                <PrintButton label="Print the checklist" />
                <a href="#email" className="btn btn-outline">Email it to me</a>
                <Link href="/pilot?src=checker" className="btn btn-outline">Start the free pilot</Link>
              </div>
            }
            lead={
              <div key="lead">
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.section, color: 'var(--ink)', margin: '0 0 var(--space-2)' }}>
                  What needs to be in place
                </h2>
                <p style={{ ...body, marginBottom: 'var(--space-4)' }}>
                  Lines for {schoolKindWords(tokens)}, from the official sources{lastChecked ? `, last checked on ${longDate(lastChecked)}` : ''}.<span className="no-print"> Open any line for what to have ready and the source.</span>
                </p>
              </div>
            }
          />
        )}

        {notForYou.length > 0 && (
          <details className="gc-check-fold no-print" style={{ ...card, margin: 'var(--space-4) 0 var(--space-6)' }}>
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

/** One register line as the browser needs it: words and dates only, each
 *  field picked by name. */
function toRow(item: ChecklistItem, today: string, phases: ('primary' | 'secondary')[]): ChecklistRow {
  const { req, applies } = item
  const headline = headlineOf(req.requirement)
  const whole = req.requirement.trim()
  return {
    id: req.id,
    headline,
    full: whole.replace(/[.]$/, '') === headline ? null : whole,
    chip: statusChip(req, today),
    when: dateLine(req, today),
    tag: applies === 'context' ? 'For platforms or government' : applies === 'check' ? 'Check whether this applies to your school' : null,
    asks: asksStatus(item, today),
    evidence: req.evidence_to_show,
    ofsted: req.ofsted_looks_at,
    appliesNote: req.applies_to_note,
    sourceTitle: req.source_title,
    sourceUrl: req.source_url,
    // How to close it (shared/schools-checker-help.ts). None for lines that
    // bind platforms or government: there is nothing for a school to close.
    help: applies === 'context' ? null : helpFor(req.id, phases),
    checked: `${req.last_checked ? `Checked on ${longDate(req.last_checked)}` : 'Not checked yet'}${req.last_verified ? `. Reviewed by Justin Phillips on ${longDate(req.last_verified)}` : ''}.`,
  }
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
    <aside className="no-print" style={{ ...card, background: 'var(--tint-butter)', borderColor: 'var(--terracotta)', marginTop: 'var(--space-4)' }}>
      <p style={{ ...body, color: 'var(--ink)' }}>
        <strong>How Guided Childhood helps.</strong> Our lessons teach {lines.join(' and ')} in the RSHE guidance, each mapped line by line. <Link href="/hub/rshe-mapping" style={{ color: 'var(--ink)', fontWeight: 800 }}>See the mapping</Link>.
      </p>
    </aside>
  )
}

const CSS = `
  .gc-check .gc-eyebrow { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-muted); margin: 0 0 8px; }
  .gc-check .gc-print-only-inline { display: none; }
  .gc-check .gc-chip { display: inline-block; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.04em; padding: 3px 9px; border-radius: var(--radius-pill); border: 1.5px solid; line-height: 1.4; }
  .gc-check .gc-chip.is-firm { background: var(--tint-sage); color: var(--sage-ink); border-color: var(--sage-ink); }
  .gc-check .gc-chip.is-soft { background: var(--tint-blue); color: var(--ink); border-color: transparent; }
  .gc-check .gc-chip.is-coming { background: var(--tint-butter); color: var(--stage-1-text); border-color: var(--terracotta); }
  .gc-check .gc-chip.is-plain { background: var(--app-bg); color: var(--ink-soft); border-color: var(--border); }
  .gc-check .gc-help { display: grid; gap: 6px; }
  .gc-check .gc-help p { margin: 0; }
  .gc-check .gc-help-chip { justify-self: start; }
  .gc-check .gc-help-chip.is-ours { background: var(--tint-sage); color: var(--sage-ink); border-color: var(--sage-ink); }
  .gc-check .gc-help-chip.is-part { background: var(--tint-butter); color: var(--stage-1-text); border-color: var(--terracotta); }
  .gc-check .gc-help-chip.is-theirs { background: var(--app-bg); color: var(--ink-soft); border-color: var(--border); }
  .gc-check .gc-help-owner { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.04em; color: var(--ink-muted); }
  .gc-check .gc-help-links { display: flex; flex-wrap: wrap; gap: 4px 16px; }
  .gc-check .gc-help-links a { color: var(--ink); font-weight: 700; text-underline-offset: 3px; min-height: 28px; display: inline-flex; align-items: center; }
  .gc-check .gc-split { margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--border); }
  .gc-check .gc-split-pills { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 8px; }
  .gc-check .gc-todo-first { display: block; font-family: var(--font-body); font-size: var(--text-sm); color: var(--ink-soft); line-height: 1.5; margin-top: 3px; }
  .gc-check .gc-help-first { color: var(--ink); }
  .gc-check .gc-todo-who { display: block; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.03em; color: var(--ink-muted); margin-top: 3px; }
  .gc-check .gc-todo-who.is-ours { color: var(--sage-ink); }
  .gc-check .gc-handover { margin-top: 14pt; }
  .gc-check .gc-handover-h { font-family: var(--font-display); font-weight: 800; color: var(--ink); margin: 8pt 0 2pt; }
  .gc-check .gc-handover ul { margin: 0; padding-left: 14pt; }
  .gc-check .gc-handover li { font-family: var(--font-body); font-size: 9.5pt; line-height: 1.45; color: var(--ink); margin: 2pt 0; }
  .gc-check .gc-handover-link { color: var(--ink-soft); }
  .gc-check .gc-when { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 600; color: var(--ink-soft); }

  .gc-check .gc-areas { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0 24px; margin: 0; }
  .gc-check .gc-areas > div { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--border); }
  .gc-check .gc-areas dt { font-family: var(--font-body); font-size: var(--text-sm); color: var(--ink-soft); }
  .gc-check .gc-areas dd { margin: 0; font-family: var(--font-body); font-size: var(--text-sm); font-weight: 700; color: var(--ink); text-align: right; }

  /* Where you stand */
  .gc-check .gc-stand { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-card); padding: 24px; margin: var(--space-5) 0 var(--space-4); box-shadow: 0 18px 40px -30px color-mix(in srgb, var(--ink) 45%, transparent); scroll-margin-top: 84px; }
  .gc-check .gc-stand-h { font-family: var(--font-display); font-weight: 900; font-size: var(--text-2xl); line-height: 1.15; color: var(--ink); margin: 0 0 8px; text-wrap: balance; }
  .gc-check .gc-stand-p { font-family: var(--font-body); font-size: var(--text-base); color: var(--ink-soft); line-height: 1.6; margin: 0; max-width: 58ch; }
  .gc-check .gc-stand-note { font-family: var(--font-body); font-size: var(--text-sm); color: var(--ink-muted); line-height: 1.55; margin: 16px 0 0; padding-top: 14px; border-top: 1px solid var(--border); max-width: 68ch; }
  .gc-check .gc-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-2); margin: 14px 0 12px; }
  .gc-check .gc-stat { border-radius: var(--radius-tile); padding: 14px 16px; background: var(--app-bg); color: var(--ink); }
  .gc-check .gc-stat b { display: block; font-family: var(--font-display); font-weight: 900; font-size: var(--text-3xl); line-height: 1; font-variant-numeric: tabular-nums; }
  .gc-check .gc-stat span { display: block; margin-top: 6px; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; }
  .gc-check .gc-stat.is-have { background: var(--tint-sage); color: var(--sage-ink); }
  .gc-check .gc-stat.is-working { background: var(--tint-butter); color: var(--stage-1-text); }
  .gc-check .gc-bar3, .gc-check .gc-bar1 { position: relative; display: block; height: 8px; border-radius: var(--radius-pill); background: var(--app-bg); overflow: hidden; }
  .gc-check .gc-bar3 i, .gc-check .gc-bar1 i { position: absolute; inset: 0; transform-origin: left center; transform: scaleX(0); transition: transform 0.55s var(--ease); background: var(--sage-ink); }
  .gc-check .gc-bar3 i.is-working { background: var(--terracotta-dark); }
  .gc-check .gc-bar3 i.is-not { background: var(--ink-light); }
  .gc-check .gc-todo { margin-top: 18px; }
  .gc-check .gc-todo ul { list-style: none; margin: 0; padding: 0; }
  .gc-check .gc-todo li { display: grid; grid-template-columns: 8.5rem minmax(0, 1fr); gap: 12px; align-items: baseline; padding: 9px 0; border-top: 1px solid var(--border); }
  .gc-check .gc-todo a { font-family: var(--font-body); font-size: var(--text-base); font-weight: 600; color: var(--ink); text-decoration: none; line-height: 1.45; }
  .gc-check .gc-todo a:hover { text-decoration: underline; text-underline-offset: 3px; }
  .gc-check .gc-dot { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-soft); }
  .gc-check .gc-dot.is-working { color: var(--stage-1-text); }
  .gc-check .gc-dot::before { content: ''; display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 8px; background: var(--ink-light); }
  .gc-check .gc-dot.is-working::before { background: var(--terracotta-dark); }

  /* A section */
  .gc-check .gc-sec { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-card); margin-bottom: var(--space-3); scroll-margin-top: 84px; transition: box-shadow 0.35s var(--ease), border-color 0.35s var(--ease); }
  .gc-check .gc-sec[open] { border-color: var(--ink-light); box-shadow: 0 22px 44px -32px color-mix(in srgb, var(--ink) 50%, transparent); }
  .gc-check .gc-sec > summary { list-style: none; cursor: pointer; padding: 18px 22px; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 16px; align-items: center; border-radius: var(--radius-card); }
  .gc-check .gc-sec > summary::-webkit-details-marker { display: none; }
  .gc-check .gc-sec > summary:focus-visible { outline: 3px solid var(--terracotta-dark); outline-offset: 2px; }
  .gc-check .gc-sec-title { font-family: var(--font-display); font-weight: 900; font-size: var(--text-lg); color: var(--ink); margin: 0; line-height: 1.25; }
  .gc-check .gc-sec-count { display: inline-flex; align-items: center; gap: 12px; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.04em; color: var(--ink-soft); white-space: nowrap; font-variant-numeric: tabular-nums; }
  .gc-check .gc-sec.is-done .gc-sec-count { color: var(--sage-ink); }
  .gc-check .gc-chev { width: 9px; height: 9px; border-right: 2.5px solid var(--ink-soft); border-bottom: 2.5px solid var(--ink-soft); transform: translateY(-2px) rotate(45deg); transition: transform 0.3s var(--ease); }
  .gc-check .gc-sec[open] .gc-chev { transform: translateY(2px) rotate(-135deg); }
  .gc-check .gc-sec-intro { grid-column: 1 / -1; font-family: var(--font-body); font-size: var(--text-sm); color: var(--ink-muted); line-height: 1.5; margin: 0; max-width: 62ch; }
  .gc-check .gc-sec > summary .gc-bar1 { grid-column: 1 / -1; height: 5px; margin-top: 10px; }
  .gc-check .gc-sec-body { padding: 0 22px 22px; }
  .gc-check .gc-fill { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; padding: 12px 14px; background: var(--cream); border-radius: var(--radius-tile); margin-bottom: 4px; }
  .gc-check .gc-fill p, .gc-check .gc-know { font-family: var(--font-body); font-size: var(--text-sm); color: var(--ink-soft); margin: 0; line-height: 1.5; }
  .gc-check .gc-know { padding: 0 0 6px; }
  .gc-check .gc-fill-btn { min-height: 44px; background: var(--white); }
  .gc-check .gc-text-btn { font-family: var(--font-body); font-size: var(--text-sm); font-weight: 800; color: var(--ink); background: none; border: 0; padding: 0 4px; min-height: 44px; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
  .gc-check .gc-next { margin-top: var(--space-4); display: flex; justify-content: flex-end; }

  /* A line */
  .gc-check .gc-rows { list-style: none; margin: 0; padding: 0; }
  .gc-check .gc-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px 24px; align-items: center; padding: 16px 0; border-top: 1px solid var(--border); scroll-margin-top: 84px; }
  .gc-check .gc-rows > .gc-row:first-child { border-top: 0; }
  .gc-check .gc-row-meta { display: flex; flex-wrap: wrap; gap: 6px 8px; align-items: center; margin-bottom: 7px; }
  .gc-check .gc-row-head { font-family: var(--font-body); font-size: var(--text-md); font-weight: 700; color: var(--ink); line-height: 1.45; margin: 0; transition: color 0.3s var(--ease); }
  .gc-check .gc-row.is-have .gc-row-head { color: var(--ink-soft); }
  .gc-check .gc-seg { display: inline-grid; grid-template-columns: repeat(3, auto); gap: 2px; padding: 3px; background: var(--app-bg); border-radius: 14px; }
  .gc-check .gc-seg button { min-height: 44px; padding: 0 14px; border: 0; border-radius: 11px; background: transparent; font-family: var(--font-body); font-size: var(--text-sm); font-weight: 700; color: var(--ink-soft); cursor: pointer; white-space: nowrap; transition: background 0.18s var(--ease), color 0.18s var(--ease), box-shadow 0.18s var(--ease), transform 0.12s var(--ease); }
  .gc-check .gc-seg button:hover { color: var(--ink); }
  .gc-check .gc-seg button:active { transform: scale(0.96); }
  .gc-check .gc-seg button:focus-visible { outline: 3px solid var(--terracotta-dark); outline-offset: 1px; }
  .gc-check .gc-seg button[aria-pressed='true'] { color: var(--ink); background: var(--white); box-shadow: inset 0 0 0 1.5px var(--ink-soft); }
  .gc-check .gc-seg button.is-have[aria-pressed='true'] { color: var(--sage-ink); background: var(--tint-sage); box-shadow: inset 0 0 0 1.5px var(--sage-ink); }
  .gc-check .gc-seg button.is-working[aria-pressed='true'] { color: var(--stage-1-text); background: var(--tint-butter); box-shadow: inset 0 0 0 1.5px var(--terracotta-dark); }
  .gc-check .gc-line-fold { grid-column: 1 / -1; }
  .gc-check .gc-line-fold > summary { display: inline-block; font-family: var(--font-body); font-size: var(--text-sm); font-weight: 800; color: var(--ink-soft); cursor: pointer; min-height: 28px; list-style: none; }
  .gc-check .gc-line-fold > summary::-webkit-details-marker { display: none; }
  .gc-check .gc-line-fold > summary::after { content: ''; display: inline-block; width: 6px; height: 6px; margin-left: 9px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-3px) rotate(45deg); transition: transform 0.25s var(--ease); }
  .gc-check .gc-line-fold[open] > summary::after { transform: translateY(0) rotate(-135deg); }
  .gc-check .gc-line-fold > summary:hover { color: var(--ink); }
  .gc-check .gc-detail { display: grid; grid-template-columns: minmax(8rem, 11rem) 1fr; gap: 8px 16px; margin: 10px 0 2px; padding: 14px 16px; background: var(--cream); border-radius: var(--radius-tile); font-family: var(--font-body); font-size: var(--text-sm); line-height: 1.55; }
  .gc-check .gc-detail dt { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-muted); padding-top: 2px; }
  .gc-check .gc-detail dd { margin: 0; color: var(--ink-soft); }
  .gc-check .gc-detail a { color: var(--ink); font-weight: 700; }

  /* The floating count */
  .gc-check .gc-pill { position: fixed; left: 50%; bottom: max(16px, env(safe-area-inset-bottom)); z-index: 200; display: flex; align-items: center; gap: 12px; padding: 8px 8px 8px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: color-mix(in srgb, var(--white) 84%, transparent); -webkit-backdrop-filter: saturate(1.6) blur(14px); backdrop-filter: saturate(1.6) blur(14px); box-shadow: 0 16px 36px -14px color-mix(in srgb, var(--ink) 45%, transparent); transform: translate(-50%, 160%); opacity: 0; pointer-events: none; transition: transform 0.5s var(--ease), opacity 0.3s var(--ease); }
  .gc-check .gc-pill.is-on { transform: translate(-50%, 0); opacity: 1; pointer-events: auto; }
  .gc-check .gc-pill-n { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.04em; color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
  .gc-check .gc-pill .gc-bar1 { width: 84px; height: 6px; }
  .gc-check .gc-pill button { min-height: 40px; padding: 0 16px; border: 0; border-radius: var(--radius-pill); background: var(--ink); color: var(--white); font-family: var(--font-body); font-size: var(--text-sm); font-weight: 800; cursor: pointer; }

  @media (max-width: 680px) {
    .gc-check .gc-stand { padding: 20px 18px; }
    .gc-check .gc-sec > summary { padding: 16px 18px; }
    .gc-check .gc-sec-body { padding: 0 18px 18px; }
    .gc-check .gc-row { grid-template-columns: minmax(0, 1fr); }
    .gc-check .gc-seg { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .gc-check .gc-seg button { padding: 0 4px; }
    .gc-check .gc-detail { grid-template-columns: 1fr; gap: 2px; }
    .gc-check .gc-detail dd { margin-bottom: 8px; }
    .gc-check .gc-todo li { grid-template-columns: 1fr; gap: 2px; }
    .gc-check .gc-next .btn { width: 100%; }
    .gc-check .gc-stat { padding: 12px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .gc-check .gc-bar3 i, .gc-check .gc-bar1 i, .gc-check .gc-sec, .gc-check .gc-chev, .gc-check .gc-seg button, .gc-check .gc-pill, .gc-check .gc-row-head { transition: none; }
  }
  @media print {
    .gc-check { background: var(--white) !important; padding: 0 !important; }
    .gc-check .gc-screen-only { display: none !important; }
    .gc-check .gc-print-only-inline { display: inline; }
    .gc-check .gc-stand { box-shadow: none; border: 0.75pt solid var(--ink-light); padding: 10pt 12pt; margin: 10pt 0; }
    .gc-check .gc-stats { margin: 6pt 0; }
    .gc-check .gc-stat { padding: 4pt 6pt; border: 0.5pt solid var(--border); }
    .gc-check .gc-todo li { padding: 3pt 0; grid-template-columns: 7rem 1fr; }
    .gc-check .gc-sec { border: none !important; box-shadow: none !important; margin-bottom: 12pt !important; }
    .gc-check .gc-sec > summary { padding: 0 0 2pt; display: block; }
    .gc-check .gc-sec-body { padding: 0; }
    .gc-check .gc-row { display: block; padding: 5pt 0 !important; break-inside: avoid; }
    .gc-check .gc-line-fold > summary { display: none; }
    .gc-check .gc-detail { grid-template-columns: 7rem 1fr; gap: 1pt 8pt; margin-top: 3pt; padding: 0; background: none; }
    .gc-check .gc-print-status { font-family: var(--font-mono); font-size: 9pt; color: var(--ink-soft); margin: 3pt 0 0; }
    .gc-check { --text-xs: 7.5pt; --text-sm: 9pt; --text-base: 10pt; --text-md: 10.5pt; --text-lg: 12pt; --text-xl: 14pt; --text-2xl: 15pt; --text-3xl: 15pt; }
  }
`
