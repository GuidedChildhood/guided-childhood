'use client'

import { useEffect, useState } from 'react'
import PrintButton from '@/components/PrintButton'

// The form itself. One localStorage entry, no network. See page.tsx for why.
//
// Every statement below is a register line in plainer words: KCSIE-03 (the
// yearly review and its record), DFE-FM-01 (roles and the review) and
// DFE-FM-02 (filtering and monitoring). Change the register first, then here.

type Answer = 'yes' | 'no' | 'ask'
type Check = { device: string; where: string; result: '' | 'blocked' | 'not_blocked' | 'not_tested'; date: string }
type Action = { what: string; who: string; when: string }
type State = {
  school: string; date: string; lead: string; governor: string; dsl: string; it: string
  changed: Record<string, boolean>; changedNotes: string
  checks: Check[]; answers: Record<string, Answer>; actions: Action[]
  next: string; signed: string
}

const KEY = 'gc_filtering_review_v1'
const blankCheck = (): Check => ({ device: '', where: '', result: '', date: '' })
const blankAction = (): Action => ({ what: '', who: '', when: '' })
const EMPTY: State = {
  school: '', date: '', lead: '', governor: '', dsl: '', it: '',
  changed: {}, changedNotes: '',
  checks: [blankCheck(), blankCheck(), blankCheck()], answers: {}, actions: [blankAction(), blankAction()],
  next: '', signed: '',
}

const CHANGES: { id: string; label: string }[] = [
  { id: 'devices', label: 'New or different devices' },
  { id: 'tech', label: 'New technology or a new system' },
  { id: 'ai', label: 'Generative AI tools in use by staff or pupils' },
  { id: 'byod', label: 'Pupils or staff bringing their own devices' },
  { id: 'risk', label: 'A safeguarding risk or incident involving the internet' },
]

const GROUPS: { title: string; source: string; items: { id: string; text: string }[] }[] = [
  {
    title: 'Who is responsible',
    source: 'DfE filtering and monitoring standards 1 and 2',
    items: [
      { id: 'r1', text: 'A senior leader and a governor are named as responsible for filtering and monitoring.' },
      { id: 'r2', text: 'The roles of the senior leader, the DSL and IT support are clear.' },
      { id: 'r3', text: 'This review looked at the risks for our pupils, generative AI and devices people bring in.' },
    ],
  },
  {
    title: 'Filtering',
    source: 'DfE filtering and monitoring standard 3',
    items: [
      { id: 'f1', text: 'Our provider confirms the IWF and CTIRU blocklists are in place and cannot be switched off.' },
      { id: 'f2', text: 'Pupils and staff have separate filtering profiles.' },
      { id: 'f3', text: 'Filtering covers school devices used off site, people’s own devices and guests.' },
      { id: 'f4', text: 'Safe search is switched on.' },
      { id: 'f5', text: 'Filtering blocks harmful content without unreasonably getting in the way of teaching.' },
    ],
  },
  {
    title: 'Monitoring',
    source: 'DfE filtering and monitoring standard 4',
    items: [
      { id: 'm1', text: 'Monitoring reports on incidents at least once a week.' },
      { id: 'm2', text: 'A high risk incident raises an alert straight away.' },
      { id: 'm3', text: 'The DSL leads on any safeguarding concern that monitoring raises.' },
      { id: 'm4', text: 'Users are told they are monitored, in the acceptable use policy and when they log in.' },
    ],
  },
]

const ANSWERS: { value: Answer; label: string }[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'Not yet' },
  { value: 'ask', label: 'Ask IT' },
]
const RESULT_LABEL: Record<Check['result'], string> = { '': '', blocked: 'Blocked as expected', not_blocked: 'Not blocked', not_tested: 'Not tested' }

