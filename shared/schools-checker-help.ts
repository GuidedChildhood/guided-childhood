// HOW TO CLOSE EACH GAP (2 December 2026,
// plans/week-of-2026-11-30-checklist-gap-help-plan.md).
//
// Justin: "make sure we cover it in the best way possible ... and how about
// the gaps we can't fix?" Every line a school can mark gets exactly one of
// three answers, and the third is the one that earns trust in the first two:
//
//   ours    Guided Childhood teaches or provides it. RSHE counts are computed
//           from the guarded mapping (shared/schools-rshe-2026.ts), never typed.
//   part    We provide a named part. `stays` says what stays with the school,
//           in the words the Hub's policy page already uses.
//   theirs  Not something we do. The owner, and the best free official route.
//           No product of ours is named.
//
// scripts/check-checker-help.mjs holds this file to the register: every line a
// school can mark has an entry, every RSHE item pinned here exists and is
// FULL, every link is an open page of ours or an allowed official host, and
// nothing here says "compliant". A line we cannot show stays "part" or
// "theirs"; it is never softened into "ours" with words.

import { RSHE_2026 } from './schools-rshe-2026'

export type HelpKind = 'ours' | 'part' | 'theirs'
export type HelpOwner = 'it' | 'dsl' | 'governors' | 'head' | 'filtering_lead' | 'teachers'
export type HelpLink = { label: string; href: string }

export type Help = {
  kind: HelpKind
  /** The first thing to do, as one plain instruction. Shown in the plan. */
  first: string
  /** One or two plain sentences. `{rshe}` becomes the computed count. */
  text: string
  /** For `part`: what stays with the school. */
  stays?: string
  /** For `theirs` (and some `part`): who closes the rest. */
  owner?: HelpOwner
  /** Open pages of ours (a path) or official free routes (https). */
  links: HelpLink[]
  /** RSHE mapping items this line is taught by, or 'phase' for every online
   *  item in the school's phase. */
  rshe?: string[] | 'phase'
}

export const HELP_KIND_LABEL: Record<HelpKind, string> = {
  ours: 'Guided Childhood covers this',
  part: 'Guided Childhood helps with part',
  theirs: 'Not something we do',
}

export const HELP_OWNER_LABEL: Record<HelpOwner, string> = {
  it: 'Your IT provider',
  dsl: 'Your DSL',
  governors: 'Your governors',
  head: 'The head',
  filtering_lead: 'Your senior lead for filtering, with the DSL and IT',
  teachers: 'Your teachers',
}

const MAPPING: HelpLink = { label: 'See every item and its lesson', href: '/hub/rshe-mapping' }
const DSL_CROSSWALK: HelpLink = { label: 'The DSL crosswalk', href: '/hub/dsl' }
const REVIEW_RECORD: HelpLink = { label: 'A free review record to fill in and print', href: '/check/filtering-review' }
const PLAN_TECH: HelpLink = { label: 'Plan technology for your school (DfE, free)', href: 'https://www.gov.uk/guidance/plan-technology-for-your-school' }
const TEST_FILTERING: HelpLink = { label: 'TestFiltering (SWGfL, free basic test)', href: 'https://testfiltering.com/' }
const UKSIC_FILTERING: HelpLink = { label: 'Appropriate filtering and monitoring (UK Safer Internet Centre)', href: 'https://saferinternet.org.uk/guide-and-resource/teachers-and-school-staff/appropriate-filtering-and-monitoring' }
const DFE_FM_STANDARDS: HelpLink = { label: 'Filtering and monitoring standards (DfE)', href: 'https://www.gov.uk/guidance/meeting-digital-and-technology-standards-in-schools-and-colleges/filtering-and-monitoring-standards-for-schools-and-colleges' }
const NCSC_TRAINING: HelpLink = { label: 'Cyber security training for school staff (NCSC, free)', href: 'https://www.ncsc.gov.uk/information/cyber-security-training-schools' }
const NCSC_GOVERNORS: HelpLink = { label: 'Questions for governors and trustees (NCSC)', href: 'https://www.ncsc.gov.uk/information/school-governor-questions' }
const UKCIS_GOVERNORS: HelpLink = { label: 'Online safety questions from the governing board (UKCIS)', href: 'https://www.gov.uk/government/publications/online-safety-in-schools-and-colleges-questions-from-the-governing-board' }
const POLICY_TEMPLATES: HelpLink = { label: 'Online safety policy templates (SWGfL, free)', href: 'https://swgfl.org.uk/resources/online-safety-policy-templates' }
const HELPLINE: HelpLink = { label: 'Professionals Online Safety Helpline (free)', href: 'https://saferinternet.org.uk/professionals-online-safety-helpline' }
const KIDS_ONLINE: HelpLink = { label: 'Kids Online Safety, for parents (DfE)', href: 'https://kidsonlinesafety.campaign.gov.uk/' }
const RSHE_TRAINING: HelpLink = { label: 'RSHE teacher training modules (DfE, free)', href: 'https://www.gov.uk/guidance/teaching-about-relationships-sex-and-health' }
const SELF_REVIEW: HelpLink = { label: '360 safe self review (free)', href: 'https://360safe.org.uk/' }

