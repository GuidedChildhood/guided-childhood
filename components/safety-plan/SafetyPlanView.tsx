import Link from 'next/link'
import { walkKeyFor } from '@/lib/apps-in-use/apps-in-use'
import { nextStep, isEmptyPlan, stageStates, STAGE_PAGES, type PlanInput } from '@/lib/safety-plan/plan'

// The family online safety plan, one page per child (DiGi feature E).
//
// From the Mobbin sweep of 30 November 2026: Headspace's setup path, a dotted
// line with ticks and the one open item raised as a card, is how the way to
// sixteen reads; the one next step sits above everything as its own card, the
// same "one clear thing" rule Home follows. In our butter, ink and Nunito.
//
// NEVER A SCORE, NEVER A RED WALL. Nothing here is a percentage or a total out
// of anything, and nothing not yet done is drawn as missing: a section with
// nothing in it says what it will hold and how to start it, in plain ink.
//
// One view, two outfits: the page, and print (the fridge copy), which drops
// the buttons and fits A4.

type Props = { plan: PlanInput; print?: boolean }

const withChild = (path: string, childId: string | null) => (childId ? `${path}?child=${childId}` : path)
const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })

export default function SafetyPlanView({ plan, print = false }: Props) {
  const who = plan.childName && plan.childName !== 'Your child' ? plan.childName : 'Your child'
  const step = nextStep(plan)
  const q = plan.childId ? `?child=${plan.childId}` : ''

  if (isEmptyPlan(plan) && !print) {
    return (
      <section>
        <Header who={who} print={false} q={q} empty />
        <div style={{ ...CARD, background: 'var(--tint-butter)', marginTop: 18 }}>
          <p className="eyebrow" style={{ margin: '0 0 6px' }}>Your first step</p>
          <p style={{ fontWeight: 900, fontSize: 'var(--text-xl)', lineHeight: 1.2, margin: '0 0 6px' }}>{step.title}</p>
          <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.5, margin: '0 0 16px', color: 'var(--ink-soft)' }}>{step.why}</p>
          <Link href={step.href} className="btn" style={{ width: '100%', minHeight: 52 }}>{step.cta}</Link>
        </div>
        <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.55, marginTop: 18, color: 'var(--ink-soft)' }}>
          This page fills itself in as you go: the screens you set up, the apps you check with DiGi, the conversations you have and the lessons {who === 'Your child' ? 'your child finishes' : `${who} finishes`}. Nothing to type here.
        </p>
      </section>
    )
  }

  const states = stageStates(plan)
  // An app the parent told us about has its own list below, so its walk is not
  // shown a second time among the accounts.
  const inUse = plan.appsInUse ?? []
  const accounts = plan.accounts.filter(a => !inUse.some(u => walkKeyFor(u.slug) === a.key))
  return (
    <section>
      <Header who={who} print={print} q={q} />

      {!print && (
        <div style={{ ...CARD, background: 'var(--tint-butter)', marginTop: 18 }}>
          <p className="eyebrow" style={{ margin: '0 0 6px' }}>The one next step</p>
          <p style={{ fontWeight: 900, fontSize: 'var(--text-xl)', lineHeight: 1.2, margin: '0 0 6px' }}>{step.title}</p>
          <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.5, margin: '0 0 16px', color: 'var(--ink-soft)' }}>{step.why}</p>
          <Link href={step.href} className="btn" style={{ width: '100%', minHeight: 52 }}>{step.cta}</Link>
        </div>
      )}
      {print && (
        <p style={{ fontSize: 13, margin: '6px 0 0' }}><strong>Next:</strong> {step.title}</p>
      )}

      <Section title="On the way to sixteen" print={print}>
        {print ? (
          <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {STAGE_PAGES.map((s, i) => (
              <li key={s.num} style={{ border: states[i] === 'here' ? '2px solid var(--ink)' : '1px solid var(--ink-light)', borderRadius: 8, padding: '4px 6px', fontSize: 11, lineHeight: 1.3 }}>
                <strong>{states[i] === 'stamped' ? '✓ ' : ''}{s.name}</strong><br />{states[i] === 'stamped' ? 'Stamped' : states[i] === 'here' ? 'Now' : `Ages ${s.ages}`}
              </li>
            ))}
          </ol>
        ) : (
        <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {STAGE_PAGES.map((s, i) => {
            const st = states[i]
            return (
              <li key={s.num} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', position: 'relative', paddingBottom: i < 4 ? (print ? 6 : 12) : 0 }}>
                {i < 4 && <span aria-hidden style={{ position: 'absolute', left: 13, top: 28, bottom: 0, borderLeft: '2px dashed var(--border)' }} />}
                <span aria-hidden style={{
                  width: 28, height: 28, borderRadius: 999, flexShrink: 0, display: 'grid', placeItems: 'center',
                  fontWeight: 900, fontSize: 14, border: 'var(--edge)', position: 'relative',
                  background: st === 'stamped' ? 'var(--terracotta)' : st === 'here' ? 'var(--ink)' : 'var(--white)',
                  color: st === 'here' ? 'var(--white)' : 'var(--ink)',
                }}>{st === 'stamped' ? '✓' : s.num}</span>
                <span style={{ paddingTop: 3 }}>
                  <span style={{ fontWeight: 800, fontSize: print ? 14 : 'var(--text-md)' }}>{s.name}</span>
                  <span style={{ color: 'var(--ink-muted)', fontSize: print ? 12 : 'var(--text-sm)' }}>, ages {s.ages}</span>
                  <span style={{ display: 'block', fontSize: print ? 12 : 'var(--text-sm)', color: 'var(--ink-soft)' }}>
                    {st === 'stamped' ? 'Passport page stamped' : st === 'here' ? `Where ${who === 'Your child' ? 'they are' : who + ' is'} now` : st === 'earlier' ? 'Before you started here' : 'Still to come'}
                  </span>
                </span>
              </li>
            )
          })}
        </ol>
        )}
      </Section>

      <Section title="Screens and accounts" print={print}>
        {plan.devices.length + accounts.length === 0 ? (
          <Quiet print={print} text="The screens you add will show here, with their settings." href={withChild('/dashboard/devices', plan.childId)} cta="Add a screen" />
        ) : (
          <ul style={LIST}>
            {plan.devices.map(d => (
              <Item key={d.id} title={d.label} print={print}
                note={d.status === 'done' ? 'Settings in place' : d.status === 'agreed' ? 'Agreed together' : d.walkDone > 0 ? `${d.walkDone} of ${d.walkTotal} steps done` : 'Settings not done yet'}
                done={Boolean(d.status)}
                href={!print && d.walkKey && !d.status ? `/dashboard/devices/setup/${d.walkKey}?device=${d.id}${plan.childId ? `&child=${plan.childId}` : ''}` : undefined}
                cta={d.walkDone > 0 ? 'Carry on' : 'Set it up'} />
            ))}
            {accounts.map(a => (
              <Item key={a.key} title={a.name} print={print} done={Boolean(a.status)}
                note={a.status === 'done' ? 'Settings in place' : a.status === 'agreed' ? 'Agreed together' : 'Started'} />
            ))}
          </ul>
        )}
      </Section>

      {plan.appsInUse && (
        <Section title={who === 'Your child' ? 'Apps they use' : `Apps ${who} uses`} print={print}>
          {inUse.length === 0 ? (
            <Quiet print={print} text="Tap the apps you know about, and the settings for their age come up one at a time." href={withChild('/dashboard/apps', plan.childId)} cta="Pick the apps" />
          ) : (
            <>
              <ul style={LIST}>
                {inUse.map(a => {
                  const settled = a.state === 'set' || a.state === 'agreed'
                  return <Item key={a.slug} title={a.name} note={a.note} done={settled} print={print} href={print || settled ? undefined : a.href} cta={a.cta} />
                })}
              </ul>
              {!print && <Link href={withChild('/dashboard/apps', plan.childId)} style={{ fontWeight: 800, color: 'var(--ink)', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>Add or change apps</Link>}
            </>
          )}
        </Section>
      )}

      <Section title="Apps checked before download" print={print}>
        {plan.apps.length === 0 ? (
          <Quiet print={print} text="When they ask for an app, ask DiGi first. Each one you check lands here." href="/dashboard/digi" cta="Check an app" />
        ) : (
          <ul style={LIST}>
            {plan.apps.map(a => <Item key={a.slug} title={a.name} note={`Checked ${fmt(a.checkedAt)}`} done print={print} />)}
          </ul>
        )}
      </Section>

      <Section title="Conversations we have had" print={print}>
        {plan.scripts.length === 0 ? (
          <Quiet print={print} text="The hard conversations, with the words ready. Each one you mark as tried lands here." href="/dashboard/scripts" cta="Find the words" />
        ) : (
          <ul style={LIST}>
            {plan.scripts.map((s, i) => <Item key={i} title={s.title} note={`Tried ${fmt(s.usedAt)}`} done print={print} />)}
          </ul>
        )}
      </Section>

      <Section title="Lessons finished" print={print}>
        {plan.lessons.done === 0 ? (
          <Quiet print={print} text={`Short lessons in ${who === 'Your child' ? 'their' : `${who}'s`} own app, on being safe and kind online.`} href={plan.lessons.href} cta="See the lessons" />
        ) : (
          <>
            <p style={{ margin: '0 0 8px', fontSize: print ? 13 : 'var(--text-md)' }}>
              {plan.lessons.done} {plan.lessons.done === 1 ? 'lesson' : 'lessons'} finished at this stage{plan.lessons.nextTitle ? `. Next: ${plan.lessons.nextTitle.replace(/[.?!]$/, '')}` : ''}
            </p>
            {plan.lessons.recent.length > 0 && (
              <ul style={LIST}>{plan.lessons.recent.map(t => <Item key={t} title={t} done print={print} />)}</ul>
            )}
          </>
        )}
      </Section>

      <Section title="Our family agreement" print={print}>
        {plan.agreement.exists ? (
          <ul style={LIST}>
            <Item title={plan.agreement.signed ? 'Signed by both of you' : 'Written, waiting for both signatures'} done={plan.agreement.signed} print={print}
              href={print ? undefined : '/dashboard/agreement'} cta="Open it" />
          </ul>
        ) : (
          <Quiet print={print} text="The rules you choose together, which the settings then keep for you." href="/dashboard/agreement" cta="Start it" />
        )}
      </Section>
    </section>
  )
}

function Header({ who, print, q, empty = false }: { who: string; print: boolean; q: string; empty?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '4px 12px', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 240px' }}>
        <p className="eyebrow" style={{ margin: '0 0 4px' }}>Online safety plan</p>
        <h1 style={{ fontSize: print ? 26 : 'clamp(1.8rem, 6vw, 2.4rem)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.08, margin: 0 }}>
          {who === 'Your child' ? 'Your family’s plan' : `${who}’s plan`}
        </h1>
        {!empty && (
          <p style={{ margin: '6px 0 0', fontSize: print ? 12 : 'var(--text-md)', color: 'var(--ink-soft)' }}>
            {print ? `Printed ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. guidedchildhood.com` : 'It fills itself in as you go. Nothing to type.'}
          </p>
        )}
      </div>
      {!print && !empty && (
        <Link href={withChild('/dashboard/safety-plan/print', q ? q.slice(7) : null)} style={{ fontWeight: 800, color: 'var(--ink)', minHeight: 44, display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
          Print for the fridge
        </Link>
      )}
    </div>
  )
}

function Section({ title, print, children }: { title: string; print: boolean; children: React.ReactNode }) {
  return (
    <div style={{ marginTop: print ? 14 : 22, breakInside: 'avoid' }}>
      <h2 style={{ fontSize: print ? 16 : 'var(--text-lg)', fontWeight: 900, margin: '0 0 8px' }}>{title}</h2>
      <div style={print ? { borderTop: '1px solid var(--ink)', paddingTop: 6 } : CARD}>{children}</div>
    </div>
  )
}

function Item({ title, note, done, print, href, cta }: { title: string; note?: string; done: boolean; print: boolean; href?: string; cta?: string }) {
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: 12, padding: print ? '3px 0' : '9px 0', borderBottom: print ? 'none' : '1px solid var(--border)' }}>
      <span aria-hidden style={{
        width: print ? 16 : 24, height: print ? 16 : 24, borderRadius: 999, flexShrink: 0, display: 'grid', placeItems: 'center',
        fontWeight: 900, fontSize: print ? 10 : 13, border: print ? '1.5px solid var(--ink)' : 'var(--edge)',
        background: done && !print ? 'var(--terracotta)' : 'var(--white)',
      }}>{done ? '✓' : ''}</span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontWeight: 700, fontSize: print ? 13 : 'var(--text-md)' }}>{title}</span>
        {note && <span style={{ display: 'block', fontSize: print ? 11 : 'var(--text-sm)', color: 'var(--ink-muted)' }}>{note}</span>}
      </span>
      {href && cta && (
        <Link href={href} style={{ fontWeight: 800, color: 'var(--ink)', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>{cta}</Link>
      )}
    </li>
  )
}

function Quiet({ text, href, cta, print }: { text: string; href: string; cta: string; print: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'space-between', flexWrap: 'wrap', padding: print ? 0 : '4px 0' }}>
      <p style={{ margin: 0, fontSize: print ? 12 : 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, flex: '1 1 220px' }}>{text}</p>
      {!print && <Link href={href} style={{ fontWeight: 800, color: 'var(--ink)', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>{cta}</Link>}
    </div>
  )
}

const CARD: React.CSSProperties = {
  background: 'var(--white)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '12px 16px',
}
const LIST: React.CSSProperties = { listStyle: 'none', padding: 0, margin: 0 }
