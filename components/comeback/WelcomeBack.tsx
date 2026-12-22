import Image from 'next/image'
import Link from 'next/link'
import { COMEBACK_DAYS } from '@/lib/comeback'

// The free week back page's two faces (app/(marketing)/welcome-back), apart
// from the database so the ref fixture can render them (app/ref-welcome-back).

const eyebrow: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-soft)', margin: 0,
}
const h1: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-3xl)',
  color: 'var(--ink)', lineHeight: 1.1, margin: '14px 0 12px', letterSpacing: '-0.01em',
}
const lede: React.CSSProperties = {
  fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: 0,
}

const OPENS = [
  ['The words for tonight', 'The starter scripts, for screen time, bedtime and the hard conversations.'],
  ['DiGi, a few questions a day', 'Ask about your child at 11pm and get a plan, not a lecture.'],
  ['Your child’s side', 'Their star chart, their jobs and their own app, all as you left them.'],
  ['The lessons and the Passport', 'Any stamps they earned are still there.'],
] as const

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main style={{ minHeight: '100dvh', background: 'var(--cream)', padding: '40px 16px 72px', fontFamily: 'var(--font-body)' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>{children}</div>
    </main>
  )
}

export function WelcomeBackNotice({ title, body }: { title: string; body: string }) {
  return (
    <Shell>
      <p style={eyebrow}>Guided Childhood</p>
      <h1 style={{ ...h1, fontSize: 'var(--text-2xl)' }}>{title}</h1>
      <p style={{ ...lede, margin: '0 0 24px' }}>{body}</p>
      <Link href="/dashboard" className="btn btn-gold">Open my dashboard</Link>
    </Shell>
  )
}


export function WelcomeBackOffer({ u, k, e }: { u: string; k: string; e?: string }) {
  return (
    <Shell>
      <p style={eyebrow}>Guided Childhood</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 22 }}>
        <Image src="/digi-squad/DiGi-star-3d.png" alt="" width={64} height={64} priority style={{ flexShrink: 0 }} />
        <p style={{ margin: 0, fontWeight: 700, color: 'var(--ink)', fontSize: 'var(--text-md)', lineHeight: 1.4 }}>
          Everything you set up is saved, exactly where you left it.
        </p>
      </div>

      <h1 style={h1}>A free week back, on me</h1>
      <p style={lede}>
        One tap opens the app again for {COMEBACK_DAYS} days, the same way your free days worked. No card, and nothing is charged when it ends.
      </p>

      <section aria-label="What opens again" style={{ marginTop: 28, background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '8px 20px' }}>
        {OPENS.map(([title, line], i) => (
          <div key={title} style={{ display: 'flex', gap: 14, padding: '14px 0', borderTop: i ? '1px solid var(--border)' : 'none' }}>
            <span aria-hidden style={{ flexShrink: 0, width: 26, height: 26, borderRadius: 13, background: 'var(--butter-lt)', color: 'var(--ink)', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 14, marginTop: 1 }}>✓</span>
            <div>
              <p style={{ margin: 0, fontWeight: 800, color: 'var(--ink)', fontSize: 'var(--text-md)' }}>{title}</p>
              <p style={{ margin: '2px 0 0', color: 'var(--ink-soft)', fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>{line}</p>
            </div>
          </div>
        ))}
      </section>

      <section aria-label="How the week works" style={{ marginTop: 28 }}>
        <p style={{ ...eyebrow, marginBottom: 14 }}>How the week works</p>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {[
            ['Today', 'Tap the button and the app opens.'],
            [`Day ${COMEBACK_DAYS}`, 'The week ends and the app simply closes again. Nothing is charged.'],
            ['Any time', 'If you decide to stay, you can join from inside the app.'],
          ].map(([when, what], i, all) => (
            <li key={when} style={{ display: 'flex', gap: 14 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span aria-hidden style={{ width: 12, height: 12, borderRadius: 6, marginTop: 6, background: i === 0 ? 'var(--butter)' : 'var(--white)', border: '2px solid var(--butter-dark)' }} />
                {i + 1 < all.length && <span aria-hidden style={{ flex: 1, width: 2, background: 'var(--border)', margin: '4px 0' }} />}
              </div>
              <div style={{ paddingBottom: i + 1 < all.length ? 18 : 0 }}>
                <p style={{ margin: 0, fontWeight: 800, color: 'var(--ink)', fontSize: 'var(--text-md)' }}>{when}</p>
                <p style={{ margin: '2px 0 0', color: 'var(--ink-soft)', fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>{what}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {e && (
        <p role="alert" style={{ marginTop: 24, color: 'var(--ink)', fontWeight: 700, fontSize: 'var(--text-sm)' }}>
          That did not work, and nothing was used up. Please try the button again in a minute.
        </p>
      )}

      {/* Pinned to the bottom of a phone, as every trial screen on Mobbin
          does, so the one action is never below the fold. On a wider screen
          the whole page fits, so it sits in the flow under the timeline. */}
      <style>{`.wb-cta{margin-top:30px}@media (max-width:640px){.wb-cta{position:sticky;bottom:0;padding:18px 0 calc(14px + env(safe-area-inset-bottom));background:linear-gradient(to bottom,transparent,var(--cream) 22px)}}`}</style>
      <div className="wb-cta">
        <form method="post" action="/api/comeback">
          <input type="hidden" name="u" value={u} />
          <input type="hidden" name="k" value={k} />
          <button type="submit" className="btn btn-gold" style={{ width: '100%', minHeight: 56, fontSize: 'var(--text-md)' }}>
            Start my free week
          </button>
        </form>
        <p style={{ margin: '12px 0 0', textAlign: 'center', color: 'var(--ink-soft)', fontSize: 'var(--text-sm)' }}>
          No card. Nothing is charged. Each family gets this once.
        </p>
      </div>
    </Shell>
  )
}
