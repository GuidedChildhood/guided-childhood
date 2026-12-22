// THE BRAND'S OWN PROFILES, WRITTEN ONCE.
//
// Justin, 17 December 2026: "we are meant to have links to socials at the
// bottom which has been built but I can't see them". They had been built, but
// only into places a parent never sees: the Organization JSON-LD `sameAs` (so
// search and AI engines join the profiles into one entity) and /llms.txt.
// This one list now feeds all three, the visible homepage footer included, so
// a profile added or moved here changes everywhere at once and the hidden
// copy can never say something the page does not.
//
// Links from Justin, 1 December 2026; none guessed. YouTube, 22 December 2026:
// the channel Justin connected in Metricool, checked against its public feed. The LinkedIn company page
// is its public address, not the admin dashboard link. `label` is what a
// screen reader hears on the footer icon; `llms` is the line /llms.txt prints.

export type BrandProfile = {
  key: 'instagram' | 'facebook' | 'linkedin' | 'youtube' | 'newsletter'
  name: string
  url: string
  label: string
  llms: string
}

export const BRAND_PROFILES: readonly BrandProfile[] = [
  { key: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/guidedchildhood/', label: 'Guided Childhood on Instagram', llms: 'Instagram' },
  { key: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/Guidedchildhood', label: 'Guided Childhood on Facebook', llms: 'Facebook' },
  { key: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/company/116054379/', label: 'Guided Childhood on LinkedIn', llms: 'LinkedIn' },
  { key: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/channel/UCEFWXNDtTTn9LEcDKSZwhFw', label: 'Guided Childhood on YouTube', llms: 'YouTube' },
  { key: 'newsletter', name: 'Newsletter', url: 'https://www.linkedin.com/newsletters/guided-digital-childhood-7439250109919465472/', label: 'The Guided Digital Childhood newsletter on LinkedIn', llms: 'LinkedIn newsletter, Guided Digital Childhood' },
]
