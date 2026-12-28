import { AGE_16_LINE, BANNED_PLATFORMS, fullBanActive } from '@gc/shared/social-media-law'
import type { AppEntry } from './types'

// WHAT THE APP ITSELF DOES AT EACH AGE.
//
// Justin, 7 December 2026: "go on the age pages". Search Console showed the
// age pages losing impressions from 28 November (Roblox age pages 3,385 over
// 25 to 27 November, about 230 by 3 and 4 December) while the hub pages rose.
// The 7 December coverage export showed no duplicate rows and indexed pages
// holding at 247, so they were not dropped as duplicates; the likelier cause
// is a new site with few links settling after its first week. But apart from the age note and
// one sentence, every age page carried the same risks, controls and steps,
// which gives Google little reason to show one over the hub.
//
// The real difference is that the apps themselves change at set ages. Roblox
// moves a child from Roblox Kids to Roblox Select at 9 and to a standard
// account at 16, and hands spending and screen time back at 13. Fortnite
// holds features back on a Cabined Account until 13 and rates its main mode
// PEGI 12. So each age page now says what the app does at that age, what to
// set at that age, and what changes next and when.
//
// Evidence or silence: `does` restates only facts already sourced in the
// app's entry in apps.ts, and its sourceUrl must be one of that entry's own
// source links (age-rules.test.ts checks it). `set` is our guidance, in our
// voice, naming only controls the entry lists.
//
// 7 December 2026, the next seven apps: TikTok, Instagram, Snapchat, WhatsApp,
// YouTube, Minecraft and Discord. The same rule decided the bands. A new rule
// starts only where the entry says the app itself changes: 13 for all of them,
// 9 and 16 for YouTube's content settings, 16 for TikTok messages and for
// Instagram's parent permission. Where the entry gives a band of 13 to 17 and
// nothing at 16 (Snapchat, WhatsApp) the last rule is 18. Minecraft and Discord
// have nothing sourced after 13, so their 13 rule runs on and the page shows no
// "Coming up" line. Under 13 on an app with no younger version, `set` is the
// plan for later, because there is no setting to choose yet.

export type AgeRule = {
  /** First age the rule covers, inclusive. */
  from: number
  /** Last age the rule covers, inclusive. */
  to: number
  /** What it is called at these ages, for the next change line: "Roblox Select". */
  name: string
  /** What the app itself does at these ages. Facts only, each already in apps.ts. */
  does: string
  sourceUrl: string
  /** What we suggest setting at these ages. Empty for a rule past 15, which only feeds the next change line. */
  set: string[]
}

const ROBLOX_PARENTAL = 'https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview'
const ROBLOX_KIDS = 'https://en.help.roblox.com/hc/en-us/articles/48163847200532-What-are-Roblox-Kids-and-Roblox-Select'
const EPIC_CABINED = 'https://dev.epicgames.com/documentation/en-us/fortnite/cabined-account'
const EPIC_IARC = 'https://dev.epicgames.com/documentation/en-us/fortnite/iarc-overview-and-faqs-in-fortnite-creative'
const TIKTOK_TERMS = 'https://www.tiktok.com/legal/page/eea/terms-of-service/en'
const TIKTOK_PAIRING = 'https://www.tiktok.com/support/faq_detail?id=7543604781667867142'
const INSTAGRAM_TERMS = 'https://help.instagram.com/581066165581870'
const INSTAGRAM_TEEN = 'https://about.fb.com/news/2024/09/instagram-teen-accounts/'
const SNAP_TERMS = 'https://snap.com/en-GB/terms'
const SNAP_TEENS = 'https://parents.snapchat.com/safeguards-for-teens?lang=en-GB'
const WHATSAPP_MANAGED = 'https://faq.whatsapp.com/899820539143195'
const WHATSAPP_TEENS = 'https://faq.whatsapp.com/1343233450663117'
const YOUTUBE_CHILD = 'https://support.google.com/youtube/answer/10314074?hl=en-GB'
const YOUTUBE_SETTINGS = 'https://support.google.com/youtube/answer/10315420?hl=en-GB'
const MINECRAFT_GUIDE = 'https://www.minecraft.net/en-us/article/parents--guide-minecraft'
const DISCORD_TERMS = 'https://discord.com/terms'
const DISCORD_TEENS = 'https://discord.com/safety/360044153831-helping-your-teen-stay-safe-on-discord'

