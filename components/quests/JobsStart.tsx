'use client'

import { useEffect, useState } from 'react'
import HappyIcon from '@/components/kid/HappyIcon'
import { jobIconFor } from '@/lib/quests/job-icon'
import ShareQrButton from '@/components/quests/ShareQrButton'
import EveningAsk, { JOBS_ALERTS } from '@/components/push/EveningAsk'
import { STAR_MINUTES } from '@/lib/quests/templates'

// THE FIRST VISIT TO JOBS, ONE THING AT A TIME (22 December 2026).
//
// Justin, sent here by the path on his phone: "this does not flow simply and
// has pre filled, we need to add, but have a first time QR code to get alerts
// and set up the app on the child's phone if of age."
//
// He met the full board: four counters, a list of jobs he had not chosen and no
// code anywhere, because the code needs the child's name and sign up does not
// ask for one. So the first visit is four short steps and then the board is
// there for good: agree the jobs, say who they are for, put them on the child's
// phone (or on the fridge), and turn on the alert that says one is done.
//
// Order from Greenlight's Add Chore screen (mobbin.com/screens/c29f371a-6300-46d7-9fd9-de1c6416bfe8):
// your own first, then the suggestions. Ours arrive ticked, so the work is
// taking away rather than choosing.
//
// The name is what ends it. A child with a name never sees this again, and one
// who leaves after naming them finds the code on the board's own card.

type Job = { id: string; title: string; emoji: string | null; schedule: string }
type Step = 'jobs' | 'name' | 'phone' | 'paper' | 'alerts'

const WHEN: Record<string, string> = { daily: 'Every day', weekdays: 'School days', weekend: 'Weekends', once: 'Once' }

