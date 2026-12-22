import { UrgentRoutes } from '@/components/rightnow/UrgentHelp'
import { parentSteps, PARENT_ROUTES, type PromiseKind } from '@/lib/kid/show-grown-up'

// What a parent sees first when their child has tapped "I need to show you
// something": what to do, in order, in words short enough to read on the
// stairs. The first line is the biggest thing on the screen because it is the
// only one that has to happen now. Calm on purpose, so no red.

function WithCalls({ text }: { text: string }) {
  return (
    <>
      {text.split(/\b(999|111)\b/).map((part, i) => part === '999' || part === '111'
        ? <a key={i} href={`tel:${part}`} style={{ color: 'var(--ink)', fontWeight: 900, display: 'inline-block', padding: '6px 2px' }}>{part}</a>
        : part)}
    </>
  )
}

export default function ShowSteps({ title, promise }: { title: string; promise: PromiseKind | null }) {
  const [now, ...rest] = parentSteps(promise)
  return (
    <div style={{ maxWidth: '620px', margin: '0 auto', padding: '26px 20px 48px' }}>
      <p style={{ fontSize: 'var(--text-lg)', color: 'var(--ink)', fontWeight: 700, lineHeight: 1.4, margin: '0 0 12px' }}>{title}</p>
      <h1 style={{ background: 'var(--terracotta)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '20px', fontSize: 'clamp(1.7rem, 7vw, 2.2rem)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.12, color: 'var(--ink)', margin: '0 0 16px' }}>
        {now}
      </h1>
      <ol start={2} data-show-steps style={{ margin: '0 0 24px', padding: 0, listStyle: 'none', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)' }}>
        {rest.map((s, i) => (
          <li key={s} style={{ padding: '15px 18px', borderTop: i ? 'var(--edge)' : undefined, fontSize: 'var(--text-lg)', lineHeight: 1.45, color: 'var(--ink)', fontWeight: i === 0 ? 800 : 500 }}>
            <WithCalls text={s} />
          </li>
        ))}
      </ol>
      <UrgentRoutes routes={PARENT_ROUTES} />
    </div>
  )
}
