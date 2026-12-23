export type SocialMediaLaw = 'none' | 'partial_ban' | 'full_ban_u16'

const LAW_STATES: SocialMediaLaw[] = ['none', 'partial_ban', 'full_ban_u16']

/**
 * One of the three states, never anything else (passport journey plan, PR 4,
 * 17 October 2026). An unset or mistyped value reads as `none`, with a server
 * warning, so DiGi, the script ban note and the passport's 13 and 16 markers
 * always agree on which state they are in.
 */
export function normaliseSocialMediaLaw(raw: string | undefined | null): SocialMediaLaw {
  if (raw && (LAW_STATES as string[]).includes(raw)) return raw as SocialMediaLaw
  if (raw && typeof window === 'undefined') console.warn(`NEXT_PUBLIC_SOCIAL_MEDIA_LAW="${raw}" is not one of ${LAW_STATES.join(', ')}; reading it as none`)
  return 'none'
}

export const SOCIAL_MEDIA_LAW: SocialMediaLaw = normaliseSocialMediaLaw(process.env.NEXT_PUBLIC_SOCIAL_MEDIA_LAW)

// Switch NEXT_PUBLIC_SOCIAL_MEDIA_LAW to full_ban_u16 on 26 May 2027, when the ban goes live.
// partial_ban until then: regulations laid in Parliament 8 December 2026 (gov.uk, 7 December 2026).
export const banIsActive = SOCIAL_MEDIA_LAW !== 'none'
export const fullBanActive = SOCIAL_MEDIA_LAW === 'full_ban_u16'

/**
 * The age 16 change in one sentence for a parent, for any page. A plan until the
 * flag flips, then a fact, so no page is left saying "once Parliament approves"
 * after 26 May 2027.
 */
export const AGE_16_LINE = fullBanActive
  ? 'In the UK, social media now starts at 16.'
  : 'The government plans to move the age for social media to 16 from 26 May 2027, once Parliament approves.'

// Config-driven platform list. Edit here when Regulations finalise the UK list.
// Current status (7 December 2026): the platforms the government expects to be in
// scope. Ofcom publishes the list of large services by 7 May 2027; edit here then.
export const BANNED_PLATFORMS: string[] =
  (process.env.BANNED_PLATFORMS ?? 'Instagram,YouTube,TikTok,Snapchat,Facebook,X,Reddit,Threads,Twitch,Discord,Pinterest')
    .split(',')
    .map(p => p.trim())

// Explicitly out of scope (messaging, not named social media platforms)
export const EXEMPT_PLATFORMS = ['WhatsApp', 'Signal']

export const banContextForDigi: Record<SocialMediaLaw, string> = {
  none: '',
  partial_ban: `UK POLICY UPDATE (gov.uk, 7 December 2026, "Childhood first: Government raises social media age to 16 from May 2027"): The government has said the minimum age for social media will rise to 16 from 26 May 2027, under regulations laid in Parliament on 8 December 2026 (first announced 15 June 2026). These are draft regulations: both Houses of Parliament still have to approve them, so it is not law yet. Platforms with an infinite feed, or with likes, stories or recommender algorithms plus the ability to interact, will have to use highly effective age checks to keep under 16s off. The government expects this to include YouTube, X, Facebook, Instagram, Snapchat, TikTok, Reddit, Threads, Twitch, Discord and Pinterest; Ofcom publishes the list of large services by 7 May 2027. Services whose main job is messaging, calls, online gaming, audio streaming, education or health are outside it. The duty and the fines would fall on the platforms, never on parents or children. No later than May 2027 the government will also lay rules limiting contact with strangers and livestreaming, and switching on overnight curfews and autoplay off by default for 16 and 17 year olds. WHEN YOU MENTION IT, ATTRIBUTE IT: the government has said that from 26 May 2027 the platforms will have to keep under 16s off, once Parliament approves the regulations. Never call it law, never say it is in force, never state the platform list as final, because Ofcom has not published it. Until 26 May 2027 children are still on these platforms, so prepare parents for the change and the gap it leaves: the rules say when, nothing in them gets a child ready, and 16 is a birthday rather than a skill. Never position as a compliance or enforcement tool. Never give or imply circumvention advice. Stay the education the ban leaves behind.`,
  full_ban_u16: `UK LEGISLATION IN FORCE: Full access ban for under-16s on social media is now live. Named platforms are banned for under-16s. Australian data (Bursztyn and colleagues, NBER 2026) shows about a quarter of banned 14 and 15 year olds complied four months in and about 6 percent at six months; most stayed on. The bedroom conversation is now also a VPN conversation. Open communication work is more important than ever. Address both groups: children who comply (need the cliff edge plan for turning 16) and children who bypass (need safety in unregulated spaces and an open relationship with their parent). Never give or imply circumvention or workaround instructions. Pivot to the legal surface: messaging known friends, gaming, watching. The non-banned surface is where the pathway earns its place.`,
}
