// "Something happened" (feature B, 28 November 2026).
//
// The bad nights: a child saw something explicit, someone asked them for
// photos, someone is threatening to share images, they are being bullied, a
// stranger got in touch. A parent in that moment needs the next ten minutes,
// in order, before they need anything clever. So each playbook below is FIXED
// words, sent first and the same every time, the way CRISIS_OPENER and
// SAFEGUARDING_OPENER already are (lib/digi/safety.ts). DiGi's own reply
// follows, for the words to say to this child and what the next few days look
// like, and the route books two check ins (tomorrow, and three days on).
//
// Every step comes from the official advice (the NCA's sextortion page, the
// UKCIS guidance on nudes, CEOP, the IWF). Every route comes from
// lib/digi/uk-routes.ts, where each one is listed with where it was checked.
//
// Pure: no imports beyond the routes, so it is tested with no install
// (lib/digi/incident.test.ts).
import { routeLine, type RouteKey } from '@/lib/digi/uk-routes'

export type IncidentKey = 'explicit' | 'photos' | 'sextortion' | 'bullying' | 'stranger'

export interface Incident {
  key: IncidentKey
  /** The button, in the parent's words. */
  label: string
  /** The line the chat sends for them, so the thread reads as what happened. */
  message: string
  /** The next ten minutes, in order. Each is a bold lead in and one sentence. */
  steps: string[]
  routes: RouteKey[]
}

const STAY_CALM = '**Breathe first.** Your face matters more than your words right now. Calm tells them they were right to come to you.'

export const INCIDENTS: Record<IncidentKey, Incident> = {
  explicit: {
    key: 'explicit',
    label: 'They saw something explicit',
    message: 'Something happened: my child saw something explicit online.',
    steps: [
      STAY_CALM,
      '**Thank them for telling you.** Say it out loud. Whether they went looking or not changes nothing tonight.',
      '**Do not ask to see it again.** Do not search for it, and do not ask them to show you.',
      '**If it was a sexual image of a child, do not save or screenshot it.** Report the web address to the Internet Watch Foundation instead, anonymously. That is all they need.',
      '**Report it in the app.** Then put the device down together for tonight, not as a punishment, just a break.',
      '**Stay close.** What they saw can come back at odd moments. Tell them that is normal and they can always come back to you about it.',
    ],
    routes: ['iwf', 'imContent', 'childline'],
  },
  photos: {
    key: 'photos',
    label: 'Someone asked them for photos',
    message: 'Something happened: someone asked my child for photos.',
    steps: [
      STAY_CALM,
      '**Tell them they are not in trouble.** The person who asked is the one in the wrong.',
      '**Keep everything.** Do not delete the messages or the account. Note the username. If a photo was already sent, do not open, copy or forward it.',
      '**Do not reply, and do not confront them.** Do not pretend to be your child or try to catch the person out.',
      '**Then block and report in the app,** once you have the username and the messages kept.',
      '**Report it to CEOP.** If an image of your child has already been shared, Report Remove can get it taken down. If they have arranged to meet, call 999.',
    ],
    routes: ['ceop', 'reportRemove', 'imGrooming'],
  },
  sextortion: {
    key: 'sextortion',
    label: 'Someone is threatening to share images',
    message: 'Something happened: someone is threatening to share images of my child unless they pay or send more.',
    steps: [
      STAY_CALM,
      '**Do not pay, and do not send anything more.** Paying rarely stops it. If they have paid already, do not pay again.',
      '**Stop all contact.** No replies, no pleading, no arguing. Block them once you have kept the details.',
      '**Delete nothing.** Keep the messages, the username, the profile and any payment details. The police can use all of it.',
      '**Tell your child this is not their fault.** They are the victim of a crime. Say it more than once tonight.',
      '**Report it now.** CEOP, or the police on 101, or 999 if your child is at risk tonight. Report Remove can get images taken down.',
      '**Stay with them tonight.** This is frightening at any age. Childline and Samaritans are there any hour if they want someone else to talk to.',
    ],
    routes: ['ceop', 'police', 'reportRemove', 'childline'],
  },
  bullying: {
    key: 'bullying',
    label: 'They are being bullied online',
    message: 'Something happened: my child is being bullied online.',
    steps: [
      STAY_CALM,
      '**Listen before anything else.** Do not take the phone away. They told you, and that is the thing to protect.',
      '**Keep the evidence.** Screenshot the messages with the dates and names showing. Delete nothing.',
      '**Do not reply or confront tonight,** not the other child and not their parents. That rarely ends it and often makes it worse.',
      '**Block and report in the app** together, so your child decides alongside you.',
      '**Tell the school tomorrow,** the form tutor or head of year, with the screenshots. If the app does nothing within two days, Report Harmful Content. Threats of violence go to the police on 101, or 999 if your child is in danger.',
    ],
    routes: ['reportHarmful', 'police', 'childline', 'imBullying'],
  },
  stranger: {
    key: 'stranger',
    label: 'A stranger got in touch',
    message: 'Something happened: someone my child does not know has been contacting them.',
    steps: [
      STAY_CALM,
      '**Thank them for telling you.** Strangers count on children keeping it quiet.',
      '**Keep the messages and note the username.** Delete nothing yet.',
      '**Do not reply, and do not confront them.**',
      '**Then block and report in the app,** together.',
      '**If they asked for photos, asked to meet, sent anything sexual or asked your child to keep secrets, report it to CEOP.** If a meeting has been arranged, call 999.',
    ],
    routes: ['ceop', 'childline', 'imGrooming'],
  },
}

