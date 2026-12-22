// The words of the weekly notes (lib/email/note-plan.ts picks and orders them).
//
// EVERY FIGURE HERE WAS CHECKED ON 22 DECEMBER 2026, and the limits are in the
// copy, not only in this comment. Before changing a number open its source.
// Traps already found: Hiniker's outcome figures come from 28 diary families,
// not 55; the 11% is of children who USE AI; the sleep figure is odds; Ofcom's
// 58% for WhatsApp is self reported use in the past four weeks.
//
// Shape: the finding with its number, what it cannot tell you, one thing to
// try, the words. No dashes, no invented scenes, nothing about other families.

import type { NoteId } from './note-plan'

export type Note = {
  subject: string
  preview: string
  paragraphs: string[]
  /** One thing to do, small enough for tonight. */
  tryThis?: string
  /** What to say, in the parent's own mouth. */
  say?: string
  /** How this connects to the app. A thing the app does today. */
  inApp: string
  sources: { name: string; url: string }[]
}

const OFCOM_2026 = {
  name: 'Ofcom, Children and Parents: Media Use and Attitudes, 2026',
  url: 'https://www.ofcom.org.uk/online-safety/protecting-children/younger-phone-owners-the-rise-of-ai-and-consumption-over-creation-our-latest-look-at-uk-childrens-media-lives',
}