export const AGE_RULES: Record<string, AgeRule[]> = {
  roblox: [
    {
      from: 5, to: 8, name: 'Roblox Kids', sourceUrl: ROBLOX_KIDS,
      does: 'From 5 to 8 Roblox puts your child on a Roblox Kids account: games rated Minimal or Mild only, and chat off by default. Chat can only be switched on through a linked parent account, for a child who has passed an age check.',
      set: [
        'Content maturity on Minimal, so even Mild games wait until you have seen one.',
        'Experience chat and direct chat left off.',
        'A monthly spending limit of 0, with notifications for all transactions.',
        'A daily screen time limit you agreed together before the first game.',
      ],
    },
    {
      from: 9, to: 12, name: 'Roblox Select', sourceUrl: ROBLOX_PARENTAL,
      does: 'At 9 Roblox moves your child to a Roblox Select account, which opens games rated up to Moderate, and experience chat no longer needs your consent once they pass an age check. Until 13 they still need your permission for direct chat and to add a trusted friend, and you set their spending limit and screen time.',
      set: [
        'Content maturity on Mild, raised one step only after you have played a game at the next level together.',
        'A decision, made together, on experience chat before the age check, not after.',
        'Direct chat left off, and Friends chat set to Trusted friends or No one.',
        'Robux transfers on Always ask, and a monthly spending limit you both know.',
      ],
    },
    {
      from: 13, to: 15, name: 'Roblox Select from 13', sourceUrl: ROBLOX_PARENTAL,
      does: 'At 13 your child manages their own screen time limits and blocking, spending limits no longer apply, and direct chat and trusted friends no longer need your permission. They stay on a Roblox Select account until 16.',
      set: [
        'A walk through Communication together, so they choose their own settings knowing what each one opens.',
        'A screen time agreement between you, since Roblox stops holding your limit at 13.',
        'The birthday on the account checked, because it decides the next change at 16.',
      ],
    },
    {
      from: 16, to: 99, name: 'a standard Roblox account', sourceUrl: ROBLOX_KIDS,
      does: 'At 16 Roblox moves your child to a standard Roblox account, which opens all rated games except Restricted, with chat on by default for age checked users where it is available.',
      set: [],
    },
  ],
  fortnite: [
    {
      from: 5, to: 11, name: 'a Cabined Account, under PEGI 12', sourceUrl: EPIC_CABINED,
      // Opens on the rating (weekly search, 28 December 2026): parents reach this
      // page by asking "can a 10 year old play Fortnite", and 641 views in a week
      // brought one click.
      does: 'Battle Royale, the main Fortnite mode, is rated PEGI 12, so your child is under that rating. Epic lets under 13s in the UK play on a Cabined Account, with some features held back until you consent. Islands made by other players can be rated up to PEGI 16, and a content rating limit locks the ones above the age you choose.',
      set: [
        'The content rating limit on PEGI 7, which keeps LEGO Fortnite Odyssey (PEGI 7) open and locks islands above it.',
        'A Parental Controls PIN, so you unlock one island at a time after you have looked at it.',
        'Voice chat and text chat off.',
        'The purchase settings checked together before any V Bucks are bought.',
      ],
    },
    {
      from: 12, to: 12, name: 'the PEGI 12 rating', sourceUrl: EPIC_IARC,
      does: 'At 12 your child reaches the PEGI 12 rating Battle Royale carries, but in the UK they stay on a Cabined Account until 13 unless you consent. Islands made by other players can still be rated up to PEGI 16.',
      set: [
        'The content rating limit raised to PEGI 12, if you have watched a round of Battle Royale together first.',
        'Voice chat and text chat kept off, or limited to friends you both know.',
        'Your Parental Controls PIN kept to yourself, for islands above PEGI 12.',
      ],
    },
    {
      from: 13, to: 15, name: 'the end of the Cabined Account', sourceUrl: EPIC_CABINED,
      does: 'At 13 the Cabined Account ends in the UK, so the features it held back no longer wait for your consent. Islands made by other players can still be rated up to PEGI 16, above their age.',
      set: [
        'The content rating limit kept at PEGI 12, with your PIN for any island above it.',
        'Voice chat and text chat settings chosen together, now that the Cabined Account no longer holds them.',
        'The purchase settings looked at again, since this is when spending tends to start.',
      ],
    },
    {
      from: 16, to: 99, name: 'the PEGI 16 island rating', sourceUrl: EPIC_IARC,
      does: 'At 16 your child reaches PEGI 16, the highest rating an island can carry in the UK.',
      set: [],
    },
  ],
  tiktok: [
    {
      from: 6, to: 12, name: 'under TikTok\'s minimum age of 13', sourceUrl: TIKTOK_TERMS,
      does: 'Under 13 TikTok does not offer an account. Its terms set the minimum age at 13, with higher ages for some features: 16 for direct messages, and 18 for TikTok LIVE and virtual items.',
      set: [
        'The rule said plainly at home: TikTok itself sets 13.',
        `A plan agreed together for when an account does come, with Family Pairing linked from your own phone on the first day. ${AGE_16_LINE}`,
        'Their real date of birth used when the account is opened, since TikTok sets direct messages, screen time and notifications by age.',
      ],
    },
    {
      from: 13, to: 15, name: 'a TikTok account, direct messages off', sourceUrl: TIKTOK_PAIRING,
      does: 'At 13 TikTok allows an account, with direct messages switched off until 16. From 13 to 15 it also sets a daily screen time limit of one hour by default and mutes push notifications from 9pm to 8am. Through Family Pairing you can set and lock their safety settings, which they can make stricter but cannot loosen.',
      set: [
        'Family Pairing linked from your own phone, so the settings you choose together stay locked.',
        'The daily screen time limit looked at together. It starts at one hour.',
        'Schedule time away for school hours and overnight.',
        'Restricted Mode on, the account kept private, and Suggest account to others turned off.',
      ],
    },
    {
      from: 16, to: 99, name: 'direct messages from 16', sourceUrl: TIKTOK_PAIRING,
      does: 'At 16 TikTok opens direct messages, so other people can send messages and message requests unless the settings say otherwise. Others can also Duet, Stitch or make stickers from your child\'s videos unless this is limited.',
      set: [],
    },
  ],
  instagram: [
    {
      from: 6, to: 12, name: 'under Instagram\'s minimum age of 13', sourceUrl: INSTAGRAM_TERMS,
      does: 'Under 13 Instagram does not offer an account: its terms set the minimum age at 13. From 13, everyone under 18 is placed in a Teen Account with stricter settings.',
      set: [
        'The rule said plainly at home: Instagram itself sets 13.',
        `A plan agreed together for when an account does come, with Supervision in Family Centre linked from the first day. ${AGE_16_LINE}`,
        'Their real date of birth used when the account is opened, because the Teen Account settings depend on it.',
      ],
    },
    {
      from: 13, to: 15, name: 'an Instagram Teen Account', sourceUrl: INSTAGRAM_TEEN,
      does: 'At 13 Instagram allows an account and places your child in a Teen Account, with its settings on automatically. The account is private, with the strictest messaging and sensitive content settings, a reminder after 60 minutes and Sleep mode from 10pm to 7am. Until 16 they need your permission to make those settings less strict, or to use Live.',
      set: [
        'Their real date of birth on the account, so it is a Teen Account.',
        'Supervision in Family Centre linked, so requests to loosen a setting come to you.',
        'A daily limit and sleep mode chosen together, and whether time up means a reminder or a block.',
        'A look together at Limited Content, the stricter setting that filters more and turns off comments.',
      ],
    },
    {
      from: 16, to: 99, name: 'a Teen Account from 16', sourceUrl: INSTAGRAM_TEEN,
      does: 'At 16 your child stays in a Teen Account, which Instagram keeps for everyone under 18. The rules that a parent must agree before its settings are made less strict, and before Live is used, cover under 16s only.',
      set: [],
    },
  ],
  snapchat: [
    {
      from: 6, to: 12, name: 'under Snapchat\'s minimum age of 13', sourceUrl: SNAP_TERMS,
      does: 'Under 13 Snapchat does not offer an account. Its terms set the minimum age at 13, and Snap says it terminates accounts it finds belong to under 13s.',
      set: [
        'The rule said plainly at home: Snapchat itself sets 13, and Snap closes under 13 accounts it finds.',
        `A plan agreed together for when an account does come, with Family Centre linked from the first day. ${AGE_16_LINE}`,
        'Their real date of birth used when the account is opened, because the teen default settings are for 13 to 17 year olds.',
      ],
    },
    {
      from: 13, to: 17, name: 'Snapchat\'s teen default settings', sourceUrl: SNAP_TEENS,
      does: 'At 13 Snapchat allows an account, with stricter default settings for 13 to 17 year olds that cannot be turned off. Only accepted friends or phone contacts can contact them, and they see a warning when messaging someone with no mutual friends. Location sharing is off by default.',
      set: [
        'Family Centre linked, so you can see their friends and who they have been chatting with, without the messages.',
        'Hide Sensitive Content turned on in Family Centre.',
        'Ghost Mode set to until turned off, chosen together on the Snap Map.',
        'A decision together on Restrict My AI, which stops the chatbot replying to their chats.',
      ],
    },
    {
      from: 18, to: 99, name: 'the end of the teen default settings', sourceUrl: SNAP_TERMS,
      does: 'At 18 your child is past the ages Snapchat\'s teen default settings cover, which are 13 to 17.',
      set: [],
    },
  ],
  whatsapp: [
    {
      from: 6, to: 12, name: 'a parent managed account', sourceUrl: WHATSAPP_MANAGED,
      does: 'Under 13 your child is below WhatsApp\'s UK minimum age of 13. The one route WhatsApp gives a younger child is a parent managed account, where only saved contacts can message or call and you approve unknown contacts and group invites. WhatsApp says these accounts are rolling out gradually and may not be available in your region.',
      set: [
        'A parent managed account, if WhatsApp offers one where you live, so unknown contacts and group invites come to you first.',
        'If WhatsApp is already on their phone, Privacy Checkup done together, with Silence unknown callers on.',
        'In the same case, Groups set to My contacts, so only saved contacts can add them to a group.',
      ],
    },
    {
      from: 13, to: 17, name: 'WhatsApp\'s minimum age of 13', sourceUrl: WHATSAPP_TEENS,
      does: 'At 13 your child reaches WhatsApp\'s UK minimum age. From 13 to 17 Parental controls for teens are optional: you link to their account, loosening their privacy settings needs your parent PIN, and you get alerts such as when they add a contact. You cannot read their messages, and WhatsApp says the controls are rolling out gradually.',
      set: [
        'Privacy Checkup done together on their phone.',
        'Groups set to My contacts, so only saved contacts can add them to a group.',
        'Silence unknown callers on, and the default message timer checked as off.',
        'Parental controls linked with a parent PIN, if it appears in Settings.',
      ],
    },
    {
      from: 18, to: 99, name: 'the end of Parental controls for teens', sourceUrl: WHATSAPP_TEENS,
      does: 'At 18 your child is past the ages WhatsApp\'s Parental controls for teens cover, which are 13 to 17.',
      set: [],
    },
  ],
  youtube: [
    {
      from: 6, to: 8, name: 'YouTube Kids or a supervised child account', sourceUrl: YOUTUBE_SETTINGS,
      does: 'Under 13 YouTube is open to your child only if you enable it, through YouTube Kids or through a supervised child account you set up on YouTube itself. The first content setting on a supervised account, Older children, is generally for 9 and over.',
      set: [
        'YouTube Kids, or a supervised child account set up from Family Centre in the YouTube app or from Family Link.',
        'Autoplay checked as off on their account.',
        'Their own account chosen on the Who\'s watching page, so they are not watching on yours.',
        'On a supervised account, Block channel for children used on any channel you would rather they skipped.',
      ],
    },
    {
      from: 9, to: 12, name: 'the Older children content setting', sourceUrl: YOUTUBE_CHILD,
      does: 'At 9 your child reaches the age YouTube gives for Older children, the first content setting on a supervised child account. Until 13 a supervised account limits what they watch to the setting you pick, with comments, uploads, live chat and purchases switched off.',
      set: [
        'A supervised child account, set up from Family Centre in the YouTube app or from Family Link.',
        'The Older children content setting, moved up only after you have watched at the next level together.',
        'A daily Shorts feed limit set in Family Centre.',
        'Block channel for children used on any channel you would rather they skipped.',
      ],
    },
    {
      from: 13, to: 15, name: 'the Teens content setting', sourceUrl: YOUTUBE_SETTINGS,
      does: 'At 13 your child reaches the minimum age in YouTube\'s terms. A supervised teen account is an optional link between you and their account: it places them in the Teens content setting from 13 to 15, and you manage screen time and a Shorts feed limit through Family Centre. Autoplay is off by default from 13 to 17.',
      set: [
        'A supervised teen account linked, so you manage screen time and the Shorts feed limit from Family Centre.',
        'A daily Shorts feed limit you chose together.',
        'Autoplay looked at together, since they can switch it back on unless you have turned it off.',
        'Bedtime and Take a Break reminders set to times you both agreed.',
      ],
    },
    {
      from: 16, to: 99, name: 'the Older teens content setting', sourceUrl: YOUTUBE_SETTINGS,
      does: 'At 16 a supervised teen account moves your child from Teens to Older teens, the content setting YouTube gives for 16 and 17 year olds.',
      set: [],
    },
  ],
  minecraft: [
    {
      from: 6, to: 12, name: 'a Microsoft child account', sourceUrl: MINECRAFT_GUIDE,
      does: 'Under 13 in the UK, your child must play on a Microsoft child account that you manage in a family group. Minecraft sets no minimum age of its own, and a child account starts with online multiplayer and chat off, so a younger child can play offline.',
      set: [
        'Your child added to your Microsoft family group, so only you can change their settings.',
        'Join multiplayer games left blocked until you are ready for online play.',
        'When you do allow it, Manage online communication set to Friends, and a decision on whether they can add friends without you.',
        'Ask to buy on, so each purchase comes to you first.',
      ],
    },
    {
      from: 13, to: 99, name: 'the end of the child account rule', sourceUrl: MINECRAFT_GUIDE,
      does: 'At 13 the UK rule that your child must have a child account managed by a parent no longer covers them. Minecraft applies it to under 13s, and sets no minimum age of its own.',
      set: [
        'The Join multiplayer games setting looked at together, since it covers multiplayer games, Realms and other servers.',
        'Manage online communication chosen together, with Friends limiting chat to their friends list.',
        'Cross network play decided together, since it opens play with people on other platforms.',
        'Ask to buy looked at again, with a balance you top up and both know.',
      ],
    },
  ],
  discord: [
    {
      from: 6, to: 12, name: 'under Discord\'s minimum age of 13', sourceUrl: DISCORD_TERMS,
      does: 'Under 13 Discord does not offer an account. Its terms set a minimum age of 13, and there is no version for younger children.',
      set: [
        'The rule said plainly at home: Discord itself sets 13.',
        `A plan agreed together for when an account does come, with Family Center linked on both accounts from the first day. ${AGE_16_LINE}`,
        'The first settings to change agreed now: Allow direct messages from server members switched off, and Everyone unticked under Friend Requests.',
      ],
    },
    {
      from: 13, to: 99, name: 'a Discord account from 13', sourceUrl: DISCORD_TEENS,
      does: 'At 13 Discord allows an account, and for teens it blurs sensitive images and video in direct messages from friends and blocks them from people who are not friends by default. Members of a shared server can send direct messages and friend requests unless the settings are changed.',
      set: [
        'Family Center linked on both accounts, so you see who they message and call most, without the messages.',
        'Allow direct messages from server members switched off, and applied to existing servers too.',
        'Everyone unticked under Friend Requests, or all three options unticked.',
        'The direct message spam filter set to Filter all direct messages.',
      ],
    },
  ],
}

/** The rule covering this age for this app, or null when the app has none. */
export function ageRuleFor(slug: string, age: number): AgeRule | null {
  return AGE_RULES[slug]?.find(r => age >= r.from && age <= r.to) ?? null
}

/** The next rule after this age, and how many years away it is. */
export function nextAgeRule(slug: string, age: number): { rule: AgeRule; years: number } | null {
  const next = AGE_RULES[slug]?.find(r => r.from > age)
  return next ? { rule: next, years: next.from - age } : null
}

/** The sentence about what changes next: "Coming up in 3 years: At 13 ...". */
export function nextChangeLine(app: Pick<AppEntry, 'slug' | 'name'>, age: number): string | null {
  const next = nextAgeRule(app.slug, age)
  if (!next) return null
  // Once social media starts at 16, "At 13 TikTok allows an account" is no longer
  // something coming up for a child in the UK.
  if (fullBanActive && next.rule.from < 16 && BANNED_PLATFORMS.includes(app.name)) return null
  const when = next.years === 1 ? 'next birthday' : `in ${next.years} years`
  return `Coming up ${when}: ${next.rule.does}`
}
