'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ResolvedHelp } from '@gc/shared/schools-checker-help'

// THE CHECKLIST, QUICK FILL (2 December 2026).
//
// Justin, after using the first version: "way too long to ask for status on
// each", and "how does asking the status help? does it store or add to the
// print out?". Both were fair. Every line carried three buttons, and the
// answers went nowhere but a count.
//
// What this does instead:
//   1. Asks only where there is something to have in place today
//      (asksStatus in shared/schools-checker.ts). The rest are good to know
//      rows with no question.
//   2. One tap marks a whole section in place; the head changes the few that
//      differ. "Next" at the foot of a section opens the one after it.
//   3. The answers come back as "Where you stand": three numbers, one bar and
//      a still to do list, on screen and at the top of the print.
//
// THE ANSWERS NEVER LEAVE THIS BROWSER (the YourSchool pattern). One
// localStorage entry per school. Nothing about where a school stands reaches
// us, so there is nothing to lose, leak or be asked for. That is also why the
// emailed PDF is blank, and the page says so.

export type Tick = 'have' | 'working' | 'not'
export type ChecklistRow = {
  id: string
  headline: string
  /** The register line in full, when the headline is only its first clause. */
  full: string | null
  chip: { label: string; tone: 'firm' | 'soft' | 'coming' }
  when: string
  tag: string | null
  asks: boolean
  evidence: string | null
  ofsted: string | null
  appliesNote: string | null
  sourceTitle: string
  sourceUrl: string
  checked: string
  /** How to close this line: ours, part, or someone else's with a free route. */
  help: ResolvedHelp | null
}
export type ChecklistSection = { topic: string; title: string; intro: string; rows: ChecklistRow[] }

const OPTIONS: { value: Tick; label: string }[] = [
  { value: 'have', label: 'In place' },
  { value: 'working', label: 'Working on it' },
  { value: 'not', label: 'Not yet' },
]
const LABEL: Record<Tick, string> = { have: 'In place', working: 'Working on it', not: 'Not yet' }
const tickKey = (urn: number) => `gc_checker_ticks_${urn}`

function readTicks(urn: number): Record<string, Tick> {
  try { return JSON.parse(localStorage.getItem(tickKey(urn)) ?? '{}') } catch { return {} }
}

