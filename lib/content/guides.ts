import { DEVICE_ISSUES, type DeviceIssue } from './device-issues'

// THE GUIDES: one public page per question a parent actually types.
//
// Justin, 2 November 2026: "Yes on guides". The plan, and the line on what is
// free, is plans/2026-11-02-guides-plan.md. The short version:
//
//   Free on the page: the problem, why it keeps happening, what works, how to
//   start earlier, and the source. Named, not shown: the word for word scripts,
//   which are paid (Justin, 11 August 2026) and stay in the scripts table.
//
// Each guide stands on a DEVICE_ISSUES entry, so the mechanism, the response,
// the source and the script titles are written once, in the place DiGi and the
// dashboard already read them. A guide adds only what search needs: the
// question in the parent's words, a short opening, and the ages it is for.
//
// Order after these three comes from the gum search report (npm run seo --
// report): a striking distance query with a proof path here becomes a guide.

export type Guide = {
  /** The URL: /guides/<slug>. Lower case words joined by hyphens. */
  slug: string
  /** The H1 and the page title: the question as a parent would type it. */
  question: string
  /** The meta description, under 160 characters. */
  description: string
  /** Who it is for, shown as the eyebrow. */
  ages: string
  /** Two or three sentences in the parent's words, every number sourced. */
  intro: string
  /** The DEVICE_ISSUES key the rest of the page is built from. */
  issueKey: string
  /**
   * A guide about a moment that is not a device problem (the parent who
   * shouted) carries its own row here, in the same shape, so the page is
   * built the same way without adding a row DiGi's device matcher, the Home
   * loop and the band ranking would all start reading (8 December 2026).
   * `issueKey` is then the row's own key.
   */
  ownIssue?: DeviceIssue
  /**
   * The day the guide first went live, for datePublished in the structured
   * data (14 December 2026). Taken from the commit that shipped it, never
   * moved afterwards.
   */
  published: string
  /** When the guide was last checked, for the page and the structured data. */
  updated: string
  /** App safety pages (lib/app-safety/apps.ts slugs) a parent with this worry looks at next. */
  apps?: string[]
  /**
   * The page's own wording for a section, when the DEVICE_ISSUES line is
   * written for DiGi and reads as shorthand to a parent ("displacement and
   * delayed onset"). Same claim, same source, plainer words; DiGi and the
   * dashboard keep the original (28 November 2026 quality pass).
   */
  plain?: { mechanism?: string; response?: string; prevent?: string }
  /**
   * A guide whose question is a moment rather than a worry (Christmas morning)
   * says why in its own words, in place of the issue's mechanism. The question
   * is the heading and joins the FAQ structured data.
   */
  why?: { q: string; a: string }
  /**
   * The checklist a moment guide is for. Every step traces to a surface in the
   * product: a device guide in the device_guides or phone_setup_guides tables,
   * an agreement clause, or the timer. Settings appear only where those
   * tables already hold them, so a menu change is fixed in one place.
   */
  steps?: { q: string; items: { title: string; body: string }[] }
  /** The pages the guide builds on, listed first under More guides. */
  links?: { href: string; label: string }[]
}

