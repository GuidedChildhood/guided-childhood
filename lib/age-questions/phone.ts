import { fullBanActive } from '@gc/shared/social-media-law'
import { PHONE_GUIDANCE_SOURCE } from '@gc/shared/phone-guidance'
import { AGE_NOTES, stageFor } from '@/lib/app-safety/ages'
import { BAN_SOURCE_URL } from '@/lib/app-safety/ban-2027'
import { aAge } from '@/lib/app-safety/types'

import { PHONE_AGES, phoneTitle, type PhoneAge } from './paths'
import type { ScriptKey, SourceKey } from './shared'

// SHOULD MY CHILD HAVE A PHONE: ONE PAGE PER AGE, 8 TO 14.
//
// Never a yes or a no (non negotiable 1). The first sentence of every page is
// a pathway for that age: what a child of that age is usually ready for (no
// phone yet, a basic phone, a smartphone with limits, a smartphone with
// agreed guidelines), then what to have in place first and the next step.
//
// What makes each page its own and not the number swapped (the app safety
// pages' rule, lib/app-safety/ages.ts):
//
//   1. The stage. Builder (8 to 10) moves from a shared device toward a
//      supervised one, a basic phone not a smartphone; Explorer (11 and 12)
//      strongly prefers a basic phone; Shaper (13 to 15) is a smartphone with
//      agreed family guidelines (lib/content/stages.ts, `device`).
//   2. The school year and what it brings, from AGE_NOTES: the Year 6 phone
//      ask, the Year 7 group chat, the thirteenth birthday.
//   3. The apps that age asks about, linked to their own age pages, with each
//      app's own minimum age from lib/app-safety/apps.ts.
//
// The proof path is the first_phone and night_phone device issues
// (lib/content/device-issues.ts) and their scripts, linked by their public
// pages. The one figure used, phone ownership at ten and eleven, is the Ofcom
// line the first phone guide already prints.

export type PhoneNote = {
  /** The first sentence: the pathway for this age. */
  answer: string
  /** Under 155 characters, for search. */
  description: string
  /** The short label on the hub. */
  hubLabel: string
  /** What a child of this age is usually ready for. */
  readyFor: string
  /** Which apps wait, by their own rules. */
  waits: string
  /** App safety slugs this age asks about, the commonest first. */
  apps: string[]
  /** The family agreement step, for this age. */
  agreement: string
  /** Where the phone sleeps, for this age. */
  sleeps: string
  /** When they say everyone else has one. */
  everyone: string
  /** The one next step this month. */
  next: string
  /** Two scripts from lib/age-questions/shared.ts. */
  scripts: [ScriptKey, ScriptKey]
  /** Guide slugs (lib/content/guides.ts) worth reading next. */
  guides: string[]
  sources: SourceKey[]
}

