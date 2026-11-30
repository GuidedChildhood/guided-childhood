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

// Switch NEXT_PUBLIC_SOCIAL_MEDIA_LAW to full_ban_u16 when Spring 2027 ban goes live.
// Set partial_ban now (June 2026): full access ban confirmed, Regulations due end 2026.
export const banIsActive = SOCIAL_MEDIA_LAW !== 'none'
export const fullBanActive = SOCIAL_MEDIA_LAW === 'full_ban_u16'

// Config-driven platform list. Edit here when Regulations finalise the UK list.
// Current status (June 2026): confirmed in scope per government announcement.
// YouTube in-scope status is the open question — treat as in-scope until confirmed otherwise.
export const BANNED_PLATFORMS: string[] =
  (process.env.BANNED_PLATFORMS ?? 'Instagram,YouTube,TikTok,Snapchat,Facebook,X')
    .split(',')
    .map(p => p.trim())

// Explicitly out of scope (messaging, not named social media platforms)
export const EXEMPT_PLATFORMS = ['WhatsApp', 'Signal']

export const banContextForDigi: Record<SocialMediaLaw, string> = {
  none: '',
  partial_ban: `UK POLICY UPDATE (confirmed 15 June 2026): The government has confirmed a full access ban for under-16s on social media, following the Australian model. Named in-scope platforms include Instagram, YouTube, TikTok, Snapchat, Facebook and X. Messaging services (WhatsApp, Signal) are explicitly excluded. Gaming keeps the apps but loses high-risk features for under-16s (livestreaming, strangers contacting children). Regulations land before the end of 2026. It is planned to go live in spring 2027. The final UK platform list is not yet fixed in regulation. WHEN YOU MENTION THE BAN, ATTRIBUTE IT AND KEEP IT CONDITIONAL: say the Government announced on 15 June 2026 that it plans to bring it in from spring 2027, once the regulations are made. Never state the date or the platform list as settled fact, because neither is in force yet. The ban is not yet in force — children are still legally on these platforms — but prepare parents for the transition and the education gap it leaves behind. Never position as a compliance or enforcement tool. Never give or imply circumvention advice. Stay the education the ban leaves behind.`,
  full_ban_u16: `UK LEGISLATION IN FORCE: Full access ban for under-16s on social media is now live. Named platforms are banned for under-16s. Australian data (Bursztyn and colleagues, NBER 2026) shows only about a quarter of banned 14 and 15 year olds complied; most stayed on through workarounds. The bedroom conversation is now also a VPN conversation. Open communication work is more important than ever. Address both groups: children who comply (need the cliff edge plan for turning 16) and children who bypass (need safety in unregulated spaces and an open relationship with their parent). Never give or imply circumvention or workaround instructions. Pivot to the legal surface: messaging known friends, gaming, watching. The non-banned surface is where the pathway earns its place.`,
}
