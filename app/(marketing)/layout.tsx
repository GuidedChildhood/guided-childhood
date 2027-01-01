import type { Viewport } from 'next'
import LandingUtm from '@/components/analytics/LandingUtm'

// PINCH TO ZOOM ON EVERY PUBLIC PAGE (search review, 21 December 2026).
//
// The root layout pins maximumScale to 1 for the signed in apps, where a
// double tap on a button should never zoom the screen. On a page a parent
// reads, that same line stops them pinching in on small print, which fails
// the accessibility check every page speed tool runs. So the public pages
// allow it and the apps keep the root viewport. The value has to be stated:
// Next merges this with the root, and leaving it out keeps the 1.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  // Keeps the tag of the post that sent them, from whichever public page they
  // land on, until the stage check reads it. Mounted here once, never on a page.
  return (
    <>
      <LandingUtm />
      {children}
    </>
  )
}
