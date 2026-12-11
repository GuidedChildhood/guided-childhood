import { readUtm, cleanUtmValue, getParam, UTM_KEYS, hasUtm, type Utm, type ParamSource } from '@gc/shared/utm'

// WHICH LINK SENT THEM TO THE CHECKER (11 December 2026).
//
// The pilot form has kept ?src= and the utm_* values since 6 November, but a
// checklist request only ever said "checker page", so a LinkedIn Featured
// link, the school email and a post could not be told apart. The visitor lands
// on /check?utm_..., then searches and opens /check/<urn>, which drops the
// query, so the landing page keeps the values for the session
// (RememberSource.tsx) and the form sends them as fields. Cleaned by
// shared/utm.ts: a slug about the link or nothing, never a person.

export const CHECKER_SOURCE_KEY = 'gc-checker-source'
export const SOURCE_FIELDS = ['src', ...UTM_KEYS] as const

export type CheckerSource = { src?: string } & Utm

export function checkerSource(from: ParamSource): CheckerSource {
  const out: CheckerSource = readUtm(from)
  const src = cleanUtmValue(getParam(from, 'src'))
  if (src) out.src = src
  return out
}

export function hasSource(s: CheckerSource): boolean {
  return Boolean(s.src) || hasUtm(s)
}

/** The source_note Justin reads: "checker page, source li-featured · linkedin / profile / featured-checker". */
export function checkerSourceNote(base: string, s: CheckerSource): string {
  const utm = UTM_KEYS.map(k => s[k]).filter(Boolean).join(' / ')
  const parts = [s.src, utm].filter(Boolean)
  return parts.length ? `${base}, source ${parts.join(' · ')}` : base
}
