import NotificationCard from '@/components/notifications/NotificationCard'
import { PARENT_LINE, PHOTO_ASK_FIRST } from '@/lib/kid/ask-before-tap'
import type { Notification } from '@/lib/notifications/collect'

// Layout harness for the notification cards. No auth and no feed: the shapes
// side by side at a phone width, so the approve card can be checked
// without a child having to finish a job first. The buttons post for real, so
// this page is for looking rather than clicking.

const CASES: Notification[] = [
  {
    // A child asking for help. Always shown whole: no two line teaser.
    id: 'tell-88888888-8888-8888-8888-888888888888', kind: 'tell', icon: '🙋', urgent: true,
    title: 'Teo wants to show you something',
    body: `${PARENT_LINE.photo} ${PHOTO_ASK_FIRST}`,
    href: '/dashboard/digi', at: '2026-12-22',
  },
  {
    id: 'tick-11111111-1111-1111-1111-111111111111', kind: 'approve', icon: '✅', urgent: true,
    title: 'Teo finished a quest',
    body: '🛏️ Tidy your bedroom · tap to land the stars',
    href: '/dashboard/quests/manage', at: '2026-08-04',
  },
  {
    id: 'printable-22222222-2222-2222-2222-222222222222', kind: 'approve', icon: '🖍️', urgent: true,
    title: 'Alma finished a printable',
    body: '🎨 Under the sea colouring · tap to land the stars',
    href: '/dashboard/printables', at: '2026-08-04',
  },
  {
    id: 'ask-33333333-3333-3333-3333-333333333333', kind: 'ask', icon: '💡', urgent: false,
    title: 'Teo pitched a job',
    body: 'Wash the car for 3 stars',
    href: '/dashboard/quests/manage', at: '2026-08-04',
  },
  {
    id: 'school-44444444-4444-4444-4444-444444444444', kind: 'school', icon: '🏫', urgent: false,
    title: 'PE kit on Thursday',
    body: 'Every week, from the school newsletter',
    href: '/dashboard/school', at: '2026-08-04', recurring: true,
  },
  // The child's side of the link (13 October 2026): a screen time ask said yes
  // to in place, and a win with Send a well done.
  {
    id: 'screen-55555555-5555-5555-5555-555555555555', kind: 'screen', icon: '📱', urgent: true,
    title: 'Teo asked for 30 min on the iPad',
    body: 'Say yes here, or open the timer to choose',
    href: '/dashboard/quests/timer', at: '2026-10-13', childId: '66666666-6666-6666-6666-666666666666',
  },
  {
    id: 'win-66666666-6666-6666-6666-666666666666-day:2026-10-13', kind: 'win', icon: '⭐', urgent: false,
    title: 'Teo finished the five a day',
    body: 'Every step done. A well done from you lands on their home.',
    href: '/dashboard/pathway', at: '2026-10-13', childId: '66666666-6666-6666-6666-666666666666', ref: 'day:2026-10-13',
  },
  {
    // A long DiGi news card, to show the two line teaser and Read more.
    id: 'digi-77777777-7777-7777-7777-777777777777', kind: 'digi', icon: '◎', urgent: false,
    title: 'Meta uses AI worldwide to place more teens in protected Instagram accounts',
    body: 'Meta is expanding its AI age estimation globally so more teenagers are placed in Instagram Teen Accounts, even if they signed up with an adult birthday. Teen Accounts are private by default and limit who can message them. This week, ask your teen whether their account has moved and look at the protections together.\n\nSource: Meta newsroom.',
    href: '/dashboard/digi', at: '2026-10-13',
  },
]

export default function Page() {
  return (
    <main style={{ background: 'var(--cream)', minHeight: '100vh', padding: '24px 16px' }}>
      <div style={{ maxWidth: '460px', margin: '0 auto', display: 'grid', gap: '14px' }}>
        {CASES.map(n => <NotificationCard key={n.id} n={n} />)}
      </div>
    </main>
  )
}
