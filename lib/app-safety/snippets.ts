import { appPageTitle } from './content'
import { aAge, type AppEntry } from './types'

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
//
// 7 December: Spotify and WhatsApp. In the week to 4 December the most seen
// search of all was "spotify age rating" (150 views at position 7, no clicks),
// with "how old do you have to be to use spotify", "spotify minimum age" and
// "whatsapp age limit" behind it: about 700 views of minimum age wording, 12
// clicks across every query. Those parents asked for an age and were shown
// "Is Spotify safe for an 11 year old?", so the title now carries the age the
// app sets and the description opens with it. Facts restate apps.ts (Spotify's
// UK terms and managed accounts, Messages for 16 and over; WhatsApp's UK terms, the
// teen parental controls and the group privacy default), checked 22 November.
// Read on 14 December: clicks on the Spotify and WhatsApp pages against the
// week to 4 December (Spotify pages 24 clicks from about 3,000 views).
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
  // Under the rating, parents ask "can a 10 year old play Fortnite", not "is it
  // safe": about 130 views to 25 against, in the week to 25 December 2026.
  if (age < 12) {
    return {
      title: `Can ${aAge(age)} play Fortnite? PEGI 12, chat, settings`,
      description: `Fortnite's main mode is rated PEGI 12, and at ${age} your child gets a Cabined Account until you consent. What to lock first, V Bucks and what to say.`,
    }
  }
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

function spotify(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is Spotify safe for children? Age 13, managed accounts',
      description: "Spotify's minimum age is 13, and it is rated 13+ on the App Store. Before then a parent can set up a managed account. The explicit filter and what to say.",
    }
  }
  if (age < 13) {
    return {
      title: `${appPageTitle({ name: 'Spotify' }, age)} Age 13, managed account`,
      description: `At ${age}, your child is under Spotify's minimum age of 13, so it means a managed account you set up. The explicit filter, video settings and what to say.`,
    }
  }
  return {
    title: `${appPageTitle({ name: 'Spotify' }, age)} Age 13, explicit filter`,
    description: `At ${age}, your child meets Spotify's minimum age of 13, and Messages stay off until 16. The explicit content filter, autoplay and what to say.`,
  }
}

function whatsapp(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is WhatsApp safe for children? Age 13, groups, privacy',
      description: 'WhatsApp sets its UK minimum age at 13. By default anyone can add your child to a group. Group privacy, the parental controls for teens and what to say.',
    }
  }
  const rule = age < 13
    ? "your child is under WhatsApp's UK minimum age of 13, so the question is what to do before then"
    : "your child meets WhatsApp's UK minimum age of 13, and you can link their account with a parent PIN"
  return {
    title: `${appPageTitle({ name: 'WhatsApp' }, age)} Age 13, groups`,
    description: `At ${age}, ${rule}. Group privacy, unknown numbers and what to say.`,
  }
}

const BUILDERS: Record<string, (age: number | null) => Snippet | null> = {
  roblox, fortnite, tiktok, instagram, pinterest, youtube, 'among-us': amongUs, snapchat, spotify, whatsapp,
}

/** The search title and description for an app page, or null to keep the plain question and direct answer. */
export function searchSnippet(app: Pick<AppEntry, 'slug'>, age: number | null): Snippet | null {
  return BUILDERS[app.slug]?.(age) ?? null
}