export default function Checklist({
  urn, sections, printedOn, actions, lead, after,
}: {
  urn: number
  sections: ChecklistSection[]
  printedOn: string
  actions: React.ReactNode
  lead: React.ReactNode
  after?: Record<string, React.ReactNode>
}) {
  const firstAsking = sections.find(s => s.rows.some(r => r.asks))?.topic ?? sections[0]?.topic
  const [ticks, setTicks] = useState<Record<string, Tick>>({})
  const [open, setOpen] = useState<Record<string, boolean>>(() => (firstAsking ? { [firstAsking]: true } : {}))
  const [pill, setPill] = useState(false)
  const standRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setTicks(readTicks(urn))
    const sync = () => setTicks(readTicks(urn))
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [urn])

  // The floating count only shows once the summary card has scrolled away.
  useEffect(() => {
    const el = standRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setPill(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const save = useCallback((next: Record<string, Tick>) => {
    setTicks(next)
    try { localStorage.setItem(tickKey(urn), JSON.stringify(next)) } catch { /* private mode: the answers still show for this visit */ }
  }, [urn])

  const asking = useMemo(() => sections.flatMap(s => s.rows.filter(r => r.asks)), [sections])
  const knowCount = useMemo(() => sections.reduce((n, s) => n + s.rows.filter(r => !r.asks).length, 0), [sections])
  const counts = useMemo(() => {
    const c = { have: 0, working: 0, not: 0 }
    for (const r of asking) { const t = ticks[r.id]; if (t) c[t]++ }
    return c
  }, [asking, ticks])
  const total = asking.length
  const marked = counts.have + counts.working + counts.not
  const left = total - marked
  const todo = asking.filter(r => ticks[r.id] === 'not' || ticks[r.id] === 'working')
    .sort((a, b) => (ticks[a.id] === 'not' ? 0 : 1) - (ticks[b.id] === 'not' ? 0 : 1))

  function choose(id: string, value: Tick) {
    const next = { ...ticks }
    if (next[id] === value) delete next[id]
    else next[id] = value
    save(next)
  }
  function fillSection(s: ChecklistSection) {
    const next = { ...ticks }
    for (const r of s.rows) if (r.asks && !next[r.id]) next[r.id] = 'have'
    save(next)
  }
  function clearSection(s: ChecklistSection) {
    const next = { ...ticks }
    for (const r of s.rows) delete next[r.id]
    save(next)
  }
  const smooth = (): ScrollBehavior =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  function goTo(elementId: string) {
    // After the fold has opened and painted, so the target has its real place.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.getElementById(elementId)?.scrollIntoView({ behavior: smooth(), block: 'start' })
    }))
  }
  function next(i: number) {
    const cur = sections[i], nxt = sections[i + 1]
    if (!nxt) { setOpen(o => ({ ...o, [cur.topic]: false })); goTo('stand'); return }
    setOpen(o => ({ ...o, [cur.topic]: false, [nxt.topic]: true }))
    goTo(`sec-${nxt.topic}`)
  }
  function jump(e: React.MouseEvent, id: string) {
    e.preventDefault()
    const s = sections.find(sec => sec.rows.some(r => r.id === id))
    if (s) setOpen(o => ({ ...o, [s.topic]: true }))
    goTo(`line-${id}`)
  }

  const frac = (n: number) => (total ? n / total : 0)

  return (
    <>
      {/* ── Where you stand ─────────────────────────────────────── */}
      <section id="stand" ref={standRef} aria-labelledby="stand-h" className={`gc-stand gc-print-card${marked === 0 ? ' no-print' : ''}`}>
        <p className="gc-eyebrow">Where you stand<span className="gc-print-only-inline">, by your own check on {printedOn}</span></p>
        {marked === 0 ? (
          <>
            <h2 id="stand-h" className="gc-stand-h">{total} things to have in place</h2>
            <p className="gc-stand-p">
              Mark a whole section in one tap, then change the few that differ.
              {knowCount > 0 ? ` The other ${knowCount} lines are good to know, with nothing to mark.` : ''}
            </p>
          </>
        ) : (
          <>
            <h2 id="stand-h" className="gc-stand-h" aria-live="polite">
              {left === 0
                ? (counts.have === total ? `All ${total} in place` : `All ${total} answered`)
                : `${marked} of ${total} answered`}
            </h2>
            <div className="gc-stats">
              <div className="gc-stat is-have"><b>{counts.have}</b><span>In place</span></div>
              <div className="gc-stat is-working"><b>{counts.working}</b><span>Working on it</span></div>
              <div className="gc-stat is-not"><b>{counts.not}</b><span>Not yet</span></div>
            </div>
            <div className="gc-bar3 no-print" aria-hidden="true">
              <i className="is-have" style={{ transform: `scaleX(${frac(counts.have)})` }} />
              <i className="is-working" style={{ transform: `translateX(${frac(counts.have) * 100}%) scaleX(${frac(counts.working)})` }} />
              <i className="is-not" style={{ transform: `translateX(${frac(counts.have + counts.working) * 100}%) scaleX(${frac(counts.not)})` }} />
            </div>
            {todo.length > 0 && (
              <div className="gc-todo">
                <p className="gc-eyebrow">Your next steps</p>
                <ul>
                  {todo.map(r => (
                    <li key={r.id}>
                      <span className={`gc-dot is-${ticks[r.id]}`}>{LABEL[ticks[r.id]]}</span>
                      <span>
                        <a href={`#line-${r.id}`} onClick={e => jump(e, r.id)}>{r.headline}</a>
                        {r.help && <span className="gc-todo-first">First: {r.help.first}</span>}
                        {r.help && <span className={`gc-todo-who is-${r.help.kind}`}>{r.help.kind === 'ours' ? 'Guided Childhood covers this' : r.help.kind === 'part' ? `Guided Childhood helps; ${(r.help.owner ?? 'your school').replace(/^Your /, 'your ').replace(/^The /, 'the ')} does the rest` : r.help.owner}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {todo.length > 0 && <GapSplit todo={todo} />}
            {left === 0 && todo.length === 0 && (
              <p className="gc-stand-p">Print it for your governors, or keep it as a record of the day you checked.</p>
            )}
          </>
        )}
        {todo.length > 0 && <Handover todo={todo} ticks={ticks} />}
        <p className="gc-stand-note no-print">
          Your answers are saved in this browser only and never sent to us. They print on your checklist with the list of what is left. The emailed copy is blank for the same reason, so to keep a filled copy, print and choose Save as PDF.
        </p>
      </section>

      {actions}
      {lead}

      {/* ── The sections ────────────────────────────────────────── */}
      {sections.map((s, i) => {
        const asks = s.rows.filter(r => r.asks)
        const done = asks.filter(r => ticks[r.id]).length
        const know = s.rows.length - asks.length
        const complete = asks.length > 0 && done === asks.length
        const nxt = sections[i + 1]
        return (
          <details
            key={s.topic}
            id={`sec-${s.topic}`}
            className={`gc-sec gc-check-fold${complete ? ' is-done' : ''}`}
            open={!!open[s.topic]}
            onToggle={e => {
              const isOpen = e.currentTarget.open
              setOpen(o => (!!o[s.topic] === isOpen ? o : { ...o, [s.topic]: isOpen }))
            }}
          >
            <summary>
              <h3 className="gc-sec-title">{s.title}</h3>
              <span className="gc-sec-count no-print">
                {asks.length > 0
                  ? <>{complete ? '✓ ' : ''}{done} of {asks.length}</>
                  : <>{know} to know</>}
                <span className="gc-chev" aria-hidden="true" />
              </span>
              <p className="gc-sec-intro">{s.intro}</p>
              {asks.length > 0 && (
                <span className="gc-bar1 no-print" aria-hidden="true">
                  <i style={{ transform: `scaleX(${asks.length ? done / asks.length : 0})` }} />
                </span>
              )}
            </summary>

            <div className="gc-sec-body">
              {asks.length > 0 ? (
                <div className="gc-fill no-print">
                  {complete ? (
                    <>
                      <p>All {asks.length} answered. Change any line below.</p>
                      <button type="button" className="gc-text-btn" onClick={() => clearSection(s)}>Clear this section</button>
                    </>
                  ) : (
                    <>
                      <button type="button" className="btn btn-outline gc-fill-btn" onClick={() => fillSection(s)}>
                        {done === 0 ? 'Mark all in place' : 'Mark the rest in place'}
                      </button>
                      <p>Then change the few that differ.</p>
                    </>
                  )}
                </div>
              ) : (
                <p className="gc-know no-print">Good to know. Nothing to mark here.</p>
              )}

              <ol className="gc-rows">
                {s.rows.map(r => {
                  const value = ticks[r.id] ?? null
                  return (
                    <li key={r.id} id={`line-${r.id}`} className={`gc-row${value ? ` is-${value}` : ''}`}>
                      <div className="gc-row-main">
                        <div className="gc-row-meta">
                          <span className={`gc-chip is-${r.chip.tone}`}>{r.chip.label}</span>
                          {r.when && <span className="gc-when">{r.when}</span>}
                          {r.tag && <span className="gc-chip is-plain">{r.tag}</span>}
                        </div>
                        <p className={`gc-row-head${r.full ? ' gc-screen-only' : ''}`}>{r.headline}</p>
                        {r.full && <p className="gc-row-head gc-print-only">{r.full}</p>}
                      </div>

                      {r.asks && (
                        <>
                          <div role="group" aria-label={`Where your school is with: ${r.headline}`} className="gc-seg no-print">
                            {OPTIONS.map(o => (
                              <button
                                key={o.value}
                                type="button"
                                aria-pressed={value === o.value}
                                onClick={() => choose(r.id, o.value)}
                                className={`is-${o.value}`}
                              >
                                {value === o.value ? '✓ ' : ''}{o.label}
                              </button>
                            ))}
                          </div>
                          <p className="gc-print-only gc-print-status">
                            {value
                              ? <>Where we stand: <strong>{LABEL[value]}</strong></>
                              : <>☐ In place&nbsp;&nbsp;&nbsp;☐ Working on it&nbsp;&nbsp;&nbsp;☐ Not yet</>}
                          </p>
                        </>
                      )}

                      <details className="gc-check-fold gc-line-fold">
                        <summary>{r.help && r.asks ? 'How to close this, what to have ready and the source' : 'What to have ready, and the source'}</summary>
                        <dl className="gc-detail">
                          {r.full && <><dt className="gc-screen-only">In full</dt><dd className="gc-screen-only">{r.full}</dd></>}
                          {r.help && <><dt>How to close this</dt><dd><HelpNote help={r.help} /></dd></>}
                          {r.evidence && <><dt>What to have ready</dt><dd>{r.evidence}</dd></>}
                          {r.ofsted && <><dt className="gc-screen-only">What Ofsted looks at</dt><dd className="gc-screen-only">{r.ofsted}</dd></>}
                          {r.appliesNote && <><dt className="gc-screen-only">Who it applies to</dt><dd className="gc-screen-only">{r.appliesNote}</dd></>}
                          <dt>Source</dt>
                          <dd><a href={r.sourceUrl} target="_blank" rel="noopener noreferrer">{r.sourceTitle} ↗</a></dd>
                          <dt className="gc-screen-only">Checked</dt>
                          <dd className="gc-screen-only">{r.checked}</dd>
                        </dl>
                      </details>
                    </li>
                  )
                })}
              </ol>

              {after?.[s.topic]}

              <div className="gc-next no-print">
                <button type="button" className={`btn ${complete || asks.length === 0 ? 'btn-gold' : 'btn-outline'}`} onClick={() => next(i)}>
                  {nxt ? `Next: ${nxt.title}` : 'Back to where you stand'}
                </button>
              </div>
            </div>
          </details>
        )
      })}

      {/* ── The floating count ──────────────────────────────────── */}
      {total > 0 && (
        <div className={`gc-pill no-print${pill ? ' is-on' : ''}`} aria-hidden={!pill}>
          <span className="gc-pill-n">{left === 0 ? `All ${total} answered` : `${marked} of ${total}`}</span>
          <span className="gc-bar1" aria-hidden="true"><i style={{ transform: `scaleX(${frac(marked)})` }} /></span>
          {left === 0
            ? <button type="button" tabIndex={pill ? 0 : -1} onClick={() => window.print()}>Print</button>
            : <button type="button" tabIndex={pill ? 0 : -1} onClick={() => goTo('stand')}>Summary</button>}
        </div>
      )}
    </>
  )
}


// ── How to close a gap (2 December 2026) ────────────────────────────
// plans/week-of-2026-11-30-checklist-gap-help-plan.md. Three answers only:
// ours, part, or someone else's with a free official route. The words come
// from shared/schools-checker-help.ts, held by scripts/check-checker-help.mjs.
// Layout after Mobbin: the owner on each task row (incident.io) and the
// open count as pills (Searchable), in our own chips.

function HelpLinks({ links }: { links: ResolvedHelp['links'] }) {
  if (!links.length) return null
  return (
    <span className="gc-help-links">
      {links.map(l => {
        const external = l.href.startsWith('https://')
        return (
          <a key={l.href} href={l.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {l.label}{external ? ' \u2197' : ''}
          </a>
        )
      })}
    </span>
  )
}

function HelpNote({ help }: { help: ResolvedHelp }) {
  return (
    <div className={`gc-help is-${help.kind}`}>
      <span className={`gc-chip gc-help-chip is-${help.kind}`}>{help.kindLabel}</span>
      <p className="gc-help-first"><strong>First step.</strong> {help.first}</p>
      <p>{help.text}{help.stays ? <> {help.stays}</> : null}</p>
      {help.kind !== 'ours' && help.owner && <p className="gc-help-owner">Who: {help.owner}</p>}
      <HelpLinks links={help.links} />
    </div>
  )
}

/** The school's own open lines, split by who closes them. Counted here from
 *  the ticks in this browser; nothing is sent. */
function GapSplit({ todo }: { todo: ChecklistRow[] }) {
  const ours = todo.filter(r => r.help?.kind === 'ours').length
  const part = todo.filter(r => r.help?.kind === 'part').length
  const theirs = todo.length - ours - part
  const bits = [
    ours ? `${ours} Guided Childhood covers` : null,
    part ? `${part} we help with` : null,
    theirs ? `${theirs} for someone else, with a free route on each` : null,
  ].filter(Boolean) as string[]
  const said = bits.length > 1 ? `${bits.slice(0, -1).join(', ')} and ${bits[bits.length - 1]}` : bits[0]
  return (
    <div className="gc-split">
      <p className="gc-eyebrow">Who closes them</p>
      <div className="gc-split-pills no-print" aria-hidden="true">
        {ours > 0 && <span className="gc-chip gc-help-chip is-ours">{ours} Guided Childhood covers</span>}
        {part > 0 && <span className="gc-chip gc-help-chip is-part">{part} we help with</span>}
        {theirs > 0 && <span className="gc-chip gc-help-chip is-theirs">{theirs} for someone else</span>}
      </div>
      <p className="gc-stand-p">Of your {todo.length} open {todo.length === 1 ? 'line' : 'lines'}: {said}. Open any line for how.</p>
      {ours + part > 0 && (
        <p className="no-print" style={{ marginTop: '10px' }}>
          <a href="/pilot?src=checker-gaps" className="btn btn-gold">Close ours with a free pilot</a>
        </p>
      )}
    </div>
  )
}

/** In print only: the open lines grouped by who closes them, each with its
 *  free route written out, so a head can hand one page to the IT provider. */
function Handover({ todo, ticks }: { todo: ChecklistRow[]; ticks: Record<string, Tick> }) {
  const groups = new Map<string, ChecklistRow[]>()
  for (const r of todo) {
    const key = !r.help ? 'Your school' : r.help.kind === 'ours' ? 'Guided Childhood covers' : (r.help.owner ?? 'Your school')
    groups.set(key, [...(groups.get(key) ?? []), r])
  }
  const order = [...groups.keys()].sort((a, b) => (a === 'Guided Childhood covers' ? 1 : 0) - (b === 'Guided Childhood covers' ? 1 : 0))
  return (
    <div className="gc-handover gc-print-only">
      <p className="gc-eyebrow">Handover: who closes what</p>
      {order.map(k => (
        <div key={k} className="gc-handover-group gc-avoid-break">
          <p className="gc-handover-h">{k}</p>
          <ul>
            {groups.get(k)!.map(r => (
              <li key={r.id}>
                <strong>{r.headline}</strong> ({LABEL[ticks[r.id]]}){r.help ? <> First step: {r.help.first}</> : null}
                {r.help && r.help.kind !== 'ours' && r.help.stays ? <> {r.help.stays}</> : null}
                {r.help?.links.filter(l => r.help!.kind !== 'ours' || l.href.startsWith('https://')).map(l => (
                  <span key={l.href} className="gc-handover-link"> {l.label}: {l.href.startsWith('https://') ? l.href.replace('https://', '') : `schools.guidedchildhood.com${l.href}`}</span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
