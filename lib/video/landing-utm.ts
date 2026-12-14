// The sessionStorage key for the UTMs a visit landed with on a guide page,
// read once by the stage check (components/analytics/LandingUtm.tsx).
export const LANDING_UTM_KEY = 'gc-landing-utm'

/** The kept UTMs as a query string, taken once so a second stage check is not counted again. */
export function takeLandingUtm(): string {
  try {
    const q = sessionStorage.getItem(LANDING_UTM_KEY) ?? ''
    if (q) sessionStorage.removeItem(LANDING_UTM_KEY)
    return q
  } catch { return '' }
}