export const CHECKER_HELP: Record<string, Help> = {
  // ── RSHE ────────────────────────────────────────────────────────
  'RSHE-01': {
    kind: 'ours',
    first: 'Open the mapping and tick off the items your current scheme already teaches.',
    text: 'Our lessons teach {rshe} in the revised guidance, each one mapped line by line to the lesson that teaches it.',
    links: [MAPPING],
    rshe: 'phase',
  },
  'RSHE-02': {
    kind: 'part',
    first: 'Check the date on your published RSE policy and when parents were last consulted.',
    text: 'Policy ready text for your RSE and online safety policy, and a parent pack built for the consultation the guidance asks for.',
    stays: 'Adopting, publishing and reviewing the policy, and running the consultation, stay with you.',
    owner: 'head',
    links: [],
  },
  'RSHE-03': {
    kind: 'part',
    first: 'Decide how a parent asks to see a lesson, and put that on your website.',
    text: 'Your licence lets you show parents every lesson, and nothing in it stops you. Every lesson prints a parent note saying what was taught, and the parent pack explains the whole programme.',
    stays: 'How parents see the materials, at the office or online, stays with you.',
    owner: 'head',
    links: [],
  },
  'RSHE-04': {
    kind: 'ours',
    first: 'Find where each year group is taught online safety this year.',
    text: 'Taught in our primary lessons: {rshe}, each mapped to its lesson.',
    links: [MAPPING],
    rshe: ['RSHE-P-OSA-1', 'RSHE-P-OSA-2', 'RSHE-P-OSA-3', 'RSHE-P-OSA-4', 'RSHE-P-OSA-5', 'RSHE-P-OSA-6'],
  },
  'RSHE-05': {
    kind: 'ours',
    first: 'Find where each year group is taught wellbeing online this year.',
    text: 'Taught in our primary lessons: {rshe}, each mapped to its lesson.',
    links: [MAPPING],
    rshe: ['RSHE-P-WO-1', 'RSHE-P-WO-2', 'RSHE-P-WO-3', 'RSHE-P-WO-4', 'RSHE-P-WO-5', 'RSHE-P-WO-6', 'RSHE-P-WO-7', 'RSHE-P-WO-8', 'RSHE-P-WO-9', 'RSHE-P-WO-10', 'RSHE-P-WO-11'],
  },
  'RSHE-06': {
    kind: 'ours',
    first: 'Find the lesson where your pupils learn about deepfakes and fake accounts.',
    text: 'Taught in our secondary lessons: {rshe}, deepfakes and fake accounts included, each mapped to its lesson.',
    links: [MAPPING],
    rshe: ['RSHE-S-OSA-3', 'RSHE-S-OSA-7'],
  },
  'RSHE-07': {
    kind: 'ours',
    first: 'Find the lesson where your pupils learn about AI chatbots. If there is none, that is the gap.',
    text: 'Taught in our secondary lessons: {rshe} on AI chatbots, mapped to its lesson.',
    links: [MAPPING],
    rshe: ['RSHE-S-OSA-15'],
  },
  'RSHE-08': {
    kind: 'ours',
    first: 'Find the lesson on scams and sextortion, and check your DSL has read it.',
    text: 'Taught in our secondary lessons: {rshe} on scams, sextortion, the law on images and how to get help, each mapped to its lesson.',
    links: [MAPPING],
    rshe: ['RSHE-S-OSA-5', 'RSHE-S-OSA-6', 'RSHE-S-OSA-14'],
  },
  'RSHE-09': {
    kind: 'ours',
    first: 'Find where misogyny and the influence of online content are taught, and brief the staff who teach it.',
    text: 'Taught in our secondary lessons: {rshe} on misogyny, pornography and online sub cultures, each mapped to its lesson.',
    links: [MAPPING],
    rshe: ['RSHE-S-OSA-11', 'RSHE-S-RR-9', 'RSHE-S-RR-11', 'RSHE-S-RR-12'],
  },
  'RSHE-10': {
    kind: 'ours',
    first: 'Find where online gambling, self harm content and misinformation are taught.',
    text: 'Taught in our secondary lessons: {rshe}, gambling, self harm content and misinformation included, each mapped to its lesson.',
    links: [MAPPING],
    rshe: ['RSHE-S-WO-1', 'RSHE-S-WO-2', 'RSHE-S-WO-3', 'RSHE-S-WO-4', 'RSHE-S-WO-5', 'RSHE-S-WO-6', 'RSHE-S-WO-7'],
  },
  'RSHE-11': {
    kind: 'part',
    first: 'Check your policy says how a parent asks to withdraw their child, and who decides.',
    text: 'Our policy ready text has a right to withdraw section to adapt.',
    stays: 'Hearing and deciding withdrawal requests stays with you.',
    owner: 'head',
    links: [],
  },

  // ── Safeguarding and online safety ──────────────────────────────
  'KCSIE-01': {
    kind: 'theirs',
    first: 'Confirm leaders and governors have read the 2026 version and note the date.',
    text: 'Reading and following KCSIE is for your leaders and governors. The source below is the document itself.',
    owner: 'head',
    links: [],
  },
  'KCSIE-02': {
    kind: 'part',
    first: 'List where online safety appears in your policies, training, curriculum and parent contact.',
    text: 'The curriculum, policy ready text, staff briefings before sensitive lessons, DSL notes on every safeguarding flagged lesson, and a parent note after each lesson.',
    stays: 'Your whole school approach, and how online safety runs through your own policies, stays with you.',
    owner: 'head',
    links: [DSL_CROSSWALK],
  },
  'KCSIE-03': {
    kind: 'theirs',
    first: 'Book the yearly review with your DSL and IT provider, and record it.',
    text: 'Filtering and monitoring, and the yearly review with its record, belong to your school and its IT provider. Start with the DfE self assessment, then test your filter.',
    owner: 'filtering_lead',
    links: [REVIEW_RECORD, PLAN_TECH, TEST_FILTERING, UKSIC_FILTERING],
  },
  'KCSIE-04': {
    kind: 'part',
    first: 'Check the DSL job description names online safety and filtering and monitoring.',
    text: 'The DSL crosswalk: every safeguarding flagged lesson, its statutory hook and its disclosure guidance on one page.',
    stays: 'The DSL role and its job description stay with you.',
    owner: 'head',
    links: [DSL_CROSSWALK],
  },
  'KCSIE-05': {
    kind: 'theirs',
    first: 'Write down who covers when the DSL is away, and tell staff.',
    text: 'Cover for when the DSL is away is set by the head.',
    owner: 'head',
    links: [],
  },
  'KCSIE-06': {
    kind: 'part',
    first: 'Put the yearly online safety update in the training calendar with a date.',
    text: 'Staff briefings to read before teaching a sensitive lesson, and a fifteen minute staff induction for the scheme.',
    stays: 'Safeguarding training at induction and the yearly online safety update stay with you.',
    owner: 'dsl',
    links: [RSHE_TRAINING],
  },
  'KCSIE-07': {
    kind: 'theirs',
    first: 'Ask your chair which governors have had safeguarding training, and when.',
    text: 'Governor and trustee training is arranged by the board. The UKCIS questions are a free place to start.',
    owner: 'governors',
    links: [UKCIS_GOVERNORS],
  },
  'KCSIE-08': {
    kind: 'ours',
    first: 'Check every year group has online safety lessons planned this year.',
    text: 'Our lessons teach pupils how to keep themselves and others safe online: {rshe}, mapped line by line. Adapting a lesson for a pupil with SEND stays with the teacher who knows them.',
    links: [MAPPING],
    rshe: 'phase',
  },
  'KCSIE-09': {
    kind: 'part',
    first: 'Tell parents what filtering and monitoring you use and which sites pupils will use.',
    text: 'A parent note after every lesson, so families hear what their child learned and what to ask at home, and the linked parents app.',
    stays: 'Telling parents what filtering and monitoring you use, and which sites pupils will be asked to use, stays with you.',
    owner: 'dsl',
    links: [KIDS_ONLINE],
  },
  'KCSIE-10': {
    kind: 'theirs',
    first: 'Check your phone policy covers the whole school day.',
    text: 'The phone policy is the head’s, under the Mobile phones in schools guidance in the source below.',
    owner: 'head',
    links: [],
  },
  'KCSIE-11': {
    kind: 'part',
    first: 'List the AI tools staff and pupils use, and who approved each one.',
    text: 'An AI governance area for recording which AI tools you have reviewed, approved or put conditions on.',
    stays: 'Deciding which tools to use, and the filtering that applies to them, stay with you.',
    owner: 'head',
    links: [],
  },
  'KCSIE-12': {
    kind: 'part',
    first: 'Check your child protection policy has an online safety section that names filtering and monitoring.',
    text: 'Policy ready text with a safeguarding section for sensitive content.',
    stays: 'Your child protection policy, and its filtering and monitoring section, stay with you. The free templates below are updated for KCSIE 2026.',
    owner: 'dsl',
    links: [POLICY_TEMPLATES],
  },
  'KCSIE-13': {
    kind: 'part',
    first: 'Check staff know to bring any incident of shared nudes straight to the DSL.',
    text: 'Our secondary lessons teach sextortion, the law on sharing images and how to report and get help. The DSL notes carry disclosure guidance.',
    stays: 'The safeguarding response to any incident is your DSL’s.',
    owner: 'dsl',
    links: [HELPLINE],
  },
  'KCSIE-14': {
    kind: 'theirs',
    first: 'Review which volunteers are now in regulated activity under the new rule.',
    text: 'Checks for volunteers in regulated activity sit with the head and whoever runs your safer recruitment.',
    owner: 'head',
    links: [],
  },

  // ── Filtering, monitoring and digital standards ────────────────
  'DFE-FM-01': {
    kind: 'theirs',
    first: 'Name the senior leader and the governor responsible, and minute it.',
    text: 'Naming a senior lead and a governor for filtering, and recording the yearly review, are school roles.',
    owner: 'governors',
    links: [REVIEW_RECORD, DFE_FM_STANDARDS, PLAN_TECH],
  },
  'DFE-FM-02': {
    kind: 'theirs',
    first: 'Ask your IT provider to confirm the blocklists in writing, then test a pupil device.',
    text: 'Setting up filtering and monitoring is technical work for your IT provider. Test what your filter blocks for free.',
    owner: 'it',
    links: [TEST_FILTERING, UKSIC_FILTERING],
  },
  'DFE-CY-01': {
    kind: 'theirs',
    first: 'Ask your IT provider for this year’s cyber risk assessment, and book the free NCSC training.',
    text: 'Cyber security belongs to your IT provider. The NCSC staff training is free and counts towards the yearly training the standard asks for.',
    owner: 'it',
    links: [NCSC_TRAINING, NCSC_GOVERNORS],
  },
  'DFE-DS-01': {
    kind: 'theirs',
    first: 'Run the DfE self assessment with your IT provider.',
    text: 'The digital and technology standards are for your IT provider and digital lead. The DfE self assessment shows where you stand.',
    owner: 'it',
    links: [PLAN_TECH],
  },
  'AI-01': {
    kind: 'part',
    first: 'Ask each AI supplier how their product meets the DfE safety standards.',
    text: 'The AI governance area helps you record your judgement of each AI tool against these standards.',
    stays: 'Choosing the tools, and checking them with the supplier, stay with you.',
    owner: 'head',
    links: [],
  },

  // ── Phones ──────────────────────────────────────────────────────
  'PHONE-01': {
    kind: 'theirs',
    first: 'Decide how phones are kept away all day, breaks and lunch included.',
    text: 'How your school goes phone free is the head’s decision, under the guidance in the source below.',
    owner: 'head',
    links: [],
  },
  'PHONE-02': {
    kind: 'theirs',
    first: 'Publish the phone policy and remind pupils and parents this term.',
    text: 'Publishing the phone policy and reminding pupils and parents is for the head and the school office.',
    owner: 'head',
    links: [],
  },
  'CWSA-02': {
    kind: 'theirs',
    first: 'Check your phone policy has regard to the statutory guidance.',
    text: 'This duty sits with the head in a maintained school and with the proprietor in an academy.',
    owner: 'head',
    links: [],
  },
  'CWSA-04': {
    kind: 'theirs',
    first: 'Ask your DSL how safeguarding information is shared with other agencies.',
    text: 'Sharing safeguarding information with other agencies is led by your DSL.',
    owner: 'dsl',
    links: [],
  },

  // ── What Ofsted looks at (no tick, but worth the note) ──────────
  'OFSTED-02': {
    kind: 'part',
    first: 'Gather your record of what was taught and when.',
    text: 'A record of what was taught and when, and deep dive questions with where each answer is.',
    stays: 'How your information systems protect pupils online stays with you and your IT provider.',
    owner: 'it',
    links: [],
  },
  'OFSTED-03': {
    kind: 'ours',
    first: 'Be ready to show where pupils learn to recognise online risks.',
    text: 'Our lessons teach pupils to recognise online risks to their wellbeing: {rshe}, mapped line by line.',
    links: [MAPPING],
    rshe: 'phase',
  },
  'OFSTED-05': {
    kind: 'part',
    first: 'Gather what you send parents about online safety.',
    text: 'A parent note after every lesson, the parent pack and the linked parents app.',
    stays: 'Your wider partnership with parents stays with you.',
    owner: 'head',
    links: [],
  },
}

