// The walks read at the makers' own help pages on 30 November 2026.
//
// Every path below is the makers' wording, read on the page in sourceUrl on the
// day in `checked`. Where a page would not confirm a path, the step is not
// here: the PR lists what was left out and why. When a maker moves a menu, this
// file changes and the date moves with it; the monthly device guide review
// (migration 119) is the routine that notices.
//
// APPLE MOVED EVERYTHING IN iOS 27. Apple's en-gb pages of October 2026 name
// Screen Time Schedule (was Downtime), Time Allowances (was App Limits),
// Allowed Contacts (was Communication Limits) and Apps & Websites (was the
// purchases part of Content & Privacy Restrictions), all set from the parent's
// own phone under Settings, Family. So these steps are for iOS 27 and iPadOS 27,
// and a device that cannot update is pointed at Apple's own iOS 26 guide.

import type { MajorUpdate, SetupPlatform, SetupStep } from './types'

const C = '2026-11-30'
const CHILD = 'Your child\'s name'

const A105121 = 'https://support.apple.com/en-gb/105121'
const iphoneSteps: SetupStep[] = [
  {
    id: 'ios_family', first: true,
    title: 'Set up Family Sharing',
    path: ['Settings', 'Your name', 'Family', 'Continue'],
    detail: 'On your own iPhone or iPad. Follow the steps on screen to start your family group. The organiser has to be an adult.',
    sourceUrl: 'https://support.apple.com/en-gb/108380', checked: C,
  },
  {
    id: 'ios_child_account',
    title: 'Add your child to the family',
    path: ['Settings', 'Family', 'Add Member', 'Create Child Account'],
    detail: 'Enter their real date of birth, because the age sets the protections Apple turns on for them. If they already have an Apple Account, choose Invite Others instead.',
    sourceUrl: 'https://support.apple.com/en-gb/102617', checked: C,
  },
  {
    id: 'ios_screen_time',
    title: 'Turn on Screen Time for them',
    path: ['Settings', 'Family', CHILD, 'Screen Time'],
    detail: 'From your own phone, then follow the steps on screen. Apple suggests managing it from the parent\'s device rather than the child\'s.',
    sourceUrl: 'https://support.apple.com/en-gb/108806', checked: C,
  },
  {
    id: 'ios_passcode',
    title: 'Lock the settings with a passcode',
    path: ['Settings', 'Family', CHILD, 'Passcode & Management', 'Lock Screen Time Settings'],
    detail: 'Choose a four digit code they do not know, and not the one that unlocks their phone. If you do not see Passcode & Management yet, finish turning on Screen Time first.',
    sourceUrl: 'https://support.apple.com/en-gb/126533', checked: C,
  },
  {
    id: 'ios_schedule',
    title: 'Set a Screen Time Schedule for the night',
    path: ['Settings', 'Family', CHILD, 'Screen Time Schedule', 'Add Schedule'],
    detail: 'Turn on Schedule, tap Add Schedule and choose the days, such as a bedtime on school nights. This is what Downtime used to be.',
    agreement: 'bedtime',
    sourceUrl: A105121, checked: C,
  },
  {
    id: 'ios_allowances',
    title: 'Set Time Allowances',
    path: ['Settings', 'Family', CHILD, 'Time Allowances'],
    detail: 'Tap Add and set a daily time for groups of apps such as games or social, matched to the time you have agreed. This is what App Limits used to be.',
    sourceUrl: A105121, checked: C,
  },
  {
    id: 'ios_contacts',
    title: 'Choose who can get in touch',
    path: ['Settings', 'Family', CHILD, 'Allowed Contacts', 'During Screen Time'],
    detail: 'Contacts Only is the tightest, across Messages, FaceTime and Phone. This is what Communication Limits used to be.',
    bands: ['4-7', '8-10', '11-13', '13-15'],
    byBand: { '4-7': 'For a child this age, Contacts Only.', '8-10': 'For a child this age, Contacts Only.' },
    agreement: 'contact',
    sourceUrl: A105121, checked: C,
  },
  {
    id: 'ios_manage_contacts',
    title: 'Approve their contacts',
    path: ['Settings', 'Family', CHILD, 'Allowed Contacts', 'Manage Contacts'],
    detail: 'Turn on Manage Contacts and choose the people you approve. Leave Allow Contact Editing off, so they ask you before adding someone new.',
    bands: ['4-7', '8-10'],
    agreement: 'contact',
    sourceUrl: A105121, checked: C,
  },
  {
    id: 'ios_content',
    title: 'Set the age ratings',
    path: ['Settings', 'Family', CHILD, 'Content & Privacy Restrictions', 'Content Restrictions'],
    detail: 'Pick each kind of content, such as apps, films and music, and choose the age rating that fits them. Many are already set from their age, so this is mostly a check.',
    sourceUrl: A105121, checked: C,
  },
  {
    id: 'ios_installs',
    title: 'Decide who installs apps',
    path: ['Settings', 'Family', CHILD, 'Apps & Websites', 'App Store'],
    detail: 'Choose Installing Apps and set it to Allowed or Blocked. Blocked means new apps come through you.',
    bands: ['4-7', '8-10'],
    sourceUrl: A105121, checked: C,
  },
  {
    id: 'ios_web',
    title: 'Filter websites',
    path: ['Settings', 'Family', CHILD, 'Apps & Websites', 'Restrictions', 'Filtering'],
    detail: 'Under Websites choose Limit Adult Websites, or Approved Websites Only so they ask before a new site. Limit Adult Websites is on by default under 18.',
    byBand: { '4-7': 'For a child this age, Approved Websites Only.' },
    sourceUrl: A105121, checked: C,
  },
  {
    id: 'ios_ask_to_buy',
    title: 'Turn on Ask to Buy',
    path: ['Settings', 'Family', CHILD, 'Apps & Websites', 'Restrictions', 'Ask to Buy', 'Require Purchase Approval'],
    detail: 'They send you a request before a download or purchase, free apps included. It is on by default under 13.',
    bands: ['4-7', '8-10', '11-13', '13-15'],
    agreement: 'spending',
    sourceUrl: A105121, checked: C,
  },
  {
    id: 'ios_comm_safety',
    title: 'Turn on Communication Safety',
    path: ['Settings', 'Family', CHILD, 'Communication Safety'],
    detail: 'Their device then warns them before showing an image or video detected to contain nudity, and offers ways to get help. Apple does not see the photos.',
    sourceUrl: A105121, checked: C,
  },
]

