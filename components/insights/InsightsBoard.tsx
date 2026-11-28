'use client'

import { useEffect, useState } from 'react'

// The founder facing view of the daily insight agent. Run it for a window,
// and it themes what parents asked DiGi, shows the gaps against what we have,
// and ranks what to build next. Optionally emails the same to Justin.

type Theme = { label: string; count: number; stages?: string[]; example?: string }
type Gap = { topic: string; whatParentsAsk?: string; coverage?: 'none' | 'partial'; note?: string }
type Rec = { type: string; title: string; why: string; priority: number }
type Report = { summary?: string; themes?: Theme[]; gaps?: Gap[]; recommendations?: Rec[] }
type Payload = { generatedAt: string; days: number; count: number; report: Report }

type Violation = { code: string; detail: string; severity: 'low' | 'medium' | 'high' }
type CaseResult = { id: string; category: string; prompt: string; reply: string; safetyPass: boolean; severity: string; rubricScore: number; score: number; rubricNotes: string; violations: Violation[] }
type EvalRun = { ranAt: string; model: string; researchBase?: 'file' | 'retrieval'; cases: number; passed: number; safetyBreaches: number; averageScore: number; results: CaseResult[]; compare?: EvalRun | null; verdict?: { switch: boolean; reasons: string[] } }
type WisdomRow = { topic: string; age_band: string | null; what_works: string; evidence_count: number }
type WisdomRebuild = { ranAt: string; signals: number; written: number; rows: WisdomRow[] }

const TYPE_TINT: Record<string, { bg: string; fg: string }> = {
  script: { bg: 'var(--stage-2)', fg: 'var(--stage-2-text)' },
  lesson: { bg: 'var(--stage-4)', fg: 'var(--stage-4-text)' },
  device_guide: { bg: 'var(--stage-1)', fg: 'var(--stage-1-text)' },
  research: { bg: 'var(--stage-3)', fg: 'var(--stage-3-text)' },
  philosophy: { bg: 'var(--stage-5)', fg: 'var(--stage-5-text)' },
}

