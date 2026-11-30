// The walks that stand on our own app safety guide (lib/app-safety/apps.ts).
//
// Justin asked for D to reuse the guides where they cover the same ground, and
// for Roblox, TikTok, Snapchat and YouTube they already hold the setup steps,
// read at the maker's help pages on 22 November 2026. So these walks take the
// guide's source URL and its check date, and every label in a path is one the
// guide's own steps or controls name. setup.test.ts holds them to that: a label
// the guide does not contain fails the build, so this file can never say more
// than the public page a parent can open.

import { appBySlug } from '@/lib/app-safety/apps'
import type { SetupPlatform, SetupStep } from './types'

function guide(slug: string) {
  const app = appBySlug(slug)
  if (!app) throw new Error(`app safety guide has no entry for ${slug}`)
  return app
}

const roblox = guide('roblox')
const RB = roblox.setupSteps.sourceUrl
const robloxSteps: SetupStep[] = [
  {
    id: 'roblox_link', first: true,
    title: 'Link your account to theirs',
    path: ['Settings', 'Parental controls', 'Add parent'],
    detail: 'Do this on your child\'s account. Verify your age with ID or a card and select Agree to link the accounts. Then check the birthday on their account is right, because it decides which games and features they get.',
    sourceUrl: RB, checked: roblox.checked,
  },
  {
    id: 'roblox_content',
    title: 'Set the content maturity',
    path: ['Settings', 'Parental controls', 'Your child\'s account', 'Content restrictions', 'Content maturity'],
    detail: 'The slider runs Minimal, Mild, Moderate and Restricted. Pick the level that fits them today; you can move it up at a review.',
    byBand: {
      '4-7': 'For a child this age, Minimal.',
      '8-10': 'For a child this age, Minimal or Mild.',
    },
    sourceUrl: RB, checked: roblox.checked,
  },
  {
    id: 'roblox_chat',
    title: 'Choose who can chat',
    path: ['Settings', 'Parental controls', 'Your child\'s account', 'Communication'],
    detail: 'Leave Experience chat and Direct chat off until you are ready, and set Friends chat to Trusted friends or No one.',
    agreement: 'contact',
    sourceUrl: RB, checked: roblox.checked,
  },
  {
    id: 'roblox_spending',
    title: 'Set a monthly spending limit',
    path: ['Settings', 'Parental controls', 'Your child\'s account', 'Spending restrictions', 'Monthly spending limit'],
    detail: 'The limit can be 0. Choose All transactions for spending notifications so every purchase reaches you.',
    agreement: 'spending',
    bands: ['4-7', '8-10', '11-13'],
    sourceUrl: RB, checked: roblox.checked,
  },
  {
    id: 'roblox_robux',
    title: 'Approve every Robux transfer',
    path: ['Settings', 'Parental controls', 'Your child\'s account', 'Robux', 'Approvals', 'Always ask'],
    detail: 'With Always ask, nothing leaves their account without you seeing it.',
    agreement: 'spending',
    sourceUrl: RB, checked: roblox.checked,
  },
  {
    id: 'roblox_time',
    title: 'Set a daily time limit',
    path: ['Settings', 'Parental controls', 'Your child\'s account', 'Screen time', 'Manage'],
    detail: 'Choose a daily limit that matches the time you have agreed together, so the game ends the session rather than you.',
    bands: ['4-7', '8-10', '11-13'],
    sourceUrl: RB, checked: roblox.checked,
  },
]

