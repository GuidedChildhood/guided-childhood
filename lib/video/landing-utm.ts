// The sessionStorage key for the UTMs a visit landed with on a public page,
// read once by the stage check (components/analytics/LandingUtm.tsx).
export const LANDING_UTM_KEY = 'gc-landing-utm'

/**
 * Whether a landing on this page keeps its UTMs for later. Not on the stage
 * check: it reads its own address, and /v/<code> has already counted the visit
 * it sends there, so keeping them too could count one visit twice.
 */
export function keepsLandingUtm(pathname: string): boolean {
  return !/^\/starter-pack(\/|$)/.test(pathname)
}

/** The kept UTMs as a query string, taken once so a second stage check is not counted again. */
export function takeLandingUtm(): string {
  try {
    const q = sessionStorage.getItem(LANDING_UTM_KEY) ?? ''
    if (q) sessionStorage.removeItem(LANDING_UTM_KEY)
    return q
  } catch { return '' }
}
