import type { Faq } from './phone'

// THE TWO HUBS: the question without an age, answered once, then every age.
// Words only here, so the pages, /llms.txt and /llms-full.txt print the same.

export const PHONE_HUB = {
  title: 'Should my child have a phone?',
  /** With the brand it would pass 60, so the hub's own words carry the age hook. */
  metaTitle: 'Should my child have a phone? Age by age',
  description: 'No single right age: the pathway from a shared tablet at 8 to a smartphone with agreed rules at 13, with what to have in place first at each age.',
  answer: 'There is no single right age for a phone: the usual pathway runs from a shared family device at eight, to a basic phone for the first journeys alone, to a first phone with limits around the move to secondary school, and a smartphone with agreed family guidelines by thirteen.',
  faqs: [
    { q: 'Should my child have a phone?', a: 'There is no single right age for a phone: the usual pathway runs from a shared family device at eight, to a basic phone for the first journeys alone, to a first phone with limits around the move to secondary school, and a smartphone with agreed family guidelines by thirteen. What decides it is what is in place first.' },
    { q: 'What age do most UK children get a phone?', a: 'Ofcom found phone ownership rises from 56 percent at ten to 83 percent at eleven, the year most children start secondary school.' },
    { q: 'What should be in place before a first phone?', a: 'Three things: a family agreement you write together, where the phone sleeps at night (outside the bedroom, the adults\' phones too), and the promise that telling you about a problem online will never cost them the phone.' },
    { q: 'Should a first phone be a basic phone or a smartphone?', a: 'From eight to ten a basic phone that calls and texts covers the real need. At eleven and twelve a basic phone is the gentlest start, or a smartphone where downloads need your approval. From thirteen most families move to a smartphone with guidelines agreed together.' },
  ] satisfies Faq[],
}

export const SCREEN_HUB = {
  title: 'How much screen time should a child have?',
  metaTitle: 'How much screen time should a child have?',
  description: 'UK guidance sets one hour a day for ages 2 to 5 and no number for school age children. What matters more at every age from 4 to 15, and the next step.',
  answer: 'In the UK the only official number is for under 5s: try to keep screen time to one hour a day for children aged 2 to 5, less if possible. For school age children no UK body sets a number, so the useful measures are sleep, what they are doing on the screen, and how screen time ends.',
  faqs: [
    { q: 'How much screen time should a child have?', a: 'In the UK the only official number is for under 5s: try to keep screen time to one hour a day for children aged 2 to 5, less if possible. For school age children no UK body sets a number, so the useful measures are sleep, what they are doing on the screen, and how screen time ends.' },
    { q: 'Is there a recommended screen time limit for school age children in the UK?', a: 'No. The UK Chief Medical Officers looked at the research in 2019 and found it "insufficiently conclusive" to set guidelines on how much screen use is best, and the Royal College of Paediatrics and Child Health sets no number either: it does not currently formally endorse any screen time resources.' },
    { q: 'What matters more than the number of minutes?', a: 'Sleep, what they are doing on the screen, and how screen time ends. The UK Chief Medical Officers advise screen free meal times and "Leave phones outside the bedroom when it is bedtime."' },
    { q: 'How do I stop screen time ending in a fight?', a: 'Agree the stopping point before the screen goes on, and let the episode, the level or the match end it rather than you. In a diary study of screen endings with younger children, warned endings were followed by more upset, not less.' },
  ] satisfies Faq[],
}