export default function FilteringReview() {
  const [s, setS] = useState<State>(EMPTY)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setS({ ...EMPTY, ...JSON.parse(raw) })
    } catch { /* a broken entry starts a fresh record */ }
    setLoaded(true)
  }, [])
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* private mode: it still prints from this visit */ }
  }, [s, loaded])

  const set = <K extends keyof State>(k: K, v: State[K]) => setS(p => ({ ...p, [k]: v }))
  const field = (k: 'school' | 'date' | 'lead' | 'governor' | 'dsl' | 'it' | 'next' | 'signed', label: string, type: 'text' | 'date' = 'text') => (
    <label className="gc-fr-field">
      <span>{label}</span>
      <input className="input" type={type} value={s[k]} onChange={e => set(k, e.target.value)} maxLength={120} />
    </label>
  )
  const all = GROUPS.flatMap(g => g.items)
  const answered = all.filter(i => s.answers[i.id]).length
  const open = all.filter(i => s.answers[i.id] === 'no' || s.answers[i.id] === 'ask')

  function clearAll() {
    if (window.confirm('Clear this record from this browser? Print it first if you want to keep it.')) setS(EMPTY)
  }

  return (
    <div className="gc-fr-form">
      <style>{CSS}</style>

      <section className="gc-fr-card gc-print-card">
        <h2>1. The review</h2>
        <div className="gc-fr-grid">
          {field('school', 'School')}
          {field('date', 'Date of this review', 'date')}
          {field('lead', 'Senior leader responsible')}
          {field('governor', 'Governor responsible')}
          {field('dsl', 'Designated safeguarding lead')}
          {field('it', 'IT provider or IT lead')}
        </div>
      </section>

      <section className="gc-fr-card gc-print-card">
        <h2>2. What has changed since the last review</h2>
        <p className="gc-fr-p">The DfE standard asks for a review every academic year, and sooner after any of these.</p>
        <div className="gc-fr-ticks">
          {CHANGES.map(c => (
            <label key={c.id}>
              <input type="checkbox" checked={!!s.changed[c.id]} onChange={e => set('changed', { ...s.changed, [c.id]: e.target.checked })} />
              <span>{c.label}</span>
            </label>
          ))}
        </div>
        <label className="gc-fr-field">
          <span>Notes</span>
          <textarea className="input" rows={2} value={s.changedNotes} onChange={e => set('changedNotes', e.target.value)} maxLength={600} />
        </label>
      </section>

      <section className="gc-fr-card gc-print-card">
        <h2>3. Checks by device and place</h2>
        <p className="gc-fr-p">
          The guidance asks for checks that filtering works on every internet connected device in every relevant place, with a record kept. Test one of each kind of device where it is really used.{' '}
          <a className="no-print" href="https://testfiltering.com/" target="_blank" rel="noopener noreferrer">TestFiltering is a free test from SWGfL ↗</a>
        </p>
        <div className="gc-fr-rows">
          {s.checks.map((c, i) => {
            const up = (patch: Partial<Check>) => set('checks', s.checks.map((x, j) => (j === i ? { ...x, ...patch } : x)))
            return (
              <div key={i} className="gc-fr-row is-check">
                <label><span>Device</span><input className="input" value={c.device} placeholder="Pupil laptop" onChange={e => up({ device: e.target.value })} maxLength={80} /></label>
                <label><span>Where</span><input className="input" value={c.where} placeholder="Year 6 classroom" onChange={e => up({ where: e.target.value })} maxLength={80} /></label>
                <label>
                  <span>Result</span>
                  <select className="input no-print" value={c.result} onChange={e => up({ result: e.target.value as Check['result'] })}>
                    <option value="">Choose</option>
                    <option value="blocked">Blocked as expected</option>
                    <option value="not_blocked">Not blocked</option>
                    <option value="not_tested">Not tested</option>
                  </select>
                  <b className="gc-print-only">{RESULT_LABEL[c.result] || ' '}</b>
                </label>
                <label><span>Date</span><input className="input" type="date" value={c.date} onChange={e => up({ date: e.target.value })} /></label>
              </div>
            )
          })}
        </div>
        <button type="button" className="btn btn-outline no-print gc-fr-add" onClick={() => set('checks', [...s.checks, blankCheck()])}>Add a check</button>
      </section>

      {GROUPS.map((g, gi) => (
        <section key={g.title} className="gc-fr-card gc-print-card">
          <h2>{gi + 4}. {g.title}</h2>
          <p className="gc-fr-src">From: {g.source}</p>
          <ol className="gc-fr-qs">
            {g.items.map(it => {
              const v = s.answers[it.id]
              return (
                <li key={it.id}>
                  <p>{it.text}</p>
                  <div role="group" aria-label={it.text} className="gc-fr-seg no-print">
                    {ANSWERS.map(a => (
                      <button key={a.value} type="button" aria-pressed={v === a.value} className={`is-${a.value}`}
                        onClick={() => set('answers', v === a.value ? Object.fromEntries(Object.entries(s.answers).filter(([k]) => k !== it.id)) : { ...s.answers, [it.id]: a.value })}>
                        {v === a.value ? '✓ ' : ''}{a.label}
                      </button>
                    ))}
                  </div>
                  <p className="gc-print-only gc-fr-printed">
                    {v ? <strong>{ANSWERS.find(a => a.value === v)!.label}</strong> : <>☐ Yes&nbsp;&nbsp;&nbsp;☐ Not yet&nbsp;&nbsp;&nbsp;☐ Ask IT</>}
                  </p>
                </li>
              )
            })}
          </ol>
        </section>
      ))}

      <section className="gc-fr-card gc-print-card">
        <h2>7. Actions</h2>
        {open.length > 0 && (
          <p className="gc-fr-p">
            {open.length} {open.length === 1 ? 'answer is' : 'answers are'} not a yes. Each one wants an action here.
          </p>
        )}
        <div className="gc-fr-rows">
          {s.actions.map((a, i) => {
            const up = (patch: Partial<Action>) => set('actions', s.actions.map((x, j) => (j === i ? { ...x, ...patch } : x)))
            return (
              <div key={i} className="gc-fr-row is-action">
                <label><span>Action</span><input className="input" value={a.what} onChange={e => up({ what: e.target.value })} maxLength={200} /></label>
                <label><span>Who</span><input className="input" value={a.who} onChange={e => up({ who: e.target.value })} maxLength={80} /></label>
                <label><span>By when</span><input className="input" type="date" value={a.when} onChange={e => up({ when: e.target.value })} /></label>
              </div>
            )
          })}
        </div>
        <button type="button" className="btn btn-outline no-print gc-fr-add" onClick={() => set('actions', [...s.actions, blankAction()])}>Add an action</button>
      </section>

      <section className="gc-fr-card gc-print-card">
        <h2>8. Sign off</h2>
        <div className="gc-fr-grid">
          {field('signed', 'Reviewed by')}
          {field('next', 'Next review due', 'date')}
        </div>
      </section>

      <div className="gc-fr-foot no-print">
        <p aria-live="polite">{answered} of {all.length} answered. Saved in this browser only.</p>
        <div>
          <PrintButton label="Print the record" />
          <button type="button" className="gc-fr-clear" onClick={clearAll}>Clear the record</button>
        </div>
      </div>
    </div>
  )
}