export const PHONE_NOTES: Record<PhoneAge, PhoneNote> = {
  8: {
    answer: 'At 8, most children are ready for a shared family tablet in a shared room rather than a phone of their own, with a basic phone that only calls and texts if they are often somewhere without you.',
    description: 'At 8 most children are ready for a shared tablet, not a phone of their own. What to build first, which apps wait, and the next step for your family.',
    hubLabel: 'A shared tablet, a basic phone only if needed',
    readyFor: 'Eight is a year for practising on screens you share: games with friends, videos chosen together, a tablet that lives in the kitchen. If your child walks to a club alone or moves between two homes, a basic phone that calls and texts the family covers the real need without an app store. A smartphone of their own can wait while the habits it will need are built on shared screens.',
    waits: 'TikTok, Snapchat, Instagram and WhatsApp each set their own minimum age at 13, so the social apps wait. The asks at eight are usually games, which makes Roblox and Minecraft the apps worth looking at first.',
    apps: ['roblox', 'minecraft', 'youtube-kids'],
    agreement: 'Write three screen rules together and let your child suggest one of them. A rule they helped write is the first line of the family agreement a phone will arrive into later.',
    sleeps: 'Every device charges in the kitchen overnight, the grown ups\' phones too. Set it now, before there is a phone, and it is simply how the house works.',
    everyone: 'At eight it is rarely true yet. Ask who has one and what they do on it. The answer is usually a game, which tells you what your child is really asking for.',
    next: 'This month, ask your child what they would want a phone for, and write the answer down. You will use it when the real ask comes in a year or two.',
    scripts: ['everyone', 'phoneSleeps'],
    guides: ['when-should-my-child-get-a-phone', 'roblox-robux-spending', 'screen-time-arguments'],
    sources: [],
  },
  9: {
    answer: 'At 9, most children are ready for shared family devices rather than a phone of their own, plus a basic phone that calls and texts once they start walking to school or a club on their own.',
    description: 'At 9 a basic phone fits the first walk to school alone, while the smartphone and social apps wait. What to agree first and the next step.',
    hubLabel: 'A basic phone for the first journeys alone',
    readyFor: 'The first journeys alone often start at nine, and that is the honest reason for a first phone at this age: to reach you. A basic phone, or an old phone of yours with no app store and no browser, does that job. A full smartphone brings feeds and group chats with it, and those are far easier to add later than to take away.',
    waits: 'TikTok, Snapchat, Instagram and WhatsApp all set 13 as their own minimum age. The ask at nine is often one particular app because of one friend, so open that app\'s page for nine year olds together before you answer.',
    apps: ['roblox', 'youtube', 'whatsapp'],
    agreement: 'Agree what any phone is for before it exists: calls home, the journey, maybe a few named games. Write it on one page and both sign it.',
    sleeps: 'Devices sleep in the kitchen, yours included. Ask it as a family question rather than a rule: where should our devices sleep?',
    everyone: 'Usually one friend has one. Ask how that friend uses it, then talk about the phone your child needs for their own week rather than the one their friend has.',
    next: 'Try a calls only phone for the walk to school for one term, then look at how it went together at half term.',
    scripts: ['everyone', 'firstSocial'],
    guides: ['when-should-my-child-get-a-phone', 'what-age-social-media', 'stop-autoplay-video-after-video'],
    sources: [],
  },
  10: {
    answer: 'At 10, if your child needs to reach you, they are usually ready for a phone that calls and texts, while the smartphone and its apps wait and you write the plan together.',
    description: 'At 10 a phone that calls and texts covers the journey and calls home. The Year 6 plan to write first, where it sleeps, and which apps wait.',
    hubLabel: 'A phone that calls and texts, if one is needed',
    readyFor: 'Ten is when the first phone conversation usually starts. Ofcom found phone ownership rises from 56 percent at ten to 83 percent at eleven, the year children move to secondary school. A phone that calls and texts gives them the journey and the calls home while the apps wait. If your child already has a smartphone, start from there, with downloads set to need your approval. Year 5 is the year to write the plan, while it is still a plan.',
    waits: 'Social media and WhatsApp each set 13 as their own minimum age, and the class group chat often starts in Year 6 anyway. Decide how you will handle the group before the invitation arrives, not on the night it does.',
    apps: ['whatsapp', 'youtube', 'fortnite'],
    agreement: 'Write the Year 6 phone plan together: what the phone is for, what it is not for yet, and the date you will look at the plan again.',
    sleeps: 'Where the phone sleeps is decided before the first night: in the kitchen, on its own charger, next to yours.',
    everyone: 'In Year 6 it starts to be close to true, so say so. Then turn it into planning: what would the phone be for, and what would need to be in place first?',
    next: 'Sit down with your child this month and write what the first phone is for and what waits. Ten minutes now saves the argument in the week the phone arrives.',
    scripts: ['year6Plan', 'phoneSleeps'],
    guides: ['when-should-my-child-get-a-phone', 'class-whatsapp-group', 'phone-in-bedroom-at-night'],
    sources: ['ofcom'],
  },
  11: {
    answer: 'At 11, most children starting secondary school are ready for a first phone for the journey and keeping in touch, either a basic phone or a smartphone with limits, while the social apps wait.',
    description: 'At 11 most children starting secondary school are ready for a first phone with limits. What to agree first, where it sleeps and the group chat.',
    hubLabel: 'A first phone for secondary school, with limits',
    readyFor: 'By eleven most of the class has a phone: Ofcom puts ownership at 83 percent. A basic phone is the gentlest start. A smartphone with limits works too, if downloads need your approval and the screen time settings are on from the first day. Our stage for eleven and twelve recommends a basic phone over a smartphone wherever it fits your family.',
    waits: 'WhatsApp sets its own minimum age at 13 in the UK, and so do TikTok, Snapchat and Instagram. The class group chat often arrives in the first week of Year 7 all the same, so agree what happens when a group turns unkind before one does.',
    apps: ['whatsapp', 'snapchat', 'tiktok'],
    agreement: 'Write the agreement before the phone arrives: when it is used, where it charges, and that telling you about a problem will never cost them the phone.',
    sleeps: 'The phone charges outside the bedroom from the first night, so the kitchen is where it lives rather than somewhere it gets sent later.',
    everyone: 'At eleven they are mostly right, and agreeing with them costs you nothing. Then talk about what kind of phone, and what comes with it.',
    next: 'Say the no confiscation promise out loud before the box is opened: if anything goes wrong online, telling you will never cost them the phone.',
    scripts: ['year6Plan', 'classGroup'],
    guides: ['when-should-my-child-get-a-phone', 'class-whatsapp-group', 'phone-in-bedroom-at-night'],
    sources: ['ofcom'],
  },
  12: {
    answer: 'At 12, a phone that calls and texts still suits most children, or a smartphone with limits they helped set if you are both ready for one, while the social apps wait and you plan the years to 16 together.',
    description: 'At 12 a basic phone suits most children, or a smartphone with limits they helped set. What to agree now, where the phone sleeps and the next step.',
    hubLabel: 'A basic phone, or a smartphone with limits',
    readyFor: 'If your child already has a phone, twelve is the year to move from your settings to shared ones: they suggest a limit, you agree it, and you look at it again in a month. If they do not have one yet, a basic phone, or a smartphone where downloads need your approval, is still a calm place to start.',
    waits: 'TikTok, Snapchat, Instagram, WhatsApp and Discord all set their own minimum age at 13. The pull towards them is strong now, and a plain no tends to send the account out of sight, where a plan you both know keeps it in the open.',
    apps: ['snapchat', 'tiktok', 'instagram', 'discord'],
    agreement: 'Update the agreement with them in the room, and add what will change as they get older and what will not, so each step is one you both planned.',
    sleeps: 'The phone still sleeps outside the bedroom. Twelve is when late night group chats start, and a phone within reach of the pillow is the hardest one to put down.',
    everyone: 'Swap the argument about the app for a question: what would they do on it, and who with? Their answer tells you which settings matter first.',
    next: 'Open their favourite app together for ten minutes and ask why they think it showed them that. Curious, not checking.',
    scripts: ['noConfiscation', 'teenAccount'],
    guides: ['what-age-social-media', 'group-chat-turned-nasty', 'phone-in-bedroom-at-night'],
    sources: [],
  },
  13: {
    answer: 'At 13, most children are ready for a smartphone with guidelines you agreed together, and the years to 16 are for practice: group chats, games and how a feed chooses what to show.',
    description: 'At 13 most children are ready for a smartphone with agreed guidelines. What to practise in the years to 16, what to agree, and what still waits.',
    hubLabel: 'A smartphone with agreed family guidelines',
    readyFor: `Thirteen is the age ${fullBanActive ? 'most messaging apps set' : 'most big apps set today'}, which means a child can sign up, not that every child is ready to. A smartphone with guidelines you agreed together suits most thirteen year olds. Add things one at a time rather than all at once, so you can both see how each one sits in their week.`,
    waits: 'On our pathway, social media waits for 16, whatever age an app sets. Some features wait longer by the apps\' own rules too: TikTok sets 16 for direct messages, and Character AI sets 16 in the UK. Check the app\'s page for thirteen year olds together.',
    apps: ['instagram', 'snapchat', 'tiktok', 'discord'],
    agreement: 'Rewrite the agreement together for the teenage years: fewer rules, more of them set by your child, and a date each term to look at it again.',
    sleeps: 'Phones go to bed outside the bedroom, the adults\' phones too. At thirteen it lands better as a house rule than as one aimed at them.',
    everyone: 'By now much of their year does, so say so. If they already have a social account, keep it in the open and go through it side by side. If they do not, ask what they would want one for, and whether a group chat or a game does that already.',
    next: 'Check that any account they already have uses their real date of birth, so the teen protections are on, and go through the settings side by side.',
    scripts: ['teenAccount', 'phoneToBed'],
    guides: ['what-age-social-media', 'child-sneaking-phone', 'phone-in-bedroom-at-night'],
    sources: [],
  },
  14: {
    answer: 'At 14, most children are ready for their own smartphone with rules you agree together and some they set themselves, and the work moves from limits to trust.',
    description: 'At 14 most children are ready for their own smartphone with rules agreed together and some they set. How to hand over, and where the phone sleeps.',
    hubLabel: 'Their own smartphone, rules shared with them',
    readyFor: 'At fourteen privacy from parents matters more, and checking up in secret can cost the trust that keeps them talking. A smartphone with guidelines they helped write, loosened as they show they can manage it, is where most families are.',
    waits: 'Character AI sets 16 in the UK, and some apps keep features such as live streaming for older users. The question at fourteen is less which app and more how it leaves them feeling.',
    apps: ['snapchat', 'instagram', 'discord', 'character-ai'],
    agreement: 'Hand over one rule each term: they set it, you agree to it, and at the end of term you both say how it went.',
    sleeps: 'Phone to bed, unasked. Fourteen year olds keep the rule best when it is the same for everyone in the house and nobody has to ask for the phone at night.',
    everyone: 'At fourteen the ask is usually for a new app or a later night rather than a phone. Ask what it would give them before you say anything about what it might cost.',
    next: 'Swap one check for one calm question a week about what they have seen online, with no consequence for the answer.',
    scripts: ['noConfiscation', 'phoneToBed'],
    guides: ['teenager-screen-time-battle', 'child-sneaking-phone', 'stranger-messaged-my-child'],
    sources: [],
  },
}