export const NOTES: Record<NoteId, Note> = {
  endings: {
    subject: 'Does the five minute warning work?',
    preview: '28 mothers wrote down what happened every time a screen went off.',
    paragraphs: [
      'Researchers at the University of Washington asked 28 mothers of young children to keep a diary for two weeks. They wrote down what happened each time a screen went off.',
      'Children were less upset when the programme or game finished by itself than when a parent ended it. They were more upset when they had been given a warning first.',
      'It’s a small study, and mothers may have warned more on the days they could already see trouble coming. So there’s no need to give up on warnings. But if yours seem to make things worse, you’re not imagining it.',
    ],
    tryThis: 'Before it goes on, agree where it stops: the end of this episode, or the end of this match. Turn autoplay off, so the episode really does end.',
    say: 'We’re stopping when this one finishes. You tell me when the music comes on.',
    inApp: 'The app has the words for switching off at your child’s age, and what to say when they still say no.',
    sources: [{ name: 'Hiniker and others, University of Washington, 2016', url: 'https://www.washington.edu/news/2016/05/05/two-minute-warnings-make-kids-screen-time-tantrums-worse/' }],
  },
  calming: {
    subject: 'When the tablet stops the tears',
    preview: 'It works. Here is what a study of 422 young children found next.',
    paragraphs: [
      'You’re in the supermarket, they’re in bits, and the phone is in your pocket. It works, too, which is why it’s so hard not to.',
      'A US study followed 422 children aged three to five. Where a device was often used to calm a child down, boys and very active, impulsive children tended to have bigger emotional reactions three months later.',
      'The link was small, and parents were describing their own children, so it can’t prove the device caused it. It also isn’t about putting a film on while you cook tea. It’s about using a screen to stop the upset.',
    ],
    tryThis: 'Pick a small upset, not a big one. Stay next to them for two minutes before any screen comes out, say what you think they’re feeling, and wait.',
    say: 'You’re really cross that we have to go. I’m staying right here.',
    inApp: 'The app has the words for the meltdowns and tantrums at this age.',
    sources: [{ name: 'Radesky and others, JAMA Pediatrics, 2023', url: 'https://jamanetwork.com/journals/jamapediatrics/fullarticle/2799042' }],
  },
  spending: {
    subject: 'Half of young gamers have spent money in a game',
    preview: 'And about a third of those say they often regret it.',
    paragraphs: [
      'Ofcom surveyed 2,205 children aged 8 to 17 across the UK. Of those who had played a game in the last month, 53% had spent money in one.',
      'About a third of the spenders (32%) said they often regret what they buy. More of them (67%) said they enjoyed it. So if you go in saying it was a waste of money, they may well not agree with you.',
    ],
    tryThis: 'Take your saved card off the console or app store. Then agree one amount for the month and buy it as a gift card, so there’s a clear point where it runs out.',
    say: 'You’ve got five pounds for games this month. You choose what it goes on. When it’s spent, we wait until next month.',
    inApp: 'The app has the words for the next time they ask, and for agreeing an amount together.',
    sources: [{ name: 'Ofcom, Children’s online spending and potential financial harm, 2025', url: 'https://www.ofcom.org.uk/siteassets/resources/documents/online-safety/research-statistics-and-data/online-services-research/childrens-online-spending-and-potential-financial-harm-quantitative-research.pdf' }],
  },
  phone: {
    subject: '56% at ten, 83% at eleven',
    preview: 'When the phone arrives, and the one rule to have ready.',
    paragraphs: [
      'In the UK 56% of ten year olds have their own mobile phone. At eleven it’s 83%. That’s Ofcom, this year.',
      'A US study of 10,588 children looked at what goes along with having a smartphone. Twelve year olds who had one had about 1.6 times the odds of getting too little sleep, which meant under nine hours a night.',
      'It can’t say the phone was the cause, and the researchers call the effects small. But where the phone sleeps is a much easier rule to start on the first night than to bring in a year later.',
    ],
    tryThis: 'Choose the place where every phone in the house charges overnight, yours included. If they haven’t got one yet, start with yours.',
    say: 'Phones sleep in the kitchen in this house. Mine does too.',
    inApp: 'The app walks you through getting ready for a first phone, and the settings to change on the day it arrives.',
    sources: [OFCOM_2026, { name: 'Barzilay and others, Pediatrics, 2026', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13289678/' }],
  },
  'group-chat': {
    subject: 'The class WhatsApp group',
    preview: 'What to agree before it starts pinging.',
    paragraphs: [
      '58% of 8 to 14 year olds in the UK told Ofcom they’d used WhatsApp in the past four weeks. WhatsApp’s own minimum age is 13.',
      'What goes wrong in a class group is often ordinary. Someone gets left out, or everyone piles in on one person, or a message gets passed on to somebody it was about.',
      'It’s also where the plans for Saturday get made, so staying out of it costs them something as well.',
    ],
    tryThis: 'Sit next to them and open WhatsApp’s privacy settings. Set Groups to My contacts, so a stranger can’t add them. Then agree what they’ll do when it turns unkind: put it down and come and find you.',
    say: 'If something in there upsets you, come and show me. You won’t lose the phone for telling me.',
    inApp: 'The app has the words for being left out, for a chat that turns nasty, and for the first message from someone they don’t know.',
    sources: [OFCOM_2026],
  },
  'parent-phone': {
    subject: 'What teenagers say about our phones',
    preview: '46% say a parent is distracted by theirs. The parents’ answer was lower.',
    paragraphs: [
      'Pew asked American teenagers whether a parent is ever distracted by their phone when they’re trying to talk to them. 46% said at least sometimes. Asked about themselves, 31% of parents said it happens regularly.',
      'Those were 13 to 17 year olds in America, so it can’t tell you what your child thinks. You could ask them.',
      'It’s also the one screen rule at home you can start without anybody agreeing to it, because it’s about your phone.',
    ],
    tryThis: 'Pick one half hour a day, tea or the walk home, when your phone stays in your bag. Tell them you’re doing it and let them catch you out.',
    say: 'Mine’s going away until we’ve eaten. If you see me pick it up, tell me.',
    inApp: 'Every stage of the plan has a line about your phone as well as theirs.',
    sources: [{ name: 'Pew Research Center, How Teens and Parents Approach Screen Time, 2024', url: 'https://www.pewresearch.org/internet/2024/03/11/how-teens-and-parents-approach-screen-time/' }],
  },
  ai: {
    subject: 'Who they ask when they don’t ask you',
    preview: 'One in ten young AI users have used it as someone to talk to.',
    paragraphs: [
      'Of the UK 8 to 17 year olds who use AI, 11% say they’ve used it as someone to talk to, or as a friend. That’s from Ofcom, this year.',
      'So most of them haven’t, and it’s no reason to stop them getting help with fractions. But a chatbot is awake at midnight and always has an answer, which makes it an easy place to take the question they’d find hard to ask you.',
    ],
    tryThis: 'Ask it something together. Choose a question you both know the answer to, and see what it gets right and what it gets wrong.',
    say: 'It’s good at explaining things. It doesn’t know you like I do, so bring me the big ones.',
    inApp: 'The app has what to agree about AI at each age, and the words for when they treat it like a friend.',
    sources: [OFCOM_2026],
  },
  last: {
    subject: 'This is the last note',
    preview: 'Five notes, and I said I’d stop.',
    paragraphs: [
      'This is the fifth note, so I’ll stop here.',
      'I built Guided Childhood to do the rest of it with you: a plan for your child’s age, the words for the arguments you’re having, and their own app where jobs earn the screen time you’ve agreed.',
      'If it isn’t for you, that’s fine, and I hope something in the notes was useful. If there’s one thing at home that’s still driving you up the wall, reply and tell me what it is. It comes to me.',
    ],
    inApp: 'You can have a look round before you decide anything.',
    sources: [],
  },
}