// Every Android step was read again on 22 December 2026, before its film.
const ANDROID_READ = '2026-12-22'

const androidSteps: SetupStep[] = [
  {
    id: 'and_add_child', first: true, bands: ['4-7', '8-10'],
    title: 'Create their Google Account in Family Link',
    path: ['Family Link', 'Add child'],
    detail: 'In the Family Link app on your phone, select your child\'s profile at the top left, tap Add child and follow the steps. Controls are added for children under 13.',
    sourceUrl: 'https://support.google.com/families/answer/7103338?hl=en-GB', checked: ANDROID_READ,
  },
  {
    id: 'and_supervise', first: true, bands: ['11-13', '13-15', '16+'],
    title: 'Supervise the account they already have',
    path: ['Settings', 'Google', 'All services', 'Parental controls', 'Let\'s do this'],
    detail: 'On their Android phone, with them beside you, because they need to agree. Then choose the account to supervise.',
    sourceUrl: 'https://support.google.com/families/answer/9055704?hl=en-GB', checked: ANDROID_READ,
  },
  {
    id: 'and_daily',
    title: 'Set a daily limit',
    path: ['Family Link', 'Screen time', 'Time limits', 'Daily limit', 'Weekly schedule'],
    detail: 'Select your child first. Turn on Daily limit, pick a day and enter the time, matched to what you have agreed.',
    sourceUrl: 'https://support.google.com/families/answer/7103340?hl=en-GB', checked: ANDROID_READ,
  },
  {
    id: 'and_downtime',
    title: 'Set Downtime for the night',
    path: ['Family Link', 'Screen time', 'Schedules', 'Downtime'],
    detail: 'Turn on Downtime, then use Weekly schedule to set when it starts and ends. School time works the same way.',
    agreement: 'bedtime',
    sourceUrl: 'https://support.google.com/families/answer/15938652?hl=en-GB', checked: ANDROID_READ,
  },
  {
    id: 'and_app_limits',
    title: 'Look through their apps',
    path: ['Family Link', 'Screen time', 'Time limits', 'App limits'],
    detail: 'Pick any app to block it, give it its own time, or leave it unlimited. A good one to do together.',
    bands: ['4-7', '8-10', '11-13', '13-15'],
    sourceUrl: 'https://support.google.com/families/answer/7103028?hl=en-GB', checked: ANDROID_READ,
  },
  {
    id: 'and_play_ratings',
    title: 'Set Google Play age ratings',
    path: ['Family Link', 'Controls', 'Google Play'],
    detail: 'For apps and games, films and TV, choose the highest rating you are happy with.',
    sourceUrl: 'https://support.google.com/families/answer/1075738?hl=en-GB', checked: ANDROID_READ,
  },
  {
    id: 'and_approvals',
    title: 'Approve downloads and purchases',
    path: ['Family Link', 'Controls', 'Google Play', 'Require approval for'],
    detail: 'Under Purchases & download approvals, All content means they ask before every download, free ones included. Paid content only is the looser step.',
    byBand: { '4-7': 'For a child this age, All content.', '8-10': 'For a child this age, All content.' },
    agreement: 'spending',
    sourceUrl: 'https://support.google.com/families/answer/7039872?hl=en-GB', checked: ANDROID_READ,
  },
  {
    id: 'and_chrome',
    title: 'Filter websites in Chrome',
    path: ['Family Link', 'Controls', 'Google Chrome and Web'],
    detail: 'Try to block explicit sites suits most children. Only allow approved sites is the tighter one for younger children.',
    byBand: { '4-7': 'For a child this age, Only allow approved sites.' },
    sourceUrl: 'https://support.google.com/families/answer/7087030?hl=en-GB', checked: ANDROID_READ,
  },
  {
    id: 'and_safesearch',
    title: 'Check SafeSearch is on',
    path: ['Family Link', 'Controls', 'Google Search'],
    detail: 'Keep SafeSearch on Filter. It is on and locked by default for supervised accounts, so this is a check, not a change.',
    sourceUrl: 'https://support.google.com/families/answer/7086922?hl=en-GB', checked: ANDROID_READ,
  },
]