export const INCIDENT_KEYS = Object.keys(INCIDENTS) as IncidentKey[]

export function isIncidentKey(k: unknown): k is IncidentKey {
  return typeof k === 'string' && (INCIDENT_KEYS as string[]).includes(k)
}

/** The fixed words sent first: the next ten minutes, then where to report. */
export function incidentOpener(key: IncidentKey): string {
  const i = INCIDENTS[key]
  return [
    'Here are the next ten minutes, in order.',
    '',
    ...i.steps.map((s, n) => `${n + 1}. ${s}`),
    '',
    'Where to report, when you are ready:',
    '',
    ...i.routes.map(r => `- ${routeLine(r)}`),
    '',
    'Below are the words for your child.',
    '',
    '',
  ].join('\n')
}

/**
 * The same ten minutes with no reply from DiGi after them, for a parent whose
 * chats have run out for the day or whose free days are over (15 December
 * 2026). The steps and the routes are fixed words and cost nothing to send, so
 * a limit on a paid model is never a reason to hold them back from a parent on
 * the worst night. Only DiGi's own words for the child wait.
 */
export function incidentPlaybookOnly(key: IncidentKey): string {
  const i = INCIDENTS[key]
  return [
    'Here are the next ten minutes, in order.',
    '',
    ...i.steps.map((s, n) => `${n + 1}. ${s}`),
    '',
    'Where to report, when you are ready:',
    '',
    ...i.routes.map(r => `- ${routeLine(r)}`),
    '',
    PLAYBOOK_ONLY_CLOSE,
  ].join('\n')
}

export const PLAYBOOK_ONLY_CLOSE = 'These steps are yours whatever your plan, every time. DiGi\'s own words for your child are not part of this reply, because your chats are used up for now. If a child is in danger right now, call 999.'

// Typed rather than tapped: the same playbook, when the parent's own words
// make the situation plain. Checked in order, most urgent first, and only
// when the safeguarding check has already fired or the parent says it
// happened, so an ordinary question about photos is not met with a crisis.
const TYPED: [IncidentKey, RegExp][] = [
  ['sextortion', /\b(sextort\w*|blackmail\w*|threaten\w* to (share|post|send|leak)|(unless|or) (he|she|they|i) (pay|send)s?|pay(ing)? (them|him|her)\b.*\b(photo|picture|image|video)s?)/i],
  ['photos', /\b(asked|asking|pressur\w+|wants?) (her|him|them|my (son|daughter|child|kid)) (for|to send) (a |some )?(nude|naked|photo|pic|picture|image|selfie)s?/i],
  ['explicit', /\b(saw|seen|watched|came across|was sent|got sent) (some )?(porn\w*|something (explicit|sexual|disturbing|violent|graphic))/i],
  ['bullying', /\b(being bullied|cyber ?bully\w*|bullying (her|him|them)|bullied online)\b/i],
  ['stranger', /\b(stranger|an adult|someone (she|he|they) (do|does)n'?t know|a man|a grown up)\b.{0,40}\b(messag\w+|contact\w*|talk\w+ to|add\w*|follow\w*)\b/i],
]

export function inferIncident(text: string): IncidentKey | null {
  const t = (text ?? '').replace(/[’‘]/g, "'")
  for (const [key, re] of TYPED) if (re.test(t)) return key
  return null
}

/** What DiGi writes after the fixed steps. Goes last in the family context. */
export function incidentShape(key: IncidentKey): string {
  return `

THIS IS A "SOMETHING HAPPENED" MESSAGE (${INCIDENTS[key].label.toLowerCase()}). The parent has ALREADY been shown, above your reply, the next ten minutes step by step and the UK reporting routes with links. Do not repeat the steps or the routes, and do not contradict them. Write only this, under 160 words, in this order, with these bold lead ins:

**What to say to them tonight.** The exact words, in quotes, three or four short sentences, for this child's age: they are not in trouble, they did the right thing telling you, you will sort it out together. Never blame the child, never ask why they did it.

**The next few days.** Two or three plain lines: what to watch for (sleep, eating, not wanting to go to school, going quiet), and when to go to the GP or the school's Designated Safeguarding Lead.

Then one line saying you will check in tomorrow and again in a few days. Never allow or deny any app or device: if the device comes up, it is a pause together, never a confiscation as a punishment.
`
}

/** The two check ins booked after a "Something happened" reply. */
export function incidentFollowups(key: IncidentKey, childName: string | null): { days: number; question: string; context: string; suggestion: string; topic: string }[] {
  const who = childName?.trim() || 'your child'
  const what = INCIDENTS[key].label.toLowerCase()
  return [
    { days: 1, question: `How is ${who} today, after last night? Did you manage to report it, or is anything still stuck?`, context: `Something happened: ${what}.`, suggestion: 'Follow the next ten minutes and report it.', topic: 'online_safety_incident' },
    { days: 3, question: `A few days on, how is ${who} doing? Any change in sleep, eating or school?`, context: `Something happened: ${what}.`, suggestion: 'Watch for changes and stay close.', topic: 'online_safety_incident' },
  ]
}
