import { AGE_NOTES, stageFor } from '@/lib/app-safety/ages'
import { AGES as APP_AGES, aAge, type Age } from '@/lib/app-safety/types'

import { SCREEN_AGES, screenTitle, type ScreenAge } from './paths'
import type { ScriptKey, SourceKey } from './shared'

// HOW MUCH SCREEN TIME: ONE PAGE PER AGE, 4 TO 15.
//
// Accurate first. UK guidance gives a number only for under 5s: the
// Department for Education's 2026 guidance says to try to keep screen time to
// one hour a day for 2 to 5 year olds, less if possible, with no screens in
// the hour before bed and none in bedrooms or at mealtimes. For school age
// children no UK body sets a number: the UK Chief Medical Officers found the
// research "insufficiently conclusive" (2019) and the RCPCH sets no number and formally endorses no screen time resources.
// Every source is in lib/age-questions/shared.ts with what it says, read at the
// source on 28 November 2026. The pages never invent a figure to fill the gap.
//
// So the first sentence answers the question honestly (the hour for four and
// five, no UK number after that) and names what matters more at that age; the
// rest is the pathway: what they are doing, how it ends, sleep, the device
// issues that age brings (lib/content/device-issues.ts) with their scripts,
// the star quest and the agreement.
//
// What makes each page its own: the stage (Foundation, Builder, Explorer,
// Shaper), the school year and what changes that year (AGE_NOTES from six,
// written here for four and five, which the app pages do not cover), and a
// different "what matters more than minutes" for every year.

export type ScreenNote = {
  /** School years, for four and five, which AGE_NOTES does not cover. */
  years?: string
  /** What changes this year, for four and five. AGE_NOTES has six onwards. */
  changes?: string
  /** The first sentence: what UK guidance says at this age, and what matters more. */
  answer: string
  description: string
  hubLabel: string
  /** What matters more than minutes at this age. */
  matters: { title: string; text: string }
  /** What they are doing on screens at this age. */
  doing: string
  /** How screen time ends at this age. */
  ending: string
  /** Sleep, at this age. */
  sleep: string
  /** DEVICE_ISSUES keys, the commonest at this age first. */
  issues: string[]
  guides: string[]
  /** App safety slugs. Ages 4 and 5 link the app's page, the rest its age page. */
  apps: string[]
  next: string
  scripts: [ScriptKey, ScriptKey]
  sources: SourceKey[]
}

const NO_NUMBER = (age: number) => `No UK guidance sets a daily number of minutes for ${aAge(age)}`