export const GUIDES: Guide[] = [
  {
    // THE BAN DATE, 8 December 2026. Justin: launch off the announcement. Every
    // fact here is from the gov.uk release of 7 December 2026, read at the
    // source (plans/2026-12-08-ban-date-launch-plan.md). Ban neutral: the page
    // says what the rules do and what they leave out, never whether they are
    // right. The flag in shared/social-media-law.ts stays partial_ban until
    // 26 May 2027; this page changes when Ofcom publishes its list (7 May).
    slug: 'uk-social-media-ban-2027',
    apps: ['tiktok', 'instagram', 'snapchat', 'youtube'],
    question: 'The UK social media ban starts in May 2027. What now?',
    description: 'From 26 May 2027 the big platforms must keep under 16s off. What is in scope, what is not, and what to do with your child between now and then.',
    ages: 'Ages 4 to 16',
    intro: 'The government has said that from 26 May 2027 the minimum age for social media rises to 16, under regulations laid in Parliament on 8 December 2026. The duty falls on the platforms, which must check ages, and nothing in the rules falls on you or your child. What the rules settle is when. Getting a child ready for the day the feed switches on is still left to families, and that is the part you can start on now.',
    issueKey: 'ban_2027',
    published: '2026-12-08',
    updated: '2026-12-08',
    ownIssue: {
      key: 'ban_2027', bands: ['11-13', '8-10', '13-15'],
      name: 'The ban is coming and I do not know what it means for us',
      words: 'PARAPHRASE: what does the under 16 ban actually mean for my child, and what do I do before then?',
      mechanism: 'The rules move the line for social media from 13 to 16 and put the whole duty on the platforms, but they say nothing about getting a child ready, so the cliff edge moves rather than goes away.',
      response: 'Treat the years before 16 as practice time: how a feed and an algorithm work, what to do when something feels wrong, and how to talk to you about it, practised in the places that stay open, which are group chats and games.',
      prevent: 'Starting at four or five with shared screen time and the words for a funny feeling means the conversation at fifteen is the next step in one that has been going on for years.',
      source: { name: 'UK Government (DCMS), Childhood first: Government raises social media age to 16 from May 2027, 7 December 2026', url: 'https://www.gov.uk/government/news/childhood-first-government-raises-social-media-age-to-16-from-may-2027', kind: 'official_report' },
      proof: { scripts: ['Everyone is on Snapchat and they are not', 'Asking for Instagram, and what a Teen Account actually does', 'They are sixteen and you have run out of rules'], category: 'social-media', mechanic: ['passport', 'ladder'], href: '/dashboard/scripts?cat=social-media' },
      keywords: ['ban', 'under 16', 'social media ban', 'may 2027', 'new law', 'age 16'],
    },
    why: {
      q: 'What exactly do the new rules cover?',
      a: 'From 26 May 2027, services where people see content from other users must use highly effective age checks to keep under 16s off if they have an infinite feed, or features built to keep you engaged, such as likes, stories or recommendations, alongside the ability to interact with other people. The government expects that to include YouTube, X, Facebook, Instagram, Snapchat, TikTok, Reddit, Threads, Twitch, Discord and Pinterest. Ofcom, the regulator, publishes the list of large services by 7 May 2027, so treat that list as expected until then. Messaging and video calls, online games, audio streaming and education or health services sit outside it; the government names Duolingo, Strava, Spotify and Lego Play as examples that carry on. Platforms that break the rules face fines of up to £18 million or 10 percent of their worldwide revenue. No later than May 2027 the government also plans further rules: limits on children talking to strangers and livestreaming, and for 16 and 17 year olds, overnight curfews and autoplay switched off by default. That last part matters. The government itself does not treat 16 as the point where a young person is simply ready.',
    },
    steps: {
      q: 'What should I do before May 2027?',
      items: [
        { title: 'Start with where your child is now', body: 'A six year old and a fourteen year old need different things from the next eighteen months. The free stage check takes three questions and gives you the next step for your child\'s age.' },
        { title: 'Talk about it before school does', body: 'Children will hear about the ban in the playground, often as a punishment. Tell them yourself: the rules are about what the apps are built to do, not about anything they have done wrong.' },
        { title: 'Expect the pull to move, not vanish', body: 'Group chats and online games stay open to under 16s, so that is where friendships and pressure will gather. Our guides to the class WhatsApp and to group chats that turn nasty are a good place to start.' },
        { title: 'Use the time for practice', body: 'How a feed decides what to show you, what a real person on the other side of a screen feels, what to do with that uh oh feeling. These are skills, and they take years rather than an evening at fifteen.' },
        { title: 'Plan the first week at 16', body: 'The day the feed switches on is a day you can plan together: which app first, what settings, what you will check in about. The Digital Passport builds towards that week stage by stage.' },
        { title: 'Keep the door open whatever happens', body: 'Some children will find their way on before 16. The one thing that protects them either way is knowing they can tell you without getting into trouble. Never punish the telling.' },
      ],
    },
    links: [
      { href: '/guides/what-age-social-media', label: 'What age should my child have social media?' },
      { href: '/guides/class-whatsapp-group', label: 'Should my child be in the class WhatsApp group?' },
      { href: '/guides/child-got-round-parental-controls', label: 'My child got round the parental controls. What now?' },
    ],
  },
  // THE CHRISTMAS SET, 28 November 2026. Justin: double down on search.
  // Christmas Day is the biggest day of the year for a first phone, tablet or
  // console, so these three lead the list (and so the hub, the app pages and
  // the related lists) through December. Move them below the worries in
  // January. Each stands on a DEVICE_ISSUES entry with its scripts, and every
  // setting named in `steps` is one the device guides already hold:
  //   phone: phone_setup_guides (migration 094), device_guides iphone and
  //     android (014), the store, search and browser guides (077), all kept
  //     current by the monthly review (119).
  //   tablet or console: device_guides switch, xbox, playstation, firetablet
  //     and roblox (014); the treat on the timer (078, lib/quests/daily-guide.ts).
  //   Christmas Day: the agreement clauses (lib/content/agreement-clauses.ts),
  //     the Christmas window and its small lift (lib/learning/holidays.ts),
  //     the holiday bank (migration 127).
  {
    slug: 'new-phone-for-christmas',
    question: 'New phone for Christmas: what to set up before they open it',
    description: 'Set it up as a child\'s phone before it is wrapped: linked to yours, downloads asked for first, only the essentials, and three things agreed together.',
    ages: 'Ages 9 to 13',
    intro: 'Set the phone up as your child\'s phone before it goes under the tree: a child account linked to yours, every download asked for first, and only the essentials on the first day. Then, before the box is opened, agree together what the phone is for and where it sleeps at night. A phone that starts small can open up a step at a time as trust grows, which lands far better than taking things away in January.',
    issueKey: 'first_phone',
    published: '2026-11-29',
    updated: '2026-12-02',
    apps: ['whatsapp', 'snapchat', 'tiktok', 'youtube'],
    why: {
      q: 'Why set it up before Christmas morning?',
      a: 'Because a phone is far easier to open up than to close down. Family Link works best set up before your child\'s Google account is created, since adding it afterwards is harder, and both Family Link and Apple\'s Screen Time let you start the phone almost locked down and hand access back a little at a time. Christmas morning, in the middle of everything, is the hardest moment to do any of that well.',
    },
    steps: {
      q: 'What should I set up before Christmas Day?',
      items: [
        { title: 'Make it a child\'s phone, linked to yours', body: 'On an iPhone, add your child as a child in Family Sharing. On Android, create their account inside Google Family Link before the phone is first used. Either way, the settings live on your phone, not theirs.' },
        { title: 'Every download asks you first', body: 'Turn on Ask to Buy on an iPhone, or approval for every download in Family Link. Nothing new arrives without a conversation, and saying yes often to fair asks is what keeps the gate trusted.' },
        { title: 'Start with the essentials only', body: 'Calls, messages, maps, the camera and a couple of learning apps, with SafeSearch on and the browser kept to approved sites. Nothing else on the first day. Social media stays last, until the readiness is built.' },
        { title: 'A Screen Time passcode they do not know', body: 'On an iPhone, use a Screen Time passcode that is different from the unlock code. If your child knows both, the controls do nothing.' },
        { title: 'A bedtime for the phone', body: 'On an iPhone, set a Screen Time Schedule for the night, which is Apple\'s new name for Downtime. On Android, set a bedtime in Family Link. Either way the phone locks at night on its own. Then choose where it charges overnight, outside the bedroom, grown ups\' phones included.' },
        { title: 'Three things agreed before the box is opened', body: 'What the phone is for, where it charges at night, and a promise said out loud: telling you about something bad online will never cost them the phone.' },
      ],
    },
    // The device pages (2 December 2026) carry the exact menus for the steps
    // above, read at Apple's and Google's own help pages.
    links: [
      { href: '/parental-controls/iphone', label: 'How to set up parental controls on an iPhone' },
      { href: '/parental-controls/android', label: 'How to set up parental controls on an Android phone' },
      { href: '/guides/when-should-my-child-get-a-phone', label: 'When should my child get their first phone?' },
      { href: '/guides/phone-in-bedroom-at-night', label: 'Should my child have their phone in their bedroom at night?' },
      { href: '/guides/christmas-screen-time-rules', label: 'Christmas Day screen time rules: a family agreement' },
      { href: '/agreement', label: 'The family agreement: one page everyone signs' },
    ],
  },
  {
    slug: 'new-tablet-or-console-for-christmas',
    question: 'Setting up your child\'s new tablet or console for Christmas',
    description: 'Set it up before it is wrapped, on a child account linked to you: the age level, a daily limit, chat and spending sorted before the first game.',
    ages: 'Ages 6 to 13',
    intro: 'Set it up before it is wrapped, on a child account linked to yours, with four things sorted: the age level, a daily play limit and bedtime, who they can talk to online, and whether it can spend money. Nintendo, Xbox, PlayStation and Amazon each have family settings, run from your own phone or account. The last thing is a conversation rather than a setting: how much Christmas money can go on the game, agreed before the first ask.',
    issueKey: 'in_game_spending',
    published: '2026-11-29',
    updated: '2026-12-02',
    apps: ['fortnite', 'roblox', 'minecraft', 'ea-sports-fc', 'call-of-duty'],
    why: {
      q: 'Why sort the spending before the first game?',
      a: 'Because the shop inside a game asks your child, never you, and none of the top grossing games with loot boxes sought parental consent. Christmas brings a new account and gift cards on the same morning, so a plan made before the first ask is the one that holds.',
    },
    steps: {
      q: 'What should I set up before Christmas Day?',
      items: [
        { title: 'A child account with their real birthday', body: 'Set the console up with a child account under your family, and give it your child\'s real date of birth. Many protections switch on by age, so an older age quietly turns them off.' },
        { title: 'Your family app, linked to the device', body: 'Nintendo Switch: the Parental Controls app, linked with a code. Xbox: add them to your Microsoft family group at account.microsoft.com/family. PlayStation 5: Family Management on your PlayStation account. Amazon Fire tablet: an Amazon Kids profile and the Parent Dashboard.' },
        { title: 'The age level, a daily limit and a bedtime', body: 'Set the content level to their age, then a daily play time and a bedtime. The console locks or signs out when time is up, so the device calls time rather than you. Inside Guided Childhood the timer holds the daily guide for their age, and a longer session you choose to give goes down as a treat, never a rule broken.' },
        { title: 'Chat off, or friends only', body: 'For younger children, turn online chat off, or keep it to friends only, and look at friend requests together. Online friends should be people they know in real life.' },
        { title: 'No card saved on the account', body: 'Ask for approval on every purchase, set a monthly spending limit where the console offers one, and do not save a card. A gift card bought together, for an amount you agreed first, does the rest.' },
        { title: 'The game rules agreed together', body: 'The tablet and gaming agreement covers it on one page: when screens go off, where devices sleep, asking before anything new, and spending in games.' },
      ],
    },
    // The device pages (2 December 2026) carry the exact menus for each
    // console and tablet, read at the makers' own help pages.
    links: [
      { href: '/parental-controls/nintendo-switch', label: 'How to set up parental controls on a Nintendo Switch' },
      { href: '/parental-controls/xbox', label: 'How to set up parental controls on an Xbox' },
      { href: '/parental-controls/playstation', label: 'How to set up parental controls on a PlayStation' },
      { href: '/parental-controls/ipad', label: 'How to set up parental controls on an iPad' },
      { href: '/guides/roblox-robux-spending', label: 'How do I stop my child spending money on Roblox?' },
      { href: '/guides/child-cannot-stop-gaming', label: 'How do I get my child off the console without a fight?' },
      { href: '/guides/christmas-screen-time-rules', label: 'Christmas Day screen time rules: a family agreement' },
      { href: '/agreement', label: 'The family agreement: one page everyone signs' },
    ],
  },
  {
    slug: 'christmas-screen-time-rules',
    question: 'Christmas Day screen time rules: a family agreement',
    description: 'Agree the Christmas rules together before the day: a longer screen day planned on purpose, the same night time lines, and a date it goes back to normal.',
    ages: 'Ages 4 to 13',
    intro: 'Agree a Christmas version of your usual rules together before the day, rather than making them up on Boxing Day: a longer screen day planned on purpose, the same night time lines, and a date when the holiday goes back to normal. The Christmas holidays run about two weeks, and the routine that holds a school day goes with them. A plan your child helped make is the one they keep when the new presents come out.',
    issueKey: 'holiday_creep',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['youtube', 'roblox', 'minecraft'],
    why: {
      q: 'Why do screen rules slip over Christmas?',
      a: 'Because the structure that holds a school day disappears for about two weeks, and the screen fills the gap by default. New presents arrive on the same morning, often with no rules made for them yet.',
    },
    steps: {
      q: 'What goes in a Christmas screen agreement?',
      items: [
        { title: 'Christmas Day can be different', body: 'Say it out loud: the day has more screen time, and that is a choice you made together. Inside Guided Childhood, a longer session you give on the timer goes down as a treat, never a rule broken.' },
        { title: 'The night time lines stay', body: 'When screens go off at night, and devices charging outside bedrooms, grown ups included. Sleep is the biggest thing screens take, so these two hold every day of the holiday.' },
        { title: 'A screen free Christmas dinner', body: 'A basket for phones during the meal, grown ups too, is one of the clauses the agreement offers. Christmas dinner is the meal most worth having everyone properly at the table.' },
        { title: 'New presents are set up together', body: 'A new phone, tablet or console gets its settings before it is played with, and new games and apps are agreed before they are downloaded.' },
        { title: 'Jobs still earn', body: 'Screen time still comes from jobs done. In Guided Childhood the daily guide lifts a little on its own over the Christmas holidays, and stars your child earned in term that the week had no room for are banked for the school holidays, so the extra time is time they earned.' },
        { title: 'A date it goes back to normal', body: 'Pick the day the holiday rules end, a few days before term starts, and write it in, so the first school morning is not the first argument.' },
      ],
    },
    links: [
      { href: '/agreement', label: 'The family agreement: one page everyone signs' },
      { href: '/guides/new-phone-for-christmas', label: 'New phone for Christmas: what to set up before they open it' },
      { href: '/guides/new-tablet-or-console-for-christmas', label: 'Setting up your child\'s new tablet or console for Christmas' },
      { href: '/guides/phones-at-the-dinner-table', label: 'How do we keep phones off the dinner table?' },
    ],
  },
  {
    slug: 'screen-time-arguments',
    apps: ['youtube', 'roblox', 'fortnite', 'minecraft'],
    question: 'How do I stop the screen time argument every night?',
    description: 'Why the five more minutes fight comes back every evening, and the change that ends it: agree the structure once, then let the timer be the referee.',
    ages: 'Ages 8 to 13',
    intro: 'If every evening ends in the same row about five more minutes, you are not doing it wrong and you are not on your own. Ofcom found a third of parents find it hard to control their child\'s screen time. The fight is usually not about the minutes at all.',
    issueKey: 'negotiation',
    published: '2026-11-02',
    updated: '2026-11-02',
  },
  {
    slug: 'when-should-my-child-get-a-phone',
    question: 'When should my child get their first phone?',
    description: 'Most UK children get a phone at ten or eleven. What to decide before the box is opened, so the phone lands on a plan rather than an argument.',
    ages: 'Ages 9 to 12',
    intro: 'In the UK, phone ownership jumps from 56 percent at ten to 83 percent at eleven, the same year as the move to secondary school. So when your child says everyone in the class has one, they are close to right. The question worth your time is what the phone arrives into.',
    issueKey: 'first_phone',
    published: '2026-11-02',
    updated: '2026-11-02',
    apps: ['whatsapp', 'snapchat', 'tiktok'],
  },
  {
    slug: 'roblox-robux-spending',
    question: 'How do I stop my child spending money on Roblox?',
    description: 'Robux, skins and loot boxes are built to ask your child, not you. A simple monthly plan that stops the surprise on your card statement.',
    ages: 'Ages 8 to 13',
    intro: 'Robux, V Bucks, skins and loot boxes are designed to ask your child, never you. Ofcom found 53 percent of 8 to 17 year old gamers spend money in games. The answer is not a lock, it is a plan your child agreed to before the first ask.',
    issueKey: 'in_game_spending',
    published: '2026-11-02',
    updated: '2026-11-02',
    apps: ['roblox', 'fortnite', 'brawl-stars', 'ea-sports-fc'],
  },
  // THE SECOND BATCH, 28 November 2026. Justin: double down on what search is
  // bringing in. Each stands on a DEVICE_ISSUES entry that already has its
  // scripts in the scripts table, so every page has a proof path (THE-STORY.md
  // section 9; seo-gum: never a page for a query with no proof path). Intros
  // carry no figures: a number only enters public copy once someone has
  // opened the paper (lib/content/device-issues.ts).
  {
    slug: 'phone-in-bedroom-at-night',
    question: 'Should my child have their phone in their bedroom at night?',
    description: 'Why the phone in the bedroom keeps them up, and the change that works without a fight: the phone gets its own bed, outside theirs, from the first night.',
    ages: 'Ages 11 to 15',
    intro: 'If you have ever seen the glow under the door at one in the morning, you already know the question. The answer most families land on has less to do with rules than with where the phone sleeps.',
    issueKey: 'night_phone',
    plain: { mechanism: 'Mostly it is not the light from the screen. Sleep gets pushed later and cut shorter: a conversation that carried on without them, and a device within reach of the pillow.' },
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['tiktok', 'snapchat', 'youtube'],
  },
  {
    slug: 'child-cannot-stop-gaming',
    question: 'How do I get my child off the console without a fight?',
    description: 'Why calling time in the middle of a match always ends in a row, and how to stop at the real finishing line: the end of the game, agreed before it starts.',
    ages: 'Ages 8 to 13',
    intro: 'You say time is up, they say one more minute, and the shouting starts. Most of the time they are not defying you, and there is a calmer way to end the evening than the clock.',
    issueKey: 'gaming_stop',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['fortnite', 'roblox', 'call-of-duty', 'ea-sports-fc'],
  },
  {
    slug: 'meltdown-when-screen-time-ends',
    question: 'Why does my child melt down when screen time ends?',
    description: 'Children learn to stay on a task long before they learn to leave one. Hand the ending to the episode or the timer, so you stop being the bad guy.',
    ages: 'Ages 4 to 10',
    intro: 'The tears when the tablet goes off are not a sign you have got it all wrong. They are very common at this age, and the fix is smaller than it feels.',
    issueKey: 'transition_off',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['youtube-kids', 'youtube', 'roblox'],
  },
  {
    slug: 'angry-after-screen-time',
    question: 'Why is my child so angry after screen time?',
    description: 'Grumpy and rude for an hour after the tablet? What the research on screens and calming suggests, and how shorter, predictable sessions change the evening.',
    ages: 'Ages 4 to 13',
    intro: 'The screen goes off and the hour that follows is the hardest of the day. You are not imagining the pattern, and being stricter or softer rarely shifts it. What shifts it is noticing what the screen has been doing for your child, and what it has been standing in for.',
    issueKey: 'post_screen_crash',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['fortnite', 'roblox', 'youtube'],
  },
  {
    slug: 'stop-autoplay-video-after-video',
    question: 'How do I stop my child watching video after video?',
    description: 'One more video is never one, because the app is built that way. Turn autoplay off, agree a real end, and let the device stop it rather than you.',
    ages: 'Ages 4 to 10',
    intro: 'One more becomes five more, and then the argument. That is not a lack of willpower in your child, and the fix sits in the settings as much as in the rules.',
    issueKey: 'autoplay',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['youtube', 'youtube-kids', 'netflix'],
  },
  {
    slug: 'what-age-social-media',
    question: 'What age should my child have social media?',
    description: 'The ask comes years before the age the apps set. Instead of a flat no: what each app does at this age, and the plan you both work towards.',
    ages: 'Ages 9 to 13',
    intro: 'Most big apps set their own minimum age at 13, and the asking often starts at nine or ten, because a friend already has it. A flat no tends to teach a child to set the account up without you. A plan keeps it in the open.',
    issueKey: 'social_media_request',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['tiktok', 'instagram', 'snapchat', 'bereal'],
  },
  {
    slug: 'class-whatsapp-group',
    question: 'Should my child be in the class WhatsApp group?',
    description: 'The class group chat arrives with the first phone, often in Year 6. What to teach before your child joins, so a nasty message at 11pm comes to you.',
    ages: 'Ages 9 to 12',
    intro: 'The class group usually arrives with the first phone, often before anyone has talked about how a group chat works. Those skills can be taught before the group exists.',
    issueKey: 'class_group_chat',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['whatsapp', 'snapchat'],
  },
  {
    slug: 'group-chat-turned-nasty',
    question: 'What do I do when my child is left out of a group chat?',
    description: 'Being taken out of the group on purpose, pile ons, screenshots going round. What helps in the first hour, and how to keep your child telling you.',
    ages: 'Ages 11 to 15',
    intro: 'Being removed from a group on purpose hurts, and it happens where no adult can see. How you react in the first minute decides whether you hear about the next one. Calm, curious and unshocked keeps the door open.',
    issueKey: 'group_chat_nasty',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['whatsapp', 'snapchat', 'discord'],
  },
  {
    slug: 'stranger-messaged-my-child',
    question: 'What do I do if a stranger messages my child?',
    description: 'Contact arrives inside games and message apps. The steps to do together, report and block, and the promise that makes a child tell you straight away.',
    ages: 'Ages 10 to 16',
    intro: 'A message from someone your child does not know is one of the moments parents fear most. The settings matter, and so does one thing that is easy to miss: a child who is afraid of losing their phone tells nobody.',
    issueKey: 'strangers',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['roblox', 'discord', 'snapchat', 'among-us'],
  },
  {
    slug: 'child-saw-something-upsetting-online',
    question: 'What do I do if my child has seen something upsetting online?',
    description: 'It often arrives through a friend\'s phone or a feed that got dark without a choice. What to say first, so the next frightening thing is shown to you.',
    ages: 'Ages 10 to 15',
    intro: 'Most children do not go looking for the thing that frightened them. It arrives through a friend\'s phone, or a feed that took a turn, often years before anyone planned to talk about it. What you say in the first minute matters more than any setting.',
    issueKey: 'content_shock',
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['tiktok', 'youtube', 'instagram'],
  },
  {
    slug: 'phone-and-homework',
    apps: ['tiktok', 'snapchat', 'whatsapp', 'youtube'],
    question: 'How do I stop the phone taking over homework?',
    description: 'Forty minutes of homework becomes three hours of switching. The phone in another room, a protected school hours window, and a way to help without policing.',
    ages: 'Ages 9 to 15',
    intro: 'If homework stretches across the whole evening, the phone on the desk is usually why. Every buzz is a switch, and each switch costs more than the seconds it takes. The fix is where the phone is, not how strong your child is.',
    issueKey: 'homework_displacement',
    plain: { mechanism: 'The claim that phones push out homework is made more often than it is measured, but a phone in the room during homework turns forty minutes into three hours of switching.' },
    published: '2026-11-28',
    updated: '2026-11-28',
  },
  {
    slug: 'phones-at-the-dinner-table',
    apps: ['whatsapp', 'tiktok', 'youtube'],
    question: 'How do we keep phones off the dinner table?',
    description: 'Mealtimes are the one time most families are in the same room. A protected mealtime that is the same for everyone, grown ups included, agreed together.',
    ages: 'Ages 4 to 15',
    intro: 'Dinner is often the only time in the day when the whole family is in one room. A phone at the table takes away the easy talk that happens there. The rule works best when it is the same for every person sitting down, you included.',
    issueKey: 'mealtime_phones',
    published: '2026-11-28',
    updated: '2026-11-28',
  },
  {
    slug: 'child-got-round-parental-controls',
    apps: ['youtube', 'tiktok', 'roblox', 'snapchat'],
    question: 'My child got round the parental controls. What now?',
    description: 'Controls without agreement invite workarounds. Move to oversight your child can see and helped set, with repair rather than punishment when it slips.',
    ages: 'Ages 9 to 15',
    intro: 'Move from controls set over them to oversight they can see and helped set, and meet the slip with repair rather than punishment. Finding out can feel like a betrayal, but it is very common, and it tells you something useful: the controls were a wall to climb rather than a rule they agreed to.',
    issueKey: 'controls_bypassed',
    published: '2026-11-28',
    updated: '2026-12-14',
  },
  {
    slug: 'child-sneaking-phone',
    apps: ['snapchat', 'whatsapp', 'tiktok', 'instagram'],
    question: 'What do I do if my child is sneaking their phone?',
    description: 'A second device, a hidden account, a lie that got bigger. Why secrecy grows under hidden checking, and what makes telling you worth more than hiding.',
    ages: 'Ages 11 to 15',
    intro: 'Catching your child with a phone they were not meant to have is a gut punch. The lie is usually less about character than about who gets to decide, and the way you respond to this one decides whether there is a next one you never hear about.',
    issueKey: 'sneaking',
    plain: { mechanism: 'The lie is usually about who gets to decide, not about character. Checking that is hidden or out of proportion predicts more secrecy, and the thing these same children most want adults to know is "I want them to trust me".' },
    published: '2026-11-28',
    updated: '2026-11-28',
  },
  {
    slug: 'teenager-screen-time-battle',
    question: 'How do I stop fighting with my teenager about screens?',
    description: 'At thirteen, a rule handed down reads as an intrusion. How to move from your rules to shared ones, with restrictions coming off as trust steps up.',
    ages: 'Ages 13 to 16',
    intro: 'By thirteen most children see their phone as their own business, so a rule handed down gets resisted, then hidden. The fight is not proof that rules have failed. It is a sign the rules need to start being shared.',
    issueKey: 'constant_battle',
    plain: { mechanism: 'Teenagers see their own phone use as their own business, so a rule handed down reads as an intrusion, and it gets resisted, then hidden.', prevent: 'Rules that move from yours, to shared, to theirs, a step at a time from eight, so at thirteen the handover is already half done.' },
    published: '2026-11-28',
    updated: '2026-11-28',
    apps: ['tiktok', 'instagram', 'snapchat'],
  },
  {
    slug: 'child-talks-to-ai-chatbot-like-a-friend',
    question: 'What if my child talks to an AI chatbot like a friend?',
    description: 'A voice that is always patient and never critical is easy to lean on. What to ask first, and why more real contact comes before asking them to stop.',
    ages: 'Ages 11 to 16',
    intro: 'Start with what they use it for and who else is in their week, then build more real contact before you ask them to stop. Treat it as a stage topic rather than a crisis. An AI chatbot is always available, always patient and never critical, so it is easy to see why a child might lean on one.',
    issueKey: 'ai_friend',
    published: '2026-11-28',
    updated: '2026-12-14',
    apps: ['character-ai', 'chatgpt', 'snapchat'],
  },
  // THE PARENT WHO SHOUTED, 8 December 2026. Justin asked for this page after
  // his own evening (plans/2026-12-08-shouting-guilt-film-plan.md). It is not a
  // device problem, so it carries its own row. What stands behind each line:
  //   the words: script 3012 "After you lost your temper" (migration 158) and
  //     DiGi's knowledge entry "Parental guilt about shouting" (seed 009).
  //   repair: Becky Kennedy's TED talk, read at the transcript. It is her
  //     clinical view, and the page says so. Nothing here claims an apology
  //     changes how a child turns out, because no study we found shows it.
  //   the pattern: Wang and Kenny 2014 (PMC3875601), 976 families, repeated
  //     harsh verbal discipline over a year with 13 and 14 year olds. It says
  //     nothing about one shout, and the page says that too.
  //   the parents: Mumsnet threads 5534794, 2914186 and 5525522, read whole.
  //   No percentage of parents who shout appears: there is no UK figure.
  {
    slug: 'i-shouted-at-my-child',
    question: 'I shouted at my child and feel guilty. What now?',
    description: 'Go back, say sorry without the word but, and tell them it was not their fault. The words to use, why the guilt lingers, and when shouting needs more.',
    ages: 'Ages 3 to 13',
    intro: 'Go back to it, today if you can. Say you shouted, say that was not okay, and tell them the shouting was yours and never their fault. Going back like this is called repair, and it is the part you can still do something about. The guilt is common too: parents on Mumsnet describe feeling awful for days, long after the child has moved on. It is more use spent on one short sentence to your child than on another bad night for you.',
    issueKey: 'shouted_guilt',
    published: '2026-12-08',
    updated: '2026-12-08',
    ownIssue: {
      key: 'shouted_guilt', bands: ['4-7', '8-10', '11-13'],
      name: 'I shouted and I feel awful',
      words: 'VERBATIM, Mumsnet thread 5534794: "I feel absolutely awful".',
      mechanism: 'The shout usually comes at the end of a pile up, when the parent has run out of capacity in the same way the child has, and the guilt then outlasts the child\'s upset.',
      response: 'Wait until you are both calm, then keep it short. Name what happened, own it, and leave out the word but, because "I am sorry I shouted, but you would not listen" hands the blame straight back. If what they did still needs dealing with, do that later and separately, so the apology and the rule both stay true.',
      prevent: 'With a child under five, make it one line and a cuddle: I shouted, I am sorry, it was not your fault. Sooner is better and shorter is better, and it does not need a big talk afterwards.',
      source: { name: 'Becky Kennedy, The single most important parenting strategy, TED 2023 (her clinical view)', url: 'https://www.ted.com/talks/becky_kennedy_the_single_most_important_parenting_strategy/transcript', kind: 'journalism' },
      proof: { scripts: ['After you lost your temper', 'Hitting when they are angry'], category: 'family-rules', mechanic: ['check_in'], href: '/dashboard/scripts?cat=family-rules' },
      keywords: ['shouted', 'lost my temper', 'yelled', 'feel guilty'],
    },
    why: {
      q: 'Why do I feel guilty for so long after shouting?',
      a: 'Because the shout usually comes at the end of a pile up: a short night, a work deadline, bedtime running late, children fighting. You had run out, the same as your child had. Afterwards the child often moves on within the hour while the parent replays it for days. One bad evening in a home that is otherwise warm is something parents own up to on every forum. What is worth acting on is a pattern. A study of 976 families (Wang and Kenny, 2014) found that harsh words repeated across a year, which there meant shouting together with swearing and insults, went with more behaviour problems and lower mood in 13 and 14 year olds. That is a different thing from one evening, and no study we have found tests a single shout either way. If shouting has become most days, notice when it happens. For many families it is the same hour every time, often the moment a screen goes off or bedtime starts, and that hour can be planned for. If it feels beyond that, your GP or health visitor is a good first call.',
    },
    steps: {
      q: 'How do I apologise to my child after shouting?',
      items: [
        { title: 'Steady yourself first', body: 'You cannot repair while you are still angry, or still sunk in guilt. Dr Becky Kennedy, a clinical psychologist, suggests telling yourself you are a good parent who was having a hard time. She is clear that this does not let you off the hook. It gets you steady enough to go back.' },
        { title: 'Go back and name it', body: 'Find a calm moment, get down to their level and say what happened in plain words: I shouted at you last night.' },
        { title: 'Own it, with no but', body: 'I shouted and that was not okay. Stop there. The word but deletes the apology and hands the blame back to them.' },
        { title: 'Say it was not their fault', body: 'The sharpest worry parents describe is that their child now thinks they caused it, or is scared of them. So say it out loud: the shouting was mine, it was not your fault.' },
        { title: 'Keep the rule, separately', body: 'If they hit their sister, or would not turn the tablet off, that still matters. Deal with it later, once the apology has landed: I am sorry I shouted, and I still need toys kept away from faces. Both things stay true.' },
        { title: 'Let them take it how they take it', body: 'If they say it is fine, do not press for a bigger conversation. The apology is theirs to receive however they want. Dr Kennedy\'s view is that it is never too late, so a repair a few days on still counts.' },
      ],
    },
    links: [
      { href: '/guides/meltdown-when-screen-time-ends', label: 'Why does my child melt down when screen time ends?' },
      { href: '/guides/screen-time-arguments', label: 'How do I stop the screen time argument every night?' },
    ],
  },
]

