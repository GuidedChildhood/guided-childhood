import Link from 'next/link'
import StageSticker from '@/components/passport/StageSticker'
import { STAGE_STICKERS } from '@/lib/pathway/stage-stickers'
import type { PageCount } from '@/lib/pathway/page-count'
import type { NextStep } from '@/lib/pathway/passport-next'
import type { RecordRow } from '@/lib/pathway/record-book-server'

// WHAT TO DO, IN ORDER (Justin, 30 November 2026).
//
// "I want parents to click this page and know exactly what to do step by step
// to achieve the passport." The page already knew: the count, the one next
// step and the catch up words were all built. A parent could not see them
// together. On a phone the first screen was five medallions and no
// instruction, and the catch up sat inside the folded record.
//
// So this is one card that says how a page is stamped, in the three things
// that stamp it, with the one to do now lit and its button on it:
//
//   1  the lessons, on the child's app     (the child)
//   2  the talks, with the words written   (the parent)
//   3  the big check, together             (both)
//
// It writes nothing and decides nothing. The counts are the page count
// (lib/pathway/page-count.ts), the lit step is the one next step from the one
// writer (lib/pathway/passport-next.ts), and "every step" is the same rows the
// child's app and the paper book read (lib/pathway/record-book-server.ts), so
// the parent, the child and the booklet can never disagree.
//
// CATCH UP (Justin chose, 1 December): a page from before the child joined is
// stamped by its big check alone, sat together. Each open one gets its own row
// and its own button here, in the open, not behind a fold.

export type CatchupPage = { n: number; href: string }

const mono: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)',
}

type Row = {
  key: 'lessons' | 'talks' | 'check'
  who: string
  title: string
  how: string
  count: string | null
  done: boolean
}