export const SCREEN_NOTES: Record<ScreenAge, ScreenNote> = {
  4: {
    years: 'Nursery or Reception',
    changes: 'At four most children are starting school, and the end of the school day brings big feelings home with it. Feelings run the show more than rules do at this age, so how a screen ends matters as much as how long it ran.',
    answer: 'For a 4 year old, UK government guidance says to try to keep screen time to one hour a day, less if possible, with no screens in the hour before bed and none in bedrooms or at mealtimes. What matters as much as the hour is who is with them and how it ends.',
    description: 'UK guidance for under 5s says about one hour a day at 4, less if possible. What matters as much: who is with them, how it ends, and bedtime.',
    hubLabel: 'About an hour a day, by UK guidance for under 5s',
    matters: { title: 'Who is with them, and how it ends', text: 'At four a screen goes best shared, short and chosen together. The one habit worth breaking is the screen as the way an upset child calms down. Occupying them with a programme while you cook is fine; when they are upset, the calming tool is your voice and your arms.' },
    doing: 'One slow paced programme chosen together, with autoplay off, rather than a feed that picks the next thing for them. The government guidance also says to avoid fast, social media style videos and AI toys at this age.',
    ending: 'Let the programme end it, not you. Agree the stopping point before it starts, let the episode finish, and let them press the off button themselves.',
    sleep: 'The government guidance for under 5s says to avoid screens for the hour before bed and to keep bedrooms free from screens. A bedtime story takes the screen\'s place.',
    issues: ['transition_off', 'device_as_calm', 'autoplay'],
    guides: ['meltdown-when-screen-time-ends', 'stop-autoplay-video-after-video', 'angry-after-screen-time'],
    apps: ['youtube-kids', 'netflix'],
    next: 'Set up a charging spot in the kitchen or hallway tonight, so devices never sleep in bedrooms in your house.',
    scripts: ['tears', 'twoMinute'],
    sources: ['under5s', 'under5sNews', 'hiniker'],
  },
  5: {
    years: 'Reception or Year 1',
    changes: 'At five the school day takes everything they have, and the morning has the least slack of any hour. A screen before school turns every job that follows into an ending.',
    answer: 'For a 5 year old, the 2026 government guidance for children aged 2 to 5 says to try to keep screen time to one hour a day, less if possible, and after five no UK guidance sets a number at all. What matters as much at five is the order of the day.',
    description: 'UK guidance for ages 2 to 5 says about one hour a day, less if possible. At 5 the order of the day matters as much: screens after school jobs.',
    hubLabel: 'About an hour a day, and screens after the jobs',
    matters: { title: 'The order of the day', text: 'Screens after the jobs, never before them. A child who gets the tablet before they are dressed has to come off it to get out of the door, which is the hardest ending of the day. After school, a short screen that stops at a natural point and then food usually goes better than a long one that ends at teatime.' },
    doing: 'Slow paced programmes they can tell you about afterwards. Ask what happened in it; if they cannot say, autoplay was probably doing the choosing.',
    ending: 'The same stopping point every day, set by the programme or a timer they can see, so the screen ends because it ended rather than because you said so.',
    sleep: 'No screens in the hour before bed, and none in bedrooms or at mealtimes, as the guidance for under 5s puts it.',
    issues: ['morning_screens', 'transition_off', 'cannot_self_occupy'],
    guides: ['meltdown-when-screen-time-ends', 'stop-autoplay-video-after-video', 'phones-at-the-dinner-table'],
    apps: ['youtube-kids', 'netflix'],
    next: 'Make the morning rule tonight: the tablet is what happens when shoes are on, if there is time.',
    scripts: ['morning', 'tears'],
    sources: ['under5s', 'under5sNews', 'cmo'],
  },
  6: {
    answer: `${NO_NUMBER(6)}, so the useful measure is what they watch and what they see you do: a programme chosen together with a real end, and a parent who puts their own phone away too.`,
    description: 'No UK guidance sets a number of minutes for a 6 year old. What matters more: what they watch, how it ends, and what they see you do with your phone.',
    hubLabel: 'No UK number: what they watch, and what you model',
    matters: { title: 'What they see you do', text: 'Six year olds copy. The rule that holds is one the whole house keeps: when their screen time ends, your phone goes away too. Say your own stopping out loud, so they hear what it sounds like: I am stopping because the episode finished.' },
    doing: 'Autoplay off on every device, and a short playlist chosen together, so one more video never becomes their fault.',
    ending: 'Let them press the off button. An ending they do is easier than one done to them, and it is the habit the console and the phone will need later.',
    sleep: 'Devices sleep outside bedrooms. The UK Chief Medical Officers advise leaving phones outside the bedroom at bedtime, and at six that is easy to make simply how the house works.',
    issues: ['autoplay', 'parent_phone', 'transition_off'],
    guides: ['stop-autoplay-video-after-video', 'phones-at-the-dinner-table', 'meltdown-when-screen-time-ends'],
    apps: ['youtube-kids', 'roblox', 'minecraft'],
    next: 'Turn autoplay off on every screen in the house this week, together, and tell them why.',
    scripts: ['twoMinute', 'bored'],
    sources: ['cmo', 'rcpch'],
  },
  7: {
    answer: `${NO_NUMBER(7)}, so the useful measure is how screen time ends and what happens after it: whether they can stop without a battle, and find something to do once it is off.`,
    description: 'No UK guidance sets a number of minutes for a 7 year old. What matters more: how screen time ends, and what they do when it goes off.',
    hubLabel: 'No UK number: how it ends, and what comes after',
    matters: { title: 'What happens when it goes off', text: 'Bored straight after a screen is normal, and it passes. A list of things to do that your child made themselves, on paper, gives the next thing a home that belongs to them.' },
    doing: 'Games and programmes that stop at a natural point. A feed has no end of its own, so it needs one agreed.',
    ending: 'Agree the stopping point before the screen goes on, and let it do the ending. In a diary study of screen endings with younger children, warned endings were followed by more upset, not less.',
    sleep: 'Screens off well before bed, and every device charging outside the bedroom, the adults\' included.',
    issues: ['cannot_self_occupy', 'transition_off', 'post_screen_crash'],
    guides: ['meltdown-when-screen-time-ends', 'angry-after-screen-time', 'stop-autoplay-video-after-video'],
    apps: ['roblox', 'minecraft', 'youtube-kids'],
    next: 'Make the after screens list together this weekend: five things they like doing, written or drawn by them, stuck up where the tablet charges.',
    scripts: ['refusing', 'bored'],
    sources: ['cmo', 'rcpch', 'hiniker'],
  },
  8: {
    answer: `${NO_NUMBER(8)}, so the useful measure is the structure: a small amount of time that is theirs, extra time they earn, and protected times like meals and bedtime that nobody can buy.`,
    description: 'No UK guidance sets a number of minutes for an 8 year old. What works instead: time that is theirs, time they earn, and times nobody can buy.',
    hubLabel: 'No UK number: time that is theirs, time they earn',
    matters: { title: 'A structure agreed once', text: 'At eight the daily five more minutes row starts, because a rule that can be negotiated gets negotiated. Agree the structure once with your child in the room, then let the timer be the referee and step out of the doorway.' },
    doing: 'Online games turn social at eight, with chat, friends lists and money inside the game. Play one with them before you set any limit on it.',
    ending: 'In a match, stop at the end of the match, agreed before it starts. A clock time landing in the middle of one asks them to lose on purpose.',
    sleep: 'Consoles and tablets charge outside the bedroom, so the bedroom rule already exists by the time there is a phone.',
    issues: ['negotiation', 'gaming_stop', 'holiday_creep'],
    guides: ['screen-time-arguments', 'child-cannot-stop-gaming', 'roblox-robux-spending'],
    apps: ['roblox', 'minecraft', 'fortnite'],
    next: 'Write three screen rules together this week, and let your child suggest one of them.',
    scripts: ['fiveMore', 'midMatch'],
    sources: ['cmo', 'rcpch'],
  },
  9: {
    answer: `${NO_NUMBER(9)}, so the useful measure is how they are afterwards: whether screen time leaves them settled or snappy, and what it pushed out of the day.`,
    description: 'No UK guidance sets a number of minutes for a 9 year old. What matters more: how they are after screens, and what screen time pushes out.',
    hubLabel: 'No UK number: how they are afterwards',
    matters: { title: 'How it leaves them', text: 'Note their mood before and after screens for one week, then share what you noticed as an observation rather than a verdict. Shorter, predictable sessions with the next thing named before the screen goes on are the change worth trying before cutting the total.' },
    doing: 'Nine year olds can understand how an app makes money, and knowing it changes how they see the next video. Ask how they think their favourite one pays for itself.',
    ending: 'Name the next thing before the screen goes on: tea, the park, a bath. Ending into something is easier than ending into nothing.',
    sleep: 'Devices charge in the kitchen overnight. Ask it as a family question: where should our devices sleep?',
    issues: ['post_screen_crash', 'autoplay', 'negotiation'],
    guides: ['angry-after-screen-time', 'stop-autoplay-video-after-video', 'screen-time-arguments'],
    apps: ['youtube', 'roblox', 'brawl-stars'],
    next: 'Keep a one week note of their mood before and after screens, then talk about it together.',
    scripts: ['mood', 'refusing'],
    sources: ['cmo', 'rcpch'],
  },
  10: {
    answer: `${NO_NUMBER(10)}, so the useful measure is what screens push out: homework, sleep and time together, in the year before a phone usually arrives.`,
    description: 'No UK guidance sets a number of minutes for a 10 year old. What matters more: homework, sleep and the habits a first phone will arrive into.',
    hubLabel: 'No UK number: homework, sleep, and the phone ahead',
    matters: { title: 'What it pushes out', text: 'Homework grows in Year 5 and Year 6, and a device in the room turns forty minutes into an evening of switching. A homework window with the screen in another room, agreed rather than enforced, is the habit secondary school will need.' },
    doing: 'Games with friends online, and often the first ask for a phone. What you agree for screens now becomes the default the phone arrives into.',
    ending: 'Set the timer to the match rather than the minute, and agree the finishing line before they start.',
    sleep: 'Have the bedroom rule conversation this year, before there is a phone: devices sleep in the kitchen, yours too.',
    issues: ['homework_displacement', 'gaming_stop', 'post_screen_crash'],
    guides: ['phone-and-homework', 'child-cannot-stop-gaming', 'when-should-my-child-get-a-phone'],
    apps: ['youtube', 'fortnite', 'whatsapp'],
    next: 'Agree a homework window this week: devices in another room until the work is done, the same for everyone at the table.',
    scripts: ['midMatch', 'phoneSleeps'],
    sources: ['cmo', 'rcpch'],
  },
  11: {
    answer: `${NO_NUMBER(11)}, so the useful measure is sleep: whether the phone, the group chat and the games stay out of the bedroom at night.`,
    description: 'No UK guidance sets a number of minutes for an 11 year old. What matters more at 11: sleep, where the phone charges, and the group chat at night.',
    hubLabel: 'No UK number: sleep and where the phone charges',
    matters: { title: 'Sleep first', text: 'At eleven the phone often arrives with secondary school, and the class group chat is still awake at eleven at night. Children with a phone or tablet in the bedroom at night tend to sleep less, even when the device sits unused. That is an association across many studies rather than proof, but it is why where the phone sleeps matters more than the daily total.' },
    doing: 'Group chats, videos and games with friends. Teach what to do when a group chat turns before the first one does.',
    ending: 'Endings get harder once the screen is social. Agree a time the group goes quiet for your child, and let the phone go to its charger then.',
    sleep: 'The phone charges outside the bedroom from the first night it exists, so the kitchen is where it lives rather than somewhere it gets sent.',
    issues: ['night_phone', 'class_group_chat', 'homework_displacement'],
    guides: ['phone-in-bedroom-at-night', 'class-whatsapp-group', 'phone-and-homework'],
    apps: ['whatsapp', 'youtube', 'tiktok'],
    next: 'Choose where the phone sleeps tonight, with your child, and put the charger there.',
    scripts: ['phoneSleeps', 'classGroup'],
    sources: ['cmo', 'rcpch', 'carter'],
  },
  12: {
    answer: `${NO_NUMBER(12)}, so the useful measure is what the feed is doing: what it shows them, and how they feel after it.`,
    description: 'No UK guidance sets a number of minutes for a 12 year old. What matters more at 12: what the feed shows them and how they feel after it.',
    hubLabel: 'No UK number: what the feed shows them',
    matters: { title: 'What the feed shows them', text: 'Twelve is when feeds start learning what a child pauses on. Sitting with them for ten minutes, curious rather than checking, tells you more than any total: why do you think it showed you that?' },
    doing: 'More videos and more messages, a year before most apps set their own minimum age. A plain no tends to move it out of sight.',
    ending: 'Let them set one of the limits this year and agree how it ends: a time, a number of videos or the end of a game, written down.',
    sleep: 'The phone still sleeps outside the bedroom. Late night chats are the hardest thing to put down at twelve.',
    issues: ['post_screen_crash', 'social_media_request', 'night_phone'],
    guides: ['angry-after-screen-time', 'what-age-social-media', 'phone-in-bedroom-at-night'],
    apps: ['tiktok', 'youtube', 'snapchat'],
    next: 'Open their favourite app together for ten minutes this week and ask what they think it has learned about them.',
    scripts: ['mood', 'phoneToBed'],
    sources: ['cmo', 'rcpch'],
  },
  13: {
    answer: `${NO_NUMBER(13)}, so the useful measure is who sets the rule: at thirteen, limits they helped write tend to hold, where limits handed down get resisted or hidden.`,
    description: 'No UK guidance sets a number of minutes for a 13 year old. What matters more at 13: rules they help write, updated on a date rather than in a row.',
    hubLabel: 'No UK number: rules they help write',
    matters: { title: 'Who sets the rule', text: 'Teenagers see their own phone use as their own business, so a rule imposed tends to be resisted, then hidden. Move to shared rules: they set part of it, restrictions come off as trust grows, and the rules change on a date rather than in a row.' },
    doing: 'Social accounts, gaming with friends and messaging. Ask about the people they do it with, who matter more at this age than any app.',
    ending: 'Agree endings they manage themselves, with one time the phone goes to its charger that is the same for the whole house.',
    sleep: 'Phones to bed outside the bedroom, the adults\' too. A night window nobody can buy stops it becoming a nightly argument.',
    issues: ['constant_battle', 'night_phone', 'controls_bypassed'],
    guides: ['teenager-screen-time-battle', 'phone-in-bedroom-at-night', 'child-got-round-parental-controls'],
    apps: ['instagram', 'snapchat', 'discord'],
    next: 'Ask your child to set one screen rule this week, and agree to try it for a month.',
    scripts: ['negotiating', 'updating'],
    sources: ['cmo', 'rcpch'],
  },
  14: {
    answer: `${NO_NUMBER(14)}, so the useful measure is focus and sleep: whether notifications break up homework, and whether the phone keeps them up.`,
    description: 'No UK guidance sets a number of minutes for a 14 year old. What matters more at 14: notifications during homework, and the phone at night.',
    hubLabel: 'No UK number: focus, notifications and sleep',
    matters: { title: 'Every buzz is a switch', text: 'At fourteen homework grows and GCSE options arrive, and a phone buzzing beside the books costs more than the minutes it is used. Notifications off for a homework window, with the phone in another room, protects the work without anyone counting minutes.' },
    doing: 'Messaging, videos and gaming late into the evening, and more privacy from you. A calm question gets you further than checking in secret.',
    ending: 'The evening ends when the phone goes to its charger, at a time you agreed together and keep yourself.',
    sleep: 'Phone to bed outside the bedroom, unasked. A cheap alarm clock in their room removes the usual reason for keeping it there.',
    issues: ['notifications_study', 'night_phone', 'constant_battle'],
    guides: ['phone-and-homework', 'phone-in-bedroom-at-night', 'teenager-screen-time-battle'],
    apps: ['snapchat', 'discord', 'twitch'],
    next: 'Set up a homework focus mode together this week, with the settings chosen by them.',
    scripts: ['notifications', 'updating'],
    sources: ['cmo', 'rcpch'],
  },
  15: {
    answer: `${NO_NUMBER(15)}, so the useful measure is whether they can manage it themselves: sleep and focus through the exam years, with limits they set and you back.`,
    description: 'No UK guidance sets a number of minutes for a 15 year old. What matters more at 15: sleep, focus for exams, and limits they set themselves.',
    hubLabel: 'No UK number: limits they set themselves',
    matters: { title: 'Handing it over', text: 'At fifteen they will soon set every limit for themselves. The best preparation is practice: they choose the limits for revision weeks and school nights, and you talk about how it went rather than whether they kept to it.' },
    doing: 'Revision, messaging, gaming and AI tools. Ask what each one gives them and what it costs them, and tell them the same about your own phone.',
    ending: 'They choose the stopping point. Your part is noticing out loud, kindly, when it slips, and asking what would help.',
    sleep: 'Sleep is worth protecting in the exam years. The phone charging outside the bedroom is still the rule most worth keeping, now as their own choice.',
    issues: ['notifications_study', 'cannot_stop_self', 'night_phone'],
    guides: ['phone-and-homework', 'teenager-screen-time-battle', 'child-talks-to-ai-chatbot-like-a-friend'],
    apps: ['chatgpt', 'snapchat', 'steam'],
    next: 'Ask them to plan their own phone rules for exam weeks and show you the plan.',
    scripts: ['notifications', 'phoneToBed'],
    sources: ['cmo', 'rcpch'],
  },
}

