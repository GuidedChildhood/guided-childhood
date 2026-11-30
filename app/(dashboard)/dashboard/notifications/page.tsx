import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { redirect } from 'next/navigation'
import NotificationCard from '@/components/notifications/NotificationCard'
import { getNotifications } from '@/lib/notifications/collect'

// The urgent red the cards already use for their own border and label.
const ALARM = '#B93B3F' // hex-ok: matches NotificationCard's urgent red, no token for it yet

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Notifications · Guided Childhood' }

export default async function NotificationsPage() {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')

  const { items, urgentCount } = await getNotifications(supabase, user.id)
  // Calendar first (Justin, 30 November 2026: "the alerts for calendars should
  // be first to see"). A school date is the one alert with a deadline the
  // parent cannot move, so it leads, the way Reddit puts New activity above
  // Additional notifications. The single exception is a child's Tell my grown
  // up (DiGi F): a child asking for help now outranks a PE kit tomorrow.
  const tells = items.filter(n => n.kind === 'tell')
  const school = items.filter(n => n.kind === 'school')
  const urgent = items.filter(n => n.urgent && n.kind !== 'tell' && n.kind !== 'school')
  const rest = items.filter(n => !n.urgent && n.kind !== 'school')
  const groups: { label: string; color: string; list: typeof items }[] = [
    { label: 'Your child told you', color: ALARM, list: tells },
    { label: 'Coming up', color: 'var(--terracotta-dark)', list: school },
    { label: 'Waiting on you', color: ALARM, list: urgent },
    { label: 'Also here', color: 'var(--ink-muted)', list: rest },
  ].filter(g => g.list.length > 0)
  const showLabels = groups.length > 1

  return (
    <div style={{ maxWidth: '620px', margin: '0 auto', padding: '26px 20px 48px' }}>
      <div style={{ marginBottom: '22px' }}>
        <p className="eyebrow" style={{ marginBottom: '5px' }}>What has popped up</p>
        <h1 style={{ fontSize: 'clamp(1.9rem, 6vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: '8px' }}>Notifications</h1>
        <p style={{ color: 'var(--ink-soft)', fontSize: 'var(--text-lg)', lineHeight: 1.6 }}>
          {items.length === 0
            ? 'Nothing needs you right now.'
            : `${items.length} thing${items.length === 1 ? '' : 's'} here${urgentCount > 0 ? `, ${urgentCount} waiting on you` : ''}. Tap any one to act on it.`}
        </p>
        {/* What this page is in the loop, said once (Justin, 8 October 2026). */}
        <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--text-base)', lineHeight: 1.55, margin: '6px 0 0' }}>
          DiGi's check backs, the worries that need a word tonight, and what came up today. Skip one and the tracker still holds it.
        </p>
      </div>

      {items.length === 0 ? (
        <div style={{ background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-card)', padding: '40px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: 'var(--text-3xl)', marginBottom: '10px' }}>🎉</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--ink)', marginBottom: '6px' }}>
            You are all caught up
          </div>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-muted)', lineHeight: 1.6, margin: 0 }}>
            When a child ticks a quest, pitches an idea, or DiGi spots something, it lands here.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
          {groups.map((g, i) => (
            <div key={g.label} style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
              {showLabels && (
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: g.color, margin: i === 0 ? '2px 2px 0' : '10px 2px 0' }}>
                  {g.label}
                </p>
              )}
              {g.list.map(n => <NotificationCard key={n.id} n={n} />)}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
