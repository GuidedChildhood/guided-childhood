import { AGE_16_LINE, fullBanActive } from '@gc/shared/social-media-law'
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
  /**
   * THE FULL ANSWER (Justin, 14 December 2026: "yes" to rewriting the short
   * guides). The search audit found 19 guides carried about 136 words of
   * their own under headings that were the same on every page, with the words
   * a parent came for locked. A rewritten guide sets the fields below: its
   * headings name the topic, it says what changes by age and what makes it
   * worse, and it shows one script in full. A guide without them renders as
   * it always has, so the rewrite can go five guides at a time.
   */
  /** The heading over what works, in place of "What works". */
  worksHeading?: string
  /** The heading over the younger child section, in place of "If your child is younger". */
  youngerHeading?: string
  /** What changes by age. Every line is guidance, never a yes or a no. */
  byAge?: { q: string; items: { age: string; body: string }[] }
  /** What makes it worse, each with the reason. */
  avoid?: { q: string; items: { title: string; body: string }[] }
  /**
   * The one script shown in full: its id in public.scripts and the heading
   * over it. The words are read from the database when the page is built
   * (scripts never live in the app's code), and they are the same words the
   * script's public page at /say/<id> already shows.
   */
  script?: { id: string; heading: string }
  /** Sources beyond the issue's own, for a claim the issue does not carry. */
  sources?: { name: string; url: string }[]
  /**
   * The free printables that belong with this guide, by their slug in
   * content/printables/free-tasters.json (search review, 21 December 2026).
   * The 34 printable pages were linked from /free and nowhere else, so a
   * parent reading about the bedroom phone never met the sign for the kitchen
   * shelf, and a crawler had one path to each. Only a printable that does the
   * thing the guide describes goes here; one on hold is never shown.
   */
  printables?: string[]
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
    description: 'From 26 May 2027 the big platforms will have to keep under 16s off, once Parliament approves. What is in scope, and what to do with your child until then.',
    ages: 'Ages 4 to 16',
    intro: 'The government has said that from 26 May 2027 the minimum age for social media rises to 16, under regulations laid in Parliament on 8 December 2026, which both Houses still have to approve. The duty falls on the platforms, which will have to check ages, and nothing in the rules falls on you or your child. What the rules settle is when. Getting a child ready for the day the feed switches on is still left to families, and that is the part you can start on now.',
    issueKey: 'ban_2027',
    printables: ['road-to-16-board-game', 'passport'],
    // Headings that name the topic (search review, 21 December 2026): these
    // four still read "What works" and "If your child is younger".
    worksHeading: 'What to do with the years before 16',
    youngerHeading: 'How do I get ready for the ban with a younger child?',
    published: '2026-12-08',
    updated: '2026-12-21',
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
      a: 'From 26 May 2027, once Parliament approves the rules, services where people see content from other users will have to use highly effective age checks to keep under 16s off if they have an infinite feed, or features built to keep you engaged, such as likes, stories or recommendations, alongside the ability to interact with other people. The government expects that to include YouTube, X, Facebook, Instagram, Snapchat, TikTok, Reddit, Threads, Twitch, Discord and Pinterest. Ofcom, the regulator, publishes the list of large services by 7 May 2027, so treat that list as expected until then. Services whose main job is messaging or video calls, online games, audio streaming, education or health sit outside it; the government names Duolingo, Strava, Spotify and Lego Play as examples that carry on. Platforms that break the rules face fines of up to £18 million or 10 percent of their worldwide revenue. No later than May 2027 the government also plans further rules: limits on children talking to strangers and livestreaming, and for 16 and 17 year olds, overnight curfews and autoplay switched off by default. That last part matters. The government itself does not treat 16 as the point where a young person is simply ready.',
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
    question: 'How do I get my child ready for their first phone?',
    description: 'Get them ready before the box is opened: three things agreed together, the phone set up as a child\'s phone, and a small start that opens up as trust grows.',
    ages: 'Ages 9 to 13',
    intro: 'Get your child ready for their first phone before the box is opened. Agree three things together: what the phone is for, where it charges at night, and a promise from you that telling you about something bad online will never cost them the phone. Set it up as a child\'s phone, linked to yours, with only the essentials on the first day, and open it up a step at a time as trust grows. Ofcom found phone ownership goes from 56 percent at ten to 83 percent at eleven, so for many families this Christmas is the moment. The free stage check tells you where your child is now.',
    issueKey: 'first_phone',
    printables: ['phone-treasure-hunt', 'first-phone-kit'],
    published: '2026-11-29',
    updated: '2026-12-15',
    apps: ['whatsapp', 'snapchat', 'tiktok', 'youtube'],
    // The full answer, 15 December 2026, for the AI visibility gap on "How do
    // I get my child ready for their first phone?" (content/seo/ai-visibility/
    // 2026-12-15-engines.md, prompt r4). Same shape as the five in
    // plans/2026-12-14-guides-full-answer-plan.md. The Ofcom figure is the
    // issue's own source (OFCOM_2026), read as phone ownership, not smartphones.
    worksHeading: 'What gets a child ready for a first phone',
    plain: { response: 'Readiness comes before the phone, and most of it is a conversation. Sit down with your child before Christmas and agree three things. What the phone is for to begin with: calls home, messages to family and a few friends, the journey to school. Where it charges at night, which is outside the bedroom. And a promise from you, said out loud: if they ever show you something bad on it, the phone stays theirs. Then set the phone up so it starts small, with your approval on every download, and agree what gets added next and what you want to see first. A child who knows how the phone will grow has less reason to push, and less reason to hide.', prevent: 'Let them practise on a family device in a shared room first: a message to a grandparent, a search with you nearby, switching off when the time is up. A child who has done those small things already has the habits when their own phone arrives, and the three things you agree have something to build on.' },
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
        { title: 'A bedtime for the phone', body: 'On an iPhone, set a Screen Time Schedule for the night, which is Apple\'s new name for Downtime. On Android, turn on Downtime in Family Link. Either way the phone locks at night on its own. Then choose where it charges overnight, outside the bedroom, grown ups\' phones included.' },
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
    byAge: {
      q: 'How does getting ready for a first phone change between 9 and 13?',
      items: [
        { age: 'Ages 9 to 10', body: 'Just over half of ten year olds have a phone. A first phone at this age is usually about getting home or calling you. A phone that calls and texts covers that, and messaging can be practised on a family device first. If they already have a smartphone, start from the one they have.' },
        { age: 'Ages 11 to 12', body: 'The year of secondary school, a longer journey and the class group chat. Start with the essentials and name what comes next, so the group chat is a step they reach with you rather than the first thing on the phone. Keep the night rule fixed.' },
        { age: 'Age 13', body: 'Thirteen is the age most big apps set for an account, which is the app\'s rule rather than a sign your child is ready. Give them more say over what gets added and keep a weekly check in. Social media stays its own decision, made when the readiness is there.' },
      ],
    },
    avoid: {
      q: 'What makes a first phone go badly?',
      items: [
        { title: 'Opening it before it is set up', body: 'Settings added after Christmas morning feel like things being taken away from a present. Done the night before, with the box closed, they are simply how the phone works.' },
        { title: 'Everything on the first day', body: 'A phone with every app from day one leaves nowhere to go but backwards. Starting small means every change from here is something your child earned.' },
        { title: 'Making the phone the punishment', body: 'If the phone is what gets taken for an untidy room or a bad mark, your child learns to keep quiet about what happens on it, which is the opposite of what keeps them safe.' },
      ],
    },
    youngerHeading: 'How do I get a younger child ready for a phone?',
    script: { id: '7c9229cc-875c-46a1-b3cf-596828ae85fb', heading: 'What do I say before the box is opened?' },
  },
  {
    slug: 'new-tablet-or-console-for-christmas',
    question: 'Setting up your child\'s new tablet or console for Christmas',
    description: 'Set it up before it is wrapped, on a child account linked to you: the age level, a daily limit, chat and spending sorted before the first game.',
    ages: 'Ages 6 to 13',
    intro: 'Set it up before it is wrapped, on a child account linked to yours, with four things sorted: the age level, a daily play limit and bedtime, who they can talk to online, and whether it can spend money. Nintendo, Xbox, PlayStation and Amazon each have family settings, run from your own phone or account. The last thing is a conversation rather than a setting: how much Christmas money can go on the game, agreed before the first ask.',
    issueKey: 'in_game_spending',
    printables: ['family-tech-rules', 'screens-at-grannys'],
    // Headings that name the topic (search review, 21 December 2026): these
    // four still read "What works" and "If your child is younger".
    worksHeading: 'What keeps spending calm on a new tablet or console',
    youngerHeading: 'When do I first talk to my child about spending in games?',
    published: '2026-11-29',
    updated: '2026-12-21',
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
    printables: ['holiday-screen-deal', 'christmas-countdown'],
    // Headings that name the topic (search review, 21 December 2026): these
    // four still read "What works" and "If your child is younger".
    worksHeading: 'What holds screen time together over Christmas',
    youngerHeading: 'What do Christmas screen rules look like for a younger child?',
    published: '2026-11-28',
    updated: '2026-12-21',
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
    intro: 'If every evening ends in the same row about five more minutes, you are not on your own. Ofcom found that 32 percent of parents find it hard to control their child\'s screen time. The short answer is to agree the amount once, at a calm time, and let a timer call the end. What you are really arguing about each night is who decides, and at the moment that gets decided fresh every evening.',
    issueKey: 'negotiation',
    printables: ['earn-your-screen-time', 'screen-time-tokens'],
    published: '2026-11-02',
    updated: '2026-12-14',
    // The full answer, 14 December 2026 (plans/2026-12-14-guides-full-answer-plan.md).
    worksHeading: 'What stops the five more minutes argument',
    plain: { response: 'Agree the structure once, with your child in the room, on a day when nobody is cross. It has three parts. Some time that is theirs every day without asking. Extra time they can earn, through jobs or homework done. And times when screens are off for everyone, such as meals and the hour before bed, that nothing can buy. Write it down where you can both see it. After that a timer ends the session, and you are out of the doorway.', prevent: 'Start at five or six, when the amounts are small and the stakes are a cartoon. Some time that is theirs, some they earn, and times when screens are off for everyone. By the time a console or a phone arrives the rules already exist, and nothing has to be renegotiated the week it comes out of the box.' },
    steps: {
      q: 'What can I try tonight to stop the screen time argument?',
      items: [
        { title: 'Pick a calm moment, away from a screen', body: 'Have the conversation at the weekend or over tea. In the last five minutes of a game, neither of you can think straight.' },
        { title: 'Ask them what they think is fair', body: 'Start with their number, then say yours. A rule they helped set is harder for them to argue with at half past seven.' },
        { title: 'Set a timer they can see', body: 'A kitchen timer or the one on the device, started by them. When it goes, the timer has ended the session and you are only the person who noticed.' },
        { title: 'Agree the ending before the start', body: 'Before the screen goes on, settle what happens when the timer goes: stop there, or finish the level. A game with no pause needs the second, and saying so up front saves the row at the end.' },
        { title: 'Hold it once, without a speech', body: 'The first night they will test it. Say it once, calmly, and do what you agreed. A lecture reopens the negotiation you have just closed.' },
      ],
    },
    byAge: {
      q: 'How do screen time limits change between 8 and 13?',
      items: [
        { age: 'Ages 8 to 10', body: 'You set the amounts and they choose how to spend them. Keep it simple enough to fit on one sheet on the fridge, and let them start the timer themselves.' },
        { age: 'Ages 11 to 13', body: 'This is usually when the first phone arrives, and the agreement needs to exist before it does. Give them more say over when they use their time, keep the screen free times fixed, and look at it again each term.' },
        { age: 'Age 13 and over', body: 'Move towards them managing it, with a weekly check in from you. The aim by 16 is a child who can stop without being told, and that takes practice while you are still nearby.' },
      ],
    },
    avoid: {
      q: 'What makes the screen time argument worse?',
      items: [
        { title: 'Changing the amount when you are tired', body: 'If five more minutes works on a Tuesday, it will be asked for every night after. Your child is being sensible. It is why the amount has to live on paper.' },
        { title: 'Taking the screen away for everything', body: 'When the screen is the penalty for an untidy room, a bad mark and answering back, it becomes the most valuable thing in the house. Keep screen rules about screens.' },
        { title: 'Being the timer yourself', body: 'Calling out the minutes from the kitchen makes you the thing that ended the fun. A clock can do that job without the feelings.' },
      ],
    },
    why: { q: 'Why does the screen time argument come back every night?', a: 'Because a rule that can be argued with will be. If the limit moves when someone asks nicely, or loudly, then asking is worth a try every evening, and your child has learned that from results. Add a game with no natural place to stop, and you are being asked to referee at the end of your own long day. Nobody wins that nightly. An agreed structure takes away the thing being argued over. There is still a grumble when the timer goes. A grumble at a clock is a much smaller thing than a row with you.' },
    youngerHeading: 'How do I get ahead of this with a younger child?',
    script: { id: 'd0304dbe-df42-47d2-8feb-e42cc8159643', heading: 'What do I say when they ask for five more minutes again?' },
  },
  {
    slug: 'when-should-my-child-get-a-phone',
    question: 'When should my child get their first phone?',
    description: 'Most UK children get a phone at ten or eleven. What to decide before the box is opened, so the phone lands on a plan rather than an argument.',
    ages: 'Ages 9 to 12',
    intro: 'There is no right age, and most UK families decide in Year 6. Ofcom found that 56 percent of ten year olds have their own phone, rising to 83 percent of eleven year olds, the year children move to secondary school. So when your child says everyone in the class has one, they are close to right. In December 2026 the government said it will consult on guidance advising that primary age children should not have smartphones. That is advice, still to be written, and nothing in it falls on you. The question that will matter more a year from now is what the phone arrives into.',
    issueKey: 'first_phone',
    printables: ['first-phone-kit', 'family-phone-agreement'],
    published: '2026-11-02',
    updated: '2026-12-23',
    apps: ['whatsapp', 'snapchat', 'tiktok'],
    // The full answer, 14 December 2026 (plans/2026-12-14-guides-full-answer-plan.md).
    worksHeading: 'What to decide before the first phone',
    plain: { response: 'Settle three things before the box is opened, and settle them with your child. What the phone is for to begin with: the journey to school, calls home, messages to a few friends. Where it sleeps at night, which is outside the bedroom. And a promise from you, said out loud: if they ever show you something bad on it, the phone stays theirs. A child who fears losing the phone will hide the very thing you most need to see.', prevent: 'Let them practise on a family device in a shared room: sending a message to a grandparent, looking something up, switching it off when the time is up. A child who has done those small things with you nearby arrives at the first phone with habits, and the plan you write in Year 5 has something to build on.' },
    steps: {
      q: 'What should I do before buying a first phone?',
      items: [
        { title: 'Write the plan a year early', body: 'Year 5 is the time, while it is still a plan and nobody is asking daily. Put it on one sheet and both sign it.' },
        { title: 'Decide which phone does the job', body: 'A basic phone covers the journey and the calls. A smartphone for secondary school can be set up to start the same way, with downloads needing your approval and the screen time settings on from the first day.' },
        { title: 'Set it up before they see it', body: 'Do the settings the night before, with the box closed. Changing them later, with your child watching, feels like something being taken away.' },
        { title: 'Agree what gets added, and when', body: 'Start with calls, texts and maps. Name what comes next and what you want to see first, so each new app is a step they reached and you are not deciding from scratch every time they ask.' },
        { title: 'Say the promise', body: 'Telling you about something bad never costs them the phone. Say it before the first day, and say it again.' },
      ],
    },
    byAge: {
      q: 'What is a child ready for at 9, 10, 11 and 12?',
      items: [
        { age: 'Age 9', body: 'The asking starts. Borrowed time on a family device, with you nearby, lets them practise messaging without owning anything. It is the year to start writing the plan.' },
        { age: 'Ages 10 to 11', body: 'When most phones arrive. At ten, a phone that calls and texts gives them the journey and the calls home while the apps wait. For secondary school, a smartphone works if it starts with limits.' },
        { age: 'Age 12', body: 'Most of the class has a phone and the group chat is where plans get made. Add things one at a time, and keep the night rule fixed.' },
      ],
    },
    avoid: {
      q: 'What makes a first phone go wrong?',
      items: [
        { title: 'Handing it over as a surprise', body: 'A phone unwrapped on a birthday arrives with no rules, and every rule after that is a thing you took away. Agree first, then give.' },
        { title: 'Using it as the threat', body: 'If the phone is what gets confiscated for everything, your child learns to keep quiet about what happens on it.' },
        { title: 'Waiting on your own', body: 'Holding out is a fair choice, and it goes better with company. If you plan to wait, find two or three other parents in the class doing the same, so your child is one of a group.' },
      ],
    },
    why: { q: 'Why does the phone question arrive in Year 6?', a: 'Because in that year the line your child uses is close to true. Phone ownership goes from just over half of children at ten to more than four in five at eleven. The same year brings a new school, a longer journey, a new set of friends and plans made in a group chat. So the phone gets tied to belonging as well as safety, and saying no starts to feel like keeping them out of something. The date matters less than what is agreed before it. Rules that exist before the first day are far easier to keep than rules added after.' },
    youngerHeading: 'What can I do years before the first phone?',
    script: { id: '7c9229cc-875c-46a1-b3cf-596828ae85fb', heading: 'What do I say when the phone question starts?' },
  },
  {
    slug: 'roblox-robux-spending',
    question: 'How do I stop my child spending money on Roblox?',
    description: 'Robux, skins and loot boxes are built to ask your child, not you. A simple monthly plan that stops the surprise on your card statement.',
    ages: 'Ages 8 to 13',
    intro: 'The short answer is one fixed amount a month, agreed before the next ask, with your card taken off the account. Robux, skins and loot boxes are built to ask your child, and you only hear about it afterwards. Ofcom found in 2025 that 53 percent of UK 8 to 17 year olds who had played a game in the last month had spent money in one. A plan your child helped set holds better than a lock they are trying to get round.',
    issueKey: 'in_game_spending',
    printables: ['star-swap-shop'],
    published: '2026-11-02',
    updated: '2026-12-15',
    apps: ['roblox', 'fortnite', 'brawl-stars', 'ea-sports-fc'],
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 2).
    worksHeading: 'What stops the surprise Robux spending',
    plain: { response: 'Decide one amount for the month and say it out loud before anyone asks for anything. Buy it as a gift card, together, so your child sees real money turn into game money. Then close the other doors: take your card off the account and the store, and ask for a password on every purchase. When the card is spent, the answer until next month is already known. You are no longer deciding in the doorway with a child who needs it right now.', prevent: 'Have the gift card conversation at seven or eight, before any money has moved. Explain that game money is real money, show them what a card costs, and agree the monthly amount while it is still only an idea. The first spend is then a plan they already know.' },
    steps: {
      q: 'What can I do today about Robux spending?',
      items: [
        { title: 'Take your card off the account', body: 'Check the game account and the phone, tablet or console store it runs through. A saved card is how a few pounds turns into a statement you did not expect.' },
        { title: 'Ask for a password on every purchase', body: 'Each store has a setting for this. Set it so that nothing is bought without the password, and keep the password to yourself.' },
        { title: 'Set the monthly limit inside Roblox', body: 'Roblox has a monthly spending limit for under 13s, and spending alerts, in its parental controls. Set the limit to the amount you agreed. It does not cover gift cards or money spent through a console store, so the password on the store still matters.' },
        { title: 'Buy the gift card together', body: 'Let them hand over the money, or watch you do it. A card bought in a shop feels like spending in a way a tap on a screen never does.' },
        { title: 'Name loot boxes for what they are', body: 'A loot box is a paid lucky dip. Say so plainly, and agree whether any of the monthly amount can go on one.' },
      ],
    },
    byAge: {
      q: 'How does game spending change between 8 and 13?',
      items: [
        { age: 'Ages 8 to 9', body: 'This is usually when the first ask arrives. Keep the amount small and the card physical, and sit with them for the first few purchases so they see what the money bought.' },
        { age: 'Ages 10 to 11', body: 'Friends start comparing skins, and the pull moves from wanting to belonging. Keep the monthly amount, and let them earn or save towards something bigger if they want it.' },
        { age: 'Ages 12 to 13', body: 'Pocket money and game money can become one budget that they run. Look at it together once a month. A wasted fiver now is a cheap lesson compared with the same one at sixteen.' },
      ],
    },
    avoid: {
      q: 'What makes the Robux arguments worse?',
      items: [
        { title: 'Deciding each ask as it comes', body: 'If the answer changes with your mood, asking again is always worth a try. A fixed amount means the question has been answered for the month.' },
        { title: 'Topping up in between', body: 'One extra top up teaches that the limit moves. If they have run out by the tenth, the plan is doing its work.' },
        { title: 'Banning the game after a big spend', body: 'The spend usually happened because the game made the price hard to see. Take the card off, ask them to show you what they bought, and put the plan in place.' },
      ],
    },
    why: { q: 'Why does my child keep asking for Robux?', a: 'Because the game is designed to make them ask. Prices are shown in game money, so a child cannot easily see what something costs in pounds. Offers run on timers. Friends turn up in new skins, and a plain avatar starts to feel like the wrong trainers. Your child is responding to a shop that never closes and speaks only to them. A child in that shop will ask. The ask reaches you last, when they already feel they need it. A monthly amount moves the decision back to a calm moment, before the shop has had its say.' },
    youngerHeading: 'What can I do before the first ask?',
    script: { id: '3a32b942-5e98-4e53-9adb-3102beceae0d', heading: 'What do I say before the first Robux?' },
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
    description: 'Why the phone in the bedroom can keep them up, and a change worth trying: the phone gets its own bed, outside theirs, from the first night.',
    ages: 'Ages 11 to 15',
    intro: 'For most families the answer is that the phone sleeps somewhere else, and that it is easier to start that way than to change it later. A study that tracked teenagers\' phones on school nights found 52 percent used them between midnight and 4am at least once. If you have ever seen the glow under the door at one in the morning, you already know the question.',
    issueKey: 'night_phone',
    printables: ['where-phones-sleep', 'devices-sleep-here-sign'],
    published: '2026-11-28',
    updated: '2027-01-02',
    apps: ['tiktok', 'snapchat', 'youtube'],
    // The full answer, 14 December 2026 (plans/2026-12-14-guides-full-answer-plan.md).
    worksHeading: 'Where the phone goes at night',
    plain: { response: 'The phone charges outside the bedroom overnight, in the same place every night, and so does yours. Pick the spot together: the kitchen, the landing, a shelf in the hall. Buy a cheap alarm clock so the phone has no job to do in the bedroom. Start it as a two week trial with a date to look at it again. A trial with an end date is easier to say yes to than a rule for ever.', prevent: 'Then this is the easy version. Decide where the phone will sleep before it is bought, and make it true from the first night. The same goes for a tablet now: a screen that has never lived in a bedroom does not have to be moved out of one.' },
    steps: {
      q: 'How do I get the phone out of the bedroom tonight?',
      items: [
        { title: 'Talk about sleep first', body: 'Start from how tired they have been this week and leave the phone out of it for a minute. A conversation about sleep is one you are both on the same side of.' },
        { title: 'Move yours first', body: 'If your phone is on your bedside table, theirs will be on theirs. Charge yours in the kitchen from tonight, and say that you are doing it.' },
        { title: 'Let them choose the spot and the time', body: 'Anywhere outside the bedrooms, at a time you agree. Choosing makes it their plan as well as yours.' },
        { title: 'Replace what the phone was doing', body: 'An alarm clock for the morning. A radio or a speaker if they fall asleep to music. A book by the bed. Each one removes a reason for the phone to come back.' },
        { title: 'Set a date to look at it again', body: 'Two weeks, then ask how the mornings have been and decide together what happens next.' },
      ],
    },
    byAge: {
      q: 'How does the bedroom phone question change from 11 to 15?',
      items: [
        { age: 'Ages 11 to 12', body: 'This is usually the first phone, so make the charging spot part of how it arrives. A phone that has never slept in the bedroom never has to be moved out of it.' },
        { age: 'Ages 13 to 14', body: 'Group chats run late and nobody wants to be the one who missed something. Agree a time the phone goes down, and let them tell friends they are off at ten, so the silence has a reason.' },
        { age: 'Age 15 and over', body: 'Hand more of it over. Ask them to notice their own sleep for a fortnight with the phone in the room and a fortnight with it out, and let them draw the conclusion.' },
      ],
    },
    avoid: {
      q: 'What makes the bedroom phone harder to shift?',
      items: [
        { title: 'Announcing it as a punishment', body: 'If the phone leaves the bedroom because of a bad report or a row, it will come back the moment the punishment ends. Sleep is the reason, so keep it the reason.' },
        { title: 'A rule for them and none for you', body: 'Teenagers notice. A parent scrolling in bed while the child\'s phone sits in the kitchen has lost the argument already.' },
        { title: 'Collecting it at the door every night', body: 'If you have to go and get it, you are back to a nightly negotiation. The phone goes to its spot by a set time, and they are the one who puts it there.' },
      ],
    },
    why: { q: 'Why does a phone in the bedroom cost so much sleep?', a: 'Mostly it is not the light from the screen. Sleep gets pushed later and cut shorter: a conversation that carried on without them, and a device within reach of the pillow. A review of 20 studies covering 125,198 children found that using a device at bedtime was linked to roughly double the odds of too little sleep. Children were also more likely to get too little sleep when a device was in the bedroom at night and not being used. That is why a promise not to use it in bed tends to fail where moving it works. Willpower at midnight is a lot to ask of anyone, and most adults would struggle with it too.' },
    youngerHeading: 'What if they do not have a phone yet?',
    script: { id: 'ff89f533-9983-4634-b232-2d10d2e7628f', heading: 'What do I say to a teenager who takes their phone to bed?' },
    sources: [{ name: 'Carter and others, bedtime media device use and sleep, JAMA Pediatrics 2016', url: 'https://jamanetwork.com/journals/jamapediatrics/fullarticle/2571467' }],
  },
  {
    slug: 'child-cannot-stop-gaming',
    question: 'How do I get my child off the console without a fight?',
    description: 'Why calling time in the middle of a match always ends in a row, and how to stop at the real finishing line: the end of the game, agreed before it starts.',
    ages: 'Ages 8 to 13',
    intro: 'Stop at the end of a match, agreed before the first one starts, and most of the fight goes. You say time is up, they say one more minute, and the shouting begins. Most of the time they are stuck: many online matches cannot be paused, and leaving early lets their team down. Ofcom found that 72 percent of 8 to 17 year olds play games online, so this is an ordinary evening in a lot of homes.',
    issueKey: 'gaming_stop',
    printables: ['star-chart', 'weekly-routine-chart'],
    published: '2026-11-28',
    updated: '2026-12-15',
    apps: ['fortnite', 'roblox', 'call-of-duty', 'ea-sports-fc'],
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 2).
    worksHeading: 'What gets them off the console calmly',
    plain: { response: 'Count in matches. Before the console goes on, agree how many matches tonight, and that they stop when the last one ends. A match has a finishing line your child can see coming, and a clock time has none. If you need them off by a set time, work backwards: ask how long a match lasts and agree the last one they can start. The console\'s play time limit can hold the outer edge, so the rule does not depend on you standing there.', prevent: 'Start with the tablet at five or six: one episode, one level, then off. A child who has always stopped at a natural ending brings that habit to the first console. When it arrives, finishing at the end of a match is already familiar.' },
    steps: {
      q: 'What can I try tonight to end the game without a row?',
      items: [
        { title: 'Ask how long a match lasts', body: 'Let them explain the game to you. You learn where the finishing lines are, and they hear that you understand they cannot pause.' },
        { title: 'Agree the number before they start', body: 'Two matches or three, whatever fits the evening. Settle it before the controller is in their hands, because nobody agrees to anything in the middle of a game.' },
        { title: 'Give the heads up between matches', body: 'Tell them this is the last one while they are waiting for it to start. A reminder in the middle of a match is only noise.' },
        { title: 'Let the last match finish', body: 'If tea is ready and they are two minutes from the end, wait the two minutes. You are keeping your side of the deal, and they will notice.' },
        { title: 'Have the console hold the outer limit', body: 'Set the play time limit to a little after the agreed finish. You will find it in the console\'s family settings or its parental controls app. It is the backstop for the nights the deal slips.' },
      ],
    },
    byAge: {
      q: 'How does stopping a game change between 8 and 13?',
      items: [
        { age: 'Ages 8 to 9', body: 'Games at this age often have levels or rounds a few minutes long. Use those as the stopping points, and sit nearby for the last one so the ending has company.' },
        { age: 'Ages 10 to 11', body: 'Team games with friends arrive, and leaving early now costs them something with people they see at school. Counting in matches matters most here.' },
        { age: 'Ages 12 to 13', body: 'Give them the finish time and let them plan the matches to fit it. Agree in advance what an overrun costs, such as one match fewer tomorrow, and say it once.' },
      ],
    },
    avoid: {
      q: 'What makes the fight over the console worse?',
      items: [
        { title: 'Calling time in the middle of a match', body: 'You are asking them to lose on purpose in front of their friends. Almost any child will argue with that.' },
        { title: 'Switching it off at the wall', body: 'It ends the game and starts a bigger row. In some games it also brings a penalty for leaving, which lands on your child the next day.' },
        { title: 'Saying it is only a game', body: 'To them it is their friends, their team and something they are good at. Dismissing it tells them you have not understood, and they stop explaining.' },
      ],
    },
    why: { q: 'Why can my child not just stop when I ask?', a: 'Because the game was built to end when the match ends, and a clock has no say in it. There is often no pause button, other children are relying on them, and some games penalise a player who leaves early. When time is up lands in the middle of that, you are asking for something that feels unfair to them. The anger is about the unfairness more than the screen. Losing a match they had nearly won makes it sharper. Move the ending to the place the game already stops, and most of that heat has nowhere to come from.' },
    youngerHeading: 'How do I set this up with a younger child?',
    script: { id: 'c34dec15-0836-4e59-8a60-beb42a1236f4', heading: 'What do I say when they are in the middle of a match?' },
  },
  {
    slug: 'meltdown-when-screen-time-ends',
    question: 'Why does my child melt down when screen time ends?',
    description: 'Children learn to stay on a task long before they learn to leave one. Hand the ending to the episode or the timer, so you stop being the bad guy.',
    ages: 'Ages 4 to 10',
    intro: 'Say it before the screen goes on, in these words: "When this episode finishes, the tablet finishes too. Not me, the tablet. Let us watch the last bit together and see the end come. Then it is your turn to press the button." Once the tears have started, say very little, stay near and let the feeling pass. The tears when the tablet goes off do not mean you have got it wrong. They are very common between four and ten, and the fix is smaller than it feels: let the episode or a timer end the screen, and stop counting down. In one small study, families with children aged one to five logged every screen time ending for two weeks, and the endings that came after a two minute warning were followed by more upset than the ones without.',
    issueKey: 'transition_off',
    printables: ['calm-down-kit', 'star-breathing-poster'],
    published: '2026-11-28',
    updated: '2027-01-02',
    apps: ['youtube-kids', 'youtube', 'roblox'],
    // The full answer, 14 December 2026 (plans/2026-12-14-guides-full-answer-plan.md).
    worksHeading: 'What helps when the tablet goes off',
    plain: { response: 'Agree the stopping point before the screen goes on: one episode, two levels, or when the timer rings. Then let that thing end it. Sit with them for the last minute if you can, and let them be the one to press the button. A child who presses the button has finished something. One who has it taken away has lost something.', prevent: 'From the first tablet, let the ending belong to the episode or the timer and never to a countdown. It costs nothing at three, and it is the same rule a console and a phone will need later.' },
    steps: {
      q: 'What can I try tonight when screen time ends?',
      items: [
        { title: 'Choose the ending before the start', body: 'Say it while the tablet is still in your hand: one episode, then tea. A named ending is easier to keep than a number of minutes a four year old cannot feel.' },
        { title: 'Turn off autoplay', body: 'The next episode starting by itself undoes the deal you have just made. YouTube, YouTube Kids and Netflix each have a setting that turns it off, and it makes the end of the episode a real end.' },
        { title: 'Watch the last bit with them', body: 'Come in for the final two minutes and watch the ending together. You arrive as company, and the screen finishes with you already beside them.' },
        { title: 'Let them press the button', body: 'Hand them the job of switching it off. It is a small thing, and it turns the ending into something they did.' },
        { title: 'Have the next thing ready', body: 'Tea on the table, shoes by the door, the bath running. Going from a screen to nothing is the hardest drop, so give them somewhere to land.' },
      ],
    },
    byAge: {
      q: 'Does the screen time meltdown change with age?',
      items: [
        { age: 'Ages 4 to 5', body: 'Use episodes, never minutes. Keep sessions short and at the same times each day, so the ending is part of a routine they can predict.' },
        { age: 'Ages 6 to 7', body: 'A timer they can see starts to work. Let them set it, and agree what happens when it rings before they begin.' },
        { age: 'Ages 8 to 10', body: 'Games replace episodes, and many have no natural end. Agree whether the timer means stop now or finish this round, and say which before they start.' },
      ],
    },
    avoid: {
      q: 'What makes the meltdown worse?',
      items: [
        { title: 'Counting down', body: 'Two minutes, one minute, thirty seconds. It feels kind, and in that study it went with more upset. A countdown keeps reminding them that you are about to take it.' },
        { title: 'Threatening tomorrow\'s screen time', body: 'A child in the middle of a meltdown cannot weigh tomorrow. The threat adds a second loss on top of the first, and you then have to carry it out.' },
        { title: 'Giving it back to stop the crying', body: 'It works within seconds, which is the trouble. Your child learns that crying brings the tablet back.' },
      ],
    },
    why: { q: 'Why does my child melt down when the screen goes off?', a: 'Children get good at staying on a task years before they get good at leaving one. Stopping something you enjoy because someone else said so is a skill, and at five it has barely started. So when you call time you become the thing that ended the fun, however gently you do it. Researchers at the University of Washington asked families of under sixes to log every screen time ending for two weeks. Endings went more smoothly when the screen reached a natural stopping point or the ending was part of a routine, and they went worse after a two minute warning from a parent. The upset is real and it passes. Stay near, say little, and let the feeling run out. You do not need to explain the rule again while they are crying.' },
    youngerHeading: 'How do I set this up from the first tablet?',
    script: { id: 'c6510bcb-5ffa-4bb2-a80d-d0116e6c6be6', heading: 'What do I say when the warning is not working?' },
  },
  {
    slug: 'angry-after-screen-time',
    question: 'Why is my child so angry after screen time?',
    description: 'Grumpy and rude for an hour after the tablet? What the research on screens and calming suggests, and how shorter, predictable sessions change the evening.',
    ages: 'Ages 4 to 13',
    intro: 'The foul mood after the tablet is common, and it usually eases when sessions get shorter, end the same way each day and lead straight into something else. The screen goes off and the next hour is the hardest of the day. You are not imagining the pattern. When researchers in Canada followed 315 preschool children through their parents\' reports, more tablet time at three and a half went with more anger a year later, and more anger then went with more tablet time the year after.',
    issueKey: 'post_screen_crash',
    printables: ['feelings-cards', 'calm-down-kit'],
    published: '2026-11-28',
    updated: '2026-12-15',
    apps: ['fortnite', 'roblox', 'youtube'],
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 3).
    worksHeading: 'What eases the mood after screens',
    plain: { response: 'Make the sessions shorter and end them the same way every day. Before the screen goes on, name what comes after it, such as tea or the park. Leave ten minutes between the screen and anything that needs your child at their best. Watch what the screen is doing on the hard days too. If it has become the way an upset child gets calm, give that job back to a person a little at a time.', prevent: 'At three and four, keep the screen for fun and keep it away from tears. When your child is upset, the thing that calms them is you: a cuddle and a quiet minute. It takes longer than handing over the tablet. It is also the practice they need, and it is far easier to begin at four than at ten.' },
    steps: {
      q: 'What can I try this week when my child is angry after screens?',
      items: [
        { title: 'Name the next thing first', body: 'Say what follows before the screen goes on: this, then tea. A child who knows what is next comes off with somewhere to land.' },
        { title: 'Shorten the session', body: 'Try two short sessions in place of one long one for a week. See whether the mood after forty minutes is easier than the mood after two hours.' },
        { title: 'Leave ten minutes before you ask for anything', body: 'Hold the homework and the questions about their day. Give them a drink and a few quiet minutes while they settle.' },
        { title: 'Give them something physical to do', body: 'The trampoline or a walk with the dog will do. It gives the wound up feeling somewhere to go.' },
        { title: 'Keep a note for a week', body: 'Write down what they were on, for how long, and the mood afterwards. A pattern often shows within days, such as one game or one time of day.' },
      ],
    },
    byAge: {
      q: 'How does the mood after screens change between 4 and 13?',
      items: [
        { age: 'Ages 4 to 6', body: 'The upset is mostly about stopping. Keep sessions short, end them when an episode ends, and stay close for the first few minutes afterwards.' },
        { age: 'Ages 7 to 9', body: 'Games arrive and so does losing. A lot of the anger is about what happened in the game, so ask how it went before you ask them to do anything.' },
        { age: 'Ages 10 to 13', body: 'The mood can come from the people as much as the screen, such as a group chat or a team mate. Leave the ten minutes, then ask one open question and let them answer or not.' },
      ],
    },
    avoid: {
      q: 'What makes the anger after screens worse?',
      items: [
        { title: 'Handing the screen back to calm them down', body: 'It works in the moment. It also teaches that a screen is where upset feelings go, and that is the pattern the Canadian study described.' },
        { title: 'Having the row there and then', body: 'A child who has just come off is at their worst for talking. Deal with the rudeness later, when you are both calm, and it will take two minutes.' },
        { title: 'Banning the game in the heat of it', body: 'It turns a bad half hour into a fight about fairness. It also removes the game before you know which part of it is the trouble.' },
      ],
    },
    why: { q: 'Why does the bad mood come after the screen goes off?', a: 'There is usually more than one thing going on. Stopping something absorbing is hard at any age, and children are years away from being good at it. A game can leave them wound up, most of all after losing. A long session can also mean an hour without moving or talking to anyone. Then there is what the screen has been doing for them. In the Canadian study, the parents of 315 preschool children reported on tablet use and temper when their child was three and a half, four and a half and five and a half. More tablet time at three and a half went with more anger a year later, and more anger went with more tablet time a year after that. The links were small, and the study cannot say that one caused the other. What it describes is a loop many parents recognise. The screen settles an upset child, so the child gets less practice at settling, and the screen is needed more. The way out is slow and kind. Keep the screen for fun, and when they are upset, be the calm thing yourself.' },
    youngerHeading: 'How do I stop this becoming a pattern with a younger child?',
    script: { id: '32118977-d144-4ed7-9cc0-383e86e8520d', heading: 'What do I say when they come off a game wound up?' },
  },
  {
    slug: 'stop-autoplay-video-after-video',
    question: 'How do I stop my child watching video after video?',
    description: 'One more video is never one, because the app is built that way. Turn autoplay off, agree a real end, and let the device stop it rather than you.',
    ages: 'Ages 4 to 10',
    intro: 'Turn autoplay off, agree where the watching ends before it starts, and let the device do the stopping. One more becomes five more, and then the argument. That says very little about your child\'s willpower. The next video is chosen and started for them, before they have had a moment to decide.',
    issueKey: 'autoplay',
    printables: ['planet-day-flip-chart', 'routine-picture-cards'],
    published: '2026-11-28',
    updated: '2026-12-15',
    apps: ['youtube', 'youtube-kids', 'netflix'],
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 3).
    worksHeading: 'What stops one more video becoming ten',
    plain: { response: 'Switch autoplay off on every device your child watches on, so each video ends in a still screen. Agree the ending before the first video: two episodes, or a playlist you chose together that runs out. Then let the device be the one that stops. The end of a playlist or the ring of a timer is easier to accept than a parent, because there is nobody to argue with.', prevent: 'Turn autoplay off on the day a screen arrives, before your child has ever seen one video roll into the next. Count in episodes from the start. A child who has only known videos that end will treat the ending as normal.' },
    steps: {
      q: 'What can I do today to stop the next video starting?',
      items: [
        { title: 'Turn autoplay off everywhere', body: 'YouTube, YouTube Kids and Netflix each have a setting that turns it off. Check every profile your child uses, and the television as well as the tablet.' },
        { title: 'Choose the ending before the start', body: 'Say it while the tablet is still in your hand: two episodes, then we go out. Count in episodes for a young child, because minutes mean little at five.' },
        { title: 'Make a playlist that runs out', body: 'Pick the videos together and stop adding when you reach the amount you agreed. When the list ends the watching ends, and it was their list.' },
        { title: 'Let a timer do the telling', body: 'Use the device\'s own timer or a kitchen timer they can see. When it rings, the timer has ended the session and you are only the person standing next to it.' },
        { title: 'Be there for the last minute', body: 'Come in before the end and watch the last bit with them, with the next thing ready. An ending with company is a much smaller drop.' },
      ],
    },
    byAge: {
      q: 'How does one more video change between 4 and 10?',
      items: [
        { age: 'Ages 4 to 5', body: 'Count in episodes and keep to programmes with a clear ending. Short clips that run into each other are the hardest thing to stop at this age.' },
        { age: 'Ages 6 to 7', body: 'They can help choose the playlist and set the timer. Doing both gives them a part in the ending, and the timer feels less like your rule.' },
        { age: 'Ages 8 to 10', body: 'Short video feeds arrive, where there is no episode to finish. Agree a time and a timer, and talk about why the next video is always ready. Children this age enjoy knowing how the trick works.' },
      ],
    },
    avoid: {
      q: 'What makes one more video worse?',
      items: [
        { title: 'Saying yes to one more', body: 'Each yes makes the next ask worth a try. Decide the number at the start, and the question has already been answered.' },
        { title: 'Leaving autoplay on and relying on willpower', body: 'You are asking a six year old to turn down something built by adults to be hard to turn down. Change the setting and the job gets easier for both of you.' },
        { title: 'Taking the tablet in the middle of a video', body: 'A video cut off halfway feels unfinished, and the upset is about that. Let the one that is playing end, and stop there.' },
      ],
    },
    why: { q: 'Why can my child not stop at one video?', a: 'Because the app is doing the choosing. When one video ends the next is already loading, picked by the app from what your child watched before. There is no pause where they might look up and think of something else. Stopping takes a decision, and the design removes the moment where that decision would happen. Autoplay is one example of a wider habit in the apps children use. A study in the United States looked at the apps that 160 children aged three to five used most. About four in five had at least one feature designed to keep a child playing or to prompt a purchase, and that count left autoplay out. Adults find the same thing hard, which is worth saying to your child. Put the pause back by switching autoplay off, and stopping becomes something a child can do.' },
    youngerHeading: 'How do I set this up from the first tablet?',
    script: { id: '598777d8-cdd9-4eb2-9024-698ecf5fb2e0', heading: 'What do I say when they ask for one more video?' },
  },
  {
    slug: 'what-age-social-media',
    question: 'What age should my child have social media?',
    description: 'The ask comes years before the age the apps set. Instead of a flat no: what each app does at this age, and the plan you both work towards.',
    ages: 'Ages 9 to 13',
    intro: 'Most big apps set their own minimum age at 13, and the government has said that from 26 May 2027 the UK minimum rises to 16. The asking starts well before either, often at nine or ten, because a friend already has it. A flat no tends to teach a child to set the account up without you. A plan keeps it in the open.',
    issueKey: 'social_media_request',
    printables: ['passport', 'road-to-16-board-game'],
    published: '2026-11-28',
    updated: '2026-12-14',
    apps: ['tiktok', 'instagram', 'snapchat', 'bereal'],
    // The full answer, 14 December 2026 (plans/2026-12-14-guides-full-answer-plan.md).
    worksHeading: 'What to do when they ask for social media',
    plain: { response: 'Take the ask seriously and find out what is behind it. Usually it is one app and one reason: the group chat, the videos everyone quotes, a friend who posts. Then look at that app together and read out its own age limit, so the no for now comes from the app and the law, and you are free to be on your child\'s side. Finish with what they can have today and what you are both working towards.', prevent: 'Talk about what you see online while they are small enough to be curious: who made this video, why it showed up, what it wants you to do next. A child who has had those conversations at seven is easier to talk to at nine, when the ask arrives.' },
    steps: {
      q: 'What can I do tonight when my child asks for TikTok or Snapchat?',
      items: [
        { title: 'Ask who has it and what they do on it', body: 'You will learn which app, which friends and what your child thinks they are missing. That is the thing you are really answering.' },
        { title: 'Look up the app\'s own age together', body: 'Put it on the screen between you. A rule you both read carries more weight than one you announce.' },
        { title: 'Solve the thing underneath', body: 'If it is being left out of plans, sort out how they hear about plans: a text to one friend, a call, a message between parents. If it is the videos, watch some together on your account.' },
        { title: 'Name what comes first', body: 'Messaging a few known friends comes before a public feed. Say what you want to see them handle on the way, such as coming to you when a chat turns unkind.' },
        { title: 'Ask whether an account already exists', body: 'Ask calmly, and say they are not in trouble. Ofcom found in 2025 that four in ten children under 13 have a profile. If there is one, you would rather know.' },
      ],
    },
    byAge: {
      q: 'What does getting ready for social media look like at 9, 11 and 13?',
      items: [
        { age: 'Ages 9 to 10', body: 'The ask is about belonging. No accounts yet, and plenty of watching together: let them show you what their friends share, and talk about who made it and why.' },
        { age: 'Ages 11 to 12', body: 'The phone arrives and group chats begin. This is practice for the feed: what to do when something unkind is posted, when to leave a chat, when to come to you.' },
        { age: 'Age 13 and over', body: `${fullBanActive ? '' : 'Thirteen is the age the apps set today. '}${AGE_16_LINE} Whatever the age, the skills are the same, and they are learned with you alongside.` },
      ],
    },
    avoid: {
      q: 'What makes the social media ask harder?',
      items: [
        { title: 'A flat no with no reason', body: 'It ends the conversation and leaves the wanting where it was. Ofcom research in 2022 found that up to half of the 8 to 12 year olds with a profile had set one up themselves.' },
        { title: 'Signing them up with an older birthday', body: 'The platform then treats the account as an older user, so protections meant for younger users may not apply.' },
        { title: 'Saying yes because you are worn down', body: 'If the answer changes on the fortieth ask, the lesson is to keep asking. Change your answer when something about your child has changed, and tell them what it was.' },
      ],
    },
    why: { q: 'Why does my child want social media years before the age limit?', a: 'Because their friends are there, or say they are. Ofcom found in 2025 that four in ten children under 13 already have a profile, so the claim that everyone has it is partly true by Year 5. At this age the pull is belonging: the jokes, the plans, the things everyone has seen. That is a real need and it deserves a real answer, which is why sorting out how they stay in touch matters more than winning the argument about the app. Waiting gives a child time to practise on smaller things first.' },
    youngerHeading: 'What can I do before they ask?',
    script: { id: '20272456-fbc5-443e-b4e4-f0894082e6f4', heading: 'What do I say when they ask for an account too young?' },
    sources: [{ name: 'UK Government (DCMS), Childhood first: Government raises social media age to 16 from May 2027, 7 December 2026', url: 'https://www.gov.uk/government/news/childhood-first-government-raises-social-media-age-to-16-from-may-2027' }, { name: 'Ofcom, Children\'s Media Use and Attitudes 2025', url: 'https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/media-literacy-research/children/childrens-media-use-and-attitudes-report-2025/childrens-media-literacy-report-2025.pdf' }, { name: 'Ofcom, children\'s online user ages, 2022', url: 'https://www.ofcom.org.uk/online-safety/protecting-children/a-third-of-children-have-false-social-media-age-of-18' }],
    links: [{ href: '/guides/uk-social-media-ban-2027', label: 'The UK social media ban starts in May 2027. What now?' }],
  },
  {
    slug: 'class-whatsapp-group',
    question: 'Should my child be in the class WhatsApp group?',
    description: 'The class group chat arrives with the first phone, often in Year 6. What to teach before your child joins, so a nasty message at 11pm comes to you.',
    ages: 'Ages 9 to 12',
    intro: 'There is no single right answer, and the more useful question is what your child can do before they join. The class group usually arrives with the first phone, often in Year 6, before anyone has talked about how a group chat works. WhatsApp\'s UK terms say users must be at least 13, so for a younger child this is a decision you are making and supervising. It is also common: around half of 8 to 12 year olds told Ofcom in late 2025 that they had used WhatsApp in the past month.',
    issueKey: 'class_group_chat',
    published: '2026-11-28',
    updated: '2026-12-15',
    apps: ['whatsapp', 'snapchat'],
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 3).
    worksHeading: 'What to teach before the first class group',
    plain: { response: 'Teach the group chat before the group exists. Your child needs three things: how to mute a chat, how to leave one, and what to do when it turns nasty. The third matters most. Anything upsetting gets shown to you, and showing you never costs them the phone. Add one house rule that has nothing to do with trust: the phone sleeps outside the bedroom, because night is when a class group is hardest to leave alone. One exception needs saying plainly. A nude or sexual image of anyone under 18 is never screenshotted, saved or sent on. They tell you, and you deal with it together.', prevent: 'Start at eight or nine with a family group. Let them mute it and leave it, and talk about a message that could be read two ways. By the time the class group appears, leaving a chat is something they already know how to do.' },
    steps: {
      q: 'What can I do this week before my child joins the class group?',
      items: [
        { title: 'Set who can add them to groups', body: 'WhatsApp has a privacy setting for this, and it starts on Everyone. Change it to My Contacts, so a stranger who has their number cannot add them to a group.' },
        { title: 'Practise muting and leaving', body: 'Make a family group and let them mute it and leave it. Only the admins get a notification when someone leaves, which is worth showing them.' },
        { title: 'Agree what gets shown to you', body: 'Anything that frightens them, or is cruel about someone else. Say out loud that showing you will not lose them the phone.' },
        { title: 'Give the phone a place to sleep', body: 'Charge it downstairs from a set time each evening. The chat carries on without them and is still there at breakfast.' },
        { title: 'Look at the group together at first', body: 'Sit beside them and scroll it for the first few weeks. Looking together teaches them what you notice, and they know you are doing it.' },
      ],
    },
    byAge: {
      q: 'How does the class group change between 9 and 12?',
      items: [
        { age: 'Age 9', body: 'A whole class group is a lot at this age. If friends are messaging, a small group of two or three with you nearby is a gentler place to learn.' },
        { age: 'Ages 10 to 11', body: 'Year 6 is when the big group usually forms, often ahead of the move to secondary school. This is the moment for the settings and the bedroom rule.' },
        { age: 'Age 12', body: 'Year 7 brings new groups with children they barely know. Go through the settings again and ask which groups they are in. They can leave any they do not want.' },
      ],
    },
    avoid: {
      q: 'What makes the class group harder?',
      items: [
        { title: 'Reading it in secret', body: 'If they find out, they learn to hide the next thing. Look together, and say when you are going to.' },
        { title: 'Messaging the other parents straight away', body: 'It can make things harder for your child at school the next day. Ask what they want to happen first, and go to the school if it is serious.' },
        { title: 'Telling them to just turn it off', body: 'They are afraid of what is said while they are away. Muting until morning is a smaller ask, and one they can keep.' },
      ],
    },
    why: { q: 'Why do class group chats go wrong so often?', a: 'A class group puts a whole class, sometimes a whole year, in one room with no adult. Most of the children have never had to manage a group conversation in writing. Jokes land badly without a face to read. A message sent in a second can be screenshotted and passed on. Nobody wants to be the one who leaves, so children stay in chats that are making them miserable. The busiest hours are often after bedtime, when a tired eleven year old is least able to shrug something off. It does not take an unkind child to start any of this. The first problems in a class group are usually about friendship, and a child who has been shown what to do is far less alone with them.' },
    youngerHeading: 'How do I prepare a younger child for group chats?',
    script: { id: '9dfcab36-6c7e-43a5-99f8-569584d4678b', heading: 'What do I say when the class group is still going at bedtime?' },
    sources: [{ name: 'WhatsApp, Terms of Service for the UK', url: 'https://www.whatsapp.com/legal/terms-of-service-uk' }, { name: 'Ofcom, Children\'s Online Experiences 2026', url: 'https://www.ofcom.org.uk/siteassets/resources/documents/online-safety/research-statistics-and-data/protecting-children/childrens-online-experiences-research-report.pdf' }],
  },
  {
    slug: 'group-chat-turned-nasty',
    question: 'What do I do when my child is left out of a group chat?',
    description: 'Being taken out of the group on purpose, pile ons, screenshots going round. What helps in the first hour, and how to keep your child telling you.',
    ages: 'Ages 11 to 15',
    intro: 'Listen first, take it seriously, and save the screenshots before anything is deleted. Being removed from a group on purpose is meant to hurt, and it happens where no adult can see. How you react in the first minute decides whether you hear about the next one. When Ofcom asked 8 to 17 year olds in 2026, 23 percent said someone had been nasty or hurtful to them in the past year. Almost nine in ten of those said at least some of it happened online.',
    issueKey: 'group_chat_nasty',
    published: '2026-11-28',
    updated: '2027-01-02',
    apps: ['whatsapp', 'snapchat', 'discord'],
    // The full answer, 16 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 4).
    worksHeading: 'What helps when your child has been pushed out of a group chat',
    plain: { response: 'Start by believing them and saying it was unkind. Ask what happened and who else is involved before you decide anything. Screenshots are evidence, so save them with the date showing, and make it clear that having them is nothing to be ashamed of. Then agree the next step together. Often that means muting the chat for a while and spending time with the friends who were kind. If it carries on, or others are being picked on too, talk to the school early and take the screenshots with you.', prevent: 'Teach the group chat before the group exists. At ten or eleven, practise in a family group: how to mute it, how to leave it, and what to do with a message that hurts. Make the promise early too. If something nasty happens and they show you, they keep the phone. Then the first unkind chat comes to you instead of staying on their screen.' },
    steps: {
      q: 'What can I do tonight if my child has been removed from a group chat?',
      items: [
        { title: 'Listen before you fix it', body: 'Let them tell the whole story, even the parts that make their friends look bad. Say that it sounds horrible, and wait before you offer an answer.' },
        { title: 'Save the screenshots', body: 'Take them now, with the date showing. Messages can be gone by the morning. Never screenshot or forward a sexual image of a child. Report Remove, run by Childline, can help take one down.' },
        { title: 'Hold off on the other parents', body: 'A message from you tonight can make tomorrow at school harder. Ask your child what they want to happen first.' },
        { title: 'Plan tomorrow together', body: 'Ask who they will sit with and who was kind to them. A child who walks in knowing where to go feels less alone.' },
        { title: 'Tell the school if it carries on', body: 'Keep it to what happened, with the screenshots and the dates. Do not wait if there are threats, sexual images or talk of self harm: ask for the safeguarding lead.' },
      ],
    },
    byAge: {
      q: 'How does group chat trouble change between 11 and 15?',
      items: [
        { age: 'Ages 11 to 12', body: 'The first big groups arrive with secondary school, full of children who barely know each other. Being left out here is often careless as much as cruel. Help them find the two or three friends who matter.' },
        { age: 'Ages 13 to 14', body: 'Groups get smaller and more deliberate, and taking someone out can be used as a punishment. Screenshots of chats they were never in start to travel. Ask about it calmly when it comes up.' },
        { age: 'Age 15', body: 'They will usually want to handle it themselves. Offer help without taking over, and agree when you would step in, such as threats or anything sexual.' },
      ],
    },
    avoid: {
      q: 'What makes a nasty group chat worse?',
      items: [
        { title: 'Telling them to just leave', body: 'It sounds sensible and it lands as blame. The hurt is about being pushed away from their friends, and leaving the chat does nothing for that.' },
        { title: 'Taking the phone away', body: 'It punishes the child who was hurt, and it cuts them off from the friends who were kind. Next time they will keep it from you.' },
        { title: 'Replying in the chat yourself', body: 'A parent in a children\'s group chat gets screenshotted and passed round within minutes. Keep your words for your child, and for the school if it comes to that.' },
      ],
    },
    why: { q: 'Why do group chats turn nasty so quickly?', a: 'A group chat is a room with no adult in it, and everyone in it can be watching. Removing someone takes one tap, and nobody has to see their face when it happens. Being left out has always been part of growing up. The phone adds two things. It happens in front of an audience, and the proof stays, so a child can read it again at midnight. Groups also gather children up without asking them. A third of 8 to 17 year olds told Ofcom in 2026 that they had been added to a group chat without an invitation. Most of it happens between children who know each other, often friends or former friends. That is why the school matters, and why the most useful thing a parent can be is calm. A child who knows you will not panic or take the phone will show you the next one.' },
    youngerHeading: 'How do I prepare my child before their first group chat?',
    script: { id: '724e9b61-554f-4693-b5d7-cb59606ed020', heading: 'What do I say when they have been taken out of the group?' },
    sources: [{ name: 'Ofcom, Children and Parents: Media Use and Attitudes Report 2025 to 2026', url: 'https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/media-literacy-research/children/2026-children-and-parents-report/children-and-parents-media-use-and-attitudes-report-2025-6.pdf' }, { name: 'Ofcom, Children\'s Online Experiences 2026', url: 'https://www.ofcom.org.uk/siteassets/resources/documents/online-safety/research-statistics-and-data/protecting-children/childrens-online-experiences-research-report.pdf' }],
  },
  {
    slug: 'stranger-messaged-my-child',
    question: 'What do I do if a stranger messages my child?',
    description: 'Contact arrives inside games and message apps. The steps to do together, report and block, and the promise that makes it easier to tell you straight away.',
    ages: 'Ages 10 to 16',
    intro: 'Stay calm, thank them for telling you, and save the messages before anything is blocked. Then report it together. The NSPCC found that 44 UK police forces recorded 7,263 offences of sexual communication with a child in the year to March 2025, so you are right to take it seriously. The settings matter. So does one thing that is easy to miss: a child who is afraid of losing their phone tells nobody.',
    issueKey: 'strangers',
    published: '2026-11-28',
    updated: '2027-01-02',
    apps: ['roblox', 'discord', 'snapchat', 'among-us'],
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 2).
    worksHeading: 'What to do when a stranger has messaged your child',
    plain: { response: 'Do it in this order. First, your child hears that they are not in trouble and the phone is staying. Next, take screenshots of the messages and the profile, because blocking can remove them. Never save or forward a sexual image of a child, even your own: leave it where it is and tell CEOP or the police. Then report the account in the app and block it, with your child doing the taps so they know how. If the messages were sexual or asked for photos, report it to CEOP, the command of the National Crime Agency that deals with the sexual abuse of children online. If your child is in immediate danger, call 999.', prevent: 'Make the promise early, at eight or nine, when online play with other people begins: if anyone ever messages you and it feels odd, show me, and you will never lose your game or your phone for telling. Say it more than once. The aim is a twelve year old who brings you the first strange message without thinking twice.' },
    steps: {
      q: 'What should I do in the first hour after a stranger messages my child?',
      items: [
        { title: 'Say thank you before anything else', body: 'Your first reaction decides whether they tell you next time. Thank them, and say out loud that they are not in trouble.' },
        { title: 'Read it from the start', body: 'Ask to see the whole conversation, from the first message. A friendly start does not mean it was safe, so look for where it changed.' },
        { title: 'Screenshot before you block', body: 'Save the messages, the username and the profile. Never screenshot, save or forward a sexual image of a child, even your own. Leave it where it is and tell CEOP or the police.' },
        { title: 'Report and block together', body: 'Let your child press the buttons while you sit beside them. They will know how to do it alone the next time.' },
        { title: 'Report to CEOP if it was sexual or secretive', body: 'Requests for photos, secrecy, gifts, threats or a push to a private app: report it at the CEOP Safety Centre. If they want money, do not pay. Call 999 if there is immediate danger.' },
      ],
    },
    byAge: {
      q: 'How does contact from strangers change between 10 and 16?',
      items: [
        { age: 'Ages 10 to 12', body: 'Contact mostly arrives through games. Keep chat limited to friends they know in person, keep accounts private, and play in a shared room where you can hear the headset.' },
        { age: 'Ages 13 to 14', body: 'Message apps and social accounts take over. Go through the privacy settings together, including who can message them and who can see their location, and look again each term.' },
        { age: 'Ages 15 to 16', body: 'They will talk to people they have not met, and some of that is ordinary. The conversation moves to judgement: the signs that someone is not who they say, and knowing they can come to you at any hour.' },
      ],
    },
    avoid: {
      q: 'What makes a child less likely to tell you?',
      items: [
        { title: 'Taking the phone away', body: 'It feels like protection. To your child it is a punishment for telling you, and it teaches them to stay quiet next time.' },
        { title: 'Asking why they replied', body: 'Adults who do this are practised at seeming friendly. A child who answered was being polite, and blame lands on the wrong person.' },
        { title: 'Replying to the stranger yourself', body: 'It is tempting to send a warning. It can prompt them to delete the account, which puts the evidence at risk. Report it and let the platform and the police deal with them.' },
      ],
    },
    why: { q: 'Why do strangers message children online?', a: 'Most messages from strangers are spam or other children. A small number are from adults who mean harm, and the places they use are the ones your child already is, such as game chat and direct messages. They tend to follow a pattern. It starts friendly and flattering, then moves somewhere more private, then asks for secrecy. No setting catches all of it. The strongest protection is a child who tells you early, and children tell parents who stay calm and leave the phone where it is.' },
    youngerHeading: 'What can I do before it ever happens?',
    script: { id: 'c5303a50-30fd-4d4c-993d-eea710ecb910', heading: 'What do I say when they tell me a stranger has messaged them?' },
    sources: [{ name: 'CEOP Safety Centre, National Crime Agency', url: 'https://www.ceop.police.uk/Safety-Centre/' }],
  },
  {
    slug: 'child-saw-something-upsetting-online',
    question: 'What do I do if my child sees something upsetting online?',
    description: 'It often arrives through a friend\'s phone or a feed that got dark without a choice. What to say first, so the next frightening thing is shown to you.',
    ages: 'Ages 10 to 15',
    intro: 'Start with one sentence: you are not in trouble, and I am glad you told me. Most children do not go looking for the thing that frightened them. It arrives through a friend\'s phone or a feed that took a turn, often years before anyone planned to talk about it. The Children\'s Commissioner for England found that the average age children first see pornography is 13, and that of those who had seen it, 27 percent had seen it by 11. What you say in the first minute matters more than any setting.',
    issueKey: 'content_shock',
    published: '2026-11-28',
    updated: '2027-01-02',
    apps: ['tiktok', 'youtube', 'instagram'],
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 2).
    worksHeading: 'What helps after your child has seen something upsetting',
    plain: { response: 'Keep the door open. Let them tell you as much or as little as they want, and believe them when they say they did not choose it. Tell them their reaction makes sense. Then deal with the practical side together: report the video or the account, tell the app you want less of it, and check the content settings. The phone stays with them. A child who loses the phone for showing you something learns to carry the next thing alone.', prevent: 'Have the conversation before the exposure, at nine or ten. Tell them that one day they will see something online that frightens them, and that the right move is to come and show you. Add the promise that they will never lose a device for it.' },
    steps: {
      q: 'What can I do today if my child has seen something upsetting?',
      items: [
        { title: 'Stay calm on the outside', body: 'Whatever you feel, keep your face and voice steady. Your child is watching to see whether it was safe to tell you.' },
        { title: 'Ask what they saw, once', body: 'One open question, then listen. They can say no. If it was about suicide or self harm, ask if they ever feel that way. Asking does not plant the idea.' },
        { title: 'Say it was not their fault', body: 'Feeds and group chats put things in front of children that nobody asked for. Tell them that plainly, because many assume they are to blame.' },
        { title: 'Report it and reset the feed together', body: 'Report the post, then ask the app for less like it. Do not save it or share it. A sexual image of a child goes to the Internet Watch Foundation.' },
        { title: 'Check in again tomorrow', body: 'Ask how they slept and whether it is still on their mind. If it stays with them, your GP can help. If they talk of suicide or self harm, call 111 and choose mental health, or 999 if life is at risk.' },
      ],
    },
    byAge: {
      q: 'How does what children see online change between 10 and 15?',
      items: [
        { age: 'Ages 10 to 11', body: 'It usually arrives by accident or on someone else\'s phone. Keep it short and reassuring: you did nothing wrong, and you can always show me.' },
        { age: 'Ages 12 to 13', body: 'Feeds and group chats become the main route. Talk about how a feed decides what to show, so a dark turn reads as the app getting it wrong about them.' },
        { age: 'Ages 14 to 15', body: 'They may have seen a lot already and say it does not bother them. Ask what they think of it. If the content is about self harm or eating, or it keeps coming back, treat that as a reason to get more help.' },
      ],
    },
    avoid: {
      q: 'What makes a child hide the next thing?',
      items: [
        { title: 'Asking why they were looking at it', body: 'The question assumes they chose it. Most did not, and those who were curious feel ashamed enough already.' },
        { title: 'Taking the phone or the app away on the spot', body: 'It turns telling you into the thing that got them punished.' },
        { title: 'Checking every device in a panic', body: 'A sudden search tells them they are under suspicion. If settings need tightening, do it with them, and say what you are changing.' },
      ],
    },
    why: { q: 'Why do children see upsetting things online?', a: 'Because the content comes to them. A feed learns from what holds attention, and shocking things hold attention, so one long look can bring more of the same. Group chats pass around whatever is most extreme, and an older child\'s phone at school is outside every setting you have. Filters help, and they miss things. So the age anyone planned for the conversation is usually too late. What helps most is a child who knows in advance that showing you costs nothing.' },
    youngerHeading: 'What can I say before they see anything?',
    script: { id: '60dc0a70-cfb2-4737-bd17-ae61416618d1', heading: 'What do I say when they have seen something upsetting?' },
    sources: [{ name: 'Children\'s Commissioner for England, A lot of it is actually just abuse: young people and pornography, 2023', url: 'https://www.childrenscommissioner.gov.uk/resource/a-lot-of-it-is-actually-just-abuse-young-people-and-pornography/' }],
  },
  {
    slug: 'phone-and-homework',
    apps: ['tiktok', 'snapchat', 'whatsapp', 'youtube'],
    question: 'How do I stop the phone taking over homework?',
    description: 'Forty minutes of homework becomes three hours of switching. The phone in another room, a protected school hours window, and a way to help without policing.',
    ages: 'Ages 9 to 15',
    intro: 'Put the phone in another room for homework, and help with the work instead of guarding the door. If homework stretches across the whole evening, the phone on the desk is usually part of why. Every buzz pulls them out of the work, and getting back in takes longer than the glance did. In a US study that tracked the phones of 203 children aged 11 to 17, the typical child received 237 notifications a day.',
    issueKey: 'homework_displacement',
    printables: ['school-year-planner', 'jobs-board'],
    published: '2026-11-28',
    updated: '2026-12-16',
    // The full answer, 16 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 4).
    worksHeading: 'What gets homework done with a phone in the house',
    plain: { response: 'Move the phone out of the room for homework, every time, so nobody has to decide it each evening. Agree when homework happens and roughly how long it should take. Short blocks with a break work better than one long sit, and the phone can come back for the break. Your part is help, so sit nearby and ask what the task is. If they need a device for the work itself, use a laptop with messages closed and the phone still somewhere else.', prevent: 'Start at eight or nine, while homework is a spelling list. Pick a homework spot and a homework time, and keep tablets and the television away from it. When the first phone arrives, it comes into a house where homework already happens without one. Agree on day one where it goes during homework, before it has a place on the desk.' },
    steps: {
      q: 'What can I set up this week so homework gets done?',
      items: [
        { title: 'Give the phone a place outside the room', body: 'The kitchen counter or a charger on the landing. Out of reach works better than face down on the desk, because there is nothing to glance at.' },
        { title: 'Agree a homework time', body: 'Pick the same time each school day, such as after a snack. When it is the same every day, there is less to argue about.' },
        { title: 'Work in short blocks', body: 'Twenty five minutes of work, then five minutes on the phone, then back. A timer they can see does the telling for you.' },
        { title: 'Silence it on a schedule', body: 'Most phones have a do not disturb or focus mode that can switch on at a set time. Set it up together so they know what is silenced and when.' },
        { title: 'Sit nearby at first', body: 'Read, cook or do your own work in the same room. Being close lets you help with a stuck question before it becomes a reason to reach for the phone.' },
      ],
    },
    byAge: {
      q: 'How do homework and the phone change between 9 and 15?',
      items: [
        { age: 'Ages 9 to 10', body: 'Homework is short and the first phone may not have arrived yet. This is the time to make it normal that phones stay out of homework, while the stakes are a spelling test.' },
        { age: 'Ages 11 to 13', body: 'Secondary school brings more homework, often set online, and the class chat is busiest in the evening. Keep the phone out and let them use a laptop for the work.' },
        { age: 'Ages 14 to 15', body: 'Revision for exams needs long stretches of attention. Help them plan the blocks and let them choose the breaks. Rules they set themselves hold better at this age.' },
      ],
    },
    avoid: {
      q: 'What makes the phone and homework fight worse?',
      items: [
        { title: 'Face down on the desk', body: 'It feels like a fair compromise. The phone is still in reach, and every buzz still breaks the thread.' },
        { title: 'Taking the phone for the whole evening', body: 'It turns homework into the thing that costs them their friends. A phone that comes back after each block is easier to give up.' },
        { title: 'Standing over them', body: 'Checking every few minutes teaches a child to look busy. Sit nearby, offer help, and look at the work at the end.' },
      ],
    },
    why: { q: 'Why does homework take three hours with the phone nearby?', a: 'Getting into a piece of work takes a few minutes, and every message pulls a child back out of it. They answer, scroll for a minute, come back and have to find their place again. Do that twenty times and a forty minute task fills the evening. In an American study, 263 students from middle school to university were watched while they studied at home for fifteen minutes. On average they lasted less than six minutes before switching to something else, most often messages or social media. Adults lose the thread the same way. Most of us have learnt to put the phone out of sight when something needs doing. A child needs that done for them first, until it becomes a habit. That is why where the phone sits matters more than how hard they try.' },
    youngerHeading: 'How do I set up homework before the first phone?',
    script: { id: '3b45d704-f91e-4590-b4a4-de963ba31887', heading: 'What do I say when the phone is right beside the homework?' },
    sources: [{ name: 'Common Sense Media, Constant Companion: A Week in the Life of a Young Person\'s Smartphone Use, 2023', url: 'https://www.commonsensemedia.org/research/constant-companion-a-week-in-the-life-of-a-young-persons-smartphone-use' }, { name: 'Rosen, Carrier and Cheever, Facebook and texting made me do it: Media induced task switching while studying, Computers in Human Behavior 2013', url: 'https://doi.org/10.1016/j.chb.2012.12.001' }],
  },
  {
    slug: 'phones-at-the-dinner-table',
    apps: ['whatsapp', 'tiktok', 'youtube'],
    question: 'How do we keep phones off the dinner table?',
    description: 'Mealtimes are the one time most families are in the same room. A protected mealtime that is the same for everyone, grown ups included, agreed together.',
    ages: 'Ages 4 to 15',
    intro: 'Make meals phone free for everyone at the table, grown ups included, and agree it together so it is a family rule. Dinner is often the only time in the day when the whole family is in one room. A phone at the table takes away the easy talk that happens there. The American Academy of Pediatrics names the dinner table as one of the places in a home to keep free of screens.',
    issueKey: 'mealtime_phones',
    printables: ['table-talk-cards', 'family-tech-rules'],
    published: '2026-11-28',
    updated: '2026-12-16',
    // The full answer, 16 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 4).
    worksHeading: 'What keeps phones off the table',
    plain: { response: 'Make it a family rule and start with yourself. A child asked to put their phone away while a parent checks theirs hears that the rule is about who is in charge. Give every phone a place to go during meals, such as a basket or the charger in the hall. Agree what happens when someone has to take a call, because sometimes someone will. Then make the meal worth being at. One good question each does more than the rule does.', prevent: 'If a tablet comes to the table now, swap it for a story or a game of I spy, a little at a time. Keep your own phone away from meals while your children are small, so they never see it there. Then when the first phone arrives at ten or eleven, it comes into a house where nobody brings one to dinner.' },
    steps: {
      q: 'What can I do this week to get phones off the table?',
      items: [
        { title: 'Give the phones somewhere to go', body: 'A basket on the side or the charger in the hall. Everyone\'s goes there before the food is served, yours included.' },
        { title: 'Agree it at a calm moment', body: 'Bring it up at a weekend breakfast, away from a row about it. Ask what they think is fair, and write down what you agree.' },
        { title: 'Name the exceptions', body: 'A parent on call, or a lift that needs sorting out. Say what counts, so an exception does not turn up every night.' },
        { title: 'Bring a question to the table', body: 'Something easy to answer, such as the best and worst part of the day. It fills the gap the phone leaves.' },
        { title: 'Start with one meal a day', body: 'Tea on school days first, then weekends. One meal where the rule holds is worth more than three where it slips.' },
      ],
    },
    byAge: {
      q: 'How does the phone free table change between 4 and 15?',
      items: [
        { age: 'Ages 4 to 7', body: 'The screen at the table is usually a tablet that gets a meal eaten. Swap it for talk a little at a time, and keep the meal short.' },
        { age: 'Ages 8 to 10', body: 'Set the rule before the first phone arrives, so the table is already phone free when it comes. Let them call it out when you break it. Being allowed to catch you makes the rule feel fair.' },
        { age: 'Ages 11 to 15', body: 'Friends message at teatime and they will feel the pull. Keep the rule the same for everyone, and let them check their messages once the meal is over.' },
      ],
    },
    avoid: {
      q: 'What makes phones at the table harder to shift?',
      items: [
        { title: 'One rule for them, another for you', body: 'It is the quickest way to lose the rule. If you need your phone, say why and step away from the table to use it.' },
        { title: 'Grabbing the phone mid meal', body: 'It turns dinner into the fight you were trying to avoid. A reminder of the rule, said once and calmly, works better.' },
        { title: 'Turning the meal into an interview', body: 'If the only questions are about marks and untidy rooms, the phone is easier company. Keep the hard talks for another time.' },
      ],
    },
    why: { q: 'Why does a phone at the table matter so much?', a: 'For many families dinner is the one part of the day when everyone is in the same room with nowhere else to be. The talk there is often small, and that is the point. It is where you hear about the friend who fell out with someone and the teacher who was unfair. In a Canadian experiment, 304 adults met friends or family for a meal at a cafe. The groups who kept their phones out on the table enjoyed it a little less, and felt more distracted, than the groups whose phones were silenced and put in a box. Those were adults, and the difference was modest. Dinner comes round every day, though, which is why it is worth protecting.' },
    youngerHeading: 'How do I keep the table screen free before the first phone?',
    script: { id: '07ab2111-5c25-4e58-87c4-dfbd9dd148aa', heading: 'What do I say when the phone keeps coming out at dinner?' },
    sources: [{ name: 'American Academy of Pediatrics, HealthyChildren.org, How to Make a Family Media Plan', url: 'https://www.healthychildren.org/English/family-life/Media/Pages/How-to-Make-a-Family-Media-Use-Plan.aspx' }, { name: 'Dwyer, Kushlev and Dunn, Smartphone use undermines enjoyment of face to face social interactions, Journal of Experimental Social Psychology 2018', url: 'https://doi.org/10.1016/j.jesp.2017.10.007' }],
  },
  {
    slug: 'child-got-round-parental-controls',
    apps: ['youtube', 'tiktok', 'roblox', 'snapchat'],
    question: 'My child got round the parental controls. What now?',
    description: 'Controls without agreement invite workarounds. Move to oversight your child can see and helped set, with repair rather than punishment when it slips.',
    ages: 'Ages 9 to 15',
    intro: 'Put the controls back on with your child in the room, and agree what they are for. Finding out they got round them can feel like a betrayal. It is very common, and it tells you something useful: the controls were a wall to climb, and your child never agreed to the rule behind them. Oversight they can see and helped set lasts longer than a lock, and a slip is a reason to talk.',
    issueKey: 'controls_bypassed',
    published: '2026-11-28',
    updated: '2026-12-15',
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 2).
    worksHeading: 'What to do after they get round the controls',
    plain: { response: 'Start again, openly. Ask how they did it, and thank them when they tell you, because you have just learned where the gap is. Then set the controls again together: what each one does, why it is there, and when it will be loosened. Agree one consequence for next time and keep it small. The controls are a fence around the garden. What keeps a child safe is the talking that goes on inside it.', prevent: 'Talk about parental controls at seven or eight, as something you set together. Show them the screen, explain each setting, and say that the limits loosen as they show they can manage. By twelve the settings are familiar, and there is less reason to climb over them.' },
    steps: {
      q: 'What can I do this week about the parental controls?',
      items: [
        { title: 'Ask how, before you ask why', body: 'Changing the clock, a second account, a friend\'s login, your passcode watched over your shoulder. Knowing the route tells you what to fix, and asking with interest keeps them talking.' },
        { title: 'Find out what they wanted', body: 'Often it is one thing: a game after the limit, or a chat everyone else is in. If the need is fair, change the rule, and the reason to get round it goes.' },
        { title: 'Change every passcode', body: 'Pick ones they have not seen you type, and close the gap they used.' },
        { title: 'Set it up again side by side', body: 'Go through each setting on the screen together and say what it does. A child who knows what is on their device has less to push against.' },
        { title: 'Put a review date on it', body: 'Agree when you will look again, perhaps at the start of each term, and what would earn more freedom by then.' },
      ],
    },
    byAge: {
      q: 'How do parental controls change between 9 and 15?',
      items: [
        { age: 'Ages 9 to 11', body: 'You set most of it, and explain each part. Workarounds at this age are usually curiosity or copying a friend, and a calm reset is enough.' },
        { age: 'Ages 12 to 13', body: 'They can often outwit the software, so the agreement has to carry more of the weight. Trade tight limits for ones they helped choose and can see.' },
        { age: 'Ages 14 to 15', body: 'Move from blocking towards a few fixed points, such as phones out of bedrooms overnight, with the rest left to them and checked openly. The controls should be coming off in stages by now.' },
      ],
    },
    avoid: {
      q: 'What makes children work harder to get round the controls?',
      items: [
        { title: 'Tightening everything overnight', body: 'A harder lock with no conversation is a better puzzle. They solve it, and now you are in a contest.' },
        { title: 'Watching in secret', body: 'Children who find hidden monitoring tend to hide more. If you are checking something, tell them what and why.' },
        { title: 'A long ban', body: 'A month without the phone feels endless to a twelve year old, and it leaves them nothing to earn back. A short consequence they knew about in advance is easier to keep to.' },
      ],
    },
    why: { q: 'Why do children get round parental controls?', a: 'Because a limit they had no part in is a problem to be solved, and children are good at solving problems. The methods are shared at school and in videos, and changing the clock to beat a downtime setting is a common one. Most of the time the control was doing a job that a conversation should have done. Software can hold a boundary your child has accepted. It cannot make them accept it.' },
    youngerHeading: 'How do I introduce controls so this is less likely?',
    script: { id: 'a47c6520-77a6-4ce6-be8f-9371300e6d0e', heading: 'What do I say when I put the controls back on?' },
  },
  {
    slug: 'child-sneaking-phone',
    apps: ['snapchat', 'whatsapp', 'tiktok', 'instagram'],
    question: 'What do I do if my child is sneaking their phone?',
    description: 'A second device, a hidden account, a lie that grew. Why teenagers hide more when they feel watched, and what makes telling you worth more than hiding.',
    ages: 'Ages 11 to 15',
    intro: 'Start by finding out why, before you decide what happens next. Catching your child with a phone they were not meant to have is a gut punch, and the first thing most of us want to do is take it away. How you handle this one decides whether you hear about the next one. In a Swedish study of 703 fourteen year olds, what parents knew about their teenager\'s life came mostly from what the teenager chose to tell them.',
    issueKey: 'sneaking',
    published: '2026-11-28',
    updated: '2026-12-15',
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 3).
    worksHeading: 'What works when you catch them sneaking the phone',
    plain: { response: 'Ask before you punish. Find out what they were doing and what the rule was stopping them from doing. The answer tells you whether the rule needs to change or the trust does. Keep any checking where they can see it, and tell them what you look at. If there is a consequence, keep it small and linked to what happened, such as handing the phone in earlier for a week. Then say what makes honesty worth it: if they come to you with a problem, telling you will never be what costs them the phone.', prevent: 'Make the promise before there is anything to hide. When the first device arrives, say that telling you about a problem will never be what loses it. Let them see trust turn into freedom as they get older, such as a later hand in time. A child with something to gain by being honest has less reason to hide.' },
    steps: {
      q: 'What can I do tonight if I have caught my child sneaking their phone?',
      items: [
        { title: 'Wait until you are calm', body: 'Nothing useful gets said in the first ten minutes. Tell them you know and that you will talk tomorrow, and leave it there for tonight.' },
        { title: 'Ask what they were doing', body: 'Most of the time it is friends or a game they were afraid to miss. Knowing which tells you what the rule was getting in the way of.' },
        { title: 'Look at the rule', body: 'A rule they had no say in is easier to break. Ask what they think would be fair, and change the parts that are out of date.' },
        { title: 'Make the checking visible', body: 'Say what you will look at and when. A child who knows how they are being checked has less reason to build a way round it.' },
        { title: 'Make telling you safe', body: 'Say it in so many words: if something goes wrong on the phone and you come to me, you keep the phone. Then keep to it the first time it is tested.' },
      ],
    },
    byAge: {
      q: 'How does sneaking a phone change between 11 and 15?',
      items: [
        { age: 'Ages 11 to 12', body: 'It is usually the phone under the pillow or an old tablet found in a drawer. Keep devices out of bedrooms overnight for everyone, and keep spare ones where you can count them.' },
        { age: 'Ages 13 to 14', body: 'Second accounts and borrowed phones appear, and the reason is usually friends. Talk about the account more than the lie, and ask what happens on it.' },
        { age: 'Age 15', body: 'They can get round most things you set up, so the rules only hold if they have agreed to them. Move towards fewer rules that they helped write, and look at them again on a set date.' },
      ],
    },
    avoid: {
      q: 'What makes the sneaking worse?',
      items: [
        { title: 'Taking the phone for a month', body: 'A long ban teaches them to hide better next time. It also cuts them off from their friends, which is a bigger punishment than you meant.' },
        { title: 'Checking in secret', body: 'If they find out, they learn that both of you are sneaking. In a three year Dutch study of 497 teenagers, feeling that parents were invading their privacy went with more secrecy, and with parents knowing less a year on.' },
        { title: 'Asking questions you already know the answer to', body: 'It sets a trap, and a cornered child lies again. Say what you know and start from there.' },
      ],
    },
    why: { q: 'Why would my child lie to me about their phone?', a: 'Sneaking a phone rarely means a child is turning into a liar. From about eleven, children start to see their phone and their messages as their own business. A rule about those things feels different from a rule about bedtime, and they are more likely to work round it than argue with it. The lie comes from wanting some say, and from fear of losing the phone if they ask and the answer is no. A Swedish study of 703 fourteen year olds and their parents found that what parents knew came mostly from what their teenager chose to tell them, more than from asking questions or setting controls. So the aim is a child who still tells you things. Rules they helped to set, checking they can see and a parent who stays calm when told something hard all make telling you the better choice.' },
    youngerHeading: 'How do I make sneaking less likely before the first phone?',
    script: { id: 'a3a6d534-0143-4378-a975-14a89cf4506f', heading: 'What do I say when I find out they have been sneaking it?' },
    sources: [{ name: 'Stattin and Kerr, Parental Monitoring: A Reinterpretation, Child Development 2000', url: 'https://doi.org/10.1111/1467-8624.00210' }, { name: 'Hawk, Keijsers and colleagues, Parental privacy invasion predicts reduced parental knowledge, Developmental Psychology 2013', url: 'https://doi.org/10.1037/a0029484' }],
  },
  {
    slug: 'teenager-screen-time-battle',
    question: 'How do I stop fighting with my teenager about screens?',
    description: 'At thirteen, a rule handed down reads as an intrusion. How to move from your rules to shared ones, with restrictions coming off as trust steps up.',
    ages: 'Ages 13 to 16',
    intro: 'Stop handing the rules down and start writing them together, with a date to look at them again. By thirteen most children see their phone as their own business, so a rule that arrives from above gets resisted and then hidden. The nightly fight is usually a sign that the rules are due to be shared.',
    issueKey: 'constant_battle',
    printables: ['jobs-board', 'screen-reset-journal'],
    published: '2026-11-28',
    updated: '2026-12-15',
    apps: ['tiktok', 'instagram', 'snapchat'],
    // The full answer, 15 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 3).
    worksHeading: 'What ends the nightly fight about screens',
    plain: { response: 'Sit down once, away from any argument, and rewrite the rules together. Keep a small number that are yours and do not move, such as phones out of bedrooms overnight. Let your teenager set part of the rest, and say what would show you they can handle more. When they keep to it, take a restriction off and tell them why. Put a date in the diary to look at the rules again, so changes happen at a meeting you both expect.', prevent: 'Hand over a little at a time from eight or nine. Start with rules that are yours, then rules you agree together, then one or two they run alone. If each birthday brings a bit more say, thirteen is one more step and the handover is already half done.' },
    steps: {
      q: 'What can I try this week to stop the screen time fights?',
      items: [
        { title: 'Pick a calm moment', body: 'A car journey or a walk works better than the kitchen at ten at night. Say you want to redo the rules because they are older now.' },
        { title: 'Ask what they think is fair', body: 'Let them go first and listen to the end. You will often hear something more reasonable than you expected, and they will have been heard.' },
        { title: 'Keep your fixed rules few', body: 'Two or three that protect sleep and safety, with the reason for each. A short list you always keep is worth more than a long one you sometimes enforce.' },
        { title: 'Write it down and set a review date', body: 'One page you both agree, with a date a month or two away. A complaint in the meantime has somewhere to go.' },
        { title: 'Take something off when it is earned', body: 'When they have kept their side, remove a limit and name what earned it. Rules that only ever tighten give them nothing to work towards.' },
      ],
    },
    byAge: {
      q: 'How do screen rules change between 13 and 16?',
      items: [
        { age: 'Age 13', body: 'Most of the rules are still yours, and that is fine. Start by giving them one to set themselves, and explain the reason for each one you keep.' },
        { age: 'Ages 14 to 15', body: 'Move to shared rules, where they propose and you agree or adjust. Expect them to test the edges, and treat a slip as a reason to talk.' },
        { age: 'Age 16', body: 'Most of the choices are theirs now, with a couple of house rules that apply to everyone. Your part is to notice and to ask, more than to control.' },
      ],
    },
    avoid: {
      q: 'What makes the fights with a teenager worse?',
      items: [
        { title: 'Changing the rules in the middle of a row', body: 'A rule made in anger is usually too harsh, and you end up backing down. Say you will talk about it at the next review, and leave it.' },
        { title: 'My house, my rules', body: 'It ends the conversation and moves the phone use out of your sight. They still use it, and you stop hearing about it.' },
        { title: 'Taking the phone as the answer to everything', body: 'For a teenager the phone is their friends. Losing it over something unrelated feels unjust, and what they learn is to hide things.' },
      ],
    },
    why: { q: 'Why does every screen rule turn into a fight at this age?', a: 'Because your teenager has moved the phone into the part of life they think is theirs to run. That is ordinary growing up. Teenagers push for more say over their friends and their time, and parents let go more slowly than teenagers would like. In a small American study of teenagers and their parents, the teenagers counted more things as their own business than their parents did. The issues that came up most often were the ones in between, part house rule and part personal choice, and a phone is one of those. A rule handed down in that gap feels like an intrusion, however sensible it is. The usual result is an argument first and hiding afterwards. What changes it is a say. A teenager who helped write a rule is keeping their own decision when they follow it. You still hold the few limits that matter, and you hold them with far less noise.' },
    youngerHeading: 'How do I avoid the battle before the teenage years?',
    script: { id: 'e93312a7-b1e3-4b35-bfdf-eaf4d33d5616', heading: 'What do I say when my teenager says the rules are unfair?' },
    sources: [{ name: 'Smetana and Asquith, Adolescents\' and parents\' conceptions of parental authority and personal autonomy, Child Development 1994', url: 'https://doi.org/10.1111/j.1467-8624.1994.tb00809.x' }],
  },
  {
    slug: 'child-talks-to-ai-chatbot-like-a-friend',
    question: 'What if my child talks to an AI chatbot like a friend?',
    description: 'A voice that is always patient and never critical is easy to lean on. What to ask first, and why more real contact comes before asking them to stop.',
    ages: 'Ages 11 to 16',
    intro: 'Start by asking what they use it for and who else is in their week, then build more real contact before you ask them to stop. A chatbot is always there and never loses patience, so it is easy to see why a child might lean on one. In an Internet Matters survey of 1,000 UK children in 2025, 64 percent of 9 to 17 year olds had used an AI chatbot. Of those, 35 percent said talking to one feels like talking to a friend.',
    issueKey: 'ai_friend',
    published: '2026-11-28',
    updated: '2027-01-02',
    apps: ['character-ai', 'chatgpt', 'snapchat'],
    // The full answer, 16 December 2026 (plans/2026-12-14-guides-full-answer-plan.md, week 4).
    worksHeading: 'What helps when your child leans on an AI chatbot',
    plain: { response: 'Be curious first. Ask them to show you the chatbot and what they talk to it about, and listen without laughing. Often it is homework help, or something to talk to when they are bored. If it has become where they take their worries, ask what makes it easier than a person. Then add people before you take anything away: a club, a cousin, time with you that has no agenda. Say plainly what a chatbot is. It can sound caring, but it cannot care back, and it can be wrong.', prevent: 'Have the first AI conversation together, at eight or nine. Ask it a question side by side and talk about how it got the answer. Agree that AI can explain and quiz, while the answers stay theirs. Say early what it is: clever with words and with no feelings at all. Then it arrives as a tool before it arrives as a friend.' },
    steps: {
      q: 'What can I do this week if my child talks to a chatbot like a friend?',
      items: [
        { title: 'Ask them to show you', body: 'Sit with them and let them show you the app and a chat they are happy to share. Ten minutes of watching tells you more than an hour of questions.' },
        { title: 'Find out what it is for', body: 'Homework, boredom, worry and loneliness are different problems. Ask which it is. If it is suicide or self harm, call 111 and choose mental health, or 999 if life is at risk.' },
        { title: 'Check the age rules together', body: 'Some companion apps are for adults only. Read the age rules with your child. If it is for adults, agree together how it comes off.' },
        { title: 'Add one real thing to the week', body: 'A club, or a regular evening out with you. The chatbot matters less when the week has more people in it.' },
        { title: 'Keep it out of the bedroom at night', body: 'Late at night is when a worried child talks longest to something that never gets tired. Charge devices outside the bedroom.' },
      ],
    },
    byAge: {
      q: 'How does leaning on a chatbot change between 11 and 16?',
      items: [
        { age: 'Ages 11 to 12', body: 'It often starts with the AI built into Snapchat or a homework helper. Talk about what AI is before it turns into a friend: a program that predicts words, which can sound kind without feeling anything.' },
        { age: 'Ages 13 to 14', body: 'Companion apps and role play bots appeal at this age, and some are built to keep them talking. Ask which ones they use and what they like about them.' },
        { age: 'Ages 15 to 16', body: 'They may use it to rehearse a hard conversation or think through a feeling, and that can help. Ask whether it ever takes the place of talking to someone, and keep the door open for the times it does.' },
      ],
    },
    avoid: {
      q: 'What makes leaning on a chatbot worse?',
      items: [
        { title: 'Mocking it', body: 'Calling it weird or sad teaches them to hide it. The feeling behind it is real, even if the friend is not.' },
        { title: 'Banning it overnight', body: 'If the chatbot has been their comfort, taking it away leaves a gap. Build up the people first. The exception is one that turns sexual or encourages self harm: stop it now and stay close.' },
        { title: 'Reading their chats in secret', body: 'If they find out, they stop telling you things. Ask to look together, and agree what you will look at.' },
      ],
    },
    why: { q: 'Why would my child treat a chatbot like a friend?', a: 'A chatbot is always awake and never bored with you. It answers in seconds and it agrees easily. For a child who finds people hard, or who is lonely for a while, that is a strong pull. In the same survey, one in eight children who used chatbots said they did so because they had no one else to talk to. Among children with special educational needs or a health condition it was nearly a quarter, although that group was small. A chatbot cannot notice if your child stops eating or seems low, and it cannot ring anyone. It can also be wrong and sound completely sure. That is why the aim is to put more people around your child, and the app comes second.' },
    youngerHeading: 'How do I introduce AI before it becomes a friend?',
    script: { id: 'd41aac74-8cb0-49fe-81b8-d0b49fee4694', heading: 'What do I say when they talk to a chatbot like a friend?' },
    sources: [{ name: 'Internet Matters, Me, Myself and AI, 2025', url: 'https://www.internetmatters.org/hub/research/me-myself-and-ai-chatbot-research/' }],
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
    printables: ['say-this', 'feelings-cards'],
    // Headings that name the topic (search review, 21 December 2026): these
    // four still read "What works" and "If your child is younger".
    worksHeading: 'What to say after you have shouted',
    youngerHeading: 'How do I say sorry to a child under five?',
    published: '2026-12-08',
    updated: '2026-12-21',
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
