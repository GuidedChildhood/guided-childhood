import { FOUNDING_TEST_DAYS } from '@/lib/founding-test'
import { Shell } from '@/components/comeback/WelcomeBack'

// The founding parents test (lib/founding-test.ts): the page behind the link in
// Justin's note, and the one line Home shows while it runs. Apart from the
// database so the ref fixture can render both (app/ref-founding-parents).

const para: React.CSSProperties = { fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.6, margin: 0 }
const h2: React.CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '28px 0 10px' }

export function FoundingParentsOffer({ u, k, e }: { u: string; k: string; e?: string }) {
  return (
    <Shell>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-3xl)', color: 'var(--ink)', lineHeight: 1.1, margin: '8px 0 14px' }}>
        Everything open for {FOUNDING_TEST_DAYS} days
      </h1>
      <p style={para}>
        You get every script for your child’s age, and DiGi when you need an answer. No card, and nothing is charged when it ends.
      </p>

      <h2 style={h2}>What I ask in return</h2>
      <p style={para}>Nothing. If something gets in your way, reply to my email and tell me. That helps me more than anything.</p>

      <h2 style={h2}>What happens at the end</h2>
      <p style={para}>The app closes and everything you set up is saved.{' '}
        {/* Hidden inside the Google Play app, which may carry no price (lib/play/app.ts). */}
        <span data-pay>If you want to stay, the founder rate is £7.99 a month while places last.</span>
      </p>

      {e && <p role="alert" style={{ ...para, fontWeight: 700, marginTop: 20 }}>That did not work, and nothing was used up. Please try the button again in a minute.</p>}

      <form method="post" action="/api/founding-test" style={{ marginTop: 28 }}>
        <input type="hidden" name="u" value={u} />
        <input type="hidden" name="k" value={k} />
        <button type="submit" className="btn btn-gold" style={{ width: '100%', minHeight: 56, fontSize: 'var(--text-md)' }}>
          Open everything for {FOUNDING_TEST_DAYS} days
        </button>
      </form>
    </Shell>
  )
}

export function FoundingParentsLine({ until }: { until: string }) {
  const day = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London' }).format(new Date(until))
  return (
    <section aria-label="Your free days" style={{ background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', padding: '16px 18px', marginBottom: 16 }}>
      <p style={{ ...para, fontWeight: 800 }}>Everything is open for you.</p>
      <p style={{ ...para, marginTop: 4 }}>You have until {day}. Nothing is charged when it ends.</p>
    </section>
  )
}