const BT = 'https://www.bt.com/help/broadband/manage-service/how-to-keep-your-family-safe-online-with-bt-parental-controls-an'
const SKY = 'https://www.sky.com/help/articles/sky-broadband-shield-using'
const VM = 'https://www.virginmedia.com/help/broadband/web-safe'
const TT_HOW = 'https://help-centre.talktalk.co.uk/Broadband/Security/How_to_use_HomeSafe'
const broadbandSteps: SetupStep[] = [
  {
    id: 'bt_on', first: true, variant: 'bt',
    title: 'Turn on BT Parental Controls',
    path: ['My BT', 'Manage your extras', 'BT Parental Controls', 'Manage BT Parental Controls'],
    detail: 'Log in to My BT on the web with your BT ID. It switches on by itself at the Light filter, and the filter is live within two hours.',
    sourceUrl: 'https://www.bt.com/help/security/parental-controls/set-up-bt-parental-controls', checked: C,
  },
  {
    id: 'bt_level', variant: 'bt',
    title: 'Pick the filter level',
    path: ['Manage BT Parental Controls', 'Manage Settings', 'Change filter levels', 'Save changes'],
    detail: 'Move the slider to Strict, Moderate or Light and select Save changes. Custom lets you tick single categories.',
    byBand: { '4-7': 'For a house with a child this age, Strict.', '8-10': 'For a house with a child this age, Strict or Moderate.' },
    sourceUrl: BT, checked: C,
  },
  {
    id: 'bt_homework', variant: 'bt', bands: ['8-10', '11-13', '13-15'],
    title: 'Set homework time',
    path: ['Manage BT Parental Controls', 'Manage Settings', 'Set filter times', 'Save changes'],
    detail: 'Choose the days and times. Your filter level stays, and gaming, social media and cheating sites are blocked as well during those hours.',
    sourceUrl: BT, checked: C,
  },
  {
    id: 'sky_rating', first: true, variant: 'sky',
    title: 'Pick the Broadband Shield rating',
    path: ['Sky Broadband Shield', 'Save settings'],
    detail: 'Sign in to Sky Broadband Shield and choose PG, 13 or 18. It is set to 13 unless someone has changed it. Custom lets you tick categories yourself.',
    byBand: { '4-7': 'For a house with a child this age, PG.', '8-10': 'For a house with a child this age, PG.' },
    sourceUrl: SKY, checked: C,
  },
  {
    id: 'sky_times', variant: 'sky',
    title: 'Choose when it is active',
    path: ['Sky Broadband Shield', 'Choose when Sky Broadband Shield should be active', 'Always active', 'Save settings'],
    detail: 'By default it moves to the 18 rating from 9pm to 5.30am. Always active keeps your rating on all night too.',
    agreement: 'bedtime',
    sourceUrl: SKY, checked: C,
  },
  {
    id: 'vm_on', first: true, variant: 'virgin',
    title: 'Turn on parental controls',
    path: ['My Virgin Media', 'Account Settings', 'Online Security'],
    detail: 'What was Web Safe is now Essential Security. Only the main account holder can switch parental controls on, and they block pornography, violence, hate, drugs, suicide and self harm.',
    sourceUrl: VM, checked: C,
  },
  {
    id: 'vm_categories', variant: 'virgin',
    title: 'Block extra categories',
    path: ['Online Security', 'Categories'],
    detail: 'Add categories such as gambling or social media if you want them blocked too. There are no named levels.',
    sourceUrl: VM, checked: C,
  },
  {
    id: 'tt_on', first: true, variant: 'talktalk',
    title: 'Open HomeSafe and turn on Kids Safe',
    path: ['My Account', 'Profile & Settings', 'My Security Settings', 'View HomeSafe Settings'],
    detail: 'Select the switch next to Kids Safe and save changes. If you have an eero, TalkTalk uses the eero app instead.',
    sourceUrl: 'https://help-centre.talktalk.co.uk/Broadband/Security/Using_HomeSafe_with_Full_Fibre', checked: C,
  },
  {
    id: 'tt_categories', variant: 'talktalk',
    title: 'Pick the Kids Safe categories',
    path: ['View HomeSafe Settings', 'Kids Safe', 'Save Changes'],
    detail: 'Choose which of the nine categories to block, such as dating, gambling, games and social networking.',
    sourceUrl: TT_HOW, checked: C,
  },
  {
    id: 'tt_homework', variant: 'talktalk', bands: ['8-10', '11-13', '13-15'],
    title: 'Switch on Homework Time',
    path: ['View HomeSafe Settings', 'Homework Time'],
    detail: 'It blocks gaming and social sites from 16:30 to 18:00 by default, or set your own times.',
    sourceUrl: TT_HOW, checked: C,
  },
]

