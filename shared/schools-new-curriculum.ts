// THE NEW NATIONAL CURRICULUM (CONSULTATION, 30 NOVEMBER 2026), AND WHAT
// THIS SCHEME ALREADY TEACHES OF IT.
//
// Justin, 30 November 2026, on the government's curriculum announcement:
// "map changes, make sure something we can be ahead on", then "yes build the
// map first". The platform map found we teach misinformation and AI from
// Reception to Year 13 two years before statutory teaching, and that nothing
// on the schools site said so.
//
// WHAT THIS IS, AND IS NOT. The draft programmes of study were not online
// when this was written. So the rows below quote the Department for
// Education's own announcement of what the new curriculum will contain,
// word for word, and are labelled that way on the page. They are the
// government's stated direction, never statutory wording. When the
// programmes of study publish (summer 2027), this file is redone against
// them, the way shared/schools-computing-pos.ts maps the computing one.
//
// The same three answers as the computing map:
//   FULL         named lessons teach it, held to phrases in their slides
//   PARTIAL      part is taught, and the row names what is missing
//   YOUR_SCHEME  it belongs to another subject's scheme (maths, the
//                computing GCSE); where one of our lessons touches it, the
//                note says so and claims no more
//
// Every FULL and PARTIAL row is held to phrases that must appear in the
// named modules' slides: scripts/check-new-curriculum-map.mjs reads
// content/modules, which mirrors the live rows.

export type NewCurriculumVerdict = 'FULL' | 'PARTIAL' | 'YOUR_SCHEME'
export type NewCurriculumStrand = 'misinformation' | 'ai' | 'money'

export type NewCurriculumProbe = { phrase: string; modules: string[] }

export type NewCurriculumRow = {
  id: string
  strand: NewCurriculumStrand
  /** Who the announcement says it is for, in its own terms. */
  stage: string
  /** The Department's words, verbatim. */
  quote: string
  /** Which announcement the words come from. */
  source: 'dfe-29-nov' | 'dfe-30-nov'
  /** Set when the words are a named person's, quoted in the announcement,
   *  rather than the Department's own narration. */
  speaker?: string
  verdict: NewCurriculumVerdict
  modules: string[]
  note?: string
  probes: NewCurriculumProbe[]
}

export const NEW_CURRICULUM_SOURCES = {
  'dfe-29-nov': {
    title: 'Major National Curriculum overhaul to equip young people for their fast-changing future',
    publisher: 'Department for Education',
    date: '29 November 2026',
    url: 'https://www.gov.uk/government/news/major-national-curriculum-overhaul-to-equip-young-people-for-their-fast-changing-future-not-some-bygone-past-with-the-knowledge-skills-know-how-and-ap',
  },
  'dfe-30-nov': {
    title: 'New curriculum makes school unmissable and builds vital skills',
    publisher: 'Department for Education',
    date: '30 November 2026',
    url: 'https://www.gov.uk/government/news/new-curriculum-makes-school-unmissable-and-builds-vital-skills',
  },
} as const

export const NEW_CURRICULUM_STATUS = {
  consultation: '30 November 2026',
  publication: 'summer 2027',
  firstTeaching: 'September 2028',
  reviewed: '30 November 2026',
} as const

export const NEW_CURRICULUM_STRANDS: { key: NewCurriculumStrand; title: string; lead: string }[] = [
  { key: 'misinformation', title: 'Misinformation, algorithms and AI content', lead: 'Key stages 1 to 4, across English, computing and citizenship.' },
  { key: 'ai', title: 'Understanding AI', lead: 'Mainly the new Computing GCSE, with AI made content inside the media literacy strand.' },
  { key: 'money', title: 'Managing money', lead: 'Citizenship and maths, in every state funded school.' },
]

