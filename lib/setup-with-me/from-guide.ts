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

// Steps read again at the maker's own page after the app's whole entry was. The
// entry keeps its own date, because its ratings and terms were not reread.
const REREAD = '2026-12-22'

const tiktok = guide('tiktok')
const TT = tiktok.setupSteps.sourceUrl
const tiktokSteps: SetupStep[] = [
  {
    id: 'tiktok_pair', first: true,
    title: 'Pair your account with theirs',
    path: ['Profile', 'Menu', 'Settings and privacy', 'Family Pairing'],
    detail: 'On your own phone. Tap Continue as guardian and follow the steps to send your teen the invite. Once paired, your teen can make settings stricter but cannot loosen them.',
    sourceUrl: TT, checked: REREAD,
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
    sourceUrl: SC, checked: REREAD,
  },
  {
    id: 'snap_invite',
    title: 'Invite them to Family Centre',
    path: ['Profile', 'Settings', 'Family Centre'],
    detail: 'You can also find it by searching for family or parent. Invite your teen and ask them to tap Accept. You will see their friends and who they chat with, never the messages themselves.',
    sourceUrl: SC, checked: REREAD,
  },
  {
    id: 'snap_sensitive',
    title: 'Hide sensitive content',
    path: ['Family Centre', 'Settings', 'Hide Sensitive Content'],
    detail: 'Turn it on. It limits sensitive or suggestive content in Stories and Spotlight. Snap says no filter is perfect, so the talk still matters.',
    sourceUrl: 'https://help.snapchat.com/hc/en-gb/articles/13904198624276-How-do-I-restrict-content-for-my-teen-in-Family-Centre', checked: REREAD,
  },
  {
    id: 'snap_ghost',
    title: 'Turn on Ghost Mode together',
    path: ['Snap Map', 'Gear icon', 'Ghost Mode'],
    detail: 'With your teen, choose Until turned off, so their location is hidden from everyone on the map.',
    agreement: 'contact',
    sourceUrl: 'https://help.snapchat.com/hc/en-gb/articles/7012322854932-How-do-I-turn-on-Ghost-Mode', checked: REREAD,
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

// Instagram, WhatsApp, Minecraft, Fortnite and Discord (7 December 2026).
// Justin: DiGi should walk a parent through every app we give settings advice
// on. Same rule as the four above: the guide's own steps, the guide's own
// labels, and where a step rests on one of the guide's controls, that
// control's source page.

function control(app: ReturnType<typeof guide>, name: string): string {
  const c = app.controls.find(x => x.name === name)
  if (!c) throw new Error(`${app.slug} guide has no control called ${name}`)
  return c.sourceUrl
}

const instagram = guide('instagram')
const IG = instagram.setupSteps.sourceUrl
const instagramSteps: SetupStep[] = [
  {
    id: 'insta_teen', first: true,
    title: 'Check it is a Teen Account',
    path: ['Teen Accounts'],
    detail: 'Make sure your child\'s account has their real date of birth, so it is a Teen Account. A private account, the strictest messaging and Sleep mode from 10pm to 7am are then on automatically.',
    sourceUrl: IG, checked: instagram.checked,
  },
  {
    id: 'insta_invite',
    title: 'Invite them to supervision',
    path: ['Menu', 'Supervision', 'Create invitation'],
    detail: 'On your own Instagram. Follow their account first, then find Supervision below For families. Review the information, tap Continue, then choose Find your teen on Instagram or Send your teen a link. Ask them to accept within 7 days.',
    sourceUrl: IG, checked: REREAD,
  },
  {
    id: 'insta_limit',
    title: 'Set a daily limit',
    path: ['Menu', 'Supervision for Teen Accounts', 'Time management', 'Daily limit'],
    detail: 'When the list opens, tap your teen\'s account. Set the time you have agreed together, and choose whether your teen is reminded or blocked from Instagram when time is up.',
    sourceUrl: 'https://help.instagram.com/iphone-app/414934160431303', checked: REREAD,
  },
  {
    id: 'insta_sleep',
    title: 'Set sleep mode',
    path: ['Menu', 'Supervision for Teen Accounts', 'Time management', 'Sleep mode'],
    detail: 'When the list opens, tap your teen\'s account. Choose the hours Instagram goes quiet at night, matched to the bedtime you have agreed.',
    agreement: 'bedtime',
    sourceUrl: 'https://help.instagram.com/iphone-app/414934160431303', checked: REREAD,
  },
  {
    id: 'insta_content',
    title: 'Look at Limited Content',
    path: ['Limited Content'],
    detail: 'Teen Accounts start on a 13+ content setting that a teen cannot loosen without you. Limited Content is the stricter option: it filters more and turns off comments.',
    sourceUrl: control(instagram, '13+ content setting and Limited Content'), checked: REREAD,
  },
]

const whatsapp = guide('whatsapp')
const WA = whatsapp.setupSteps.sourceUrl
const whatsappSteps: SetupStep[] = [
  {
    id: 'wa_callers', first: true,
    title: 'Silence unknown callers',
    path: ['Settings', 'Privacy', 'Privacy Checkup', 'Choose who can contact you', 'Silence unknown callers'],
    detail: 'On your child\'s phone. Calls from unknown numbers stop ringing.',
    agreement: 'contact',
    sourceUrl: WA, checked: REREAD,
  },
  {
    id: 'wa_groups',
    title: 'Choose who can add them to groups',
    path: ['Settings', 'Privacy', 'Groups', 'My contacts'],
    detail: 'With My contacts, only saved contacts can add your child to a group. Anyone else has to send an invite they can refuse.',
    agreement: 'social',
    sourceUrl: control(whatsapp, 'Group privacy'), checked: REREAD,
  },
  {
    id: 'wa_info',
    title: 'Keep their profile to people they know',
    path: ['Privacy Checkup', 'Control your personal info'],
    detail: 'Set profile photo, last seen and online to My contacts.',
    sourceUrl: WA, checked: REREAD,
  },
  {
    id: 'wa_timer',
    title: 'Check the message timer is off',
    path: ['Privacy Checkup', 'Add more privacy to your chats'],
    detail: 'Check the default message timer is off.',
    sourceUrl: WA, checked: REREAD,
  },
  {
    id: 'wa_two_step',
    title: 'Set up two step verification',
    path: ['Privacy Checkup', 'Add more protection to your account'],
    detail: 'Set up two step verification, and keep the PIN somewhere you can both find it.',
    sourceUrl: WA, checked: REREAD,
  },
  {
    id: 'wa_parent',
    title: 'Link Parental controls if you see it',
    path: ['Settings', 'Parental controls'],
    detail: 'If Parental controls appears in Settings, link it to your own account and create a parent PIN. Loosening their privacy settings then needs your PIN. You cannot read their messages.',
    sourceUrl: 'https://faq.whatsapp.com/1761199628372670', checked: REREAD,
  },
]

const minecraft = guide('minecraft')
const MC = minecraft.setupSteps.sourceUrl
const minecraftSteps: SetupStep[] = [
  {
    id: 'mc_family', first: true,
    title: 'Add them to your Microsoft family group',
    path: ['account.microsoft.com/family', 'Member'],
    detail: 'Add your child as a Member. This links their account to yours, so only you can change their settings.',
    sourceUrl: MC, checked: minecraft.checked,
  },
  {
    id: 'mc_privacy',
    title: 'Open their Xbox privacy settings',
    path: ['xbox.com', 'More actions', 'Xbox settings', 'Privacy & online safety'],
    detail: 'Sign in as the organiser and select your gamertag first. Then choose your child\'s gamertag.',
    sourceUrl: MC, checked: minecraft.checked,
  },
  {
    id: 'mc_multiplayer',
    title: 'Decide on multiplayer',
    path: ['Online Safety', 'Join multiplayer games'],
    detail: 'Do not allow joining multiplayer games until you are ready for online play. This covers Realms and other servers. Select Submit to save.',
    sourceUrl: MC, checked: minecraft.checked,
  },
  {
    id: 'mc_chat',
    title: 'Choose who they can talk to',
    path: ['Online Safety'],
    detail: 'When you do allow multiplayer, decide who they can talk to and whether they can add friends without you, then select Submit to save. Friends limits chat to their friends list and Block hides chat.',
    agreement: 'contact',
    sourceUrl: MC, checked: minecraft.checked,
  },
  {
    id: 'mc_spending',
    title: 'Approve every purchase',
    path: ['account.microsoft.com/family', 'Your child\'s name', 'Manage spending', 'Require approval for every purchase'],
    detail: 'Each purchase your child wants to make then comes to you first.',
    agreement: 'spending',
    sourceUrl: MC, checked: minecraft.checked,
  },
  {
    id: 'mc_signout',
    title: 'Sign them out and back in',
    path: ['Sign out'],
    detail: 'Ask your child to sign out of their account and back in, so the new settings take effect.',
    sourceUrl: MC, checked: minecraft.checked,
  },
]

const fortnite = guide('fortnite')
const FN = fortnite.setupSteps.sourceUrl
const fortniteSteps: SetupStep[] = [
  {
    id: 'fn_account', first: true, bands: ['4-7', '8-10', '11-13'],
    title: 'Finish their account with Epic',
    path: ['Cabined Account'],
    detail: 'Make sure the birthday on their account is real. Under 13 in the UK, Epic makes a Cabined Account and asks for your email. Use the link in Epic\'s email to verify you are an adult and finish setting up the account.',
    sourceUrl: control(fortnite, 'Cabined Account'), checked: fortnite.checked,
  },
  {
    id: 'fn_pin', first: true,
    title: 'Set your Parental Controls PIN',
    path: ['Fortnite', 'Parental Controls'],
    detail: 'Open Parental Controls in Fortnite, or sign in to the Epic Account Portal, and set a PIN they do not know.',
    sourceUrl: FN, checked: fortnite.checked,
  },
  {
    id: 'fn_rating',
    title: 'Set the content rating limit',
    path: ['Parental Controls', 'Content rating limit'],
    detail: 'Islands above the rating you choose are locked. You can unlock a single island with your PIN once you have looked at it.',
    byBand: {
      '4-7': 'For example, PEGI 7.',
      '8-10': 'For example, PEGI 7.',
      '11-13': 'For example, PEGI 12.',
    },
    sourceUrl: FN, checked: fortnite.checked,
  },
  {
    id: 'fn_chat',
    title: 'Choose who they can talk to',
    path: ['Parental Controls', 'Voice chat', 'Text chat'],
    detail: 'On the same Parental Controls page, choose who your child can talk to by voice and text, or switch chat off.',
    agreement: 'contact',
    sourceUrl: FN, checked: fortnite.checked,
  },
  {
    id: 'fn_spending',
    title: 'Check the purchase settings',
    path: ['Parental Controls', 'Purchase settings'],
    detail: 'These are the settings for real money purchases on the account. Set them to match what you have agreed about spending.',
    agreement: 'spending',
    sourceUrl: FN, checked: fortnite.checked,
  },
]

const discord = guide('discord')
const DC = discord.setupSteps.sourceUrl
const discordSteps: SetupStep[] = [
  {
    id: 'dc_family', first: true,
    title: 'Link your accounts in Family Center',
    path: ['User Settings', 'Family Center'],
    detail: 'You and your teen each open Discord and follow the steps to link your accounts. You will see who they message and call, never the messages themselves.',
    sourceUrl: DC, checked: discord.checked,
  },
  {
    id: 'dc_server_dms',
    title: 'Stop messages from server members',
    path: ['User Settings', 'Privacy and Safety', 'Server Privacy Defaults', 'Allow direct messages from server members'],
    detail: 'On their account, switch it off and apply it to existing servers too. People in shared servers can then no longer message your child directly.',
    agreement: 'contact',
    sourceUrl: DC, checked: discord.checked,
  },
  {
    id: 'dc_requests',
    title: 'Limit friend requests',
    path: ['User Settings', 'Friend Requests'],
    detail: 'Untick Everyone, so only Friends of friends or Server members can send requests. Untick all three to stop requests altogether.',
    agreement: 'contact',
    sourceUrl: DC, checked: discord.checked,
  },
  {
    id: 'dc_media',
    title: 'Keep sensitive media hidden',
    path: ['Content and Social'],
    detail: 'Keep sensitive media blurred or blocked.',
    sourceUrl: DC, checked: discord.checked,
  },
  {
    id: 'dc_spam',
    title: 'Filter direct messages',
    path: ['Direct message spam filter', 'Filter all direct messages'],
    detail: 'Set the direct message spam filter to Filter all direct messages.',
    sourceUrl: DC, checked: discord.checked,
  },
  {
    id: 'dc_block',
    title: 'Show them how to block and report',
    path: ['Block'],
    detail: 'Right click or long press a person\'s name, then Block. Show them how to report a message too, and that telling you is never the thing that gets them in trouble.',
    sourceUrl: DC, checked: discord.checked,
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
    minutes: 10, sourceHosts: ['parents.snapchat.com', 'help.snapchat.com'],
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
  {
    key: 'instagram', name: 'Instagram', maker: 'Meta', fromGuide: 'instagram',
    youNeed: 'Your phone with your own Instagram account, and your teen beside you with theirs.',
    minutes: 10, sourceHosts: ['help.instagram.com', 'familycenter.meta.com'],
    steps: instagramSteps,
    limits: 'Supervision shows who they follow and who they message, never the messages. Filters miss things, so what they see is still worth a talk.',
  },
  {
    key: 'whatsapp', name: 'WhatsApp', maker: 'Meta', fromGuide: 'whatsapp',
    youNeed: 'Your child\'s phone with WhatsApp open, and your child beside you.',
    minutes: 10, sourceHosts: ['faq.whatsapp.com'],
    steps: whatsappSteps,
    limits: 'These settings shape who can reach them. They do not show you any message, and they do not manage what happens inside a group chat, which is where most of the trouble starts.',
  },
  {
    key: 'minecraft', name: 'Minecraft', maker: 'Microsoft', fromGuide: 'minecraft',
    youNeed: 'Your Microsoft account on a phone or computer, and your child\'s Microsoft account details.',
    minutes: 15, sourceHosts: ['support.xbox.com'],
    steps: minecraftSteps,
    limits: 'These settings decide whether they play online and who can talk to them. They do not watch what is said on a server, so playing in the same room still matters.',
  },
  {
    key: 'fortnite', name: 'Fortnite', maker: 'Epic Games', fromGuide: 'fortnite',
    youNeed: 'The device they play on, signed in to their Epic account, and your email.',
    minutes: 10, sourceHosts: ['dev.epicgames.com'],
    steps: fortniteSteps,
    limits: 'The rating limit locks islands and the chat settings choose who can talk. They do not set how long a match lasts, so agree the stopping point before the game starts.',
  },
  {
    key: 'discord', name: 'Discord', maker: 'Discord', fromGuide: 'discord',
    youNeed: 'Your phone with your own Discord account, and your teen beside you with theirs.',
    minutes: 10, sourceHosts: ['discord.com'],
    steps: discordSteps,
    limits: 'Family Center shows who they talk to and which servers they are in, never what is said. It does not choose their servers for them, so ask which ones they are in and why.',
  },
]