const NIN = 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/22447'
const switchSteps: SetupStep[] = [
  {
    id: 'ns_app', first: true,
    title: 'Get the Parental Controls app',
    path: ['p.nintendo.com', 'Start', 'Sign In / Create Account'],
    detail: 'On your phone, go to p.nintendo.com to install the free Nintendo Switch Parental Controls app, then sign in with your own Nintendo Account. It shows a six digit Link Code. The same app works for Nintendo Switch 2.',
    sourceUrl: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/22407', checked: C,
  },
  {
    id: 'ns_link',
    title: 'Link the console with the code',
    path: ['System Settings', 'Parental Controls', 'Parental Controls Settings', 'I have the app installed. What\'s next?'],
    detail: 'On the console, from the HOME Menu. Type in the Link Code from your phone and select Link. On a Switch 2 the console menu says Set Up Parental Controls instead.',
    sourceUrl: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/22407', checked: C,
  },
  {
    id: 'ns_time',
    title: 'Set a daily play time',
    path: ['Parental Controls', 'Play-Time Limit'],
    detail: 'In the app. Vary by Day sets each day on its own. Suspend Play When Time\'s Up stops the game rather than only showing a notice; with a younger child, agree which it is together first. Tap Save.',
    sourceUrl: NIN, checked: C,
  },
  {
    id: 'ns_bedtime',
    title: 'Set a bedtime',
    path: ['Parental Controls', 'Play-Time Limit', 'Bedtime'],
    detail: 'Choose when play stops each evening, between 4pm and 11.45pm. The three dots icon sets when the console works again in the morning.',
    agreement: 'bedtime',
    sourceUrl: NIN, checked: C,
  },
  {
    id: 'ns_level',
    title: 'Choose a restriction level',
    path: ['Parental Controls', 'Restricted Features'],
    detail: 'Pick Teen, Pre-Teen or Child, or Custom Settings to set each control yourself. In the UK, games are rated by PEGI, which is set for your region.',
    byBand: { '4-7': 'For a child this age, Child.', '8-10': 'For a child this age, Child or Pre-Teen.', '11-13': 'For a child this age, Pre-Teen.', '13-15': 'For a child this age, Teen.' },
    sourceUrl: NIN, checked: C,
  },
  {
    id: 'ns_chat',
    title: 'Decide on chat with other players',
    path: ['Parental Controls', 'Restricted Features', 'Custom Settings', 'In-Game Communication with Others'],
    detail: 'Restricted or Not Restricted, for every game or for particular games only, so a game you play together can stay open.',
    bands: ['4-7', '8-10', '11-13', '13-15'],
    agreement: 'contact',
    sourceUrl: NIN, checked: C,
  },
  {
    id: 'ns_spending',
    title: 'Switch off spending in the eShop',
    path: ['accounts.nintendo.com', 'Family group', 'Your child\'s account', 'Spending Restrictions'],
    detail: 'On the web, signed in as the parent. Tick Spending Restrictions to turn off purchases on Switch 2, Switch and the Nintendo Store, then save.',
    bands: ['4-7', '8-10', '11-13'],
    agreement: 'spending',
    sourceUrl: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/22444', checked: C,
  },
]