/** What changes this year: AGE_NOTES from six, this file's own words for four and five. */
export function screenChanges(age: ScreenAge): { years: string; changes: string } {
  const own = SCREEN_NOTES[age]
  if (own.years && own.changes) return { years: own.years, changes: own.changes }
  const note = AGE_NOTES[age as Age]
  return { years: note.years, changes: note.changes }
}

/** True where the app safety pages have an age page for this age (6 to 15). */
export const hasAppAgePage = (age: number) => (APP_AGES as readonly number[]).includes(age)

/** What UK guidance says at this age, one paragraph, for the guidance section and the FAQ. */
export function guidanceLine(age: ScreenAge): string {
  if (age <= 5) {
    return 'The Department for Education published guidance for parents of under 5s in March 2026. For children aged 2 to 5 it says to try to keep screen time to one hour a day, less if possible, to avoid screens in the hour before bed, and to keep bedrooms and mealtimes free from screens. It is the only UK guidance with a number in it.'
  }
  return `No UK body sets a daily screen time number for ${aAge(age)}. The UK Chief Medical Officers looked at the research in 2019 and found it "insufficiently conclusive" to set guidelines on how much screen use is best. The Royal College of Paediatrics and Child Health sets no number either: its 2019 guide has been superseded and archived, and it does not currently formally endorse any screen time resources. The one UK number, an hour a day, comes from the 2026 guidance for children aged 2 to 5.`
}

