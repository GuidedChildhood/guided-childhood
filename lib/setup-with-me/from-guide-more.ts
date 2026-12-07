// The rest of the app safety guide as walks (7 December 2026).
//
// Justin: "do the other 35". Every app we give settings advice on now has a
// Set it up with me walk. These are built a stricter way than the first nine:
// a step's words ARE the guide's own setup step, taken from
// lib/app-safety/apps.ts at build time, so this file only adds a short title,
// the labels to look for, and which guide steps sit on one screen. A walk can
// never say more than the guide, and when the guide changes the walk changes
// with it. setup.test.ts still fails the build on a label the guide does not
// contain.
//
// A guide step that is a conversation and names no setting ("agree together
// what will be spent") is left out of the walk where the app has settings
// steps to stand on. It is still on the app's own page.

import { appBySlug } from '@/lib/app-safety/apps'
import type { AgeBand } from '@/lib/content/stages'
import type { AgreementTopic, SetupPlatform, SetupStep } from './types'

interface Row {
  /** Joined to the walk's prefix to make the step id. Never rename. */
  id: string
  /** Which of the guide's setup steps this screen shows, counted from 1. */
  from: number[]
  title: string
  path: string[]
  agreement?: AgreementTopic
  bands?: AgeBand[]
  first?: boolean
}

interface Spec {
  slug: string
  /** The step id prefix. Never rename. */
  prefix: string
  youNeed: string
  minutes: number
  limits: string
  rows: Row[]
}

const YOUNG: AgeBand[] = ['4-7', '8-10', '11-13']
const TEEN: AgeBand[] = ['13-15', '16+']