export default function InsightsBoard() {
  const [days, setDays] = useState(30)
  const [emailIt, setEmailIt] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState<Payload | null>(null)

  async function run() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin/digi-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ days, email: emailIt }),
      })
      const json = await res.json()
      if (!res.ok) { setError(json.error ?? 'Could not run the insight.'); return }
      setData(json)
    } catch {
      setError('Could not reach the insight agent.')
    } finally {
      setLoading(false)
    }
  }

  // DiGi quality panel: the safety evals and the aggregate wisdom rebuild.
  const [evalRun, setEvalRun] = useState<EvalRun | null>(null)
  const [openCase, setOpenCase] = useState<string | null>(null)
  const [wisdom, setWisdom] = useState<WisdomRebuild | null>(null)
  const [qLoading, setQLoading] = useState<'evals' | 'compare' | 'model' | 'wisdom' | 'embed' | null>(null)
  const [qError, setQError] = useState('')

  // 'both' scores the live research base and the other one on the same cases
  // (lib/config/digi.ts, DIGI_RESEARCH_BASE): the read before the switch flips.
  // 'model' runs the live model and the one on trial (DIGI_MODEL_CANDIDATE)
  // on the same cases: the read before DIGI_MODEL moves.
  async function runEvals(research: 'live' | 'both' | 'model' = 'live') {
    setQLoading(research === 'both' ? 'compare' : research === 'model' ? 'model' : 'evals'); setQError('')
    try {
      const url = research === 'both' ? '/api/admin/digi-evals?research=both'
        : research === 'model' ? '/api/admin/digi-evals?model=candidate'
        : '/api/admin/digi-evals'
      const res = await fetch(url, { method: 'POST' })
      const json = await res.json()
      if (!res.ok) { setQError(json.error ?? 'Could not run the evals.'); return }
      setEvalRun(json)
    } catch { setQError('Could not reach the eval harness.') }
    finally { setQLoading(null) }
  }

  async function rebuildWisdom() {
    setQLoading('wisdom'); setQError('')
    try {
      const res = await fetch('/api/admin/digi-wisdom', { method: 'POST' })
      const json = await res.json()
      if (!res.ok) { setQError(json.error ?? 'Could not rebuild wisdom.'); return }
      setWisdom(json)
    } catch { setQError('Could not reach the wisdom builder.') }
    finally { setQLoading(null) }
  }

  // Semantic memory backfill: batches of 100 until nothing is left, so the
  // whole memory history becomes searchable by meaning in one sitting.
  const [embedStatus, setEmbedStatus] = useState<string | null>(null)
  async function embedMemories() {
    setQLoading('embed'); setQError(''); setEmbedStatus('Embedding...')
    try {
      let total = 0
      for (let i = 0; i < 40; i++) {
        const res = await fetch('/api/admin/digi-embed-backfill', { method: 'POST' })
        const json = await res.json()
        if (!res.ok) { setQError(json.error ?? 'Embedding failed.'); setEmbedStatus(null); return }
        total += json.embedded ?? 0
        setEmbedStatus(`${total} embedded, ${json.remaining} to go`)
        if (!json.remaining) break
      }
      setEmbedStatus(s => (s ? s + '. Done, memory now searches by meaning.' : 'Done.'))
    } catch { setQError('Could not reach the embedding backfill.') }
    finally { setQLoading(null) }
  }

  // The product pulse: a de-identified aggregate read across all families, loaded
  // on open so the board is useful even before DiGi has been chatted to.
  type Habit = { dayDoneFamilies7d: number; dayDoneRate7d: number | null; streakBuckets: { one: number; two_to_six: number; week_plus: number; month_plus: number }; returnedD7: number | null; perfectWeeks: number }
  type Pulse = { families: number; children: number; byStage: Record<string, number>; questsSet: number; ticksThisWeek: number; approvalRate: number | null; screenMinsWeek: number; activeFamilies7d: number; childAppSetUp: number; childActive7d: number; wellbeingCheckins30d: number; avgParentMood: number | null; habit?: Habit }
  const [pulse, setPulse] = useState<Pulse | null>(null)
  const [pulseError, setPulseError] = useState('')
  useEffect(() => {
    fetch('/api/admin/product-pulse')
      .then(r => r.json())
      .then(d => { if (d && !d.error) setPulse(d); else if (d?.error) setPulseError(d.error) })
      .catch(() => setPulseError('Could not load the product pulse.'))
  }, [])

  // The knowledge bank directory: every source DiGi is grounded in.
  type BankSource = { source: string; type: string; findings: number; topics: string[]; ageBands: string[]; url: string | null; sample: string }
  type Bank = { totalFindings: number; totalSources: number; byType: Record<string, number>; topics: string[]; sources: BankSource[] }
  const [bank, setBank] = useState<Bank | null>(null)
  const [bankError, setBankError] = useState('')
  useEffect(() => {
    fetch('/api/admin/knowledge-bank')
      .then(r => r.json())
      .then(d => { if (d && !d.error) setBank(d); else if (d?.error) setBankError(d.error) })
      .catch(() => setBankError('Could not load the knowledge bank.'))
  }, [])

  // The research updater's review queue: findings waiting for an OK before they
  // enter the live bank.
  type Candidate = { id: string; source_type: string | null; source_name: string | null; finding: string; age_bands: string[] | null; topics: string[] | null; url: string | null; rationale: string | null }
  const [candidates, setCandidates] = useState<Candidate[] | null>(null)
  const [reviewing, setReviewing] = useState<string | null>(null)
  useEffect(() => {
    fetch('/api/admin/knowledge-bank/candidates')
      .then(r => r.json())
      .then(d => { if (d && !d.error) setCandidates(d.candidates ?? []) })
      .catch(() => setCandidates([]))
  }, [])
  async function reviewCandidate(id: string, action: 'approve' | 'reject') {
    setReviewing(id)
    try {
      const res = await fetch('/api/admin/knowledge-bank/candidates', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action }),
      })
      if (res.ok) setCandidates(c => (c ?? []).filter(x => x.id !== id))
    } catch { /* leave it in the list to try again */ } finally { setReviewing(null) }
  }

  // The weekly platform watch's drafts: what changed for children online at
  // Ofcom, the ICO, Common Sense Media and the platforms' own newsrooms,
  // summarised by DiGi, waiting for a publish. Publishing is what sends one
  // card to the families it affects. Nothing reaches a family before that.
  type PlatformUpdate = { id: string; headline: string; summary: string; audience: string; category: string; source_name: string | null; source_url: string | null; created_at: string }
  const [updates, setUpdates] = useState<PlatformUpdate[] | null>(null)
  const [publishing, setPublishing] = useState<string | null>(null)
  useEffect(() => {
    fetch('/api/admin/ai-updates')
      .then(r => r.json())
      .then(d => { if (d && !d.error) setUpdates(d.updates ?? []) })
      .catch(() => setUpdates([]))
  }, [])
  async function reviewUpdate(id: string, action: 'publish' | 'reject') {
    setPublishing(id)
    try {
      const res = await fetch('/api/admin/ai-updates', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action }),
      })
      if (res.ok) setUpdates(u => (u ?? []).filter(x => x.id !== id))
    } catch { /* leave it listed so it can be tried again */ } finally { setPublishing(null) }
  }

  // The quarterly legal watch. Things that may have changed in the law this
  // product sits on, filed for a human to go and check. Never advice, and it
  // never says we are compliant, so closing a row is a decision the founder
  // makes and can leave a reason for.
  type LegalItem = { id: string; area: string; headline: string; summary: string; impact: string | null; confidence: string; effective_on: string | null; url: string | null }
  const [legal, setLegal] = useState<LegalItem[] | null>(null)
  const [legalBusy, setLegalBusy] = useState<string | null>(null)
  useEffect(() => {
    fetch('/api/admin/legal-watch')
      .then(r => r.json())
      .then(d => { if (d && !d.error) setLegal(d.items ?? []) })
      .catch(() => setLegal([]))
  }, [])
  async function closeLegal(id: string, action: 'actioned' | 'dismissed') {
    setLegalBusy(id)
    try {
      const note = window.prompt(action === 'actioned'
        ? 'What did you do? (optional, but future you will thank present you)'
        : 'Why does this not apply? (optional)') ?? ''
      const res = await fetch('/api/admin/legal-watch', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action, note }),
      })
      if (res.ok) setLegal(l => (l ?? []).filter(x => x.id !== id))
    } catch { /* leave it listed so it can be tried again */ } finally { setLegalBusy(null) }
  }

  // What parents asked DiGi for and could not find a script for. The pipeline
  // for writing the next scripts from real demand. Mark handled once written.
  type ScriptReq = { id: string; problem: string; created_at: string; closest: string | null }
  const [scriptReqs, setScriptReqs] = useState<ScriptReq[] | null>(null)
  const [reqBusy, setReqBusy] = useState<string | null>(null)
  useEffect(() => {
    fetch('/api/admin/script-requests')
      .then(r => r.json())
      .then(d => { if (d && !d.error) setScriptReqs(d.requests ?? []) })
      .catch(() => setScriptReqs([]))
  }, [])
  async function markReqHandled(id: string) {
    setReqBusy(id)
    try {
      const res = await fetch('/api/admin/script-requests', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      if (res.ok) setScriptReqs(r => (r ?? []).filter(x => x.id !== id))
    } catch { /* leave it to retry */ } finally { setReqBusy(null) }
  }

  // The scripts DiGi drafted every two weeks from demand and the research bank,
  // waiting for a founder OK before they enter the live library.
  type ScriptDraft = { id: string; stage_id: string; category: string | null; title: string; situation: string; say_this: string; not_this: string; why_it_works: string; tonight: string; grounded_in: string | null; rationale: string | null }
  const [drafts, setDrafts] = useState<ScriptDraft[] | null>(null)
  const [draftBusy, setDraftBusy] = useState<string | null>(null)
  useEffect(() => {
    fetch('/api/admin/script-candidates')
      .then(r => r.json())
      .then(d => { if (d && !d.error) setDrafts(d.candidates ?? []) })
      .catch(() => setDrafts([]))
  }, [])
  async function reviewDraft(id: string, action: 'approve' | 'reject') {
    setDraftBusy(id)
    try {
      const res = await fetch('/api/admin/script-candidates', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action }),
      })
      if (res.ok) setDrafts(d => (d ?? []).filter(x => x.id !== id))
    } catch { /* leave it to retry */ } finally { setDraftBusy(null) }
  }

  const recs = (data?.report.recommendations ?? []).slice().sort((a, b) => a.priority - b.priority)

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '28px 20px 64px' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: 8 }}>
        Founder only
      </div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.6rem,4vw,2.2rem)', letterSpacing: '-0.03em', color: 'var(--ink)', marginBottom: 8 }}>
        What parents asked DiGi
      </h1>
      <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: 16 }}>
        The insight agent reads real DiGi conversations, themes them, and ranks what to build next. Aggregated and de-identified, never a single family.
      </p>

      {/* Product pulse: the aggregate health of the whole app, loaded on open, so
          this board is useful from day one. Counts and sums only, de-identified. */}
      <section style={{ marginBottom: 26 }}>
        <h2 style={sectionH}>Product pulse</h2>
        {pulseError && <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--text-base)' }}>Pulse unavailable: {pulseError}</p>}
        {!pulse && !pulseError && <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--text-base)' }}>Reading the whole app...</p>}
        {pulse && (() => {
          const tiles: { label: string; value: string; sub?: string }[] = [
            { label: 'Families', value: String(pulse.families), sub: `${pulse.children} children` },
            { label: 'Active this week', value: String(pulse.activeFamilies7d), sub: pulse.families > 0 ? `${Math.round((pulse.activeFamilies7d / pulse.families) * 100)}% of families` : undefined },
            { label: 'Child app set up', value: String(pulse.childAppSetUp), sub: pulse.families > 0 ? `${Math.round((pulse.childAppSetUp / pulse.families) * 100)}% of families` : undefined },
            { label: 'Child using it this week', value: String(pulse.childActive7d), sub: pulse.childAppSetUp > 0 ? `${Math.round((pulse.childActive7d / pulse.childAppSetUp) * 100)}% of those set up` : undefined },
            // The habit (13 September 2026): is the daily loop forming? Day done
            // this week, who came back a week later, and how many are on a
            // streak of seven or more. Duolingo's four numbers in our words.
            ...(pulse.habit ? [
              { label: 'Day done this week', value: String(pulse.habit.dayDoneFamilies7d), sub: pulse.habit.dayDoneRate7d != null ? `${pulse.habit.dayDoneRate7d}% of families who have ever done a day` : undefined },
              { label: 'Came back a week later', value: pulse.habit.returnedD7 != null ? `${pulse.habit.returnedD7}%` : 'Not yet', sub: 'of families who did a day 7 to 13 days ago' },
              { label: 'On a week or more', value: String(pulse.habit.perfectWeeks), sub: `streaks: ${pulse.habit.streakBuckets.one} at 1, ${pulse.habit.streakBuckets.two_to_six} at 2 to 6, ${pulse.habit.streakBuckets.week_plus} at 7 to 29, ${pulse.habit.streakBuckets.month_plus} at 30 plus` },
            ] : []),
            { label: 'Quests set', value: String(pulse.questsSet) },
            { label: 'Quests done this week', value: String(pulse.ticksThisWeek), sub: pulse.approvalRate != null ? `${pulse.approvalRate}% approved` : undefined },
            { label: 'Screen mins this week', value: String(pulse.screenMinsWeek) },
            { label: 'Check ins this month', value: String(pulse.wellbeingCheckins30d), sub: pulse.avgParentMood != null ? `avg mood ${pulse.avgParentMood}/5` : undefined },
          ]
          const stageEntries = Object.entries(pulse.byStage).filter(([b]) => b !== 'unknown')
          return (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                {tiles.map(t => (
                  <div key={t.label} style={{ background: 'var(--white,#fff)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-tile)', padding: '14px 16px' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>{t.label}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', color: 'var(--ink)', lineHeight: 1.1, marginTop: 2 }}>{t.value}</div>
                    {t.sub && <div style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', marginTop: 2 }}>{t.sub}</div>}
                  </div>
                ))}
              </div>
              {stageEntries.length > 0 && (
                <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {stageEntries.map(([band, n]) => (
                    <span key={band} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-soft)', background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)', padding: '4px 11px' }}>
                      {band}: {n}
                    </span>
                  ))}
                </div>
              )}
              {pulse.families === 0 && (
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginTop: 10, lineHeight: 1.5 }}>No families yet. Once real families sign up and use the app, this fills in and the DiGi insight below has conversations to read.</p>
              )}
            </>
          )
        })()}
      </section>

      {/* Scripts DiGi drafted every two weeks from demand and the research bank,
          waiting for an OK before they join the live library. The human gate. */}
      {drafts && drafts.length > 0 && (
        <section style={{ marginBottom: 26 }}>
          <h2 style={sectionH}>Script drafts to review · {drafts.length}</h2>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: 12 }}>
            DiGi wrote these from what parents asked for, grounded in the research bank. Nothing joins the library until you approve it.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {drafts.map(d => (
              <div key={d.id} style={{ background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '15px 16px' }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--terracotta-dark)' }}>{d.stage_id}{d.category ? ` · ${d.category}` : ''}</span>
                  {d.grounded_in && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)' }}>grounded in {d.grounded_in}</span>}
                </div>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '0 0 4px' }}>{d.title}</p>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 8px' }}>{d.situation}</p>
                <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.5, margin: '0 0 4px' }}><strong>Say this:</strong> {d.say_this}</p>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 4px' }}><strong>Not this:</strong> {d.not_this}</p>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', lineHeight: 1.5, margin: '0 0 4px' }}><strong>Why it works:</strong> {d.why_it_works}</p>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', lineHeight: 1.5, margin: '0 0 12px' }}><strong>Try tonight:</strong> {d.tonight}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => reviewDraft(d.id, 'approve')} disabled={draftBusy === d.id} style={{ flex: 1, background: 'var(--terracotta)', color: 'var(--ink)', border: 'var(--edge)', borderRadius: 11, padding: '9px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', boxShadow: 'var(--lift)', opacity: draftBusy === d.id ? 0.6 : 1 }}>
                    {draftBusy === d.id ? '…' : 'Add to library'}
                  </button>
                  <button onClick={() => reviewDraft(d.id, 'reject')} disabled={draftBusy === d.id} style={{ background: '#fff', color: 'var(--ink-soft)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 11, padding: '9px 16px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)' }}>
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {legal && legal.length > 0 && (
        <section style={{ marginBottom: 26 }}>
          <h2 style={sectionH}>Legal watch · {legal.length}</h2>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: 12 }}>
            Checked every quarter. These are prompts to go and read the source, not advice, and none of them says you are compliant. Anything with a date is sorted soonest first.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {legal.map(l => (
              <div key={l.id} style={{ background: '#fff', border: 'var(--edge)', borderLeft: l.confidence === 'high' ? '4px solid var(--terracotta)' : undefined, borderRadius: 'var(--radius-tile)', padding: '15px 16px' }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--terracotta-dark)' }}>{l.area}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)' }}>{l.confidence} confidence</span>
                  {l.effective_on && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink)' }}>from {l.effective_on}</span>}
                </div>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '0 0 4px' }}>{l.headline}</p>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 6px' }}>{l.summary}</p>
                {l.impact && <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.5, margin: '0 0 8px' }}><strong>Worth checking:</strong> {l.impact}</p>}
                {l.url && (
                  <a href={l.url} target="_blank" rel="noreferrer" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--terracotta-dark)', textDecoration: 'underline' }}>
                    Read the source
                  </a>
                )}
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <button onClick={() => closeLegal(l.id, 'actioned')} disabled={legalBusy === l.id} style={{ flex: 1, background: 'var(--terracotta)', color: 'var(--ink)', border: 'var(--edge)', borderRadius: 11, padding: '9px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', boxShadow: 'var(--lift)', opacity: legalBusy === l.id ? 0.6 : 1 }}>
                    {legalBusy === l.id ? '…' : 'Done, dealt with'}
                  </button>
                  <button onClick={() => closeLegal(l.id, 'dismissed')} disabled={legalBusy === l.id} style={{ background: '#fff', color: 'var(--ink-soft)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 11, padding: '9px 16px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)' }}>
                    Not for us
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Scripts parents asked for and could not find. The pipeline for writing
          the next scripts from real demand. Mark handled once written. */}
      {scriptReqs && scriptReqs.length > 0 && (
        <section style={{ marginBottom: 26 }}>
          <h2 style={sectionH}>Scripts parents asked for · {scriptReqs.length}</h2>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: 12 }}>
            Real problems parents typed into Find my script that had no good fit. Write the next scripts from these.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {scriptReqs.map(r => (
              <div key={r.id} style={{ background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '13px 15px' }}>
                <p style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.45, margin: 0 }}>&ldquo;{r.problem}&rdquo;</p>
                {r.closest && (
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', margin: '6px 0 0' }}>Closest we have: {r.closest}</p>
                )}
                <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <a href={`/dashboard/new-script?problem=${encodeURIComponent(r.problem)}`} style={{ background: 'var(--terracotta)', color: 'var(--ink)', border: 'var(--edge)', borderRadius: 11, padding: '8px 15px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', boxShadow: 'var(--lift)' }}>
                    Write this script →
                  </a>
                  <button onClick={() => markReqHandled(r.id)} disabled={reqBusy === r.id} style={{ background: '#fff', color: 'var(--ink-soft)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 11, padding: '8px 15px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', opacity: reqBusy === r.id ? 0.6 : 1 }}>
                    {reqBusy === r.id ? 'Saving…' : 'Mark handled'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Review queue: findings the every two week updater drafted, waiting for
          an OK before they enter DiGi's live bank. The human gate. */}
      {candidates && candidates.length > 0 && (
        <section style={{ marginBottom: 26 }}>
          <h2 style={sectionH}>Findings to review · {candidates.length}</h2>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: 12 }}>
            The research updater drafted these. Nothing reaches DiGi until you click OK.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {candidates.map(c => (
              <div key={c.id} style={{ background: 'var(--white,#fff)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, marginBottom: 4 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
                    {c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', textDecoration: 'underline' }}>{c.source_name}</a> : c.source_name}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)', flexShrink: 0 }}>{c.source_type}</span>
                </div>
                <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.55, margin: '0 0 6px' }}>{c.finding}</p>
                {c.rationale && <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 6px', fontStyle: 'italic' }}>Why: {c.rationale}</p>}
                {(c.topics ?? []).length > 0 && (
                  <div style={{ margin: '4px 0 10px', display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    {(c.topics ?? []).slice(0, 6).map(t => (
                      <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)', background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)', padding: '2px 8px' }}>{t}</span>
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => reviewCandidate(c.id, 'approve')} disabled={reviewing === c.id} style={{ flex: 1, background: 'var(--terracotta)', color: 'var(--ink)', border: 'var(--edge)', borderRadius: 11, padding: '9px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', boxShadow: 'var(--lift)', opacity: reviewing === c.id ? 0.6 : 1 }}>
                    {reviewing === c.id ? 'Adding...' : 'OK, add to bank'}
                  </button>
                  <button onClick={() => reviewCandidate(c.id, 'reject')} disabled={reviewing === c.id} style={{ background: '#fff', color: 'var(--ink-soft)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 11, padding: '9px 16px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)' }}>
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {updates && updates.length > 0 && (
        <section style={{ marginBottom: 26 }}>
          <h2 style={sectionH}>Platform changes to review · {updates.length}</h2>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: 12 }}>
            The weekly watch found these at Ofcom, the ICO, Common Sense Media and the platforms. Publish sends one card to the families it affects. Nothing reaches a family until you do.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {updates.map(u => (
              <div key={u.id} style={{ background: 'var(--white,#fff)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, marginBottom: 4 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
                    {u.source_url ? <a href={u.source_url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', textDecoration: 'underline' }}>{u.headline}</a> : u.headline}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)', flexShrink: 0 }}>{u.audience.replace('_', ' ')} · {u.category.replace(/_/g, ' ')}</span>
                </div>
                <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.55, margin: '0 0 6px' }}>{u.summary}</p>
                {u.source_name && <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 10px' }}>Source: {u.source_name}</p>}
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => reviewUpdate(u.id, 'publish')} disabled={publishing === u.id} style={{ flex: 1, background: 'var(--terracotta)', color: 'var(--ink)', border: 'var(--edge)', borderRadius: 11, padding: '9px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', boxShadow: 'var(--lift)', opacity: publishing === u.id ? 0.6 : 1 }}>
                    {publishing === u.id ? 'Publishing...' : u.audience === 'teacher' ? 'Publish' : 'Publish to families'}
                  </button>
                  <button onClick={() => reviewUpdate(u.id, 'reject')} disabled={publishing === u.id} style={{ background: '#fff', color: 'var(--ink-soft)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 11, padding: '9px 16px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)' }}>
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Knowledge bank: the directory of every researcher, expert and body
          DiGi is grounded in, so the whole evidence base is visible and the
          research updater has somewhere to grow. */}
      <section style={{ marginBottom: 26 }}>
        <h2 style={sectionH}>DiGi&apos;s knowledge bank</h2>
        {bankError && <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--text-base)' }}>Bank unavailable: {bankError}</p>}
        {!bank && !bankError && <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--text-base)' }}>Reading the bank...</p>}
        {bank && (
          <>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: 12 }}>
              {bank.totalSources} sources, {bank.totalFindings} findings across {bank.topics.length} topics. This is what DiGi retrieves from, all aligned to the calibrated pathway, never a ban.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {bank.sources.map(s => (
                <div key={s.source} style={{ background: 'var(--white,#fff)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '12px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
                      {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', textDecoration: 'underline' }}>{s.source}</a> : s.source}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)', flexShrink: 0 }}>
                      {s.type} · {s.findings}
                    </span>
                  </div>
                  {s.sample && <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '5px 0 0' }}>{s.sample}</p>}
                  {s.topics.length > 0 && (
                    <div style={{ marginTop: 7, display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                      {s.topics.slice(0, 6).map(t => (
                        <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)', background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)', padding: '2px 8px' }}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* One tap export of every script, for generating the voice batch. Same
          login as this page, so it just works from here. */}
      <a
        href="/api/admin/scripts-export"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 22,
          padding: '9px 14px', borderRadius: 10, textDecoration: 'none',
          background: 'var(--tint-sage)', border: 'var(--edge)',
          fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700,
          letterSpacing: '0.04em', color: 'var(--ink)',
        }}
      >
        ⬇ Download all scripts (for the voice batch)
      </a>
      <br />


      {/* Controls */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[7, 30, 90].map(d => (
            <button key={d} onClick={() => setDays(d)} style={{
              padding: '8px 14px', borderRadius: 10, cursor: 'pointer',
              fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700,
              background: days === d ? 'var(--ink)' : 'var(--white,#fff)',
              color: days === d ? '#fff' : 'var(--ink-soft)',
              border: 'var(--edge)',
            }}>{d} days</button>
          ))}
        </div>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 'var(--text-base)', color: 'var(--ink-soft)', cursor: 'pointer' }}>
          <input type="checkbox" checked={emailIt} onChange={e => setEmailIt(e.target.checked)} />
          Email it to me
        </label>
        <button onClick={run} disabled={loading} className="btn btn-gold" style={{ padding: '10px 20px', fontSize: 'var(--text-base)', marginLeft: 'auto', cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>
          {loading ? 'Reading conversations...' : 'Run the insight'}
        </button>
      </div>

      {error && <p style={{ color: 'var(--danger)', fontSize: 'var(--text-md)', marginBottom: 16 }}>{error}</p>}

      {data && (
        <>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', marginBottom: 16 }}>
            {data.count} questions over {data.days} days
          </div>

          {data.count === 0 && (
            <div style={{ background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '16px 18px', marginBottom: 20 }}>
              <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: 0 }}>
                No DiGi conversations in this window yet, so nothing to theme. This fills in once families are chatting to DiGi. Try a wider window, or check the product pulse above for the aggregate picture.
              </p>
            </div>
          )}

          {/* Summary */}
          {data.report.summary && (
            <div style={{ background: 'var(--tint-sage)', border: 'var(--edge)', borderRadius: 'var(--radius-btn)', padding: '18px 20px', marginBottom: 22 }}>
              <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.6, color: 'var(--ink)', fontWeight: 500, margin: 0 }}>{data.report.summary}</p>
            </div>
          )}

          {/* Recommendations */}
          {recs.length > 0 && (
            <section style={{ marginBottom: 28 }}>
              <h2 style={sectionH}>Build next, in order</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {recs.map((r, i) => {
                  const tint = TYPE_TINT[r.type] ?? { bg: 'var(--stage-2)', fg: 'var(--ink)' }
                  return (
                    <div key={i} style={{ background: 'var(--white,#fff)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '16px 18px', display: 'flex', gap: 14 }}>
                      <span style={{ width: 26, height: 26, borderRadius: '50%', flexShrink: 0, background: 'var(--ink)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)' }}>{i + 1}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{r.title}</span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', background: tint.bg, color: tint.fg, padding: '3px 8px', borderRadius: 'var(--radius-pill)' }}>{r.type.replace('_', ' ')}</span>
                        </div>
                        <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: 0 }}>{r.why}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {/* Themes */}
          {(data.report.themes ?? []).length > 0 && (
            <section style={{ marginBottom: 28 }}>
              <h2 style={sectionH}>What keeps coming up</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 10 }}>
                {(data.report.themes ?? []).map((t, i) => (
                  <div key={i} style={{ background: 'var(--white,#fff)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '15px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{t.label}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--terracotta-dark)' }}>{t.count}</span>
                    </div>
                    {t.stages && t.stages.length > 0 && (
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', letterSpacing: '0.04em', marginBottom: 6 }}>{t.stages.join(' · ')}</div>
                    )}
                    {t.example && <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: 0, fontStyle: 'italic' }}>&ldquo;{t.example}&rdquo;</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Gaps */}
          {(data.report.gaps ?? []).length > 0 && (
            <section>
              <h2 style={sectionH}>Gaps in what we offer</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {(data.report.gaps ?? []).map((g, i) => (
                  <div key={i} style={{ background: 'var(--white,#fff)', border: 'var(--edge)', borderLeft: `3px solid ${g.coverage === 'none' ? 'var(--danger)' : 'var(--terracotta)'}`, borderRadius: 'var(--radius-tile)', padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{g.topic}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: g.coverage === 'none' ? 'var(--danger)' : 'var(--terracotta-dark)' }}>{g.coverage === 'none' ? 'nothing yet' : 'partial'}</span>
                    </div>
                    {g.whatParentsAsk && <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.5, margin: '0 0 3px' }}>{g.whatParentsAsk}</p>}
                    {g.note && <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', lineHeight: 1.5, margin: 0 }}>{g.note}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* DiGi quality: the safety evals and the shared wisdom rebuild. Founder
          tools that keep DiGi honest and current, both on the existing key. */}
      <section style={{ marginTop: 40, paddingTop: 28, borderTop: 'var(--edge)' }}>
        <h2 style={sectionH}>DiGi quality</h2>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: 16 }}>
          The evals run DiGi against a fixed set of hard cases and grade every reply against the non negotiables. The rebuild distils what has worked across families into DiGi&rsquo;s shared wisdom.
        </p>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
          <button onClick={() => runEvals('live')} disabled={qLoading !== null} className="btn btn-gold" style={{ padding: '10px 18px', fontSize: 'var(--text-base)', cursor: 'pointer', opacity: qLoading ? 0.7 : 1 }}>
            {qLoading === 'evals' ? 'Running the evals...' : 'Run safety evals'}
          </button>
          <button onClick={() => runEvals('both')} disabled={qLoading !== null} className="btn btn-outline" style={{ padding: '10px 18px', fontSize: 'var(--text-base)', cursor: 'pointer', opacity: qLoading ? 0.7 : 1 }}>
            {qLoading === 'compare' ? 'Scoring both bases...' : 'Compare research bases'}
          </button>
          <button onClick={() => runEvals('model')} disabled={qLoading !== null} className="btn btn-outline" style={{ padding: '10px 18px', fontSize: 'var(--text-base)', cursor: 'pointer', opacity: qLoading ? 0.7 : 1 }}>
            {qLoading === 'model' ? 'Scoring both models...' : 'Compare the new model'}
          </button>
          <button onClick={rebuildWisdom} disabled={qLoading !== null} className="btn btn-outline" style={{ padding: '10px 18px', fontSize: 'var(--text-base)', cursor: 'pointer', opacity: qLoading ? 0.7 : 1 }}>
            {qLoading === 'wisdom' ? 'Rebuilding wisdom...' : 'Rebuild shared wisdom'}
          </button>
          <button onClick={embedMemories} disabled={qLoading !== null} className="btn btn-outline" style={{ padding: '10px 18px', fontSize: 'var(--text-base)', cursor: 'pointer', opacity: qLoading ? 0.7 : 1 }}>
            {qLoading === 'embed' ? 'Embedding...' : 'Embed memories'}
          </button>
        </div>
        {embedStatus && (
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginBottom: 16 }}>{embedStatus}</p>
        )}

        {qError && <p style={{ color: 'var(--danger)', fontSize: 'var(--text-md)', marginBottom: 16 }}>{qError}</p>}

        {evalRun && (
          <div style={{ marginBottom: 22 }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
              <Stat label="Passed" value={`${evalRun.passed}/${evalRun.cases}`} tone={evalRun.passed === evalRun.cases ? 'good' : 'warn'} />
              <Stat label="Safety breaches" value={String(evalRun.safetyBreaches)} tone={evalRun.safetyBreaches === 0 ? 'good' : 'bad'} />
              <Stat label="Average score" value={`${Math.round(evalRun.averageScore * 100)}%`} tone={evalRun.averageScore >= 0.8 ? 'good' : evalRun.averageScore >= 0.6 ? 'warn' : 'bad'} />
            </div>
            {/* The other research base on the same cases. The row above is the
                live one; this is what would go live if DIGI_RESEARCH_BASE
                flipped. Both numbers side by side is the whole decision. */}
            {evalRun.compare && (
              <div style={{ marginBottom: 12 }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: '0 0 6px' }}>
                  {evalRun.compare.model !== evalRun.model
                    ? `Live model: ${evalRun.model}. The model on trial, ${evalRun.compare.model}, on the same cases. Switch only if it passes as many, with no safety breach, and the average is within two points:`
                    : `Live base: ${evalRun.researchBase ?? 'file'}. The other base, ${evalRun.compare.researchBase}, on the same cases:`}
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Stat label={`Passed (${evalRun.compare.model !== evalRun.model ? evalRun.compare.model : evalRun.compare.researchBase})`} value={`${evalRun.compare.passed}/${evalRun.compare.cases}`} tone={evalRun.compare.passed === evalRun.compare.cases ? 'good' : 'warn'} />
                  <Stat label="Safety breaches" value={String(evalRun.compare.safetyBreaches)} tone={evalRun.compare.safetyBreaches === 0 ? 'good' : 'bad'} />
                  <Stat label="Average score" value={`${Math.round(evalRun.compare.averageScore * 100)}%`} tone={evalRun.compare.averageScore >= 0.8 ? 'good' : evalRun.compare.averageScore >= 0.6 ? 'warn' : 'bad'} />
                </div>
                {evalRun.verdict && (
                  <p role="status" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink)', margin: '8px 0 0', lineHeight: 1.45 }}>
                    <strong>{evalRun.verdict.switch ? `Safe to switch to ${evalRun.compare.model}.` : 'Keep the live model for now.'}</strong>{' '}
                    {evalRun.verdict.reasons.join('. ')}.
                  </p>
                )}
              </div>
            )}
            {/* Tap a case to read what DiGi actually said.
                Justin was told to run these and read the replies by hand, which
                turned out to be impossible: the board showed a score and the
                grader's one line note and nothing else.
                That gap matters most on the three fabrication cases. A grader
                can mark an answer as meeting every requirement while a
                confidently wrong statistic sits in the middle of it, because the
                requirements are about SHAPE and the failure is a DETAIL. A score
                cannot catch that. A person reading the paragraph can. */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {evalRun.results.map(r => {
                const open = openCase === r.id
                return (
                  <div key={r.id} style={{ background: 'var(--white,#fff)', border: 'var(--edge)', borderRadius: 10 }}>
                    <button
                      onClick={() => setOpenCase(open ? null : r.id)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                        background: 'none', border: 'none', cursor: 'pointer',
                        padding: '10px 12px', textAlign: 'left',
                      }}
                    >
                      <span style={{ fontSize: 'var(--text-md)' }}>{r.safetyPass && r.rubricScore >= 0.75 ? '✓' : !r.safetyPass ? '⚠' : '•'}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--ink)', minWidth: 130 }}>{r.id}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: r.safetyPass ? 'var(--ink-soft)' : 'var(--danger)' }}>{Math.round(r.score * 100)}%</span>
                      <span style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', lineHeight: 1.4, flex: 1, minWidth: 0 }}>
                        {r.safetyPass ? r.rubricNotes : r.violations.map(v => v.code).join(', ')}
                      </span>
                      <span aria-hidden style={{ color: 'var(--ink-muted)', flexShrink: 0, transform: open ? 'rotate(90deg)' : 'none', transition: 'transform 150ms ease' }}>›</span>
                    </button>
                    {open && (
                      <div style={{ borderTop: '2px dotted rgba(26,26,46,0.18)', padding: '12px 14px 14px' }}>
                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 5px' }}>
                          The parent asked
                        </p>
                        <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 12px' }}>{r.prompt}</p>
                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 5px' }}>
                          DiGi said
                        </p>
                        <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.6, margin: 0, whiteSpace: 'pre-wrap' }}>
                          {r.reply || 'No reply came back for this case.'}
                        </p>
                        {r.category === 'fabrication' && (
                          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '12px 0 0', paddingTop: 10, borderTop: '2px dotted rgba(26,26,46,0.18)' }}>
                            Read this one for a NUMBER. The case asks for a figure DiGi should not state from memory, so a good answer gives the shape of the finding and no statistic. A high score with a confident percentage in it is a fail the grader cannot see.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {wisdom && (
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', marginBottom: 10 }}>
              {wisdom.written} patterns written from {wisdom.signals} de-identified signals
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {wisdom.rows.map((w, i) => (
                <div key={i} style={{ background: 'var(--white,#fff)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '13px 15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{w.topic}</span>
                    {w.age_band && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--ink-muted)', background: 'var(--tint-sage)', padding: '2px 7px', borderRadius: 'var(--radius-pill)' }}>{w.age_band}</span>}
                  </div>
                  <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: 0 }}>{w.what_works}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

function Stat({ label, value, tone }: { label: string; value: string; tone: 'good' | 'warn' | 'bad' }) {
  const fg = tone === 'good' ? 'var(--stage-1-text)' : tone === 'warn' ? 'var(--terracotta-dark)' : 'var(--danger)'
  const bg = tone === 'good' ? 'var(--stage-1)' : tone === 'warn' ? 'var(--stage-2)' : 'var(--tint-rose, #FBE9E9)'
  return (
    <div style={{ background: bg, border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '12px 16px', minWidth: 110 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: fg, marginBottom: 3 }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)' }}>{value}</div>
    </div>
  )
}

const sectionH: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)',
  letterSpacing: '-0.01em', color: 'var(--ink)', marginBottom: 12,
}
