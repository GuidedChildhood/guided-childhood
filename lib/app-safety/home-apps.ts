// THE TEN APPS THE HOMEPAGE LINKS TO (search plan step 4, 10 December 2026).
//
// Until now the homepage linked to none of the 46 app safety pages, the page
// family that held through the November search fall. These ten are the apps
// parents look up most on our own site: Search Console impressions over the
// 42 days to 10 December, hub and age pages summed, read in PostHog
// (googlesearchconsole.search_analytics_by_page). Reread it when the search
// numbers are reviewed, rather than guessing which apps matter.
//
//   pinterest 7,370   tiktok 6,821   instagram 5,068   roblox 4,928
//   youtube 4,910     spotify 4,698  fortnite 4,000    among-us 2,875
//   whatsapp 2,871    snapchat 2,590

export const HOME_APPS = [
  'pinterest', 'tiktok', 'instagram', 'roblox', 'youtube',
  'spotify', 'fortnite', 'among-us', 'whatsapp', 'snapchat',
] as const

// Guides that name no app, each with the reason. Every other guide names at
// least one, so a parent reading it has the app page one tap away.
export const GUIDES_WITHOUT_APPS: Record<string, string> = {
  'i-shouted-at-my-child': 'About the parent repairing after a row, not about any app.',
}