const SPECS: Spec[] = [
  {
    slug: 'pinterest', prefix: 'pin', minutes: 5,
    youNeed: 'Your teen\'s phone with Pinterest on it, and your own email open.',
    limits: 'The passcode locks the settings in place. It does not choose what they search for, so look at their boards together now and then.',
    rows: [
      { id: 'passcode', from: [1, 2, 3], title: 'Open Parental passcode', path: ['Profile picture', 'Account management', 'Parental passcode'] },
      { id: 'create', from: [4, 5], title: 'Create the passcode', path: ['Parental passcode'] },
      { id: 'private', from: [6], title: 'Keep the profile private', path: ['Private profile'], agreement: 'social' },
    ],
  },
  {
    slug: 'bereal', prefix: 'bereal', minutes: 5,
    youNeed: 'Your child\'s phone with BeReal on it, and your child beside you.',
    limits: 'BeReal has no parent dashboard. The audience is chosen again with every post, so the habit matters more than any one setting.',
    rows: [
      { id: 'dob', from: [1], title: 'Sign up with their real date of birth', path: ['Date of birth'] },
      { id: 'audience', from: [2], title: 'Keep posts to friends only', path: ['Audience choice', 'Friends only'], agreement: 'social' },
      { id: 'location', from: [3], title: 'Leave location off', path: ['Location sharing'] },
      { id: 'contacts', from: [4], title: 'Decide on contacts access', path: ['Address book permission'], agreement: 'contact' },
      { id: 'block', from: [5], title: 'Show them block and report', path: ['Block and report'] },
      { id: 'notify', from: [6], title: 'Choose the notifications', path: ['Notifications'] },
    ],
  },
  {
    slug: 'threads', prefix: 'threads', minutes: 10,
    youNeed: 'Your phone with your own Threads account, and your teen beside you with theirs.',
    limits: 'Supervision shows who they follow and who follows them, never what is said. Recommended posts still reach them unless they use the Following feed.',
    rows: [
      { id: 'dob', from: [1], title: 'Check their date of birth', path: ['Date of birth'] },
      { id: 'invite', from: [2, 3, 4], title: 'Invite them to supervision', path: ['Menu', 'Supervision for Teen Accounts', 'Get Started', 'Continue'] },
      { id: 'limit', from: [5], title: 'Set a daily time limit and sleep mode', path: ['Daily time limit and sleep mode'], agreement: 'bedtime' },
    ],
  },
  {
    slug: 'twitch', prefix: 'twitch', minutes: 10,
    youNeed: 'Your own Twitch account, and your teen beside you signed in to theirs.',
    limits: 'Family Center limits time, Whispers and going live. It does not watch the chat beside a stream, which moves fast and is where most of the rough talk is.',
    rows: [
      { id: 'account', from: [1], title: 'Create your own Twitch account', path: ['Twitch'] },
      { id: 'link', from: [2], title: 'Link your accounts in Family Center', path: ['Account settings', 'Family Center'] },
      { id: 'limits', from: [3], title: 'Turn off going live and Whispers', path: ['Family Center', 'Whispers', 'Daily time limit'], agreement: 'contact' },
      { id: 'labels', from: [4], title: 'Restrict content labels', path: ['Family Center', 'Content labels'] },
      { id: 'whispers', from: [5], title: 'Block Whispers from Strangers', path: ['Settings', 'Security and Privacy', 'Block Whispers from Strangers'], agreement: 'contact' },
      { id: 'block', from: [6], title: 'Show them block and report', path: ['Block and report'] },
    ],
  },
  {
    slug: 'character-ai', prefix: 'cai', minutes: 5,
    youNeed: 'Your teen with their Character.AI account open, and your own email.',
    limits: 'The weekly report shows time and which Characters, never the chats. Your teen sends the invite, so this only works with them on board.',
    rows: [
      { id: 'birthday', from: [1], title: 'Check their birthday', path: ['Birthday'] },
      { id: 'invite', from: [2, 3], title: 'Ask them to invite you', path: ['Preferences', 'Parental insights'] },
      { id: 'agree', from: [4], title: 'Accept the invitation', path: ['Agree'] },
      { id: 'report', from: [5, 6], title: 'Read the weekly report', path: ['Parental Insights'] },
    ],
  },
  {
    slug: 'chatgpt', prefix: 'gpt', minutes: 10,
    youNeed: 'Your own ChatGPT account, and your teen\'s phone number or email.',
    limits: 'Linking lets you manage their settings. You cannot read their conversations, and a teen can unlink, which ChatGPT tells you about.',
    rows: [
      { id: 'link', from: [1, 2], title: 'Link your account to theirs', path: ['Settings', 'Parental controls', 'Add family member'] },
      { id: 'sensitive', from: [3], title: 'Keep Reduce sensitive content on', path: ['Family members', 'Reduce sensitive content'] },
      { id: 'features', from: [4], title: 'Choose the features they get', path: ['Voice Mode', 'Image generation', 'Reference saved memories', 'Improve the model for everyone'] },
      { id: 'quiet', from: [5], title: 'Turn on Quiet hours', path: ['Quiet hours'], agreement: 'bedtime' },
      { id: 'alerts', from: [6], title: 'Choose how alerts reach you', path: ['Safety notifications', 'Manage notifications'] },
    ],
  },
  {
    slug: 'netflix', prefix: 'nflx', minutes: 10,
    youNeed: 'Your Netflix account on a phone or computer, signed in as the account holder.',
    limits: 'A profile only protects a child who uses it. Without a lock on the adult profiles, the grown up one is a tap away.',
    rows: [
      { id: 'profile', from: [1], title: 'Make their own profile', path: ['Manage Profiles', 'Kids'] },
      { id: 'lock', from: [2], title: 'Lock the adult profiles', path: ['Account', 'Profiles', 'Profile Lock', 'Create a Profile Lock'] },
      { id: 'newprofiles', from: [3], title: 'Require a PIN for new profiles', path: ['Profile Lock', 'Require PIN to add new profiles'] },
      { id: 'block', from: [4], title: 'Block specific titles', path: ['Viewing Restrictions', 'Block Titles'] },
      { id: 'autoplay', from: [5], title: 'Turn off autoplay', path: ['Playback settings', 'Autoplay Next Episode', 'Autoplay Previews'] },
      { id: 'activity', from: [6], title: 'Check viewing activity', path: ['Account', 'Viewing activity'] },
    ],
  },
  {
    slug: 'spotify', prefix: 'spot', minutes: 10,
    youNeed: 'Your phone with your own Spotify account. A managed account needs Premium Family.',
    limits: 'The explicit filter relies on tracks being tagged, and on a teen\'s own phone it is set per device. Podcasts are not all covered.',
    rows: [
      { id: 'managed', from: [1, 2], title: 'Create a managed account', path: ['Settings and privacy', 'Parental controls', 'Create a managed account'], bands: YOUNG, first: true },
      { id: 'controls', from: [3], title: 'Set the parental controls', path: ['Parental controls', 'Explicit content', 'Videos and Canvas'], bands: YOUNG },
      { id: 'block', from: [4], title: 'Block anything specific', path: ['Manage artists or songs'], bands: YOUNG },
      { id: 'family', from: [5], title: 'Switch explicit content off for them', path: ['Premium Family', 'Explicit content'], bands: TEEN, first: true },
      { id: 'device', from: [6], title: 'Switch it off on their phone too', path: ['Settings and privacy', 'Content and display', 'Allow Explicit Content'], bands: TEEN },
      { id: 'autoplay', from: [7], title: 'Switch off Autoplay', path: ['Settings and privacy', 'Playback', 'Autoplay'] },
    ],
  },
  {
    slug: 'among-us', prefix: 'amongus', minutes: 10,
    youNeed: 'The device your child plays on, and your own email open.',
    limits: 'Quick Chat keeps the words fixed. It does not choose who is in a public lobby, so games by code with friends are the calmer start.',
    rows: [
      { id: 'verify', from: [1, 2], title: 'Verify yourself as the parent', path: ['Send', 'Kids Web Services'] },
      { id: 'portal', from: [3], title: 'Choose the chat permissions', path: ['Innersloth Parent Portal', 'Free Chat'], agreement: 'contact' },
      { id: 'light', from: [4], title: 'Check the account light', path: ['Game menu'] },
      { id: 'code', from: [5], title: 'Play with friends by code', path: ['Create Game', 'Quick Chat', 'Enter Code'] },
      { id: 'report', from: [6], title: 'Show them how to report', path: ['Report a player'] },
    ],
  },
  {
    slug: 'capcut', prefix: 'capcut', minutes: 5,
    youNeed: 'Your child\'s phone with CapCut on it, and your child beside you.',
    limits: 'CapCut has no parental controls of its own. What keeps a video private is where it is saved, so this walk is mostly an agreement.',
    rows: [
      { id: 'share', from: [1, 2], title: 'Agree where videos go', path: ['My Projects', 'CapCut Community'], agreement: 'social' },
      { id: 'unlink', from: [3], title: 'Check for a linked TikTok', path: ['Settings', 'Manage Account', 'Connected accounts', 'Unlink'] },
      { id: 'projects', from: [4], title: 'Look through My Projects together', path: ['My Projects'] },
    ],
  },
  {
    slug: 'brawl-stars', prefix: 'brawl', minutes: 10,
    youNeed: 'The phone or tablet they play on, and an email address you control.',
    limits: 'The Young Player setting rests on the age typed in at the start. It does not limit time, so agree how many matches before they begin.',
    rows: [
      { id: 'age', from: [1], title: 'Put their real age in', path: ['Young Player'] },
      { id: 'id', from: [2], title: 'Make their Supercell ID on your email', path: ['Supercell ID'] },
      { id: 'store', from: [3], title: 'Leave payment details off', path: ['Supercell Store'], agreement: 'spending' },
      { id: 'approve', from: [4], title: 'Turn on purchase approval', path: ['Google Family Link', 'Apple Screen Time'], agreement: 'spending' },
      { id: 'report', from: [5], title: 'Check their friends and show Report', path: ['Report'], agreement: 'contact' },
    ],
  },
  {
    slug: 'clash-royale', prefix: 'clash', minutes: 10,
    youNeed: 'The phone or tablet they play on, and an email address you control.',
    limits: 'The Young Player setting rests on the age typed in at the start. It does not limit time, so agree how many battles before they begin.',
    rows: [
      { id: 'age', from: [1], title: 'Put their real age in', path: ['Young Player'] },
      { id: 'id', from: [2], title: 'Make their Supercell ID on your email', path: ['Supercell ID'] },
      { id: 'store', from: [3], title: 'Leave payment details off', path: ['Supercell Store'], agreement: 'spending' },
      { id: 'approve', from: [4], title: 'Turn on purchase approval', path: ['Google Family Link', 'Apple Screen Time'], agreement: 'spending' },
      { id: 'clan', from: [5], title: 'Choose a Family Friendly clan', path: ['Family Friendly', 'Report'], agreement: 'contact' },
    ],
  },
  {
    slug: 'call-of-duty', prefix: 'cod', minutes: 10,
    youNeed: 'The console they play on, signed in to their own account.',
    limits: 'These settings choose who they hear and who can write to them. The game itself is rated 18, and no setting changes what is on the screen.',
    rows: [
      { id: 'account', from: [1, 2], title: 'Set up their own console account', path: ['PlayStation family', 'Xbox family group'] },
      { id: 'voice', from: [3], title: 'Limit voice chat', path: ['Settings', 'Voice Chat', 'Game Chat Voice', 'Friends and Chat Channels'], agreement: 'contact' },
      { id: 'text', from: [4], title: 'Limit text chat', path: ['Settings', 'Account and Network', 'Text Chat', 'My Chat Channels Only'], agreement: 'contact' },
      { id: 'mute', from: [5], title: 'Show them how to mute', path: ['Mute'] },
    ],
  },
  {
    slug: 'gta', prefix: 'gta', minutes: 15,
    youNeed: 'The console it is played on, and your own PlayStation or Microsoft account.',
    limits: 'GTA has no parental controls of its own, so these are the console\'s. The age limit only holds on their own account, which is why the last step matters.',
    rows: [
      { id: 'family', from: [1, 2], title: 'Give them their own child account', path: ['Family manager', 'account.microsoft.com/family'] },
      { id: 'rating', from: [3], title: 'Set the age rating limit', path: ['Console age rating limit'] },
      { id: 'limits', from: [4], title: 'Restrict communication and spending', path: ['Communication limits', 'Spending limits'], agreement: 'spending' },
      { id: 'accounts', from: [5], title: 'Stop new accounts being made', path: ['New user creation', 'Guest login'] },
    ],
  },
  {
    slug: 'ea-sports-fc', prefix: 'eafc', minutes: 10,
    youNeed: 'The console or PC they play on, and the email on their EA account.',
    limits: 'The limits cover matches, FC Points and packs. They do not change what a pack contains, so the talk about chance still matters.',
    rows: [
      { id: 'playtime', from: [1], title: 'Turn on FC Playtime', path: ['Playtime', 'Enable Playtime'] },
      { id: 'points', from: [2], title: 'Set a Points and pack limit', path: ['Ultimate Team', 'Club', 'Playtime', 'Points Purchase Limit'], agreement: 'spending' },
      { id: 'matches', from: [3], title: 'Set a weekly match limit', path: ['Playtime'] },
      { id: 'teen', from: [4, 5], title: 'Link their EA account to yours', path: ['EA app', 'Family playtime', 'Add Teen Account'], agreement: 'spending' },
    ],
  },
  {
    slug: 'steam', prefix: 'steam', minutes: 10,
    youNeed: 'A computer with your own Steam account, and your child\'s Steam account name.',
    limits: 'Steam Families covers games, the store, chat and playtime on Steam. It does not cover a game\'s own online chat once the game is running.',
    rows: [
      { id: 'family', from: [1, 2], title: 'Create a Steam Family', path: ['Account Details', 'Family Management', 'Create a Family', 'Invite a Member'] },
      { id: 'controls', from: [3, 4], title: 'Turn on parental controls', path: ['Account Settings', 'Family Management', 'Manage', 'Enable Parental controls'] },
    ],
  },
  {
    slug: 'pokemon-go', prefix: 'pogo', minutes: 10,
    youNeed: 'The phone they play on, and your own email open.',
    limits: 'The Parent Portal decides friends, Party Play and sponsored content. It does not decide where they walk, so agree where and when they play outside and who is with them.',
    rows: [
      { id: 'kids', from: [1, 2], title: 'Set up the Kids sign in', path: ['Kids @ Scopely Explore', 'Kids'] },
      { id: 'portal', from: [3], title: 'Approve in the Parent Portal', path: ['Parent Portal', 'Party Play'], agreement: 'contact' },
      { id: 'buy', from: [4], title: 'Turn on purchase approval', path: ['Ask to Buy', 'Google Family Link'], agreement: 'spending' },
    ],
  },
  {
    slug: 'rocket-league', prefix: 'rocket', minutes: 10,
    youNeed: 'The device they play on, signed in to their Epic account, and your email.',
    limits: 'The chat settings choose who can talk. They do not end a session, so agree the last match before the first one.',
    rows: [
      { id: 'account', from: [1, 2], title: 'Finish their Epic account', path: ['Cabined Account'] },
      { id: 'chat', from: [3, 4], title: 'Limit match and party chat', path: ['Settings', 'Chat', 'Match Chat', 'Party Chat'], agreement: 'contact' },
      { id: 'pin', from: [5], title: 'Set the PIN and purchase settings', path: ['Parental Controls', 'Purchase settings'], agreement: 'spending' },
    ],
  },
  {
    slug: 'apex-legends', prefix: 'apex', minutes: 10,
    youNeed: 'The console or PC they play on, and the email on their EA Account.',
    limits: 'The EA family settings cover spending and playtime. Voice chat with strangers is a setting inside the game, on their device.',
    rows: [
      { id: 'account', from: [1], title: 'Create their EA Account', path: ['EA Account'] },
      { id: 'teen', from: [2, 3], title: 'Link their account to yours', path: ['EA app', 'Settings', 'Family playtime', 'Add Teen Account'], agreement: 'spending' },
      { id: 'voice', from: [4], title: 'Decide on voice chat', path: ['Settings', 'Gameplay', 'Accessibility', 'Disable Voice Chat'], agreement: 'contact' },
      { id: 'mute', from: [5], title: 'Show mute and report', path: ['Squad'] },
    ],
  },
  {
    slug: 'valorant', prefix: 'valo', minutes: 10,
    youNeed: 'The computer or console they play on, and your own email open.',
    limits: 'Voice chat with team mates they do not know is the part to decide on. No setting filters what is said once it is on.',
    rows: [
      { id: 'account', from: [1, 2], title: 'Create their Riot Account together', path: ['Riot Account', 'Riot ID'] },
      { id: 'portal', from: [3], title: 'Verify yourself in the Parent Portal', path: ['Parent Portal'] },
      { id: 'voice', from: [4], title: 'Decide on Team Voice Chat', path: ['Settings', 'Audio', 'Voice Chat', 'Team Voice Chat'], agreement: 'contact' },
      { id: 'secure', from: [5], title: 'Turn on two factor authentication', path: ['Two factor authentication'] },
    ],
  },
  {
    slug: 'overwatch', prefix: 'ow', minutes: 10,
    youNeed: 'A phone or computer signed in to your child\'s Battle.net account.',
    limits: 'The Parent Portal covers chat, time and purchases across Blizzard games. On a console, the console\'s own limits still apply as well.',
    rows: [
      { id: 'account', from: [1], title: 'Create their Battle.net account', path: ['Battle.net'] },
      { id: 'portal', from: [2], title: 'Set up the Parent Portal', path: ['Account Settings', 'Parental Controls'] },
      { id: 'social', from: [3], title: 'Choose the chat settings', path: ['Social Settings'], agreement: 'contact' },
      { id: 'time', from: [4], title: 'Set play time limits and purchases', path: ['Parent Portal'], agreement: 'spending' },
      { id: 'friendly', from: [5], title: 'Keep text chat on Friendly', path: ['Friendly'] },
    ],
  },
  {
    slug: 'genshin-impact', prefix: 'genshin', minutes: 10,
    youNeed: 'The device they play on, and your own email open.',
    limits: 'The spending controls are the phone\'s or the console\'s. Agree what, if anything, will be spent on Wishes before the first limited character arrives.',
    rows: [
      { id: 'account', from: [1, 2], title: 'Set the account up in their name', path: ['Date of birth', 'Kids Web Services'] },
      { id: 'buy', from: [3], title: 'Turn on purchase approval', path: ['Ask to Buy', 'Google Family Link'], agreement: 'spending' },
    ],
  },
  {
    slug: 'free-fire', prefix: 'freefire', minutes: 5,
    youNeed: 'The phone they play on, and your child beside you.',
    limits: 'Free Fire has no parent dashboard. The purchase approval is the phone\'s own, and chat is open, so agree they can tell you about anything said.',
    rows: [
      { id: 'account', from: [1], title: 'Make the account together', path: ['Date of birth'] },
      { id: 'buy', from: [2], title: 'Turn on purchase approval', path: ['Ask to Buy', 'Google Family Link'], agreement: 'spending' },
      { id: 'report', from: [4], title: 'Show them how to report', path: ['Report in the app'] },
    ],
  },
  {
    slug: 'toca-boca', prefix: 'toca', minutes: 5,
    youNeed: 'The tablet or phone they play on, and your own Apple or Google account.',
    limits: 'There is no chat with strangers to manage here. The shop is the part to decide on, so agree which packs, if any, are worth saving for.',
    rows: [
      { id: 'connect', from: [1, 2], title: 'Hold the family account yourself', path: ['Sign In', 'Connect Now'] },
      { id: 'profiles', from: [3], title: 'Give each child a profile', path: ['Birth year'] },
      { id: 'buy', from: [4], title: 'Turn on purchase approval', path: ['Ask to Buy', 'Google Family Link'], agreement: 'spending' },
    ],
  },
  {
    slug: 'stumble-guys', prefix: 'stumble', minutes: 5,
    youNeed: 'The phone or console they play on.',
    limits: 'Stumble Guys has no parental controls of its own. These are the phone\'s and the console\'s, and they cover money, never who is in a match.',
    rows: [
      { id: 'buy', from: [2], title: 'Turn on purchase approval', path: ['Ask to Buy', 'Google Family Link'], agreement: 'spending', first: true },
      { id: 'console', from: [3], title: 'Set the console spending limit', path: ['Monthly spending limit'], agreement: 'spending' },
    ],
  },
  {
    slug: 'fall-guys', prefix: 'fallguys', minutes: 10,
    youNeed: 'The device they play on, signed in to their Epic account, and your email.',
    limits: 'Epic\'s controls cover chat and purchases. They do not limit time, so agree how many rounds before they start.',
    rows: [
      { id: 'account', from: [1, 2], title: 'Finish their Epic account', path: ['Cabined Account'] },
      { id: 'pin', from: [3], title: 'Set a PIN and choose the chat', path: ['Parental Controls', 'Voice chat', 'Text chat'], agreement: 'contact' },
      { id: 'buy', from: [4], title: 'Set the purchase settings', path: ['Purchase settings'], agreement: 'spending' },
    ],
  },
  {
    slug: 'vrchat', prefix: 'vrchat', minutes: 15,
    youNeed: 'The headset or computer they use, and your phone.',
    limits: 'The shield level decides what strangers\' avatars can do near them. Rooms are live and unmoderated in the moment, so Safe Mode is the thing to practise.',
    rows: [
      { id: 'dob', from: [1], title: 'Check their date of birth', path: ['Date of birth'] },
      { id: 'quest', from: [2], title: 'Set up Meta Quest supervision', path: ['Meta Horizon'] },
      { id: 'shield', from: [3], title: 'Choose the shield level', path: ['Safety', 'Shield level'] },
      { id: 'safe', from: [4], title: 'Practise Safe Mode', path: ['Safe Mode'] },
      { id: 'mute', from: [5], title: 'Show mute and block', path: ['Social Quick Menu'], agreement: 'contact' },
    ],
  },
  {
    slug: 'messenger', prefix: 'msgr', minutes: 10,
    youNeed: 'Your phone with your own Facebook or Messenger account, and your teen beside you.',
    limits: 'Supervision shows who they talk to and for how long, never the messages. A message request from a stranger can still arrive, so agree what they do with one.',
    rows: [
      { id: 'dob', from: [1], title: 'Check their date of birth', path: ['Date of birth'] },
      { id: 'invite', from: [2, 3], title: 'Invite them to supervision', path: ['Family Centre', 'Create invitation'] },
      { id: 'limits', from: [4], title: 'Check who can message them', path: ['Sleep mode', 'Daily limit'], agreement: 'contact' },
    ],
  },
  {
    slug: 'facebook', prefix: 'fb', minutes: 10,
    youNeed: 'Your phone with your own Facebook account, and your teen beside you with theirs.',
    limits: 'Supervision shows time and who they are connected to, never what they post or read. Look at the dashboard together, never behind their back.',
    rows: [
      { id: 'dob', from: [1], title: 'Check their date of birth', path: ['Date of birth'] },
      { id: 'invite', from: [2, 3], title: 'Invite them to supervision', path: ['Family Centre', 'Create invitation'] },
      { id: 'limits', from: [4], title: 'Set a daily limit and sleep mode', path: ['Daily limit', 'Sleep mode'], agreement: 'bedtime' },
    ],
  },
  {
    slug: 'x-twitter', prefix: 'xtw', minutes: 5,
    youNeed: 'Your teen\'s phone with X on it, and your teen beside you.',
    limits: 'X has no parent dashboard. Protected posts limit who sees theirs. They do not limit what the feed shows them, so scroll it together once.',
    rows: [
      { id: 'dob', from: [1], title: 'Check the date of birth', path: ['Date of birth'] },
      { id: 'protect', from: [2], title: 'Protect their posts', path: ['Settings and privacy', 'Privacy and safety', 'Audience and tagging', 'Protect your posts'], agreement: 'social' },
      { id: 'dms', from: [3], title: 'Turn off message requests', path: ['Privacy and safety', 'Direct Messages'], agreement: 'contact' },
    ],
  },
  {
    slug: 'reddit', prefix: 'reddit', minutes: 5,
    youNeed: 'Your teen\'s phone with Reddit on it, and your teen beside you.',
    limits: 'Reddit has no parent dashboard. What they see depends on the communities they join, so the list of those is the thing to look at together.',
    rows: [
      { id: 'dob', from: [1], title: 'Check the date of birth', path: ['Date of birth'] },
      { id: 'chat', from: [2], title: 'Check chat requests and followers', path: ['Chat requests', 'Nobody'], agreement: 'contact' },
      { id: 'communities', from: [3], title: 'Look through their communities', path: ['Communities'] },
    ],
  },
  {
    slug: 'telegram', prefix: 'tg', minutes: 10,
    youNeed: 'Their phone with Telegram on it, and them beside you.',
    limits: 'Telegram has no parental controls and no teen settings. These steps make the account harder for a stranger to find, and that is all they do.',
    rows: [
      { id: 'number', from: [1], title: 'Hide the phone number', path: ['Settings', 'Privacy and Security', 'Phone Number'], agreement: 'contact' },
      { id: 'username', from: [2], title: 'Leave the username empty', path: ['Username'] },
      { id: 'groups', from: [3], title: 'Go through their groups and channels', path: ['Groups and channels'] },
      { id: 'gifts', from: [4], title: 'Choose who can send gifts', path: ['Privacy and Security', 'Gifts'], agreement: 'spending' },
      { id: 'block', from: [5], title: 'Show them block and report', path: ['Block and report'] },
    ],
  },
  {
    slug: 'kick', prefix: 'kick', minutes: 10,
    youNeed: 'The device they watch on, and them beside you.',
    limits: 'Kick has no parental controls. The chat settings only apply if they stream themselves. Watching a stream together tells you more than any setting.',
    rows: [
      { id: 'watch', from: [1], title: 'Watch a stream together', path: ['Kick'] },
      { id: 'dob', from: [2], title: 'Check the date of birth', path: ['Date of birth'] },
      { id: 'chat', from: [3], title: 'Set the chat rules if they stream', path: ['Chat settings', 'Allow viewers to post links in the chat', 'Followers only mode'] },
    ],
  },
  {
    slug: 'yubo', prefix: 'yubo', minutes: 10,
    youNeed: 'Their phone with Yubo on it, and them beside you.',
    limits: 'Yubo is built for adults now and has no parental controls. Agree that anyone who asks to move to another app, or asks for photos, gets shown to you.',
    rows: [
      { id: 'look', from: [1, 2], title: 'Look at Yubo together', path: ['Yubo'] },
      { id: 'report', from: [3], title: 'Find the shield for reporting', path: ['Shield icon'] },
      { id: 'location', from: [4], title: 'Keep geolocation off', path: ['Location setting'], agreement: 'contact' },
    ],
  },
  {
    slug: 'meta-ai', prefix: 'metaai', minutes: 10,
    youNeed: 'Your phone with your own Meta account, and your teen beside you.',
    limits: 'Insights shows topics, never the conversations. Use them as a way into a talk and ask what they find it useful for.',
    rows: [
      { id: 'dob', from: [1], title: 'Check their date of birth', path: ['Date of birth'] },
      { id: 'supervise', from: [2], title: 'Set up supervision', path: ['Meta AI', 'Family Centre'] },
      { id: 'insights', from: [3], title: 'Open the Insights tab', path: ['Insights'] },
      { id: 'limited', from: [4], title: 'Switch on Limited Content', path: ['Limited Content'] },
    ],
  },
  {
    slug: 'gemini', prefix: 'gemini', minutes: 10,
    youNeed: 'Their device with Gemini on it, and them beside you.',
    limits: 'The filters for under 18s rest on the birthday on their Google Account. Gemini can state a wrong answer as fact, so practise checking one answer elsewhere.',
    rows: [
      { id: 'dob', from: [1], title: 'Check their Google Account', path: ['Google Account'] },
      { id: 'together', from: [2], title: 'Explore it together first', path: ['Gemini'] },
      { id: 'history', from: [5], title: 'Choose how long chats are kept', path: ['Gemini History'] },
    ],
  },
]

