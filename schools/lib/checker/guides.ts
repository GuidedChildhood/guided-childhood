// THE CHECKER'S SEARCH PAGES (1 December 2026).
//
// A handful of evergreen pages that answer what heads, DSLs and PSHE leads
// type into Google and Bing, each one pointing at the free Requirement checker
// (/check) and the pilot (/pilot). Plan: plans/2026-12-01-schools-checker-seo-plan.md
//
// THE RULE FOR EVERY WORD BELOW. Facts come from one file only:
// content/packs/2026-11-30-schools-ofsted-series/facts-checked.md, re-read at
// source on 30 November 2026. Quotes are copied from it exactly. Its
// corrections hold here: the toolkit line about pupils learning online safety
// is in the SEND section and is never used as a general line; RSHE is "must
// have regard", never "must teach"; the under 16 ban starts on 26 May 2027 under
// draft regulations laid on 8 December 2026 that both Houses still have to
// approve (facts F5 to F10, read 15 December), so it is never called law.
// scripts/check-schools-checker-seo.mjs checks every
// source link against that file, every word for dashes and the banned
// phrasings, and that the area pages never read an inspection.
//
// The area pages never name a school, never show a grade and never compare one
// place with another or with England.
//
// No imports on purpose: the guard loads this file under plain node.

/** THE DATA GATE. On 1 December 2026 the checker's live tables were empty,
 *  so every search said "no school yet". Until Justin confirms the import is
 *  in, these pages stay noindex and out of the sitemap, and nothing sends
 *  traffic to them (no IndexNow ping, no Search Console, no posts). Turning
 *  this on is the launch: it lifts the noindex and adds the sitemap rows.
 *  On, 2 December 2026: the import is in (697 open schools, matching facts B1
 *  area by area, 761 inspections, 50 public register lines) and a search on
 *  the live /check returns schools, checked before this flip. */
export const CHECKER_GUIDES_LIVE = true

export const SCHOOLS_BASE = 'https://schools.guidedchildhood.com'

/** The day the facts on these pages were last re-read at source. A guide
 *  whose facts were all re-read later carries its own `checked` date, which
 *  its footer, its Article dateModified and its sitemap row use instead. The
 *  area pages stay on this date: their figures are Ofsted's 31 October 2026
 *  data, which Ofsted's 30 November release (10 December) has since replaced. */
export const GUIDES_CHECKED = '2026-11-30'

export const SOURCES = {
  toolkit: { title: 'Ofsted, School inspection toolkit, version 2.0 (June 2026)', url: 'https://assets.publishing.service.gov.uk/media/6a915d1c01bbff0bf8f97b51/Schools_inspection_toolkit.pdf' },
  toolkitChanges: { title: 'Ofsted, School inspection toolkit: summary of changes', url: 'https://www.gov.uk/government/publications/school-inspection-toolkit-operating-guide-and-information/summary-of-changes' },
  ofstedFindings: { title: 'Ofsted, Main findings: state funded schools inspections and outcomes as at 31 August 2026', url: 'https://www.gov.uk/government/statistics/state-funded-schools-inspections-and-outcomes-as-at-31-august-2026/main-findings-state-funded-schools-inspections-and-outcomes-as-at-31-august-2026' },
  ofstedMi: { title: 'Ofsted, Management information: state funded schools, latest inspections as at 31 October 2026', url: 'https://assets.publishing.service.gov.uk/media/6af2dfeb8b63641b15a5c8ba/Management_information_-_state-funded_schools_-_latest_inspections_as_at_31_October_2026.csv' },
  phones: { title: 'DfE, Mobile phones in schools (statutory guidance)', url: 'https://www.gov.uk/government/publications/mobile-phones-in-schools/mobile-phones-in-schools' },
  phonesBlog: { title: 'Ofsted blog, What the updated guidance on mobile phones means for school inspections (23 January 2026)', url: 'https://educationinspection.blog.gov.uk/2026/01/23/what-the-governments-updated-guidance-on-mobile-phones-means-for-school-inspections/' },
  rshe: { title: 'DfE, Relationships education, relationships and sex education and health education (statutory guidance)', url: 'https://www.gov.uk/government/publications/relationships-education-relationships-and-sex-education-rse-and-health-education' },
  rshePdf: { title: 'DfE, RSHE statutory guidance, July 2025 (PDF)', url: 'https://assets.publishing.service.gov.uk/media/687a3d473f4bde279ef4528c/RSHE_statutory_guidance_-July_2025.pdf' },
  ban: { title: 'DCMS, press release on the social media age rising to 16 (7 December 2026)', url: 'https://www.gov.uk/government/news/childhood-first-government-raises-social-media-age-to-16-from-may-2027' },
  banSchools: { title: 'DfE, Social media and under 16s: what schools and colleges should know (8 December 2026)', url: 'https://www.gov.uk/guidance/social-media-and-under-16s-what-schools-and-colleges-should-know' },
} as const