const tiktok = guide('tiktok')
const TT = tiktok.setupSteps.sourceUrl
const tiktokSteps: SetupStep[] = [
  {
    id: 'tiktok_pair', first: true,
    title: 'Pair your account with theirs',
    path: ['Profile', 'Menu', 'Settings and privacy', 'Family Pairing'],
    detail: 'On your own phone. Tap Continue, choose Parent, tap Next and follow the steps to link with your teen\'s account. Once paired, your teen can make settings stricter but cannot loosen them.',
    sourceUrl: TT, checked: tiktok.checked,
  },
  {
    id: 'tiktok_time',
    title: 'Set the daily screen time',
    path: ['Family Pairing', 'Daily screen time'],
    detail: 'It starts at one hour a day for 13 to 17 year olds. Set the number you have agreed together.',
    sourceUrl: TT, checked: tiktok.checked,
  },
  {
    id: 'tiktok_away',
    title: 'Schedule time away',
    path: ['Family Pairing', 'Schedule time away'],
    detail: 'Add the hours TikTok is off, such as overnight or school hours. Your teen can ask you for more time.',
    agreement: 'bedtime',
    sourceUrl: TT, checked: tiktok.checked,
  },
  {
    id: 'tiktok_restricted',
    title: 'Turn on Restricted Mode',
    path: ['Family Pairing', 'Restricted Mode'],
    detail: 'Then add any filter keywords: words or hashtags you would rather they did not see in their feeds.',
    sourceUrl: TT, checked: tiktok.checked,
  },
  {
    id: 'tiktok_discover',
    title: 'Keep the account private',
    path: ['Family Pairing', 'Discoverability'],
    detail: 'Keep the account private and turn off Suggest account to others. Then choose who can comment, and for a 16 or 17 year old, who can send messages.',
    agreement: 'social',
    sourceUrl: TT, checked: tiktok.checked,
  },
]

const snapchat = guide('snapchat')
const SC = snapchat.setupSteps.sourceUrl
const snapchatSteps: SetupStep[] = [
  {
    id: 'snap_account', first: true,
    title: 'Get Snapchat on your own phone',
    path: ['Snapchat', 'Sign up'],
    detail: 'Download Snapchat and sign up for your own account. Swap usernames with your teen and accept each other as friends.',
    sourceUrl: SC, checked: snapchat.checked,
  },
  {
    id: 'snap_invite',
    title: 'Invite them to Family Centre',
    path: ['Profile', 'Settings', 'Family Centre'],
    detail: 'You can also find it by searching for family or parent. Invite your teen and ask them to tap Accept. You will see their friends and who they chat with, never the messages themselves.',
    sourceUrl: SC, checked: snapchat.checked,
  },
  {
    id: 'snap_sensitive',
    title: 'Hide sensitive content',
    path: ['Family Centre', 'Settings', 'Hide Sensitive Content'],
    detail: 'Turn it on. It limits sensitive or suggestive content in Stories and Spotlight. Snap says no filter is perfect, so the talk still matters.',
    sourceUrl: SC, checked: snapchat.checked,
  },
  {
    id: 'snap_ghost',
    title: 'Turn on Ghost Mode together',
    path: ['Snap Map', 'Gear icon', 'Ghost Mode'],
    detail: 'With your teen, choose Until turned off, so their location is hidden from everyone on the map.',
    agreement: 'contact',
    sourceUrl: SC, checked: snapchat.checked,
  },
]