export type GuideWithIssue = Guide & { issue: DeviceIssue }

/** A guide joined to its issue. Throws on a missing key, so a typo fails the build. */
export function withIssue(guide: Guide): GuideWithIssue {
  const issue = guide.ownIssue ?? DEVICE_ISSUES.find(i => i.key === guide.issueKey)
  if (!issue) throw new Error(`Guide ${guide.slug} names issue ${guide.issueKey}, which is not in DEVICE_ISSUES`)
  return { ...guide, issue }
}

export function guideBySlug(slug: string): GuideWithIssue | null {
  const guide = GUIDES.find(g => g.slug === slug)
  return guide ? withIssue(guide) : null
}

/**
 * The guides most worth reading next: the ones whose issue peaks in the same
 * age bands, closest first, then the rest in list order. With eighteen guides
 * the old "every other guide" list had become a wall.
 */
export function relatedGuides(guide: GuideWithIssue, limit: number): Guide[] {
  const bands = new Set(guide.issue.bands)
  return GUIDES.filter(g => g.slug !== guide.slug)
    .map((g, i) => ({ g, i, shared: withIssue(g).issue.bands.filter(b => bands.has(b)).length }))
    .sort((x, y) => y.shared - x.shared || x.i - y.i)
    .slice(0, limit)
    .map(x => x.g)
}

/** The stage check hook, word for word as THE-STORY.md section 9 has it. */
export const STAGE_CHECK_HOOK = 'What stage is your child? Three questions, no sign up.'
