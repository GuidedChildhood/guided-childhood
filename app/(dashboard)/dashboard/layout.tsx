import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { paymentNeedsAttention } from '@/lib/access'
import NavTabs from '@/components/dashboard/NavTabs'
import NotificationsBell from '@/components/dashboard/NotificationsBell'
import MobileTabBar from '@/components/dashboard/MobileTabBar'
import OpenAtTheTop from '@/components/dashboard/OpenAtTheTop'
import FixedBarKeeper from '@/components/dashboard/FixedBarKeeper'
import RightNowButton from '@/components/rightnow/RightNowButton'
import WaitingTap from '@/components/checkin/WaitingTap'
import InstallPrompt from '@/components/pwa/InstallPrompt'
import AppBadge from '@/components/pwa/AppBadge'
import SetupNextBar from '@/components/setup/SetupNextBar'
import BackToToday from '@/components/home/BackToToday'
import ChildRail from '@/components/children/ChildRail'
import { pathwayDoneToday } from '@/lib/checkin/done-today'
import { ukToday } from '@/lib/kid/five-a-day'
import { Suspense } from 'react'
import AskPopup from '@/components/quests/AskPopup'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  // The middleware has already verified this token on the way in; this is
  // the same local check, not a second trip to the auth server. See
  // lib/supabase/session.ts.
  const user = await sessionUser(supabase)

  // Everything actually waiting on the parent, as ONE number.
  //
  // Justin: "on quest it says 1 in red on home page, click on it and you get
  // red 6 on jobs, but when you click jobs nothing there to match the 6."
  //
  // Three red circles, three different things, and nothing said so:
  //
  //   this badge   quest_requests pending   a child PITCHING a new job
  //   the tile     quest_ticks pending      a child saying they DID one
  //   the page     neither, because it filtered to one child
  //
  // So a parent followed a red 1 about a pitch, met a red 6 about approvals,
  // and landed on a form. Every hop was a different question, drawn in the same
  // notification red, which teaches a parent that the numbers mean nothing.
  //
  // A badge is a promise that something needs you. Both of these do, and both
  // are answered on the same "Waiting for you" tab, so they are one count. The
  // tile reads the same union (board-status), so the numbers now agree wherever
  // a parent looks.
  // The profile rides in the same wave: this layout renders on every page,
  // so a separate await here was one extra database round trip on every
  // single navigation.
  // Finished printables waiting for a confirm are the third thing the quests
  // board answers, and on a phone this badge is the only way a parent learns
  // one is waiting (there is no bell below 768px).
  const [ticksRes, asksRes, profileRes, kidsRes, sheetsRes, wordRes] = user
    ? await Promise.all([
        supabase.from('quest_ticks').select('id', { count: 'exact', head: true })
          .eq('user_id', user.id).eq('status', 'pending'),
        supabase.from('quest_requests').select('id', { count: 'exact', head: true })
          .eq('user_id', user.id).eq('status', 'pending'),
        supabase.from('profiles').select('full_name, subscription_tier, subscription_status, home_screen_at').eq('id', user.id).single(),
        // Every child, for the switcher rail below. In this wave rather than a
        // separate await for the same reason the profile is: the layout renders
        // on every navigation, so an extra round trip here is an extra round
        // trip everywhere.
        supabase.from('children').select('id, name, is_primary, age_band').eq('parent_id', user.id)
          .order('is_primary', { ascending: false }).order('created_at', { ascending: true }),
        supabase.from('printable_completions').select('id', { count: 'exact', head: true })
          .eq('user_id', user.id).eq('status', 'pending'),
        // DiGi's word, unread. A butter badge on the DiGi tab, never red:
        // red is for a person waiting, and DiGi can wait.
        supabase.from('digi_prompts').select('id', { count: 'exact', head: true })
          .eq('user_id', user.id).eq('kind', 'insight').eq('status', 'pending'),
      ])
    : [{ count: 0 }, { count: 0 }, { data: null }, { data: [] }, { count: 0 }, { count: 0 }]
  const digiWord = (wordRes as { count: number | null }).count ?? 0
  const pendingAsks = (ticksRes.count ?? 0) + (asksRes.count ?? 0) + ((sheetsRes as { count: number | null }).count ?? 0)
  const kids = ((kidsRes as { data: { id: string; name: string | null; is_primary: boolean | null; age_band: string | null }[] | null }).data) ?? []
  const profile = (profileRes as { data: { full_name: string | null; subscription_tier: string | null; subscription_status: string | null; home_screen_at?: string | null } | null }).data

  // A subscription that is mid retry is still a subscription, so it must not
  // wear an Upgrade chip. See lib/access.ts: past_due keeps everything while
  // Stripe works through its retries.
  const isPaid = profile?.subscription_status === 'active' || profile?.subscription_status === 'past_due'
  const cardBounced = paymentNeedsAttention(profile)

  return (
    <div className="gc-shell gc-dash" style={{ minHeight: '100dvh', background: 'var(--app-bg)', display: 'flex', flexDirection: 'column' }}>
      {/* ── THE ZOOM COMES OFF BODY IN HERE (2 September 2026) ─────────────
          shared/tokens.css zooms body by 1.07 for readability. On an iPhone
          that puts every fixed element (this layout's tab bar, the NOW button,
          the setup bar, the install prompt) under a zoomed ancestor, and
          Safari then lets them drift up the screen as the page scrolls; Justin
          saw the tabs sat mid screen twice in one morning. The cure is not to
          zoom the ancestors of fixed things. So while this layout is mounted:
          body is unzoomed, every direct child of body (the portalled sheets
          and pills) and every direct child of the shell (header, main, the
          bars) is handled instead. The in flow things (header, main) are
          zoomed on themselves, so the page looks exactly as it did. Nothing
          fixed carries zoom, in itself or in its children: a zoomed fixed box
          is painted out of step with where it is laid out, and zoomed
          children inside a fixed box clip. So the tab bar is sized in real
          pixels to what 1.07 used to make it (77px tall, 12px labels, 26px
          icons), and the setup bar, install prompt and NOW sheet keep their
          rem type at the same size with px paddings a shade tighter. Fixed
          things INSIDE main are as they were. See .bottom-tab-bar in
          globals.css.

          THE LABEL SIZE IS A TOKEN, NOT 0.75rem (16 September 2026). It used
          to be the literal, and at 0,2,0 this rule quietly beat every
          `.tab-item` step down in globals.css, which sits at 0,1,0. So the
          label stayed 12px at 320px as well as at 430, and grew without limit
          with the iOS text dial, which is how "Passport" ended up off the
          side of Justin's phone. --tab-label-size is defined once in
          globals.css, capped against vw so the dial cannot lift it, and both
          rules now say the same thing. */}
      <FixedBarKeeper />
      <style>{`
        body { zoom: 1; }
        .gc-dash > main, .gc-dash > header { zoom: 1.07; }
        .gc-dash > .bottom-tab-bar { height: calc(77px + env(safe-area-inset-bottom, 0px)); }
        .gc-dash .tab-item { font-size: var(--tab-label-size); }
        .gc-dash .tab-item svg { width: 26px; height: 26px; }
      `}</style>
      {/* Desktop top nav */}
      <header style={{
        display: 'none',
        borderBottom: 'var(--edge)',
        background: 'rgba(255,255,255,.96)',
        backdropFilter: 'blur(20px)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }} className="desktop-nav">
        <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: '64px', gap: '32px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
            <div style={{
              width: '34px', height: '34px', background: 'var(--terracotta)', borderRadius: '9px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 3px 0 var(--terracotta-dark)', flexShrink: 0,
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2.5px', height: '16px' }}>
                {[5, 9, 14, 8].map((h, i) => (
                  <div key={i} style={{ width: '3px', height: `${h}px`, background: '#fff', borderRadius: '1.5px' }} />
                ))}
              </div>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', letterSpacing: '-.03em' }}>
              Guided Childhood
            </span>
          </Link>
          <Suspense fallback={null}><NavTabs pendingAsks={pendingAsks ?? 0} digiWord={digiWord} /></Suspense>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <NotificationsBell />
            {/* ── SAY WHAT THE BUTTON DOES, AND WHAT THE LINK IS ───────────
                Justin, 13 August 2026: "tab top left has name but should say
                settings, next to Start subscription, which obviously if they
                pay changes to Manage subscription."

                Two small lies were being told up here. "Upgrade" is the word
                for moving between paid plans, and nobody here has one yet, so
                it read as an add on rather than as the way to start; and the
                one route to billing, the card, cancelling and signing out was
                labelled with the parent's own name, which names WHOSE account
                it is rather than what happens when you tap it.

                Both now say the thing they do, and the button swaps with the
                subscription rather than vanishing, so a member always has a
                way to their billing from any page. */}
            <Link
              href={isPaid ? '/dashboard/settings#billing' : '/dashboard/upgrade'}
              className={isPaid ? undefined : 'btn btn-gold'}
              style={isPaid
                ? { fontFamily: 'var(--font-mono)', fontSize: '.72rem', fontWeight: 600, color: 'var(--ink-muted)', textDecoration: 'none', letterSpacing: '.04em' }
                : {
                    // ── TIDIER, AND SMALLER THAN THE HOUSE BUTTON ──────────
                    // Justin, 18 August 2026: "start subscription button seems
                    // messy and a bit too big, please tidy."
                    // It was the full chunky button, 10 by 20 at body size with
                    // the 0 5px 0 shadow, sitting in a 64px header beside two
                    // quiet mono links. The house button is right where it is
                    // the thing you came to press; in a header it is furniture
                    // shouting. Smaller type, tighter padding, a flatter shadow
                    // and a pill radius, so it still reads as the one gold
                    // thing up there without overpowering the row it sits in.
                    padding: '8px 16px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '.72rem',
                    fontWeight: 700,
                    letterSpacing: '.04em',
                    borderRadius: 'var(--radius-pill)',
                    boxShadow: '0 2px 0 var(--terracotta-dark)',
                    whiteSpace: 'nowrap',
                  }}
            >
              {isPaid ? 'Manage subscription' : 'Start subscription'}
            </Link>
            <Link href="/dashboard/settings" style={{ fontFamily: 'var(--font-mono)', fontSize: '.72rem', fontWeight: 600, color: 'var(--ink-muted)', textDecoration: 'none', letterSpacing: '.04em' }}>
              Settings
            </Link>
          </div>
        </div>
      </header>

      {/* One nav on mobile, not two: the scrollable top strip was removed so
          the bottom bar is the single place to move around. Every section
          reaches from Home or the bottom bar. */}

      {/* Main content */}
      {/* Clear the fixed bottom bar and the phone's own home indicator, so the
          last card on a page is never tucked under the tabs. */}
      {/* 132px, not 88px. The bar is 72 and the Moment button now floats
          clear above it: 8px of gap plus a 52px circle, so the last 60px above
          the bar belong to the button. At 88 a page's own content ran under it,
          which is what Justin photographed on 14 September when it landed on a
          product's price and on "Recommended for Andy". The extra 44px is dead
          space at the very bottom of a scroll, which is the cheapest thing on
          the page to spend. */}
      <main style={{ flex: 1, paddingBottom: 'calc(132px + env(safe-area-inset-bottom))' }}>
        {/* The way back from a welcome card action, above the page it sent them
            to. One place for every destination. useSearchParams needs the
            boundary, and the bar is nothing until the param is there anyway. */}
        <Suspense fallback={null}><BackToToday /></Suspense>
        {/* THE CARD BOUNCED, and this is the only thing standing between a
            family and losing the app without ever being told.
            Justin, 11 August 2026: "so will this work if payment is not
            received even though they subscribed?"
            Nothing is taken away here. Stripe retries a failed charge for about
            three weeks and they keep everything throughout, so this is not a
            wall, it is the one warning before the retries run out and the
            subscription cancels itself. On every page, because the page a
            parent happens to open is not something we get to choose. */}
        {cardBounced && (
          <div style={{ padding: '12px 16px 0' }}>
            <div style={{
              maxWidth: 720, margin: '0 auto', display: 'flex', alignItems: 'center',
              gap: 12, flexWrap: 'wrap', background: 'var(--danger-bg)',
              border: '1.5px solid var(--danger-border)', borderRadius: 'var(--radius-btn)', padding: '13px 16px',
            }}>
              <div style={{ flex: 1, minWidth: 220 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25 }}>
                  Your last payment did not go through
                </div>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '3px 0 0' }}>
                  Nothing has changed yet and everything still works. Your bank is being asked again over the next few weeks, and updating the card now takes a minute and settles it.
                </p>
              </div>
              <Link
                href="/dashboard/settings#billing"
                style={{
                  flexShrink: 0, textDecoration: 'none', background: 'var(--terracotta)',
                  color: 'var(--ink)', borderRadius: 'var(--radius-tile)', padding: '11px 16px',
                  fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                  boxShadow: '0 3px 0 var(--terracotta-dark)',
                }}
              >
                Update the card
              </Link>
            </div>
          </div>
        )}
        {/* The child switcher, once, for every per child page. It sits above
            the page rather than inside it so the choice survives a tap: pick
            Alma on Home, go to Lessons, and it is still Alma. useSearchParams
            needs the boundary, and the rail is nothing until the params are
            there anyway. */}
        <Suspense fallback={null}><ChildRailWithTicks kids={kids} userId={user?.id ?? null} /></Suspense>
        {children}
        {/* A child's screen time ask, popped up wherever the parent is. */}
        <AskPopup />
      </main>

      {/* Install prompt: Android gets the real install event, iPhone gets
          the guided two taps (Apple allows no automatic prompt) */}
      {/* Told whether this ACCOUNT already has the app on a home screen
          (profiles.home_screen_at, written the first time it opens installed
          anywhere). A laptop tab cannot see an install on the phone, and that
          is why the banner kept asking (Justin, 18 November 2026). */}
      <InstallPrompt installedOnAccount={Boolean(profile?.home_screen_at)} />
      <AppBadge />

      {/* The guided rail: while setup is unfinished, a Next step bar walks the
          parent onward from any page that is not the step's own page. */}
      <SetupNextBar />

      {/* Mobile bottom tab bar: Home, Scripts, DiGi, Quests, Progress */}
      {/* Reopening the app lands at the top, not halfway down where it was
          left. Here rather than on each page so every dashboard route gets it. */}
      <OpenAtTheTop />

      {/* Both nav bars read ?child= so the chosen child survives a tap, and
          useSearchParams needs the boundary. */}
      <Suspense fallback={null}><MobileTabBar pendingAsks={pendingAsks ?? 0} digiWord={digiWord} /></Suspense>

      {/* Help now: a floating action just above the tab bar on mobile (and the
          pill on desktop), so crisis words stay one tap away from any page. */}
      <RightNowButton variant="fab" />
      <WaitingTap />

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: block !important; }
        }
      `}</style>
    </div>
  )
}

// The rail with today's ticks. Its own async component inside the rail's
// Suspense, so the two reads that work out who has checked in today stream
// in behind the page rather than holding every dashboard page for them.
async function ChildRailWithTicks({ kids, userId }: {
  kids: { id: string; name: string | null; is_primary: boolean | null; age_band: string | null }[]
  userId: string | null
}) {
  if (!userId) return null
  const supabase = await createClient()
  // The calendar corner's two facts (25 September 2026): what the school
  // calendar has due in the next seven days, overdue included, and whether
  // school emails or letters have ever been set up. Read here rather than on
  // Home so the corner streams in behind the page like the ticks do.
  const weekOut = ukToday(new Date(Date.now() + 7 * 86400000))
  const [done, due, conn, anyAction] = await Promise.all([
    kids.length >= 2 ? pathwayDoneToday(supabase, userId) : Promise.resolve(new Set<string>()),
    supabase.from('school_actions').select('id', { count: 'exact', head: true })
      .eq('user_id', userId).eq('status', 'open').lte('due_date', weekOut),
    supabase.from('school_connections').select('id').eq('user_id', userId).eq('active', true).limit(1),
    // A photographed letter or a date typed in counts as set up too.
    supabase.from('school_actions').select('id').eq('user_id', userId).limit(1),
  ])
  return (
    <ChildRail
      kids={kids.map(k => ({ ...k, done: done.has(k.id) }))}
      calendar={{ dueThisWeek: due.count ?? 0, hasSchoolSetup: (conn.data ?? []).length > 0 || (anyAction.data ?? []).length > 0 }}
    />
  )
}