export default function PassportSteps({
  kid, n, count, step, catchups, rows,
}: {
  kid: string
  /** The child's own page, 1 to 5. */
  n: number
  count: PageCount
  /** The one next step for this page, from the one writer. */
  step: NextStep | null
  /** Earlier pages still open, oldest first. */
  catchups: CatchupPage[]
  /** Every step on this page, in order. */
  rows: RecordRow[]
}) {
  const s = STAGE_STICKERS[n - 1]
  if (!s) return null
  const their = kid === 'Your child' ? 'their' : `${kid}'s`

  const list: Row[] = [
    {
      key: 'lessons' as const, who: kid === 'Your child' ? 'Your child' : kid,
      title: 'One lesson a week',
      how: `On ${their} app, about ten minutes, then a short check. Under seven, you do it together.`,
      count: `${count.lessons.done} of ${count.lessons.total}`,
      done: count.lessons.total > 0 && count.lessons.done >= count.lessons.total,
    },
    {
      key: 'talks' as const, who: 'You',
      title: 'The talks',
      how: 'Short talks, with the words written for you. One counts once you have used it.',
      count: `${count.scripts.done} of ${count.scripts.total}`,
      done: count.scripts.total > 0 && count.scripts.done >= count.scripts.total,
    },
    {
      key: 'check' as const, who: 'Together',
      title: 'The big check',
      how: 'Five questions on this page, four right. It opens when the lessons and talks are done.',
      count: null,
      done: count.check.done,
    },
  ].filter(r => r.key === 'check' || (r.key === 'lessons' ? count.lessons.total : count.scripts.total) > 0)

  // Which of the three the one next step belongs to. A week with nothing to do
  // lights none of them and says so under the list.
  const lit: Row['key'] | null =
    step?.key === 'lesson' || step?.key === 'note' || step?.key === 'remember' ? 'lessons'
    : step?.key === 'script' ? 'talks'
    : step?.key === 'check' ? 'check'
    : null
  const quiet = step && (step.key === 'week' || step.key === 'clear') ? step : null
  const catchupLit = step?.key === 'catchup'

  return (
    <section data-block="steps" id="steps" aria-labelledby="steps-h" style={{
      background: 'var(--white)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-card)',
      padding: '16px 18px', margin: '0 0 14px', scrollMarginTop: 84,
    }}>
      <p style={{ ...mono, margin: '0 0 4px', color: 'var(--terracotta-dark)' }}>What to do, in order</p>
      <h2 id="steps-h" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', margin: '0 0 6px', lineHeight: 1.2 }}>
        Three things stamp the {s.page} page
      </h2>
      <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 12px' }}>
        Each page is taught before the freedom it covers arrives, so sixteen is one more step and never a cliff edge.{' '}
        <a href="#why-this-works" style={{ color: 'var(--ink)', fontWeight: 700, textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: 3 }}>The research behind it</a>
      </p>

      <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {list.map((r, i) => {
          const on = lit === r.key && !r.done
          return (
            <li key={r.key} data-step={r.key} data-state={r.done ? 'done' : on ? 'next' : 'todo'} style={{
              display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 12px', marginBottom: 8,
              borderRadius: 'var(--radius-tile)',
              background: on ? 'var(--terracotta-lt)' : 'var(--cream)',
              border: on ? '1.5px solid var(--terracotta)' : '1.5px solid var(--border)',
            }}>
              <span aria-hidden style={{
                flexShrink: 0, width: 32, height: 32, borderRadius: '50%', marginTop: 1,
                background: r.done ? 'var(--tint-green)' : on ? 'var(--terracotta)' : 'var(--white)',
                border: r.done ? '1.5px solid var(--sage-ink)' : on ? '1.5px solid var(--terracotta-dark)' : '1.5px solid var(--ink-muted)',
                color: r.done ? 'var(--sage-ink)' : 'var(--ink)',
                fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>{r.done ? '✓' : i + 1}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25 }}>
                    <span className="sr-only">{r.done ? 'Done: ' : on ? 'Next: ' : ''}</span>
                    {r.title}
                  </span>
                  {r.count && (
                    <span style={{ ...mono, flexShrink: 0, color: 'var(--ink)', letterSpacing: '0.06em' }}>{r.count}</span>
                  )}
                  {!r.count && r.done && (
                    <span style={{ ...mono, flexShrink: 0, color: 'var(--sage-ink)', letterSpacing: '0.06em' }}>Passed</span>
                  )}
                </div>
                <div style={{ ...mono, margin: '2px 0 3px', letterSpacing: '0.1em' }}>{r.who}</div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: 0 }}>{r.how}</p>
                {on && step && (
                  <div data-now style={{ marginTop: 10, paddingTop: 10, borderTop: '1.5px dashed var(--terracotta)' }}>
                    <div style={{ ...mono, color: 'var(--ink)', marginBottom: 3 }}>Now</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.3 }}>{step.title}</div>
                    {step.how && <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '3px 0 0' }}>{step.how}</p>}
                    {step.button && (
                      <Link href={step.button.href} className="btn btn-gold" data-track="passport-steps-now" style={{ display: 'inline-flex', minHeight: 44, marginTop: 10 }}>
                        {step.button.label}
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '4px 4px 0' }}>
        <StageSticker s={s} earned={false} size={44} showName={false} />
        <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.45, margin: 0 }}>
          Then <b>{s.friend}</b> is stamped in {their} passport, for good.
        </p>
      </div>

      {quiet && (
        <p data-quiet style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.5, margin: '12px 0 0', padding: '10px 12px', background: 'var(--tint-sage)', borderRadius: 'var(--radius-tile)', border: 'var(--edge)' }}>
          <b>{quiet.title}</b>{quiet.how ? ` ${quiet.how}` : ''}
        </p>
      )}

      {catchups.length > 0 && (
        <div data-catchup style={{ marginTop: 14, paddingTop: 12, borderTop: '1.5px dashed var(--border)' }}>
          <p style={{ ...mono, margin: '0 0 2px' }}>Catch up</p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 8px' }}>
            {catchups.length === 1 ? 'This page is' : 'These pages are'} from before {kid === 'Your child' ? 'your child' : kid} joined. One check together stamps {catchups.length === 1 ? 'it' : 'each'}: five questions, four right. No rush, {catchups.length === 1 ? 'it stays' : 'they stay'} open.
          </p>
          {catchups.map((c, i) => {
            const cs = STAGE_STICKERS[c.n - 1]
            const hot = catchupLit && i === 0
            return (
              <div key={c.n} data-catchup-page={c.n} style={{
                display: 'flex', gap: 10, alignItems: 'center', padding: '8px 10px', marginBottom: 6, borderRadius: 'var(--radius-tile)',
                background: hot ? 'var(--terracotta-lt)' : 'var(--cream)', border: hot ? '1.5px solid var(--terracotta)' : '1.5px solid var(--border)',
              }}>
                <StageSticker s={cs} earned={false} size={38} showName={false} />
                <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.3 }}>
                  {cs.page}
                  <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', whiteSpace: 'nowrap' }}>Earns {cs.friend}</span>
                </span>
                <Link href={c.href} className={hot ? 'btn btn-gold' : 'btn btn-outline'} data-track="passport-steps-catchup" style={{ display: 'inline-flex', minHeight: 44, flexShrink: 0, padding: '10px 14px', whiteSpace: 'nowrap' }}>
                  Do the check
                </Link>
              </div>
            )
          })}
        </div>
      )}

      {rows.length > 0 && (
        <details data-every style={{ marginTop: 12 }}>
          <summary style={{ ...mono, cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center', color: 'var(--ink)' }}>
            Every step on this page ({rows.filter(r => r.done).length} of {rows.length} done)
          </summary>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {rows.map((r, i) => (
              <li key={r.key} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '7px 0', borderTop: '1px solid var(--border)' }}>
                <span aria-hidden style={{
                  flexShrink: 0, width: 22, height: 22, borderRadius: '50%',
                  background: r.done ? 'var(--tint-green)' : 'var(--white)',
                  border: r.done ? '1.5px solid var(--sage-ink)' : '1.5px dashed var(--ink-muted)',
                  color: 'var(--sage-ink)', fontWeight: 900, fontSize: 12,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>{r.done ? '✓' : ''}</span>
                <span style={{ flex: 1, minWidth: 0, fontSize: 'var(--text-base)', color: r.done ? 'var(--ink-soft)' : 'var(--ink)', lineHeight: 1.35 }}>
                  <span className="sr-only">{r.done ? 'Done: ' : 'Not yet: '}</span>
                  {i + 1}. {r.title}
                </span>
                <span style={{ ...mono, flexShrink: 0, letterSpacing: '0.06em' }}>
                  {r.kind === 'lesson' ? 'Lesson' : r.kind === 'talk' ? 'Talk' : 'Check'}
                </span>
              </li>
            ))}
          </ol>
        </details>
      )}
    </section>
  )
}