export type SourceKey = keyof typeof SOURCES

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'quote'; text: string; where: string; source: SourceKey }
  | { kind: 'link'; text: string; href: string; label: string }

export type Section = {
  /** The question, as a head would type it. */
  q: string
  /** The short answer, shown first under the question and used word for word
   *  in the page's FAQ structured data, so the two can never disagree. */
  answer: string
  blocks: Block[]
  sources: SourceKey[]
}

export type Guide = {
  slug: string
  /** Under 60 characters with nothing added, so Google shows it whole. */
  metaTitle: string
  description: string
  eyebrow: string
  h1: string
  lead: string
  inShort: string[]
  sections: Section[]
  /** Set when every fact on this guide was re-read at source after
   *  GUIDES_CHECKED. Leave it out and the guide uses GUIDES_CHECKED. */
  checked?: string
}

export const CHECKER_GUIDES: Guide[] = [
  {
    slug: 'ofsted-online-safety',
    metaTitle: 'Ofsted and online safety: what the toolkit says',
    description: 'The online safety lines in Ofsted\'s school inspection toolkit, version 2.0, where each one sits and what it asks. With a free checklist for your own school.',
    eyebrow: 'For heads and DSLs',
    h1: 'What Ofsted looks at on online safety',
    lead: 'Online safety is not one box in the new toolkit. It turns up in three evaluation areas, in Ofsted\'s own words. Here is each line, where it sits, and what it means for you.',
    inShort: [
      'The toolkit in use from 7 September 2026 is version 2.0.',
      'Safeguarding asks leaders to make sure pupils are taught how to stay safe and keep others safe, including online.',
      'Personal development and wellbeing expects pupils to be taught online and offline risks to their wellbeing.',
      'Phones sit under attendance and behaviour, and the June 2026 update added clarity on mobile phone policies.',
    ],
    sections: [
      {
        q: 'Which version of the toolkit is in use?',
        answer: 'Version 2.0, updated in June 2026, for use on inspections from 7 September 2026. It sits under the renewed education inspection framework, which came into effect on 10 November 2025.',
        blocks: [],
        sources: ['toolkit', 'ofstedFindings'],
      },
      {
        q: 'What does the safeguarding section say about online safety?',
        answer: 'Under the management of safeguarding, leaders are expected to make sure pupils are taught to stay safe online as well as offline.',
        blocks: [
          { kind: 'quote', text: 'ensure that pupils are taught how to stay safe and keep others safe, including online', where: 'Safeguarding, management of safeguarding', source: 'toolkit' },
          { kind: 'p', text: 'You may see another line about online safety learning quoted on its own. It sits in the part on evaluating safeguarding for pupils with SEND, so read it there, not as a test for every pupil.' },
        ],
        sources: ['toolkit'],
      },
      {
        q: 'What does personal development and wellbeing look for?',
        answer: 'Inspectors gather evidence on how the school enables pupils to recognise the dangers of using technology and social media inappropriately, and on whether pupils are taught online and offline risks.',
        blocks: [
          { kind: 'quote', text: 'enabling pupils to recognise the dangers of using technology and social media inappropriately', where: 'Personal development and wellbeing, factors inspectors gather evidence on', source: 'toolkit' },
          { kind: 'quote', text: 'pupils are taught to recognise online and offline risks to their wellbeing, such as the dangers of sharing personal information and the impact of viewing harmful content online', where: 'Personal development and wellbeing, the personal development programme (what inspectors gather evidence on)', source: 'toolkit' },
        ],
        sources: ['toolkit'],
      },
      {
        q: 'Can weak relationships teaching affect the outcome?',
        answer: 'Yes. The toolkit lists a curriculum that fails to teach healthy relationships in line with the statutory guidance as likely urgent improvement for personal development and wellbeing.',
        blocks: [
          { kind: 'quote', text: 'The curriculum fails to teach pupils about healthy relationships in line with the statutory relationships and sex education guidance.', where: 'Personal development and wellbeing, likely urgent improvement', source: 'toolkit' },
        ],
        sources: ['toolkit'],
      },
      {
        q: 'Where do phones come in?',
        answer: 'Under attendance and behaviour. Leaders are expected to work with pupils and parents on expectations, including mobile phones, and the June 2026 update added clarity on mobile phone policies.',
        blocks: [
          { kind: 'quote', text: 'leaders work with pupils and parents to communicate expectations about behaviour, including in relation to the use of mobile phones, and to foster partnerships between home and school', where: 'Attendance and behaviour', source: 'toolkit' },
          { kind: 'link', text: 'What the phones guidance itself asks, and what inspectors check.', href: '/check/mobile-phones-in-schools', label: 'The mobile phones guidance' },
        ],
        sources: ['toolkit', 'toolkitChanges'],
      },
      {
        q: 'How have schools done so far?',
        answer: 'Ofsted carried out 3,188 full inspections under the renewed framework up to 31 August 2026. Personal development and wellbeing had the highest share at expected standard or better, 95%. Ofsted says these schools are 15% of state funded schools and not representative, because it inspects weaker schools more often.',
        // Ofsted's own sentence spells state funded with a hyphen, and rule 4
        // keeps every dash off the page, so the answer says it in our words.
        blocks: [],
        sources: ['ofstedFindings'],
      },
      {
        q: 'What should we have ready?',
        answer: 'Where online safety is taught in each year group, how your phone policy is shared with pupils and parents, and how you know pupils understand it. The free online safety checklist lists every line that applies to your school with what to have ready and the official source.',
        blocks: [],
        sources: [],
      },
    ],
  },
  {
    slug: 'mobile-phones-in-schools',
    // Every fact on this guide (D1 to D6, the Ofsted blog, F5 to F13) re-read at
    // source on 15 December 2026, when its ban answer changed.
    checked: '2026-12-15',
    metaTitle: 'Mobile phones in schools guidance: what it asks',
    description: 'The DfE mobile phones guidance became statutory on 29 June 2026 and is followed from 1 September. What it asks of heads, what Ofsted checks, and a free checklist.',
    eyebrow: 'For heads and behaviour leads',
    h1: 'The mobile phones in schools guidance, in plain words',
    lead: 'It is statutory now, and Ofsted has said how it will look at it. Here is what the guidance asks, what it leaves to you, and what inspectors check.',
    inShort: [
      'Statutory since 29 June 2026. Schools should follow it from 1 September 2026.',
      'Schools should be phone free by default. Anything else is by exception only.',
      'How you get there is the head\'s call.',
      'Inspectors ask about your policy, whether staff and pupils understand it, and how consistently it is followed.',
    ],
    sections: [
      {
        q: 'Is the mobile phones guidance statutory?',
        answer: 'Yes. It became statutory on 29 June 2026, and schools should begin following it from 1 September 2026.',
        blocks: [
          { kind: 'quote', text: 'This guidance became statutory on 29 June 2026.', where: 'Mobile phones in schools', source: 'phones' },
          { kind: 'quote', text: 'Schools should begin following it from 1 September 2026', where: 'Mobile phones in schools', source: 'phones' },
        ],
        sources: ['phones'],
      },
      {
        q: 'Does it mean a total ban?',
        answer: 'It asks for every school to be a mobile phone free environment by default, with anything else by exception only. How to achieve that is left to the head.',
        blocks: [
          { kind: 'quote', text: 'it is for headteachers to decide how best to achieve this within their own unique contexts', where: 'Mobile phones in schools', source: 'phones' },
        ],
        sources: ['phones'],
      },
      {
        q: 'What should pupils be taught?',
        answer: 'The risks that come with mobile phones, so they understand the decision, and the benefits of a phone free school.',
        blocks: [
          { kind: 'quote', text: 'Pupils should be taught the risks that are associated with the use of mobile phones ... to ensure they understand the decision', where: 'Mobile phones in schools', source: 'phones' },
        ],
        sources: ['phones'],
      },
      {
        q: 'What does it ask of parents?',
        answer: 'That parents are encouraged to back the policy up at home.',
        blocks: [
          { kind: 'quote', text: 'Parents should also be encouraged to reinforce and discuss the policy at home as appropriate', where: 'Mobile phones in schools', source: 'phones' },
        ],
        sources: ['phones'],
      },
      {
        q: 'Can a pupil use a phone for a medical condition?',
        answer: 'Yes. Where a pupil uses a phone to manage a medical condition, the guidance says it would not be reasonable for a school to prevent this.',
        blocks: [
          { kind: 'quote', text: 'it would not be reasonable for a school to prevent this', where: 'Mobile phones in schools, on medical conditions', source: 'phones' },
        ],
        sources: ['phones'],
      },
      {
        q: 'What will Ofsted check?',
        answer: 'Inspectors discuss the policy and how it is shared, check whether staff and pupils understand it, and look at how consistently it is followed. Where a school does not follow the guidance and phones harm behaviour, Ofsted says the expected standard for attendance and behaviour is likely not to be met.',
        blocks: [
          { kind: 'quote', text: 'discuss with leaders what their policy is on mobile phones and how this is communicated to parents and to pupils', where: 'Ofsted blog, 23 January 2026', source: 'phonesBlog' },
          { kind: 'quote', text: 'evaluate whether staff and pupils understand the expectations', where: 'Ofsted blog, 23 January 2026', source: 'phonesBlog' },
          { kind: 'quote', text: 'determine how consistently the school\'s mobile phone policy is being followed', where: 'Ofsted blog, 23 January 2026', source: 'phonesBlog' },
          { kind: 'link', text: 'Where phones sit in the toolkit, next to the online safety lines.', href: '/check/ofsted-online-safety', label: 'What Ofsted looks at on online safety' },
        ],
        sources: ['phonesBlog', 'toolkit'],
      },
      {
        q: 'When does the under 16 social media ban start?',
        answer: 'On 26 May 2027, once Parliament approves the regulations. The government said on 7 December 2026 that the age for social media accounts rises to 16 from that date, under regulations laid in Parliament on 8 December that both Houses still have to approve. The duty falls on the platforms, which will have to check ages, not on schools.',
        blocks: [
          { kind: 'quote', text: 'the age for social media accounts will rise to 16 years old from 26 May 2027', where: 'DCMS press release, 7 December 2026', source: 'ban' },
          { kind: 'quote', text: 'Ofcom will publish a list of large services in scope of the regulations by 7 May 2027.', where: 'DCMS press release, 7 December 2026', source: 'ban' },
          { kind: 'quote', text: 'Schools are not expected to monitor or report children simply for using a restricted service.', where: 'DfE guidance for schools and colleges, 8 December 2026', source: 'banSchools' },
          { kind: 'p', text: 'Services whose main job is messaging, video calls, online games or audio streaming sit outside the rules, so group chats on messaging apps stay open to under 16s.' },
        ],
        sources: ['ban', 'banSchools'],
      },
    ],
  },
  {
    slug: 'rshe-online-safety',
    metaTitle: 'RSHE 2025 guidance: the online safety lines',
    description: 'The revised RSHE guidance came into effect on 1 September 2026. What must have regard means, the online lines, how Ofsted links to it, and every line mapped.',
    eyebrow: 'For PSHE and RSHE leads',
    h1: 'RSHE guidance 2025: what it says about online safety',
    lead: 'The revised guidance is in effect now. Here is how firm it is, the online lines for primary, and where Ofsted picks it up.',
    inShort: [
      'Published on 15 July 2025, in effect from 1 September 2026.',
      'Schools must have regard to it. Departing from a should needs good reasons.',
      'Primary relationships education covers the minimum age for joining social media, currently 13.',
      'Ofsted\'s toolkit treats weak relationships teaching as likely urgent improvement for personal development.',
    ],
    sections: [
      {
        q: 'When did the new RSHE guidance start?',
        answer: 'It was published on 15 July 2025 and came into effect on 1 September 2026.',
        blocks: [
          { kind: 'quote', text: 'came into effect on 1 September 2026', where: 'RSHE statutory guidance', source: 'rshe' },
        ],
        sources: ['rshe', 'rshePdf'],
      },
      {
        q: 'Do schools have to follow every line?',
        answer: 'Schools must have regard to it. Where a school departs from something the guidance says it should or should not do, it needs good reasons for doing so.',
        blocks: [
          { kind: 'quote', text: 'Schools must have regard to the guidance and, where they depart from those parts of the guidance which state that they should or should not do something, they will need to have good reasons for doing so.', where: 'RSHE statutory guidance, GOV.UK page', source: 'rshe' },
        ],
        sources: ['rshe'],
      },
      {
        q: 'What does it say about online safety in primary?',
        answer: 'The primary relationships education content on online safety and awareness includes that there is a minimum age for joining social media sites, currently 13.',
        blocks: [
          { kind: 'quote', text: 'That there is a minimum age for joining social media sites (currently 13)', where: 'Relationships education, online safety and awareness', source: 'rshePdf' },
        ],
        sources: ['rshePdf'],
      },
      {
        q: 'Where can I see every online line?',
        answer: 'We have mapped every online requirement in the RSHE guidance to the lesson that teaches it. The map is open, with no login.',
        blocks: [
          { kind: 'link', text: 'Every online requirement, line by line, with the lesson that covers it.', href: '/hub/rshe-mapping', label: 'The RSHE mapping' },
        ],
        sources: [],
      },
      {
        q: 'How does Ofsted connect to RSHE?',
        answer: 'Through personal development and wellbeing. Inspectors gather evidence on whether pupils are taught online and offline risks, and a curriculum that fails to teach healthy relationships in line with the statutory guidance is listed as likely urgent improvement.',
        blocks: [
          { kind: 'quote', text: 'pupils are taught to recognise online and offline risks to their wellbeing, such as the dangers of sharing personal information and the impact of viewing harmful content online', where: 'Personal development and wellbeing, the personal development programme (what inspectors gather evidence on)', source: 'toolkit' },
          { kind: 'quote', text: 'The curriculum fails to teach pupils about healthy relationships in line with the statutory relationships and sex education guidance.', where: 'Personal development and wellbeing, likely urgent improvement', source: 'toolkit' },
          { kind: 'link', text: 'Every online safety line in the toolkit, and where each sits.', href: '/check/ofsted-online-safety', label: 'What Ofsted looks at on online safety' },
        ],
        sources: ['toolkit'],
      },
    ],
  },
]

