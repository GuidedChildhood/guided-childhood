import NoteOffer from '@/components/marketing/NoteOffer'
import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { pageMetadata } from '@/lib/seo/meta'
import Link from 'next/link'
import { STAGES } from '@/lib/content/stages'
import PrintButton from './PrintButton'
import { PrintBrandHeader, PrintBrandFooter } from '@gc/shared/components/PrintBrand'
import GuideScript, { type GuideScriptData } from '@/components/guides/GuideScript'
import { JsonLd, faqPage } from '@/lib/seo/json-ld'
import { createAdminClient } from '@/lib/supabase/admin'

// THE QUESTION THIS PAGE ANSWERS (AI visibility check, 15 December 2026).
//
// ChatGPT, Gemini and Perplexity were asked "Is there an app that tells parents
// what to say to their child about phones?" and none of them named us. They
// cited small sites instead (content/seo/ai-visibility/2026-12-15-engines.md).
// This page opened with "The conversations that change everything" and never
// said yes. So it now answers first, in plain words, then shows one script in
// full, the same shape as the rewritten guides (PR 1999).
//
// Every number on it is read from the database when the page is built, never
// typed in: lib/content/proof.ts says the marketing pages have been wrong about
// the script count before. Rebuilt once a day.
export const revalidate = 86400

export const metadata: Metadata = pageMetadata({
  title: 'Is there an app that tells parents what to say about phones?',
  description: 'Yes. Guided Childhood gives parents word for word scripts for talking to their child about phones, screens and online life, for ages 4 to 16.',
  path: '/scripts',
})

// Shown in full on this page: a first phone AND the phone at night, the two
// questions parents ask most about phones. Chosen 15 December 2026.
const SHOWN_SCRIPT_ID = '4d537f39-c9b2-4730-ab60-06fbfcd3d0c6'

// The same three parts /say/<id> shows anyone with the link, read exactly as
// app/(marketing)/guides/[slug]/page.tsx reads them. Scripts live in the
// database (non negotiable 6). Null on any failure, and the page still builds.
async function shownScript(): Promise<GuideScriptData | null> {
  try {
    const { data } = await createAdminClient()
      .from('scripts')
      .select('id, title, situation, say_this, not_this')
      .eq('id', SHOWN_SCRIPT_ID)
      .maybeSingle()
    if (!data || !data.say_this || !data.not_this) return null
    return { id: data.id, title: data.title, situation: data.situation, sayThis: data.say_this, notThis: data.not_this }
  } catch { return null }
}

// How many scripts there are, and how many the four free days open (the
// starter_set rows, which the RLS policy "A live trial sees the starter set"
// from migration 201 gates). Counted, not claimed. Null on failure, and the
// copy falls back to words that stay true without a number.
async function scriptCounts(): Promise<{ total: number; starter: number } | null> {
  try {
    const db = createAdminClient()
    const [all, starter] = await Promise.all([
      db.from('scripts').select('id', { count: 'exact', head: true }),
      db.from('scripts').select('id', { count: 'exact', head: true }).eq('starter_set', true),
    ])
    if (all.count == null || starter.count == null) return null
    return { total: all.count, starter: starter.count }
  } catch { return null }
}

const SECTION: CSSProperties = { maxWidth: '760px', margin: '0 auto', padding: '0 24px' }
const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.2, color: 'var(--ink)', margin: '0 0 12px' }
const BODY: CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.75, color: 'var(--ink-soft)', margin: '0 0 14px', maxWidth: '64ch' }

const STAGE_COLORS = [
  { bg: 'var(--stage-1)', border: 'var(--stage-1)', deep: 'var(--terracotta)', wash: 'var(--terracotta-lt)' },
  { bg: 'var(--stage-2)', border: 'var(--stage-2)', deep: 'var(--terracotta)', wash: 'var(--terracotta-lt)' },
  { bg: 'var(--stage-3)', border: 'var(--stage-3)', deep: 'var(--terracotta)', wash: 'var(--terracotta-lt)' },
  { bg: 'var(--stage-4)', border: 'var(--stage-4)', deep: 'var(--terracotta)', wash: 'var(--terracotta-lt)' },
  { bg: 'var(--stage-5)', border: 'var(--stage-5)', deep: 'var(--terracotta)', wash: 'var(--terracotta-lt)' },
]