export const NEW_CURRICULUM: NewCurriculumRow[] = [
  {
    id: 'NC-ML-1', strand: 'misinformation', stage: 'Primary', source: 'dfe-29-nov',
    quote: 'recognising misleading content in primary',
    verdict: 'PARTIAL',
    modules: ['eyfs-01-screens-kindness', 'ks1-03-real-pretend-computer', 'ks2-06-how-algorithms-work'],
    note: 'Real, pretend or made by a computer is taught in Reception and Year 1, and how a feed chooses what you see in Year 4. Missing: a Key stage 2 lesson on news and sources (who made this, and why), in Year 3 or Year 6.',
    probes: [
      { phrase: 'made by a computer', modules: ['ks1-03-real-pretend-computer'] },
      { phrase: 'algorithm', modules: ['ks2-06-how-algorithms-work'] },
    ],
  },
  {
    id: 'NC-ML-2', strand: 'misinformation', stage: 'Secondary', source: 'dfe-29-nov',
    quote: 'spotting misinformation',
    verdict: 'FULL',
    modules: ['ks3-12-misinfo-deepfakes', 'ks4-15-manipulation-persuasion'],
    note: 'Year 8 teaches three checks (who made this, what do other places say, how is it trying to make me feel) on a made up clip, picture and voice note. Year 10 teaches manipulation and persuasion.',
    probes: [
      { phrase: 'misinformation', modules: ['ks3-12-misinfo-deepfakes'] },
      { phrase: 'who made this', modules: ['ks3-12-misinfo-deepfakes'] },
      { phrase: 'manipulat', modules: ['ks4-15-manipulation-persuasion'] },
    ],
  },
  {
    id: 'NC-ML-3', strand: 'misinformation', stage: 'Secondary', source: 'dfe-29-nov',
    quote: 'understanding bias in secondary',
    verdict: 'PARTIAL',
    modules: ['ks5-20-ai-mastery-data-rights'],
    note: 'Bias is named and taught in Year 12. The Key stage 3 and 4 lessons teach how content is built to persuade and to make you feel, but do not yet name bias. Missing: bias, by name, in Year 8 or Year 10.',
    probes: [
      { phrase: 'bias', modules: ['ks5-20-ai-mastery-data-rights'] },
    ],
  },
  {
    id: 'NC-ML-4', strand: 'misinformation', stage: 'Key stages 1 to 4', source: 'dfe-29-nov',
    quote: 'recognising how algorithms and AI-generated content shape the information they encounter',
    verdict: 'FULL',
    modules: ['ks1-03-real-pretend-computer', 'ks2-06-how-algorithms-work', 'ks3-12-misinfo-deepfakes'],
    note: 'Content made by a computer from Year 1, how a feed decides what you see in Year 4, and AI made clips, pictures and voices in Year 8.',
    probes: [
      { phrase: 'computer', modules: ['ks1-03-real-pretend-computer'] },
      { phrase: 'feed', modules: ['ks2-06-how-algorithms-work'] },
      { phrase: 'made by AI', modules: ['ks3-12-misinfo-deepfakes'] },
    ],
  },
  {
    id: 'NC-AI-1', strand: 'ai', stage: 'Key stage 4 (GCSE)', source: 'dfe-29-nov',
    quote: 'a new, broader Computing GCSE combining rigorous foundations in programming and computer science with practical skills in data, AI and creating digital products',
    verdict: 'YOUR_SCHEME',
    modules: [],
    note: 'A GCSE belongs to your computing department. What this scheme adds beside it: using AI without letting it do your thinking (Year 8), AI companions (Years 5 and 9), and data rights and AI in Year 12. Not yet taught before Year 12: how AI works (data, training and who it gets wrong).',
    probes: [],
  },
  {
    id: 'NC-AI-2', strand: 'ai', stage: 'Primary and secondary', source: 'dfe-29-nov',
    quote: 'Digital and media literacy will be embedded across the curriculum from English to computing and citizenship.',
    verdict: 'FULL',
    modules: ['ks2-23-when-a-machine-talks-like-a-friend', 'ks2-25-stay-the-maker', 'ks3-22-when-an-ai-acts-like-a-friend', 'ks3-24-is-it-doing-my-thinking', 'ks5-20-ai-mastery-data-rights'],
    note: 'When a machine talks like a friend (Year 5), staying the maker (Year 6), when an AI acts like a friend (Year 9), is it doing my thinking (Year 8), and data rights (Year 12).',
    probes: [
      { phrase: 'machine', modules: ['ks2-23-when-a-machine-talks-like-a-friend'] },
      { phrase: 'companion', modules: ['ks3-22-when-an-ai-acts-like-a-friend'] },
      { phrase: 'thinking', modules: ['ks3-24-is-it-doing-my-thinking'] },
      { phrase: 'data', modules: ['ks5-20-ai-mastery-data-rights'] },
    ],
  },
  {
    id: 'NC-FL-1', strand: 'money', stage: 'Primary and secondary', source: 'dfe-30-nov',
    quote: 'financial literacy in citizenship',
    verdict: 'PARTIAL',
    modules: ['eyfs-31-paws-off-ask-first', 'ks2-05-gaming-time-spend', 'ks3-13-scams-fraud-money', 'ks4-28-the-money-and-the-odds'],
    note: 'Buy buttons and asking first (Reception), in game spend and loot boxes (Year 3), scams and fraud (Year 8), and the odds behind betting style games (Year 10). Missing: budgeting, saving, needs and wants, and credit.',
    probes: [
      { phrase: 'ask first', modules: ['eyfs-31-paws-off-ask-first'] },
      { phrase: 'loot box', modules: ['ks2-05-gaming-time-spend'] },
      { phrase: 'fraud', modules: ['ks3-13-scams-fraud-money'] },
      { phrase: 'house edge', modules: ['ks4-28-the-money-and-the-odds'] },
    ],
  },
  {
    id: 'NC-FL-2', strand: 'money', stage: 'Primary and secondary', source: 'dfe-29-nov',
    speaker: 'Martin Lewis, quoted in the announcement',
    quote: 'financial numeracy in maths',
    verdict: 'YOUR_SCHEME',
    modules: [],
    note: 'Belongs to your maths scheme. The Year 10 lesson on the money and the odds works the house edge as a real maths link.',
    probes: [],
  },
]

export const NEW_CURRICULUM_COUNTS = {
  total: NEW_CURRICULUM.length,
  full: NEW_CURRICULUM.filter(r => r.verdict === 'FULL').length,
  partial: NEW_CURRICULUM.filter(r => r.verdict === 'PARTIAL').length,
  yourScheme: NEW_CURRICULUM.filter(r => r.verdict === 'YOUR_SCHEME').length,
}
