// The evidence on page two of each tonight sheet (2 January 2027).
//
// Every figure and finding was opened at its source on that day. "Read" means
// the document itself; "abstract" means only the summary was open to us, so
// the line says no more than the summary does. Ofcom and the NSPCC refuse
// automated reads, so neither is quoted here. Each sheet also says what the
// research does NOT show, because most of this is association or judgement
// and a parent deserves to know which. A second pass the same day checked each
// line against its source again and tightened thirteen of them. Held out on purpose, on every sheet:
// dopamine, addiction, "rewires the brain", and any claim a sheet of paper
// prevents harm.

import type { SheetFigure } from './sheets'

export type SheetScience = {
  /** What is going on, in plain words, and the finding behind it. */
  why: string
  whySource: string
  figure: SheetFigure
  figureLine: string
  figureSource: string
  works: string
  worksSource: string
  limit: string
  /** Where to go tonight if it is more than the sheet can hold. Takes the place of the check in box. */
  help?: { when: string; go: string }[]
}

const DSIT = 'DSIT, Children\u2019s Wellbeing Online, 2026' // read
const CC = 'Children\u2019s Commissioner for England, 2026' // read

export const SCIENCE: Record<string, SheetScience> = {
  'when-should-my-child-get-a-phone': {
    why: 'The first phone often comes with a new school, a longer journey and new friends, so it gets tied to belonging as well as safety.',
    whySource: 'From our guide to the first phone.',
    figure: { kind: 'people', lit: 3, of: 4 },
    figureLine: 'Three in four UK 10 to 12 year olds say they have their own smartphone.',
    figureSource: DSIT,
    works: 'The studies on age do not agree. A large American study linked owning a smartphone at 12 with less sleep and more low mood. A smaller five year study found no clear link with the age of the first phone.',
    worksSource: 'Barzilay and others, Pediatrics, 2026. Sun and others, Child Development, 2023.', // abstracts
    limit: 'No study we found shows one right age. Agreeing where the phone sleeps and what it is for is our judgement, not a proven recipe.',
  },
  'child-cannot-stop-gaming': {
    why: 'A match has its own ending, and a clock has no say in it. In interviews, children aged 4 to 9 found it hard to stop a game before they reached a point that felt finished.',
    whySource: 'Alsheail and others, Proceedings of the ACM on Human Computer Interaction, 2025.', // read
    figure: { kind: 'people', lit: 9, of: 10 },
    figureLine: 'Almost nine in ten UK 6 to 17 year olds play video games. Yours is in good company.',
    figureSource: CC,
    works: 'Stopping at the end of a match fits what children tell researchers, and agreeing it first means nobody has to decide in the middle of a game.',
    worksSource: 'The same interviews, with 13 children and 12 parents.',
    limit: 'No trial we found has tested it. Loving a game is not an addiction. That is a clinical diagnosis, so if gaming is pushing out sleep, school and friends for more than a few weeks, talk to your GP.',
  },
  'meltdown-when-screen-time-ends': {
    why: 'Stopping one thing and starting another is a skill, and it grows slowly. Children can follow one rule years before they can switch easily between two, and that is still developing at 13.',
    whySource: 'Davidson and others, Neuropsychologia, 2006. Measured with computer tasks, not tablets.', // abstract
    figure: { kind: 'people', lit: 2, of: 5 },
    figureLine: 'Two in five UK parents of children aged 5 and under say getting them to stop using a device causes conflict.',
    figureSource: 'Internet Matters, First Steps in a Digital World, 2026', // read
    works: 'In a small diary study, endings went more smoothly when screen time was part of a routine, or when the device ended it rather than a parent.',
    worksSource: 'Hiniker and others, CHI, 2016.', // read
    limit: 'It was 28 American families with children aged 1 to 5, and it shows a link, not a cause. For older children it is worth trying, not proven.',
  },
  'phone-in-bedroom-at-night': {
    why: 'In a study that filmed 79 young people aged 11 to 14, more screen time in bed went with less sleep that night, especially gaming and other interactive use.',
    whySource: 'Brosnan and others, JAMA Pediatrics, 2024.', // abstract
    figure: { kind: 'people', lit: 1, of: 3 },
    figureLine: 'About one in three UK 13 to 15 year olds say late at night is one of the main times they use social media.',
    figureSource: DSIT,
    works: 'When 12 to 19 year olds were asked to stop screens after 9pm on school nights, the more they cut down, the earlier and longer they slept.',
    worksSource: 'Perrault and others, Sleep, 2019.', // abstract
    limit: 'That study had no comparison group, and an early version saw no gain at 12 to 13. We found no trial of charging phones elsewhere. In the filmed study, screens before getting into bed were not linked to less sleep.',
  },
  'stranger-messaged-my-child': {
    why: 'Most of what a parent knows, their child chose to tell them. In a study of 703 Swedish 14 year olds, what parents knew came mainly from what the child told them freely.',
    whySource: 'Stattin and Kerr, Child Development, 2000. It was not about strangers online.', // abstract
    figure: { kind: 'people', lit: 1, of: 2 },
    figureLine: 'Half of UK 13 to 17 year olds who play video games say a stranger has messaged them while playing.',
    figureSource: CC,
    works: 'A review of 24 trials found school lessons on sexual abuse improved what children knew. The three that checked found no rise in anxiety.',
    worksSource: 'Walsh and others, Cochrane, 2015.', // abstract
    limit: 'Those lessons were mostly not about life online. Saving, reporting and blocking is official advice, not something a trial has tested.',
    help: [
      { when: 'Sexual or secretive', go: 'report it at ceop.police.uk.' },
      { when: 'A nude image', go: 'do not save, send or delete it. Report Remove at childline.org.uk/remove can help take it down.' },
      { when: 'Danger now', go: 'call 999. Childline, for your child: 0800 1111.' },
    ],
  },
  'group-chat-turned-nasty': {
    why: 'Being left out can hit harder at this age. In an experiment, being left out of a simple online game lowered teenage girls\u2019 mood more than it did adult women\u2019s.',
    whySource: 'Sebastian and others, Brain and Cognition, 2010. Girls and women only.', // abstract
    figure: { kind: 'people', lit: 1, of: 5 },
    figureLine: 'About one in five children aged 10 to 15 in England and Wales were bullied online in the past year. Almost one in five of those told nobody.',
    figureSource: 'Office for National Statistics, 2023', // read
    works: 'Involving parents helps, but only very slightly. A review of 11 studies found programmes that did so reduced cyberbullying.',
    worksSource: 'Wang and Jiang, Trauma, Violence and Abuse, 2023.', // abstract
    limit: 'Those were whole programmes, not one conversation. What to say on the first evening is our judgement.',
    help: [
      { when: 'In danger now', go: 'call 999.' },
      { when: 'Suicide or self harm', go: 'call 111 and choose mental health. In Northern Ireland, Lifeline is 0808 808 8000.' },
      { when: 'For your child to call', go: 'Childline, free, 0800 1111.' },
    ],
  },
  'child-talks-to-ai-chatbot-like-a-friend': {
    why: 'In an experiment, American 11 to 15 year olds read two chats. They rated the chatbot that talked like a friend as closer and more trustworthy than one that said AI has no feelings.',
    whySource: 'Kim and others, 2025. An early paper, not yet reviewed by other scientists.', // read, preprint
    figure: { kind: 'people', lit: 1, of: 3 },
    figureLine: 'Of UK 9 to 17 year olds who have used AI chatbots, about a third say it feels like talking to a friend.',
    figureSource: 'Internet Matters, Me, Myself and AI, 2025', // read
    works: 'We found no trial of what parents should do. Starting with curiosity, and adding real company to the week, is our best judgement.',
    worksSource: 'We looked on 2 January 2027.',
    limit: 'This study does not show that chatbots make children lonely. It may be that lonely children turn to them, so look at what is missing first. If worry or low mood lasts, talk to your GP.',
    help: [
      { when: 'Life at risk', go: 'call 999.' },
      { when: 'Suicide or self harm', go: 'call 111 and choose mental health, any hour. In Northern Ireland, Lifeline is 0808 808 8000.' },
      { when: 'For your child to call', go: 'Childline, free, 0800 1111.' },
    ],
  },
  'child-saw-something-upsetting-online': {
    why: 'After a frightening event, children with little support, or who try to push the thoughts away, are more likely to have post traumatic stress. That is a link, not proof of cause, and support is the part you can give.',
    whySource: 'Trickey and others, Clinical Psychology Review, 2012. A review of 64 studies of real events.', // abstract
    figure: { kind: 'people', lit: 1, of: 8 },
    figureLine: 'About one in eight UK 13 to 17 year olds had seen content promoting suicide or self harm in the past three months.',
    figureSource: CC,
    works: 'In a guided talk about a frightening event, children in 127 families reported low distress on average.',
    worksSource: 'McGuire and others, European Journal of Psychotraumatology, 2019.', // abstract
    limit: 'Those studies were of real events, not things seen on a screen, and about one child in eight found the talk hard. Staying calm and letting them lead is our judgement.',
    help: [
      { when: 'Life at risk', go: 'call 999. Childline, for your child: 0800 1111.' },
      { when: 'Suicide or self harm', go: 'call 111 and choose mental health, any hour. In Northern Ireland, Lifeline is 0808 808 8000.' },
      { when: 'A sexual image of a child', go: 'report it at iwf.org.uk.' },
    ],
  },
  'child-got-round-parental-controls': {
    why: 'In a three year Dutch study of 497 teenagers, feeling that parents invaded their privacy went with more secrets, and with parents knowing less a year later.',
    whySource: 'Hawk and others, Developmental Psychology, 2013.', // abstract
    figure: { kind: 'people', lit: 1, of: 10 },
    figureLine: 'About one in ten UK parents of 10 to 15 year olds say they know their child has used a VPN.',
    figureSource: DSIT,
    works: 'Controls are one part of a plan. A review found mixed results for parental controls, and little support for relying on them alone.',
    worksSource: 'Stoilova and others, Journal of Children and Media, 2023.', // abstract
    limit: 'It does not show that controls are useless, or that checking makes a child lie. It is a reason to let the agreement carry some of the weight.',
  },
  'teenager-screen-time-battle': {
    why: 'Teenagers see more of their life as their own business than their parents do, and a phone sits right in the gap. That is ordinary growing up.',
    whySource: 'Smetana and Asquith, Child Development, 1994. 68 American teenagers, before smartphones.', // abstract
    figure: { kind: 'bars', rows: [
      { label: 'It helps me feel connected', value: 85, shown: '85%' },
      { label: 'It makes me worry what others think', value: 41, shown: '41%' },
    ] },
    figureLine: 'What UK 13 to 15 year olds say about social media. Both can be true of the same child.',
    figureSource: DSIT,
    works: 'In 20 trials, mostly of students and adults, cutting back on social media improved wellbeing a little.',
    worksSource: 'Liu and others, Behavioral Sciences, 2025.', // abstract
    limit: 'Few of those trials were of teenagers, and hours alone cannot tell you how yours is doing. We found no trial of writing the rules together, so that is our judgement. If low mood lasts, talk to your GP.',
  },
}
