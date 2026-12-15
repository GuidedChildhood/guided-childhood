import Link from 'next/link'
import { EYEBROW, BODY } from '@/components/marketing/EmailLanding'

// THE SAMPLE, THEN THE PATH (Justin, 15 December 2026: the open lesson
// "needs to be a sample lesson", "a teaser then a set pathway to
// continue"). The page used to end on one sentence about "the rest of
// the road". Now it shows the road: this stage's real lessons in the
// order the curriculum sets, with the one just tried marked, ending
// on the Passport stamp and the stage check.
// Up to five of the stage's lessons around the sample, numbered by their real
// place in the stage, and how many are not shown. Null when the stage list did
// not load or the sample is not in it, so the page never shows a made up path.
export function pathWindow(stage: { module_id?: string; title: string }[], moduleId: string) {
  const at = stage.findIndex(l => l.module_id === moduleId)
  if (at < 0 || stage.length < 2) return null
  const start = Math.max(0, Math.min(at - 1, stage.length - 5))
  const rows = stage.slice(start, start + 5).map((l, i) => ({ n: start + i + 1, title: l.title, here: start + i === at }))
  return { rows, total: stage.length, more: stage.length - rows.length }
}

export default function SamplePath({ stage, moduleId }: { stage: { module_id?: string; title: string }[]; moduleId: string }) {
  const path5 = pathWindow(stage, moduleId)
  return (

        <div style={{ background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)', borderRadius: 'var(--radius-card)', padding: 'clamp(20px, 4vw, 28px)' }}>
          <p style={{ ...EYEBROW, marginBottom: 8 }}>What comes next</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.35rem, 4vw, 1.7rem)', letterSpacing: '-0.02em', lineHeight: 1.2, color: 'var(--ink)', margin: '0 0 10px' }}>
            That was one lesson. Here is the path it sits on.
          </h2>
          <p style={{ ...BODY, marginBottom: 18 }}>
            {path5
              ? <>{path5.total} lessons in this stage, in a set order, so you always know which one is next.</>
              : <>Every lesson for your child&rsquo;s age, in a set order, so you always know which one is next.</>}
          </p>
          {path5 && (
            <ol data-try-path style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'grid', gap: 8 }}>
              {path5.rows.map(r => (
                <li key={r.n} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 14px', borderRadius: 14, background: 'var(--white)', border: r.here ? '1.5px solid var(--ink)' : '1px solid var(--border)' }}>
                  <span aria-hidden style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: r.here ? 'var(--terracotta)' : 'var(--cream)', color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', display: 'grid', placeItems: 'center' }}>{r.n}</span>
                  <span style={{ minWidth: 0, flex: 1 }}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--ink)', lineHeight: 1.3 }}>{r.title}</span>
                    {r.here && <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}>The sample you just opened</span>}
                  </span>
                </li>
              ))}
              {path5.more > 0 && (
                <li style={{ padding: '4px 14px', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink-soft)' }}>
                  and {path5.more} more, in order
                </li>
              )}
              <li style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 14px', borderRadius: 14, background: 'var(--white)', border: '1px dashed var(--ink-muted)' }}>
                <span aria-hidden style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: 'var(--ink)', color: 'var(--white)', display: 'grid', placeItems: 'center' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--ink)', lineHeight: 1.3 }}>The stage is stamped in their Passport</span>
              </li>
            </ol>
          )}
          <Link href="/starter-pack" data-track={`try-${moduleId}-cta`} className="btn btn-gold" style={{ minHeight: 52, fontSize: 'var(--text-md)' }}>
            Find my child&rsquo;s stage
          </Link>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', fontWeight: 600, margin: '12px 0 0' }}>
            Three questions about your child. Two minutes.
          </p>
        </div>
  )
}