/** Free tools for the school's own self review, offered once on the handover. */
export const SELF_REVIEW_LINK = SELF_REVIEW

export type ResolvedHelp = {
  kind: HelpKind
  first: string
  kindLabel: string
  text: string
  stays: string | null
  owner: string | null
  links: HelpLink[]
}

function rsheCount(ids: string[] | 'phase', phases: ('primary' | 'secondary')[]): string {
  const items = ids === 'phase'
    ? RSHE_2026.filter(r => phases.includes(r.phase))
    : RSHE_2026.filter(r => ids.includes(r.id))
  const taught = items.filter(r => r.verdict === 'FULL').length
  const phaseWord = ids === 'phase' ? ` online ${phases.join(' and ')}` : ''
  if (taught === items.length) {
    if (items.length === 1) return `the ${phaseWord ? phaseWord.trim() + ' ' : ''}item`
    if (items.length === 2) return `both${phaseWord} items`
    return `all ${items.length}${phaseWord} items`
  }
  return `${taught} of the ${items.length}${phaseWord} items`
}

/** The help for one register line, with the RSHE count filled in for the
 *  school's phase. Null when the line has no entry (good to know lines). */
export function helpFor(id: string, phases: ('primary' | 'secondary')[]): ResolvedHelp | null {
  const h = CHECKER_HELP[id]
  if (!h) return null
  if (h.rshe === 'phase' && phases.length === 0) return null
  const text = h.rshe ? h.text.replace('{rshe}', rsheCount(h.rshe, phases)) : h.text
  return {
    kind: h.kind,
    first: h.first,
    kindLabel: HELP_KIND_LABEL[h.kind],
    text,
    stays: h.stays ?? null,
    owner: h.owner ? HELP_OWNER_LABEL[h.owner] : null,
    links: h.links,
  }
}
