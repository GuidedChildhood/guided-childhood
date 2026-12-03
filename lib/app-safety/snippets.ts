import { appPageTitle } from './content'
import type { AppEntry } from './types'

// THE SEARCH RESULT, WRITTEN TO BE CLICKED (Justin, 1 December 2026).
//
// Search Console, connected on 30 November, showed the Roblox age pages seen
// most of any page (about 1,200 times in four weeks, average position 7 to 17)
// and clicked almost never: the whole site ran at about 0.4 percent of views
// turning into a click. The page answers well; the result in Google did not
// say so. Its title was the bare question and its description the first
// sentence of the answer, "the question is how it is set up rather than
// whether it is allowed", which tells a parent nothing they can use.
//
// So for the apps listed here, the search title names what the page gives
// (the settings, chat, Robux) and the description gives the age specific fact
// first, then what they will find. Every fact restates one already sourced
// and checked in apps.ts (Roblox's age groups and consent rules, minAge.note,
// checked 22 November 2026). The page itself, its h1 and its answer, is
// unchanged: this is only the title and description Google shows.
//
// Roblox went first, on 1 December. The same day Justin asked for Fortnite,
// TikTok and Instagram too, the next apps by views, without waiting for the
// Roblox read. Facts restate apps.ts (Fortnite's Cabined Account and PEGI 12,
// TikTok's terms clauses 4.3 and 4.4 and its teen defaults, Instagram's Teen
// Accounts), all checked 22 November 2026. Read the click rate of these four
// against the plain titled apps in Search Console on 15 December. On 3
// December Pinterest, YouTube, Among Us and Snapchat followed, the next apps by
// impressions, after Search Console showed the age pages earn most app views.
// The rest keep the plain question and the direct answer.

export type Snippet = { title: string; description: string }

const ROBLOX_GROUP = (age: number) => (age <= 8 ? 'Roblox Kids' : age <= 15 ? 'Roblox Select' : 'full Roblox')

function roblox(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is Roblox safe for children? Settings, chat, Robux',
      description: 'Roblox puts children in Roblox Kids (5 to 8) or Roblox Select (9 to 15), and chat needs a parent at first. The settings, Robux limits and what to say.',
    }
  }
  const chat = age < 9
    ? 'where chat stays off unless you agree'
    : age < 13
      ? 'and direct chat needs your consent until 13'
      : 'and direct chat no longer needs your consent'
  return {
    title: `${appPageTitle({ name: 'Roblox' }, age)} Settings, chat, Robux`,
    description: `At ${age}, your child is in ${ROBLOX_GROUP(age)}, ${chat}. The settings to change first, Robux limits and what to say.`,
  }
}

function fortnite(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is Fortnite safe for children? Chat, V Bucks, PEGI 12',
      description: 'Fortnite is rated PEGI 12, and under 13s get a Cabined Account until a parent says yes. The chat, V Bucks and island settings to change, and what to say.',
    }
  }
  const account = age < 13
    ? 'Fortnite gives your child a Cabined Account until you consent'
    : 'Fortnite no longer needs your consent, though PEGI rates it 12'
  return {
    title: `${appPageTitle({ name: 'Fortnite' }, age)} Chat, V Bucks, settings`,
    description: `At ${age}, ${account}. The voice chat, V Bucks and island rating settings to change first, and what to say.`,
  }
}

function tiktok(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is TikTok safe for children? Age 13, limits, messages',
      description: 'TikTok allows no account under 13, keeps messages off until 16 and sets a one hour daily limit for teens. Family Pairing, the settings and what to say.',
    }
  }
  const rule = age < 13
    ? 'TikTok allows no account until 13, so the question is what to do before then'
    : 'messages stay off until 16 and the daily limit starts at one hour'
  return {
    title: `${appPageTitle({ name: 'TikTok' }, age)} Limits, messages, pairing`,
    description: `At ${age}, ${rule}. Family Pairing, the settings to lock and what to say.`,
  }
}

function instagram(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is Instagram safe for children? Teen Accounts, settings',
      description: 'Instagram allows no account under 13 and puts every teen in a Teen Account, which under 16s cannot loosen without a parent. The settings and what to say.',
    }
  }
  const rule = age < 13
    ? 'Instagram allows no account until 13, so the question is what to do before then'
    : 'your child is in a Teen Account, and until 16 only you can loosen it'
  return {
    title: `${appPageTitle({ name: 'Instagram' }, age)} Teen Account, settings`,
    description: `At ${age}, ${rule}. Supervision, the daily limit, sleep mode and what to say.`,
  }
}

function pinterest(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is Pinterest safe for children? Age 13, private by default',
      description: 'Pinterest allows no account under 13. Teen profiles are private, comments are off and a parental passcode locks the settings. What to set and what to say.',
    }
  }
  const rule = age < 13
    ? 'Pinterest allows no account until 13, so the question is what to do before then'
    : age < 16
      ? 'their profile stays private and they can message mutual followers only'
      : 'they could make their profile public unless a parental passcode is set'
  return {
    title: `${appPageTitle({ name: 'Pinterest' }, age)} Passcode, privacy`,
    description: `At ${age}, ${rule}. The parental passcode, the settings to check and what to say.`,
  }
}

function youtube(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is YouTube safe for children? Kids, supervised, teen',
      description: 'YouTube sets 13, but a parent can set up YouTube Kids or a supervised account before then. Autoplay, Shorts limits, comments and what to say.',
    }
  }
  const rule = age < 13
    ? 'YouTube means YouTube Kids or a supervised account you set up, with comments and uploads off'
    : 'they can have their own account, and you can link it to set a Shorts limit and bedtime'
  return {
    title: `${appPageTitle({ name: 'YouTube' }, age)} Shorts, autoplay`,
    description: `At ${age}, ${rule}. The settings to change first and what to say.`,
  }
}

function amongUs(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is Among Us safe for children? Chat, PEGI 7, settings',
      description: 'Among Us is rated PEGI 7, and under 13s stay in Quick Chat until a parent allows Free Chat. Public lobbies, Stars, private games and what to say.',
    }
  }
  const rule = age < 13
    ? 'Among Us keeps your child in Quick Chat until you verify and allow Free Chat'
    : 'Free Chat with strangers in public lobbies is open to them'
  return {
    title: `${appPageTitle({ name: 'Among Us' }, age)} Chat, lobbies, settings`,
    description: `At ${age}, ${rule}. Private games, the Parent Portal and what to say.`,
  }
}

function snapchat(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is Snapchat safe for children? Age 13, Snap Map, chats',
      description: 'Snapchat allows no account under 13, and teens get stricter defaults they cannot turn off. Snap Map, disappearing chats, Family Centre and what to say.',
    }
  }
  const rule = age < 13
    ? 'Snapchat allows no account until 13, so the question is what to do before then'
    : 'your child gets stricter teen defaults, and Family Centre shows you who they talk to'
  return {
    title: `${appPageTitle({ name: 'Snapchat' }, age)} Snap Map, chats`,
    description: `At ${age}, ${rule}. The settings to check first and what to say.`,
  }
}

const BUILDERS: Record<string, (age: number | null) => Snippet | null> = {
  roblox, fortnite, tiktok, instagram, pinterest, youtube, 'among-us': amongUs, snapchat,
}

/** The search title and description for an app page, or null to keep the plain question and direct answer. */
export function searchSnippet(app: Pick<AppEntry, 'slug'>, age: number | null): Snippet | null {
  return BUILDERS[app.slug]?.(age) ?? null
}