export default async function ScriptsPage() {
  const [script, counts] = await Promise.all([shownScript(), scriptCounts()])

  // The answer, in the words the question was asked in. Each sentence is
  // something the code does: the count and the starter set are read above, the
  // four free days are TRIAL_DAYS in lib/access.ts, and the parts held back for
  // the app are the columns /say/<id> leaves out of its select. Counted 15
  // December 2026: why_it_works on all 343, if_they_push_back and check_back on
  // 155, which is why the copy says "every" for one and "many" for the others.
  const answer = "Yes. Guided Childhood gives parents word for word scripts for the hard conversations about phones, screens and online life, matched to your child's stage from age 4 to 16."
  const howMany = counts ? `There are ${counts.total} of them in the app.` : 'There are over 300 of them in the app.'
  const holds = 'Each one gives you the moment it is for, what to say, and what not to say. In the app every script also tells you why it works, and many give you their likely comeback, your reply to it, and when to check back on how it went.'
  const free = counts
    ? `Five are on this page, free for anyone to read. Your four free days in the app open a starter set of ${counts.starter}, and members get all ${counts.total}.`
    : 'Five are on this page, free for anyone to read. Your four free days in the app open a starter set, and members get every one.'
  const ages = `Ages 4 to 16, in five stages: ${STAGES.map(st => `${st.name} (${st.ages.replace(/^Ages /, '').toLowerCase()})`).join(', ').replace(/, ([^,]*)$/, ' and $1')}. The free stage check tells you which stage your child is in.`
  const useLead = 'A script gives you a way into the conversation. What happens next is still yours to work out together, and no script tells you to allow something or to ban it.'
  const useSteps = [
    { title: 'Pick a calm moment', body: 'Not in the middle of the row, and not as they walk in the door.' },
    { title: 'Read it through first, then say it your way', body: 'Your child knows how you talk. The words are there so you know where you are going.' },
    { title: 'Say the first part, then stop and listen', body: 'Your child needs room to answer, and a say in what happens next.' },
    { title: 'Expect a comeback', body: 'A comeback means they are talking. For many scripts the app has your reply to it ready.' },
    { title: 'Check back in a few days', body: 'If it has not held, change it together rather than starting the same argument again.' },
  ]
  const faqs = [
    { q: 'Is there an app that tells parents what to say to their child about phones?', a: `${answer} ${howMany}` },
    { q: 'What is in each script?', a: holds },
    { q: 'Are the scripts free?', a: free },
    { q: 'What ages are the scripts for?', a: ages },
    { q: 'How do I use a script?', a: `${useLead} ${useSteps.map(st => `${st.title}. ${st.body}`).join(' ')}` },
  ]

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>

      {/* ── Nav ──────────────────────────────────────── */}
      <header className="scripts-nav no-print" style={{
        padding: '0 24px',
        borderBottom: '1px solid var(--border)',
        background: 'rgba(247,243,238,.97)',
        backdropFilter: 'blur(20px)',
        position: 'sticky',
        top: 0,
        zIndex: 200,
      }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{ width: '28px', height: '28px', background: 'var(--terracotta)', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 0 rgba(0,0,0,.18)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '13px' }}>
                {[3, 7, 11, 6].map((h, i) => (
                  <div key={i} style={{ width: '2.5px', height: `${h}px`, background: '#fff', borderRadius: '1.5px' }} />
                ))}
              </div>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '.95rem', color: 'var(--ink)' }}>Guided Childhood</span>
          </Link>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <PrintButton />
            <Link href="/starter-pack" className="btn btn-gold" style={{ fontSize: 'var(--text-sm)', padding: '10px 20px' }}>
              Find my child&rsquo;s stage
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────── */}
      <section style={{ padding: 'clamp(40px, 6vw, 72px) 24px 32px', maxWidth: '760px', margin: '0 auto' }}>
        {/* The logo on paper: the site header is no-print, so without this
            the printout had no brand at the top (29 September 2026 audit). */}
        <div className="print-only" style={{ display: 'none' }}>
          <PrintBrandHeader />
        </div>
        <p className="eyebrow" style={{ color: 'var(--terracotta)', marginBottom: '14px' }}>Five stages · Ages 4 to 16</p>
        <h1 style={{ marginBottom: '18px', letterSpacing: '-.03em', fontSize: 'clamp(1.9rem, 5vw, 2.8rem)', lineHeight: 1.12 }}>
          Is there an app that tells parents what to say about phones?
        </h1>
        <p data-answer style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.6, maxWidth: '60ch', marginBottom: '14px' }}>
          {answer} {howMany}
        </p>
        <p style={{ ...BODY }}>{holds}</p>
        <p style={{ ...BODY, marginBottom: 0 }}>{free}</p>
      </section>

      <JsonLd data={faqPage(faqs)} />

      {/* ── One script in full, read from the scripts table ── */}
      {script && (
        <div className="script-card" style={{ ...SECTION, marginBottom: '8px' }}>
          <GuideScript script={script} heading="One script in full: where the phone sleeps" />
        </div>
      )}

      {/* ── How to use a script ── */}
      <section aria-labelledby="how-to-use" style={{ ...SECTION, marginTop: '40px' }}>
        <h2 id="how-to-use" style={H2}>How do I use a script?</h2>
        <p style={BODY}>{useLead}</p>
        <ol style={{ margin: 0, paddingLeft: '22px', display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '64ch' }}>
          {useSteps.map(st => (
            <li key={st.title} style={{ fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--ink-soft)' }}>
              <strong style={{ color: 'var(--ink)', fontWeight: 800 }}>{st.title}.</strong> {st.body}
            </li>
          ))}
        </ol>
      </section>

      {/* ── One script per stage ── */}
      <section aria-labelledby="by-stage" style={{ ...SECTION, marginTop: '48px', marginBottom: '20px' }}>
        <h2 id="by-stage" style={H2}>What ages are the scripts for?</h2>
        <p style={{ ...BODY, marginBottom: 0 }}>{ages} Here is one script from each stage.</p>
      </section>

      {/* ── Script Cards ─────────────────────────────── */}
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {STAGES.map((stage, i) => {
          const col = STAGE_COLORS[i]
          return (
            <article
              key={stage.id}
              className="script-card"
              style={{
                background: '#fff',
                border: `1.5px solid ${col.border}`,
                borderRadius: 'var(--radius-card)',
                overflow: 'hidden',
                boxShadow: '0 2px 16px rgba(0,0,0,.05)',
              }}
            >
              {/* Card header */}
              <div style={{
                background: col.bg,
                borderBottom: `1px solid ${col.border}`,
                padding: '20px 28px 18px',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                      <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '.58rem',
                        fontWeight: 700,
                        letterSpacing: '.14em',
                        textTransform: 'uppercase',
                        color: col.deep,
                        background: '#fff',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        border: `1px solid ${col.border}`,
                      }}>
                        Stage {stage.id} · {stage.ages}
                      </span>
                      {stage.isCritical && (
                        <span style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '.56rem',
                          fontWeight: 700,
                          letterSpacing: '.1em',
                          textTransform: 'uppercase',
                          color: 'var(--ink)',
                          background: 'var(--terracotta)',
                          padding: '4px 10px',
                          borderRadius: '8px',
                        }}>
                          Critical window
                        </span>
                      )}
                    </div>
                    <h2 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.55rem)', letterSpacing: '-.03em', marginBottom: '4px', color: 'var(--ink)' }}>
                      {stage.script.title}
                    </h2>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '.65rem', color: col.deep, fontWeight: 600, letterSpacing: '.04em' }}>
                      {stage.name} · {stage.keyStage} · {stage.yearGroup}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

                {/* Say this */}
                <div style={{
                  background: col.bg,
                  border: `1.5px solid ${col.border}`,
                  borderRadius: 'var(--radius-tile)',
                  padding: '20px 22px',
                  position: 'relative',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '.57rem',
                    fontWeight: 700,
                    letterSpacing: '.14em',
                    textTransform: 'uppercase',
                    color: col.deep,
                    marginBottom: '12px',
                  }}>
                    Say this
                  </div>
                  <p style={{
                    fontSize: 'var(--text-md)',
                    fontWeight: 600,
                    color: 'var(--ink)',
                    lineHeight: 1.7,
                    fontStyle: 'italic',
                  }}>
                    "{stage.script.sayThis}"
                  </p>
                </div>

                {/* Not this */}
                <div style={{
                  background: 'var(--stage-1)',
                  border: '1px solid var(--stage-1)',
                  borderRadius: 'var(--radius-tile)',
                  padding: '16px 20px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '.57rem',
                    fontWeight: 700,
                    letterSpacing: '.14em',
                    textTransform: 'uppercase',
                    color: 'var(--terracotta)',
                    whiteSpace: 'nowrap',
                    marginTop: '2px',
                    flexShrink: 0,
                  }}>
                    Not this
                  </div>
                  <p style={{ fontSize: '.92rem', fontStyle: 'italic', color: 'var(--ink-soft)', lineHeight: 1.65, margin: 0 }}>
                    {/* The words already carry their own quote marks, so no
                        second pair here (they printed as ""Just five""). */}
                    {stage.script.notThis}
                  </p>
                </div>

                {/* Why it works */}
                <div style={{
                  background: 'var(--stage-5)',
                  border: '1px solid var(--stage-5)',
                  borderRadius: 'var(--radius-tile)',
                  padding: '16px 20px',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '.57rem',
                    fontWeight: 700,
                    letterSpacing: '.14em',
                    textTransform: 'uppercase',
                    color: 'var(--terracotta)',
                    marginBottom: '8px',
                  }}>
                    Why it works
                  </div>
                  <p style={{ fontSize: '.88rem', color: 'var(--ink-soft)', lineHeight: 1.75, margin: 0 }}>
                    {stage.script.why}
                  </p>
                </div>

                {/* Tonight's action */}
                <div style={{
                  background: 'var(--stage-2)',
                  border: '1px solid var(--stage-2)',
                  borderRadius: 'var(--radius-tile)',
                  padding: '16px 20px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '.57rem',
                    fontWeight: 700,
                    letterSpacing: '.14em',
                    textTransform: 'uppercase',
                    color: 'var(--terracotta)',
                    whiteSpace: 'nowrap',
                    marginTop: '2px',
                    flexShrink: 0,
                  }}>
                    Tonight
                  </div>
                  <p style={{ fontSize: '.88rem', color: 'var(--ink-soft)', lineHeight: 1.7, margin: 0 }}>
                    {stage.action}
                  </p>
                </div>

              </div>
            </article>
          )
        })}
        {/* Brand foot, print only: the catchphrase rides every printout */}
        <div className="print-only" style={{ display: 'none' }}>
          <PrintBrandFooter />
        </div>
      </div>

      <div style={{ maxWidth: '760px', margin: '40px auto 0', padding: '0 24px' }}><NoteOffer from="scripts" /></div>

      {/* ── Upsell ───────────────────────────────────── */}
      <section className="no-print" style={{ maxWidth: '760px', margin: '40px auto 0', padding: '0 24px 80px' }}>
        <div style={{
          background: 'var(--deep-teal)',
          borderRadius: 'var(--radius-card)',
          padding: 'clamp(28px, 5vw, 40px)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div aria-hidden="true" style={{ position: 'absolute', top: '-60px', right: '-60px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(231,236,248,.06)', pointerEvents: 'none' }} />
          <p className="eyebrow" style={{ color: 'rgba(175,220,162,.8)', marginBottom: '12px' }}>The stage check</p>
          <h2 style={{ color: '#fff', marginBottom: '12px', fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}>
            Find your child&apos;s stage, and the scripts that fit it.
          </h2>
          <p style={{ color: 'rgba(255,255,255,.7)', fontSize: '.95rem', lineHeight: 1.8, marginBottom: '24px', maxWidth: '440px', margin: '0 auto 24px' }}>
            Answer a few questions about your child and the free stage check shows you where they are and where to start. Screen time endings, the first phone, the social media ask, the bedroom rule, gaming and staying safe are all in the library, staged by age.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/starter-pack" className="btn btn-gold" style={{ fontSize: 'var(--text-sm)' }}>
              Find my child's stage →
            </Link>
            <Link href="/#pricing" style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              letterSpacing: '.06em',
              color: 'rgba(255,255,255,.6)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              padding: '14px 20px',
            }}>
              See membership →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Print styles ─────────────────────────────── */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body { background: #fff !important; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .script-card { break-inside: avoid; box-shadow: none !important; border: 1px solid #ddd !important; margin-bottom: 24px; }
          section:first-of-type { padding-top: 20px !important; }
          @page { margin: 20mm; }
        }
      `}</style>

    </div>
  )
}
