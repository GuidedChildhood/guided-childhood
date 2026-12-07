'use client'

import FixedBarKeeper from '@/components/dashboard/FixedBarKeeper'
import { useEffect, useState } from 'react'
import MobileTabBar from '@/components/dashboard/MobileTabBar'
import OpenAtTheTop from '@/components/dashboard/OpenAtTheTop'
import RightNowButton from '@/components/rightnow/RightNowButton'

// Dev harness for the dashboard shell: the bottom tab bar and the come back
// in at the top rule. It exists because of a bug class the ref-* fixtures
// structurally could not catch.
//
// Justin, 8 August 2026, on the parent app: "is it strange that you can shift
// all app left and right, is this normal practice for an app as seems a bit
// annoying." It is not normal. It means something is wider than the phone.
//
// Every ref-* page renders its component on a bare page OUTSIDE the dashboard
// layout, so not one of them has ever had the tab bar on it. Twenty six
// fixtures, all clean at 390 and 360, and the widest thing in the app was in
// none of them.
//
// Two things squeeze this row and neither is visible in the markup:
//
//   body { zoom: 1.07 } in globals.css means a 390px phone has 364px of CSS
//   room, so the row is 26px tighter than the number anyone designs against.
//
//   html { font: -apple-system-body } means the root size follows the iOS text
//   size dial, so a parent who has nudged their text up makes every label wider
//   on a row that is already tight.
//
// The text scale slider below reproduces the second one, which is why the bug
// shows on a real phone and not in a browser at defaults.
//
// ── THIS BLOCK MUST MIRROR THE DASHBOARD LAYOUT, LINE FOR LINE ─────────────
//
// It is the whole point of the harness. On 16 September this file carried
// `font-size: 0.75rem` while the layout carried the same literal, and both
// were wrong in the same way, so the harness agreed with production and the
// bug was invisible in both. Then the fix went into globals.css only, and
// because the layout's `.gc-dash .tab-item` outranks it, the harness (with its
// own copy removed) passed while a real phone still clipped Passport. A
// harness that is nearly the layout is worse than no harness, because it
// reports green about a screen nobody has.
//
// Everything that decides this row's size is now the --tab-label-size token
// in globals.css, and all three places read it.

export default function TabBarHarness() {
  const [scale, setScale] = useState(100)
  const [report, setReport] = useState('')

  useEffect(() => {
    document.documentElement.style.fontSize = `${scale}%`
    return () => { document.documentElement.style.fontSize = '' }
  }, [scale])

  useEffect(() => {
    const measure = () => {
      const bar = document.querySelector('.bottom-tab-bar') as HTMLElement | null
      const doc = document.documentElement
      const items = [...document.querySelectorAll('.tab-item')] as HTMLElement[]
      const widest = items.reduce((w, el) => Math.max(w, el.scrollWidth), 0)
      setReport([
        `viewport ${window.innerWidth}`,
        `document scrollWidth ${doc.scrollWidth}`,
        `page scrolls sideways: ${doc.scrollWidth > window.innerWidth + 1 ? 'YES' : 'no'}`,
        `bar clientWidth ${bar?.clientWidth ?? 0}, scrollWidth ${bar?.scrollWidth ?? 0}`,
        `bar overflows: ${bar && bar.scrollWidth > bar.clientWidth + 1 ? 'YES' : 'no'}`,
        `widest tab needs ${widest}, six of it needs ${widest * 6}`,
      ].join('\n'))
    }
    const t = setTimeout(measure, 120)
    return () => clearTimeout(t)
  }, [scale])

  return (
    // The same shell as the dashboard layout: a flex column at least a screen
    // tall, the page in a main that grows, the bar the last thing in the
    // column, and the layout's zoom block, which takes the zoom off body and
    // puts it on each child of the shell so the fixed bar sits under no
    // zoomed ancestor (see globals.css). Measured here at three scroll
    // positions by the tab bar check in the scratch tests.
    <div className="gc-shell gc-dash" style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: 'var(--app-bg)' }}>
    <style>{`
      body { zoom: 1; }
      .gc-dash > main, .gc-dash > header { zoom: 1.07; }
      .gc-dash > .bottom-tab-bar { height: calc(77px + env(safe-area-inset-bottom, 0px)); }
      .gc-dash .tab-item { font-size: var(--tab-label-size); }
      .gc-dash .tab-item svg { width: 26px; height: 26px; }
    `}</style>
    <main style={{ flex: 1, minHeight: '200vh', padding: '20px 16px calc(88px + env(safe-area-inset-bottom))' }}>
      <p className="eyebrow" style={{ marginBottom: 10 }}>Bottom tab bar</p>
      <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, marginBottom: 14 }}>
        Drag the text size the way a parent does in iOS Settings. The row has to
        hold six tabs inside a phone that body zoom has already made narrower
        than it looks.
      </p>

      <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, marginBottom: 6 }}>
        Text size {scale} percent
      </label>
      <input
        type="range" min={90} max={200} step={5} value={scale}
        onChange={e => setScale(Number(e.target.value))}
        style={{ width: '100%', marginBottom: 16 }}
      />

      <pre style={{
        fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.7, whiteSpace: 'pre-wrap',
        background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-tile)', padding: 12,
      }}>{report}</pre>

      {/* The other half of the shell: coming back in starts at the top. Mounted
          here because this harness is the only place the dashboard chrome can
          be driven without a login, and because the behaviour is impossible to
          check by reading it. */}
      <OpenAtTheTop />
    </main>

      {/* The keeper too, so its measuring can be driven here (6 December 2026). */}
      <FixedBarKeeper />
      <MobileTabBar pendingAsks={2} />

      {/* The Moment button, the real component, portalled into the bar exactly
          as the dashboard layout does it. It was missing from this harness
          until 16 September, which is why the last pass measuring this row had
          to inject a stand in element by hand: the one control that sits ON the
          bar was the one thing the bar's own harness did not have. Its label
          rides the same text dial as the tabs and its circle is a fixed 52px,
          so it is the other thing that can be pushed out of its own edge. */}
      <RightNowButton variant="fab" />
    </div>
  )
}