export type Faq = { q: string; a: string }

/**
 * What the government has said that touches a phone at this age, in one place so
 * the day either thing changes is one edit. Primary ages get the smartphone
 * advice (a plan to consult, shared/phone-guidance.ts); 11 and up get the age 16
 * change (shared/social-media-law.ts), whose wording follows the law flag.
 */
export function policyLine(age: PhoneAge): { text: string; url: string; label: string } {
  if (age <= 10) {
    return {
      text: 'In December 2026 the government said it will consult on guidance advising that children of primary school age should not have smartphones. It is advice still to be written rather than a law, and it does not mention phones that only call and text. If your child already has a smartphone, you have broken no rule.',
      url: PHONE_GUIDANCE_SOURCE,
      label: 'Read the announcement on gov.uk',
    }
  }
  return {
    text: fullBanActive
      ? 'In the UK social media platforms now have to keep under 16s off, so the years before 16 are for practice. Messaging and games sit outside that rule.'
      : 'The government plans to move the age for social media to 16 from 26 May 2027, once Parliament approves. Messaging and games sit outside that plan, so group chats are worth practising first.',
    url: BAN_SOURCE_URL,
    label: 'Read the announcement on gov.uk',
  }
}

/** The questions on the page, word for word as shown, for FAQPage. */
export function phoneFaqs(age: PhoneAge): Faq[] {
  const n = PHONE_NOTES[age]
  const who = aAge(age)
  return [
    { q: phoneTitle(age), a: n.answer },
    { q: `What kind of phone suits ${who}?`, a: n.readyFor },
    { q: `What should be in place before ${who} gets a phone?`, a: `${n.agreement} ${n.sleeps}` },
    { q: `Which apps should wait at ${age}?`, a: n.waits },
    { q: `What do I say when my ${age} year old says everyone else has a phone?`, a: n.everyone },
  ]
}

/** The stage line under "What changes at N", from the product's own stage. */
export function phoneStageLine(age: PhoneAge): string {
  const stage = stageFor(age)
  return `Most ${age} year olds are in ${AGE_NOTES[age].years}. In Guided Childhood that is Stage ${stage.id}, ${stage.name}, where the device step is: ${lowerFirst(stage.device)}.`
}

export { PHONE_AGES }

function lowerFirst(s: string): string {
  return s ? s[0].toLowerCase() + s.slice(1) : s
}