const MS_FAMILY = 'https://support.microsoft.com/en-gb/family-safety/add-people-to-your-family-group'
const xboxSteps: SetupStep[] = [
  {
    id: 'xb_family', first: true,
    title: 'Add your child to your family group',
    path: ['account.microsoft.com/family', 'Add a family member', 'Member'],
    detail: 'Signed in as the organiser. Choose Member, which is usually right for a child, enter their email or phone number and select Next. Or on the console: Profile & system, Settings, Account, Family settings, Manage family members, Add to family.',
    sourceUrl: MS_FAMILY, checked: C,
  },
  {
    id: 'xb_time',
    title: 'Set screen time on the Xbox',
    path: ['account.microsoft.com/family', 'Your child\'s name', 'Xbox', 'Turn limits on'],
    detail: 'Pick a day and add a schedule or a time limit, then copy it to other days and select Finished. The time counts while they are signed in, even if they are not playing.',
    agreement: 'bedtime',
    sourceUrl: 'https://support.microsoft.com/en-gb/family-safety/set-screen-time-limits-across-devices', checked: C,
  },
  {
    id: 'xb_game_limits',
    title: 'Limit one game on its own',
    path: ['account.microsoft.com/family', 'Your child\'s name', 'Xbox', 'Apps, features, and games', 'App and game limits'],
    detail: 'Turn on App and game limits, choose the game and set how long and when it can be played. Useful for the one game that is hardest to come off.',
    bands: ['8-10', '11-13', '13-15'],
    sourceUrl: 'https://support.microsoft.com/en-gb/account-billing/set-app-and-game-limits-across-your-kids-devices-a45e2d2d-4b55-a320-c8e5-daf610447a05', checked: C,
  },
  {
    id: 'xb_purchase',
    title: 'Approve every purchase',
    path: ['account.microsoft.com/family', 'Your child\'s name', 'Manage spending', 'Require approval for every purchase'],
    detail: 'Turn it on so they ask you before they buy anything with a card. If you would rather give a set amount, use Add Money instead, and it cannot go overdrawn.',
    bands: ['4-7', '8-10', '11-13', '13-15'],
    agreement: 'spending',
    sourceUrl: 'https://support.microsoft.com/en-gb/family-safety/spending-limits-in-family-safety', checked: C,
  },
]

const PS_APP = 'https://www.playstation.com/en-gb/support/account/ps-family-app/'
const playstationSteps: SetupStep[] = [
  {
    id: 'ps_family', first: true,
    title: 'Set up your family in the app',
    path: ['PlayStation Family', 'Sign in or Create an Account', 'Set Up Your Family'],
    detail: 'In the PlayStation Family app on your phone, create your child\'s account and add them to your family. For another child: Settings, Family Management, Add a child.',
    sourceUrl: 'https://www.playstation.com/en-gb/support/account/playstation-family-account-set-up/', checked: C,
  },
  {
    id: 'ps_level',
    title: 'Pick a restriction level',
    path: ['Your child', 'Settings icon', 'Parental Controls', 'Restriction Level'],
    detail: 'Choose your child at the top of the home screen, then the settings icon by their name. Pick Child, Early Teens, or Late Teens or Older.',
    byBand: { '4-7': 'For a child this age, Child.', '8-10': 'For a child this age, Child.', '11-13': 'For a child this age, Early Teens.', '13-15': 'For a child this age, Early Teens or Late Teens or Older.' },
    sourceUrl: 'https://www.playstation.com/en-gb/support/account/ps5-parental-controls-spending-limits/', checked: C,
  },
  {
    id: 'ps_games',
    title: 'Check the age level for games',
    path: ['Parental Controls', 'Games and Apps'],
    detail: 'Set the age level, and see Game Requests and the Allowed Games list. A game above the level becomes a request to you rather than a dead end for them.',
    sourceUrl: PS_APP, checked: C,
  },
  {
    id: 'ps_chat',
    title: 'Decide on chat and shared content',
    path: ['Parental Controls', 'Online Communication', 'Restrict Communication and User-Generated Content'],
    detail: 'This turns off messages and voice chat with other players. They can ask you to allow chat in one particular game.',
    bands: ['4-7', '8-10', '11-13', '13-15'],
    agreement: 'contact',
    sourceUrl: PS_APP, checked: C,
  },
  {
    id: 'ps_playtime',
    title: 'Set daily playtime',
    path: ['Your child', 'Playtime'],
    detail: 'Scroll down to the Playtime widget and choose how long and at what times they can play each day.',
    agreement: 'bedtime',
    sourceUrl: PS_APP, checked: C,
  },
  {
    id: 'ps_spending',
    title: 'Set a monthly spending limit',
    path: ['Your child', 'Monthly Spending Limit'],
    detail: 'It starts at 0, so nothing can be spent until you change it. Leave it there, or set the amount you have agreed.',
    bands: ['4-7', '8-10', '11-13', '13-15'],
    agreement: 'spending',
    sourceUrl: PS_APP, checked: C,
  },
]