function build(spec: Spec): SetupPlatform {
  const app = appBySlug(spec.slug)
  if (!app) throw new Error(`app safety guide has no entry for ${spec.slug}`)
  const steps: SetupStep[] = spec.rows.map((r, i) => {
    const parts = r.from.map(n => {
      const text = app.setupSteps.steps[n - 1]
      if (!text) throw new Error(`${spec.slug} guide has no setup step ${n}`)
      return text
    })
    return {
      id: `${spec.prefix}_${r.id}`,
      title: r.title,
      path: r.path,
      detail: parts.join(' '),
      sourceUrl: app.setupSteps.sourceUrl,
      checked: app.checked,
      ...(r.first || (i === 0 && !r.bands) ? { first: true } : {}),
      ...(r.agreement ? { agreement: r.agreement } : {}),
      ...(r.bands ? { bands: r.bands } : {}),
    }
  })
  return {
    key: spec.slug,
    name: app.name,
    maker: app.maker,
    fromGuide: spec.slug,
    youNeed: spec.youNeed,
    minutes: spec.minutes,
    sourceHosts: [new URL(app.setupSteps.sourceUrl).host],
    steps,
    limits: spec.limits,
  }
}

export const MORE_GUIDE_PLATFORMS: SetupPlatform[] = SPECS.map(build)