const H1: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 5.5vw, 2.1rem)', fontWeight: 900,
  letterSpacing: '-0.03em', lineHeight: 1.12, color: 'var(--ink)', margin: '0 0 10px',
}
const TEXT: React.CSSProperties = { fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 20px' }
const BUTTON: React.CSSProperties = {
  width: '100%', minHeight: 56, padding: '15px 20px', border: 'none', cursor: 'pointer', boxSizing: 'border-box',
  display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', textDecoration: 'none',
  borderRadius: 'var(--radius-btn)', background: 'var(--terracotta)', color: 'var(--ink)',
  boxShadow: '0 5px 0 var(--terracotta-dark)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)',
}
const QUIET: React.CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', minHeight: 44, marginTop: 14, padding: '6px 0',
  background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)', textDecoration: 'underline', textUnderlineOffset: '3px',
}
const INPUT: React.CSSProperties = {
  flex: '1 1 10em', minWidth: 0, minHeight: 52, padding: '12px 14px', boxSizing: 'border-box', fontFamily: 'var(--font-body)',
  fontSize: 'max(16px, var(--text-md))', fontWeight: 600, color: 'var(--ink)', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)',
}
const SORRY: React.CSSProperties = { ...TEXT, fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', margin: '14px 0 0' }

/** The first word, with its capital: a phone keyboard does not always give one. */
const firstName = (s: string) => { const w = s.trim().split(/\s+/)[0] ?? ''; return w.charAt(0).toUpperCase() + w.slice(1) }

export default function JobsStart({ userId, childId, ownPhone, ownApp, home }: {
  userId: string
  childId: string
  /** Eleven and over: the age most children have a phone. Below it the chart
   *  leads (23 December 2026), so we never nudge a primary age child to a phone. */
  ownPhone: boolean
  /** Eight to ten: the chart leads, and a family tablet is the second choice. */
  ownApp: boolean
  /** Where today is, for this child. */
  home: string
}) {
  const [step, setStep] = useState<Step>('jobs')
  const [jobs, setJobs] = useState<Job[] | null>(null)
  const [off, setOff] = useState<Set<string>>(new Set())
  const [mine, setMine] = useState('')
  const [name, setName] = useState('')
  const [shown, setShown] = useState(false)
  const [busy, setBusy] = useState(false)
  const [sorry, setSorry] = useState<string | null>(null)

  // Reading the board is what lays out the starter jobs (lib/quests/starter-seed.ts).
  function load() {
    setSorry(null)
    fetch('/api/quests').then(r => (r.ok ? r.json() : Promise.reject(new Error('load')))).then(d => {
      setJobs(((d.quests ?? []) as (Job & { child_id: string | null })[]).filter(q => !q.child_id || q.child_id === childId))
    }).catch(() => setSorry('The jobs did not load.'))
  }
  useEffect(load, [childId])
  useEffect(() => { window.scrollTo(0, 0) }, [step])

  async function call(url: string, method: string, body: unknown): Promise<boolean> {
    return fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(r => r.ok, () => false)
  }

  async function add() {
    const title = mine.trim()
    if (!title || busy) return
    setBusy(true); setSorry(null)
    const res = await fetch('/api/quests', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title.slice(0, 80), stars: 1, schedule: 'daily', child_id: childId, quiet: true }),
    }).then(r => (r.ok ? r.json() : null), () => null)
    setBusy(false)
    if (!res) { setSorry('That did not save. Try once more.'); return }
    const id = (res.quest?.id ?? res.id ?? `new-${Date.now()}`) as string
    setJobs(j => [{ id, title, emoji: null, schedule: 'daily' }, ...(j ?? [])])
    setMine('')
  }

  async function keep() {
    if (busy) return
    setBusy(true); setSorry(null)
    const gone = [...off]
    const ok = await Promise.all(gone.map(id => call('/api/quests', 'DELETE', { quest_id: id })))
    setBusy(false)
    if (ok.some(x => !x)) { setSorry('One of those did not save. Try once more.'); return }
    setJobs(j => (j ?? []).filter(q => !off.has(q.id)))
    setOff(new Set())
    setStep('name')
  }

  async function saveName() {
    if (!name.trim() || busy) return
    setBusy(true); setSorry(null)
    const ok = await call('/api/children/name', 'POST', { name: firstName(name) })
    setBusy(false)
    if (!ok) { setSorry('That did not save. Try once more.'); return }
    setStep(ownPhone ? 'phone' : 'paper')
  }

  async function noPhone() {
    if (busy) return
    setBusy(true); setSorry(null)
    const ok = await call('/api/children/no-phone', 'POST', { childId, noPhone: true })
    setBusy(false)
    if (!ok) { setSorry('That did not save. Try once more.'); return }
    setStep('paper')
  }

  const kid = firstName(name)
  const kept = (jobs ?? []).filter(j => !off.has(j.id)).length

  // Nothing floats over a first visit: the round button sat on the last tick.
  const calm = <style>{'.rightnow-fab{display:none!important}'}</style>
  if (step === 'alerts') return <>{calm}<EveningAsk userId={userId} words={JOBS_ALERTS} href={home} /></>

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: '24px 20px 40px' }}>
      {calm}
      {step === 'jobs' && (
        <>
          <h1 style={H1}>Pick their jobs</h1>
          <p style={TEXT}>We have started you off. Tap any that do not fit and add your own. Each one earns a star, worth {STAR_MINUTES} minutes of screen time.</p>
          <form onSubmit={e => { e.preventDefault(); add() }} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
            <input value={mine} onChange={e => setMine(e.target.value)} aria-label="Add your own job" placeholder="Add your own job" maxLength={80} style={INPUT} />
            <button type="submit" disabled={busy || !mine.trim()} style={{ ...BUTTON, width: 'auto', flex: '0 1 auto', minHeight: 52, padding: '10px 22px', background: 'var(--white)', border: 'var(--edge)', boxShadow: 'var(--lift)', opacity: mine.trim() ? 1 : 0.55 }}>Add</button>
          </form>
          {!jobs && !sorry && <p style={TEXT} role="status">Laying them out.</p>}
          {!jobs && sorry && <button type="button" style={QUIET} onClick={load}>{sorry} Try again</button>}
          {jobs && (
            <>
              <ul style={{ listStyle: 'none', margin: '0 0 18px', padding: 0, background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', overflow: 'hidden' }}>
                {jobs.map((j, i) => {
                  const on = !off.has(j.id)
                  return (
                    <li key={j.id} style={{ borderTop: i ? '1px solid var(--border)' : 'none' }}>
                      <button
                        type="button" aria-pressed={on}
                        onClick={() => setOff(o => { const n = new Set(o); if (on) n.add(j.id); else n.delete(j.id); return n })}
                        style={{ width: '100%', minHeight: 60, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-body)' }}
                      >
                        <span aria-hidden style={{ display: 'inline-flex', flexShrink: 0, opacity: on ? 1 : 0.4 }}><HappyIcon name={jobIconFor(j.emoji, j.title)} size={34} /></span>
                        <span style={{ flex: 1, minWidth: 0 }}>
                          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', lineHeight: 1.25, overflowWrap: 'anywhere', color: on ? 'var(--ink)' : 'var(--ink-muted)', textDecoration: on ? 'none' : 'line-through' }}>{j.title}</span>
                          <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: on ? 'var(--ink-soft)' : 'var(--ink-muted)', marginTop: 1 }}>{on ? WHEN[j.schedule] ?? 'Every day' : 'Left off'}</span>
                        </span>
                        <span aria-hidden style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', boxSizing: 'border-box', background: on ? 'var(--retro-green)' : 'var(--white)', border: on ? 'none' : '2px solid var(--ink-light)' }}>
                          {on && <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="var(--white)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <button type="button" style={{ ...BUTTON, position: 'sticky', bottom: 'calc(88px + env(safe-area-inset-bottom, 0px))', background: kept === 0 ? 'var(--border)' : 'var(--terracotta)' }} onClick={keep} disabled={busy || kept === 0}>
                {busy ? 'Saving' : kept === 0 ? 'Keep at least one' : kept === 1 ? 'Keep this job' : `Keep these ${kept} jobs`}
              </button>
            </>
          )}
        </>
      )}

      {step === 'name' && (
        <form onSubmit={e => { e.preventDefault(); saveName() }}>
          <h1 style={H1}>Who are the jobs for?</h1>
          <p style={TEXT}>{ownPhone ? 'A first name is all we need. It goes at the top of their own list.' : 'A first name is all we need. It goes at the top of their chart.'}</p>
          <label htmlFor="jobs-name" style={{ display: 'block', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', marginBottom: 6 }}>Their first name</label>
          <input id="jobs-name" value={name} onChange={e => setName(e.target.value)} autoComplete="off" autoCapitalize="words" maxLength={40} style={{ ...INPUT, width: '100%', marginBottom: 18 }} />
          <button type="submit" style={{ ...BUTTON, opacity: busy || !name.trim() ? 0.6 : 1 }} disabled={busy || !name.trim()}>{busy ? 'Saving' : 'Next'}</button>
          <a href={home} style={QUIET}>Later</a>
        </form>
      )}

      {step === 'phone' && (
        <>
          <span aria-hidden style={{ display: 'inline-flex', marginBottom: 10 }}><HappyIcon name="jobs" size={64} /></span>
          <h1 style={H1}>{ownPhone ? <>Put the jobs on {kid}&rsquo;s phone</> : 'Put the jobs on a family tablet'}</h1>
          <p style={TEXT}>{kid} ticks a job, you say yes, the star lands. No download and no account.</p>
          <ol style={{ listStyle: 'none', margin: '0 0 22px', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(ownPhone
              ? ['Point their camera at the code', 'Add it to their home screen', 'Turn on alerts there, so your yes reaches them']
              : ['Point the tablet camera at the code', 'Add it to the home screen', 'Keep it in a room you share']).map((t, i) => (
              <li key={t} style={{ display: 'flex', gap: 12, alignItems: 'center', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '12px 14px', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.4 }}>
                <span aria-hidden style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', background: 'var(--terracotta)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontWeight: 900 }}>{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
          {/* The code is shown by the same sheet as everywhere else, with the
              ways to send it. Once it has been open, Next takes the lead. */}
          <div onClick={() => setShown(true)}>
            <ShareQrButton childId={childId} childName={kid} label={shown ? 'Show the code again' : 'Show the code'}
              style={{ ...BUTTON, ...(shown ? { background: 'var(--white)', border: 'var(--edge)', boxShadow: 'var(--lift)' } : {}) }} />
          </div>
          {shown && <button type="button" style={{ ...BUTTON, marginTop: 14 }} onClick={() => setStep('alerts')}>Next</button>}
          {!shown && (ownPhone
            ? <button type="button" style={QUIET} onClick={noPhone} disabled={busy}>{kid} does not have a phone</button>
            : <button type="button" style={QUIET} onClick={() => setStep('paper')}>Use the fridge chart</button>)}
          {!shown && <button type="button" style={{ ...QUIET, marginTop: 0 }} onClick={() => setStep('alerts')}>I will do this later</button>}
        </>
      )}

      {step === 'paper' && (
        <>
          <span aria-hidden style={{ display: 'inline-flex', marginBottom: 10 }}><HappyIcon name="print" size={64} /></span>
          <h1 style={H1}>Put the jobs on the fridge</h1>
          <p style={TEXT}>{kid} ticks the paper and you tap the stars in here. The chart is always in Jobs if you want to print it another day.</p>
          <a href={home} style={BUTTON}>Back to today</a>
          <a href="/dashboard/quests/after-school/print" style={QUIET}>Print the chart now</a>
          {ownApp && !ownPhone && <button type="button" style={{ ...QUIET, marginTop: 0 }} onClick={() => setStep('phone')}>Use a family tablet instead</button>}
        </>
      )}

      {sorry && jobs && <p role="alert" style={SORRY}>{sorry}</p>}
    </div>
  )
}