const youtube = guide('youtube')
const kids = guide('youtube-kids')
const YT = youtube.setupSteps.sourceUrl
const YK = kids.setupSteps.sourceUrl
const youtubeSteps: SetupStep[] = [
  // Under 9: YouTube Kids, from its own guide entry.
  {
    id: 'ytk_profile', first: true, bands: ['4-7'],
    title: 'Set up their YouTube Kids profile',
    path: ['YouTube Kids', 'Settings', 'Your child\'s profile'],
    detail: 'On your child\'s device, tap Settings, complete the sum or enter your custom passcode, then select their profile and enter your password.',
    sourceUrl: YK, checked: kids.checked,
  },
  {
    id: 'ytk_content', bands: ['4-7'],
    title: 'Choose what they can watch',
    path: ['YouTube Kids', 'Settings', 'Content settings'],
    detail: 'Choose Preschool, Younger, Older, or Approve content yourself for the tightest setup.',
    byBand: { '4-7': 'For a child this age, Younger (5 to 8), or Approve content yourself.' },
    sourceUrl: YK, checked: kids.checked,
  },
  {
    id: 'ytk_search', bands: ['4-7'],
    title: 'Switch search off',
    path: ['YouTube Kids', 'Settings', 'Search'],
    detail: 'With Search off they only see videos and channels verified by YouTube Kids.',
    sourceUrl: YK, checked: kids.checked,
  },
  {
    id: 'ytk_autoplay', bands: ['4-7'],
    title: 'Disable autoplay',
    path: ['YouTube Kids', 'Settings', 'Disable autoplay'],
    detail: 'So one video does not run into the next.',
    sourceUrl: YK, checked: kids.checked,
  },
  {
    id: 'ytk_timer', bands: ['4-7'],
    title: 'Set a timer',
    path: ['YouTube Kids', 'Settings', 'Set timer'],
    detail: 'Choose the time with the slider, then Start timer. When it runs out the app locks, so the ending is the app\'s and not yours.',
    sourceUrl: YK, checked: kids.checked,
  },
  // 8 and over: a supervised account on YouTube itself.
  {
    id: 'yt_supervised', first: true, bands: ['8-10', '11-13'],
    title: 'Add a supervised child account',
    path: ['YouTube', 'Settings', 'Family Centre'],
    detail: 'Open the YouTube app signed in as yourself and choose add a child account. Or open Family Link, select your child, then Controls, YouTube, YouTube and YouTube Music.',
    sourceUrl: YT, checked: youtube.checked,
  },
  {
    id: 'yt_content', bands: ['8-10', '11-13'],
    title: 'Pick the content setting',
    path: ['Family Centre', 'Content settings'],
    detail: 'Older children is generally 9 and over, Teens generally 13 and over, Older teens generally 16 and over.',
    byBand: { '8-10': 'For a child this age, Older children.', '11-13': 'Older children until 13, then Teens.' },
    sourceUrl: YT, checked: youtube.checked,
  },
  {
    id: 'yt_teen', first: true, bands: ['13-15', '16+'],
    title: 'Link a supervised teen account',
    path: ['YouTube', 'Settings', 'Family Centre'],
    detail: 'For 13 and over this links your account to theirs, so you can manage screen time and the Shorts limit from Family Centre.',
    sourceUrl: YT, checked: youtube.checked,
  },
  {
    id: 'yt_shorts', bands: ['8-10', '11-13', '13-15', '16+'],
    title: 'Set the Shorts limit and reminders',
    path: ['Family Centre', 'Shorts feed limit'],
    detail: 'Set a daily Shorts feed limit, and custom Bedtime and Take a Break reminders.',
    agreement: 'bedtime',
    sourceUrl: YT, checked: youtube.checked,
  },
  {
    id: 'yt_watching', bands: ['8-10', '11-13'],
    title: 'Use their own profile',
    path: ['YouTube', 'Who\'s watching'],
    detail: 'So they watch on their own account with its settings, never on yours.',
    sourceUrl: YT, checked: youtube.checked,
  },
]

export const GUIDE_PLATFORMS: SetupPlatform[] = [
  {
    key: 'roblox', name: 'Roblox', maker: 'Roblox', fromGuide: 'roblox',
    youNeed: 'Your child\'s device signed in to their Roblox account, and your phone.',
    minutes: 10, sourceHosts: ['en.help.roblox.com'],
    steps: robloxSteps,
    limits: 'These settings shape who can reach them and what they can buy. They do not watch the games, so the talk about who they play with still does the real work.',
  },
  {
    key: 'tiktok', name: 'TikTok', maker: 'TikTok', fromGuide: 'tiktok',
    youNeed: 'Your phone with TikTok on it, and your teen beside you with theirs.',
    minutes: 10, sourceHosts: ['www.tiktok.com'],
    steps: tiktokSteps,
    limits: 'Family Pairing sets limits and filters. It does not show you their messages, and Restricted Mode will not catch everything.',
  },
  {
    key: 'snapchat', name: 'Snapchat', maker: 'Snap', fromGuide: 'snapchat',
    youNeed: 'Your phone, and your teen beside you with theirs.',
    minutes: 10, sourceHosts: ['parents.snapchat.com'],
    steps: snapchatSteps,
    limits: 'Family Centre shows who they talk to, not what is said. That is on purpose, and it is why the open door matters more than the dashboard.',
  },
  {
    key: 'youtube', name: 'YouTube', maker: 'Google', fromGuide: 'youtube',
    youNeed: 'Your Google account, and the device they watch on.',
    minutes: 10, sourceHosts: ['support.google.com'],
    steps: youtubeSteps,
    limits: 'Filters miss things and blocks do not follow reuploads to other channels. Autoplay is the real opponent, so watch together when you can.',
  },
]
