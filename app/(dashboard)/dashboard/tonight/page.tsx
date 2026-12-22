import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { getChildren } from '@/lib/children/server'
import { readTonight } from '@/lib/pathway/tonight'
import { londonToday } from '@/lib/pathway/today'
import BackTo from '@/components/nav/BackTo'
import TonightConfirm from './TonightConfirm'

// The Tonight rung's page: what is on tonight for this child, in one card,
// with one tap to say it is. Justin, 5 September 2026, from the loop review.

export const dynamic = 'force-dynamic'

export default async function TonightPage({ searchParams }: { searchParams: Promise<{ child?: string; from?: string }> }) {
  const { child: childParam, from } = await searchParams
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')

  const { child } = await getChildren<{ id: string; name: string | null; age_band: string | null }>(supabase, user.id, childParam, 'name, age_band')
  if (!child) redirect('/dashboard')

  const withChild = (href: string) => `${href}${href.includes('?') ? '&' : '?'}child=${child.id}`
  // The child rides before any #anchor, so the printables card still scrolls into view.
  const linkFor = (href: string) => { const [path, hash] = href.split('#'); return withChild(path) + (hash ? `#${hash}` : '') }
  const plan = await readTonight(supabase, user.id, child, withChild('/dashboard/scripts')).catch(() => null)
  const { data: doneRow } = await supabase
    .from('tonight_confirmations').select('id')
    .eq('user_id', user.id).eq('child_id', child.id).eq('day', londonToday()).maybeSingle()

  const kid = child.name && child.name !== 'Your child' ? child.name : 'your child'

  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: '20px 20px 48px' }}>
      <BackTo from={from ?? 'today'} />
      {plan ? (
        <>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'min(clamp(1.8rem, 7vw, 2.3rem), 11vw)', letterSpacing: '-0.02em', lineHeight: 1.08, margin: '0 0 12px', color: 'var(--ink)' }}>
            {plan.title}
          </h1>
          {plan.worry && (
            <p style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink-soft)', lineHeight: 1.4, margin: '0 0 12px' }}>
              For the worry you told us about: {plan.worry}
            </p>
          )}
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.5, margin: '0 0 22px' }}>
            {plan.why}
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.2, margin: '0 0 12px' }}>
            How to do it
          </h2>
          <ol data-tonight-how style={{ listStyle: 'none', margin: '0 0 24px', padding: 0, display: 'grid', gap: 12 }}>
            {plan.how.map((step, i) => (
              <li key={step} style={{ display: 'grid', gridTemplateColumns: '1.6rem minmax(0, 1fr)', gap: 8, alignItems: 'baseline' }}>
                <span aria-hidden style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--terracotta-dark)' }}>{i + 1}</span>
                <span style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.45 }}>{step}</span>
              </li>
            ))}
          </ol>
          <TonightConfirm childId={child.id} mechanism={plan.key} href={plan.href} hrefLabel={plan.hrefLabel} done={!!doneRow} />
          {plan.more && plan.more.length > 0 && (
            <div style={{ display: 'grid', gap: 8, marginTop: 14 }}>
              {plan.more.map(m => (
                <Link key={m.href} href={linkFor(m.href)} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, minHeight: 44,
                  padding: '10px 16px', borderRadius: 'var(--radius-tile)', border: 'var(--edge)', background: 'var(--cream)',
                  fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', textDecoration: 'none',
                }}>
                  <span>{m.label}</span>
                </Link>
              ))}
            </div>
          )}
        </>
      ) : (
        <div style={{ background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', padding: '22px 18px' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '0 0 6px' }}>
            Nothing on tonight yet
          </p>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 14px' }}>
            Name a worry at the check in and tonight's step appears here, built from {kid}'s own settings.
          </p>
          <Link href={withChild('/dashboard/checkin')} style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--ink)' }}>Go to the check in</Link>
        </div>
      )}
    </div>
  )
}