const CSS = `
  .gc-fr-card { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-card); padding: 20px 22px; margin-bottom: var(--space-4); }
  .gc-fr-card h2 { font-family: var(--font-display); font-weight: 900; font-size: var(--text-xl); color: var(--ink); margin: 0 0 10px; }
  .gc-fr-p { font-family: var(--font-body); font-size: var(--text-base); color: var(--ink-soft); line-height: 1.6; margin: 0 0 14px; max-width: 62ch; }
  .gc-fr-p a { color: var(--ink); font-weight: 700; text-underline-offset: 3px; }
  .gc-fr-src { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.04em; color: var(--ink-muted); margin: 0 0 12px; }
  .gc-fr-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px 16px; }
  .gc-fr-field, .gc-fr-row label { display: grid; gap: 4px; }
  .gc-fr-field span, .gc-fr-row label span { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-muted); }
  .gc-fr-form .input { width: 100%; min-height: 44px; box-sizing: border-box; }
  .gc-fr-ticks { display: grid; gap: 4px; margin-bottom: 14px; }
  .gc-fr-ticks label { display: flex; gap: 10px; align-items: center; min-height: 44px; font-family: var(--font-body); font-size: var(--text-base); color: var(--ink); }
  .gc-fr-ticks input { width: 22px; height: 22px; accent-color: var(--ink); flex: none; }
  .gc-fr-rows { display: grid; gap: 12px; }
  .gc-fr-row { display: grid; gap: 10px 12px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
  .gc-fr-row.is-check { grid-template-columns: 1.2fr 1.2fr 1.1fr 0.9fr; }
  .gc-fr-row.is-action { grid-template-columns: 2.2fr 1fr 0.9fr; }
  .gc-fr-add { margin-top: 14px; }
  .gc-fr-qs { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
  .gc-fr-qs li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px 16px; align-items: center; padding: 12px 0; border-top: 1px solid var(--border); }
  .gc-fr-qs li p { font-family: var(--font-body); font-size: var(--text-base); font-weight: 600; color: var(--ink); line-height: 1.5; margin: 0; }
  .gc-fr-seg { display: inline-flex; border: 1.5px solid var(--border); border-radius: var(--radius-btn); overflow: hidden; background: var(--white); }
  .gc-fr-seg button { min-height: 44px; padding: 0 14px; border: 0; border-left: 1.5px solid var(--border); background: transparent; font-family: var(--font-display); font-weight: 800; font-size: var(--text-sm); color: var(--ink-soft); cursor: pointer; white-space: nowrap; }
  .gc-fr-seg button:first-child { border-left: 0; }
  .gc-fr-seg button[aria-pressed="true"].is-yes { background: var(--tint-sage); color: var(--sage-ink); }
  .gc-fr-seg button[aria-pressed="true"].is-no { background: var(--app-bg); color: var(--ink); }
  .gc-fr-seg button[aria-pressed="true"].is-ask { background: var(--tint-butter); color: var(--stage-1-text); }
  .gc-fr-seg button:focus-visible, .gc-fr-clear:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }
  .gc-fr-foot { display: flex; flex-wrap: wrap; gap: 12px 20px; align-items: center; justify-content: space-between; margin-top: var(--space-4); }
  .gc-fr-foot p { font-family: var(--font-body); font-size: var(--text-sm); color: var(--ink-muted); margin: 0; }
  .gc-fr-foot div { display: flex; gap: 16px; align-items: center; }
  .gc-fr-clear { min-height: 44px; background: none; border: 0; font-family: var(--font-body); font-size: var(--text-sm); font-weight: 700; color: var(--ink-soft); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
  @media (max-width: 640px) {
    .gc-fr-row.is-check, .gc-fr-row.is-action { grid-template-columns: 1fr 1fr; }
    .gc-fr-row.is-action label:first-child { grid-column: 1 / -1; }
    .gc-fr-qs li { grid-template-columns: 1fr; }
  }
  @media print {
    @page { size: A4 portrait; margin: 12mm; }
    body { background: var(--white) !important; }
    .gc-fr-card { border: 0; border-top: 1pt solid var(--ink-muted); border-radius: 0; padding: 8pt 0; margin: 0; }
    .gc-fr-card h2 { font-size: 12pt; margin-bottom: 4pt; }
    .gc-fr-p, .gc-fr-qs li p { font-size: 9.5pt; }
    .gc-fr-form .input { border: 0; border-bottom: 0.5pt solid var(--ink-muted); border-radius: 0; min-height: 0; padding: 2pt 0; font-size: 10pt; background: transparent; box-shadow: none; }
    .gc-fr-row.is-check { grid-template-columns: 1.2fr 1.2fr 1.1fr 0.9fr; }
    .gc-fr-row.is-action { grid-template-columns: 2.2fr 1fr 0.9fr; }
    .gc-fr-qs li { grid-template-columns: minmax(0, 1fr) auto; padding: 4pt 0; }
    .gc-fr-printed { font-size: 9.5pt; white-space: nowrap; }
  }
`
