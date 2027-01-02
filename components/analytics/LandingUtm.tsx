'use client'

import { useEffect } from 'react'
import { readUtm, utmQuery } from '@gc/shared/utm'
import { LANDING_UTM_KEY, keepsLandingUtm } from '@/lib/video/landing-utm'

// THE POST THAT SENT THEM, KEPT TO THE STAGE CHECK (11 December 2026).
//
// A post links to a guide page (the first phone card, GDC 102, links to
// /should-my-child-have-a-phone?utm_...). The parent reads it and taps through
// to /starter-pack, and that link carries no UTMs, so the stage check counted
// the visit as no source. This keeps the landing UTMs for the visit; the stage
// check reads them when its own address has none (starter-pack page, the
// ?src= AND THE UTMs effect). First landing wins. Renders nothing.
//
// Mounted once in app/(marketing)/layout.tsx since 1 January 2027. Until then
// only the age pages had it, so a tagged post to a guide, the kids app or the
// scripts page lost its tag on the way to the stage check.
export default function LandingUtm() {
  useEffect(() => {
    try {
      if (!keepsLandingUtm(window.location.pathname)) return
      if (sessionStorage.getItem(LANDING_UTM_KEY)) return
      const q = utmQuery(readUtm(new URLSearchParams(window.location.search)))
      if (q) sessionStorage.setItem(LANDING_UTM_KEY, q)
    } catch { /* private window: nothing kept */ }
  }, [])
  return null
}