export const VERIFIED_PLATFORMS: SetupPlatform[] = [
  {
    key: 'iphone', name: 'iPhone and iPad', maker: 'Apple', kinds: ['phone', 'tablet'],
    youNeed: 'Your own iPhone or iPad, on iOS 27 or iPadOS 27. If their device cannot update, Apple\'s iOS 26 guide has the older menus.',
    minutes: 15, sourceHosts: ['support.apple.com'],
    steps: iphoneSteps,
    limits: 'Screen Time sets limits and filters. No filter is perfect, and it does not tell you how they feel about what they see. The talk does that.',
  },
  {
    key: 'android', name: 'Android and Family Link', maker: 'Google', kinds: ['phone', 'tablet'],
    youNeed: 'Your phone with the Family Link app, and their Android phone or tablet.',
    minutes: 15, sourceHosts: ['support.google.com'],
    steps: androidSteps,
    limits: 'Google says no filter is perfect. Family Link sets the limits; the conversation about why is still yours.',
  },
  {
    key: 'switch', name: 'Nintendo Switch', maker: 'Nintendo', kinds: ['console'],
    youNeed: 'Your phone, the Switch, and your own Nintendo Account (you need to be 18 or over).',
    minutes: 10, sourceHosts: ['en-americas-support.nintendo.com'],
    steps: switchSteps,
    limits: 'The app sets time, games and chat. It cannot tell you who they meet in a game, which is why the talk about online friends matters.',
  },
  {
    key: 'xbox', name: 'Xbox', maker: 'Microsoft', kinds: ['console', 'computer'],
    youNeed: 'Your Microsoft account and a web browser. These steps use Microsoft\'s family website.',
    minutes: 10, sourceHosts: ['support.microsoft.com'],
    steps: xboxSteps,
    limits: 'Screen time counts while they are signed in, not only while they play. Game age filters and chat settings are in the Xbox Family Settings app, which we could not check against Xbox\'s own pages, so they are not in this walk.',
  },
  {
    key: 'playstation', name: 'PlayStation', maker: 'Sony', kinds: ['console'],
    youNeed: 'Your phone with the PlayStation Family app.',
    minutes: 10, sourceHosts: ['www.playstation.com'],
    steps: playstationSteps,
    limits: 'The presets cover games, chat, the web browser and spending. They do not show what is said in a game, so keep the door open about who they play with.',
  },
  {
    key: 'home_broadband', name: 'Home broadband filter', maker: 'your provider',
    youNeed: 'The login for your broadband account. Only the account holder can change it.',
    minutes: 5, sourceHosts: ['www.bt.com', 'www.sky.com', 'www.virginmedia.com', 'help-centre.talktalk.co.uk'],
    variants: [
      { key: 'bt', name: 'BT' }, { key: 'sky', name: 'Sky' },
      { key: 'virgin', name: 'Virgin Media' }, { key: 'talktalk', name: 'TalkTalk' },
    ],
    steps: broadbandSteps,
    limits: 'The filter covers every device on your home wifi, visitors included, and nothing on mobile data. That is why the device settings still matter out of the house.',
  },
]

export const MAJOR_UPDATES: MajorUpdate[] = [
  // Apple's security releases page lists iOS 27 and iPadOS 27 on 14 September
  // 2026, and the parental controls moved with it.
  { platform: 'iphone', name: 'iOS 27', released: '2026-09-14', sourceUrl: 'https://support.apple.com/en-gb/100100' },
]