/** What the UK guidance does say at every age, beyond minutes. */
export function guidanceAdvice(age: ScreenAge): string {
  return age <= 5
    ? 'The same guidance suggests swapping screens for stories at bedtime and for conversation, music or table games at meals.'
    : 'What the Chief Medical Officers did advise was practical: screen free meal times, and "Leave phones outside the bedroom when it is bedtime."'
}

export type Faq = { q: string; a: string }

/** The questions on the page, word for word as shown, for FAQPage. */
export function screenFaqs(age: ScreenAge): Faq[] {
  const n = SCREEN_NOTES[age]
  return [
    { q: screenTitle(age), a: n.answer },
    { q: `Is there official UK screen time guidance for ${aAge(age)}?`, a: `${guidanceLine(age)} ${guidanceAdvice(age)}` },
    { q: `What matters more than minutes at ${age}?`, a: `${n.matters.text} ${n.doing}` },
    { q: `How do I end screen time without a fight at ${age}?`, a: n.ending },
    { q: `Should my ${age} year old have screens in their bedroom?`, a: n.sleep },
  ]
}

/** The stage line under "What changes at N". */
export function screenStageLine(age: ScreenAge): string {
  const stage = stageFor(age)
  const { years } = screenChanges(age)
  return `Most ${age} year olds are in ${years}. In Guided Childhood that is Stage ${stage.id}, ${stage.name}: ${lowerFirst(stage.focus)}.`
}

export { SCREEN_AGES }

function lowerFirst(s: string): string {
  return s ? s[0].toLowerCase() + s.slice(1) : s
}