// ── The five local authority pages ───────────────────────────────────

export type CheckerArea = {
  slug: string
  /** Exactly as CHECKER_REGION and the directory's la_name spell it. */
  name: string
  /** Facts B1 and B2: open state funded schools, and how many had a published
   *  report card inspection, in Ofsted's management information as at
   *  31 October 2026. Shown until the checker's own directory is loaded. */
  openSchools: number
  reportCards: number
}

export const CHECKER_AREAS: CheckerArea[] = [
  { slug: 'north-somerset', name: 'North Somerset', openSchools: 80, reportCards: 17 },
  { slug: 'bristol', name: 'Bristol', openSchools: 154, reportCards: 29 },
  { slug: 'bath-and-north-east-somerset', name: 'Bath and North East Somerset', openSchools: 80, reportCards: 12 },
  { slug: 'somerset', name: 'Somerset', openSchools: 266, reportCards: 37 },
  { slug: 'south-gloucestershire', name: 'South Gloucestershire', openSchools: 117, reportCards: 28 },
]

export function areaBySlug(slug: string): CheckerArea | undefined {
  return CHECKER_AREAS.find(a => a.slug === slug)
}

export function areaMetaTitle(a: CheckerArea): string {
  return `${a.name} school online safety checklist`
}

export function areaDescription(a: CheckerArea): string {
  return `Free checklist for ${a.name} schools: what to have in place for online safety, RSHE, phones and Ofsted, with the date and source for every line.`
}

export function guideBySlug(slug: string): Guide | undefined {
  return CHECKER_GUIDES.find(g => g.slug === slug)
}

/** Every path these pages add, for the sitemap (only once live) and the guard. */
/** The date a guide or area page's facts were last re-read at source, for
 *  its sitemap lastmod: a guide's own `checked` date, else GUIDES_CHECKED. */
export function checkedForPath(path: string): string {
  const g = CHECKER_GUIDES.find(x => `/check/${x.slug}` === path)
  return g?.checked ?? GUIDES_CHECKED
}

export function checkerSeoPaths(): string[] {
  return [
    ...CHECKER_GUIDES.map(g => `/check/${g.slug}`),
    ...CHECKER_AREAS.map(a => `/check/area/${a.slug}`),
  ]
}
