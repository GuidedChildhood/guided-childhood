// WHAT BOTH FAMILIES OF AGE PAGES SHARE: the scripts they link, and the sources.
//
// The scripts are the proof path. Each one is a row in public.scripts (non
// negotiable 6: the words live in the database, never in the app) opened
// through its public page, /say/<id>, the way the app safety pages link theirs
// (lib/app-safety/page-help.ts). Ids read from the live library on 28 November
// 2026. A page links two, the ones for that age's commonest moment.

export type PublicScript = { title: string; id: string }

export const SCRIPTS = {
  year6Plan: { title: 'The Year 6 phone plan, before the box is opened', id: '7c9229cc-875c-46a1-b3cf-596828ae85fb' },
  everyone: { title: 'Everyone Else Has It', id: 'd5b8686b-e5e4-47ab-af2e-34d60f90f84a' },
  noConfiscation: { title: 'The no confiscation promise, said out loud', id: '1ae25188-e159-4f53-b549-43f2e037c3bb' },
  phoneSleeps: { title: 'Where the phone sleeps tonight', id: '4d537f39-c9b2-4730-ab60-06fbfcd3d0c6' },
  phoneToBed: { title: 'Phone to bed, unasked, and a night light for it', id: 'f0b21d36-f982-4766-9464-9215782f6725' },
  firstSocial: { title: 'Too young for a first social media account', id: '20272456-fbc5-443e-b4e4-f0894082e6f4' },
  teenAccount: { title: 'Asking for Instagram, and what a Teen Account actually does', id: '12bdbee1-4403-4bf8-8199-14afab01b1dd' },
  classGroup: { title: 'The class group at eleven at night', id: '9dfcab36-6c7e-43a5-99f8-569584d4678b' },
  tears: { title: 'When Screen Time Ends in Tears', id: 'a37056c4-6284-42c1-93a8-a2d9a23c6b89' },
  twoMinute: { title: 'The two minute warning is making it worse', id: 'c6510bcb-5ffa-4bb2-a80d-d0116e6c6be6' },
  refusing: { title: 'Refusing to stop when time is up', id: 'da50f66c-c4d1-4269-aa49-8b95a8831ce3' },
  morning: { title: 'The Morning TV Standoff', id: '1e4a4e41-aeeb-4fbd-8b7b-dd6d01959aeb' },
  bored: { title: 'Bored is where it starts', id: '295b8d1a-3458-46c0-856c-07a2509299b1' },
  fiveMore: { title: 'The Just Five More Minutes Loop', id: 'd0304dbe-df42-47d2-8feb-e42cc8159643' },
  midMatch: { title: 'They cannot stop in the middle of a match', id: 'c34dec15-0836-4e59-8a60-beb42a1236f4' },
  mood: { title: 'Screen time tied to mood', id: 'ed42047a-e593-4aa2-8f51-feb30e3e29b7' },
  negotiating: { title: 'Negotiating screen time limits', id: 'e93312a7-b1e3-4b35-bfdf-eaf4d33d5616' },
  updating: { title: 'Updating the rules', id: 'a8496193-dd1a-49bc-a734-f37ec0b027b4' },
  notifications: { title: 'Distracted by notifications', id: '44bc05ef-2357-4fc5-8dd3-05d1c828a609' },
} satisfies Record<string, PublicScript>

export type ScriptKey = keyof typeof SCRIPTS

export const sayPath = (key: ScriptKey) => `/say/${SCRIPTS[key].id}`

export type Source = { label: string; url: string }

// THE UK SCREEN TIME GUIDANCE, read at the source on 28 November 2026.
//
// What exists. For under 5s, the Department for Education's guidance of 26
// March 2026 (with DHSC and No 10), in full on Best Start in Life (last updated
// 29 June 2026): under 2s avoid screens except shared activities; 2 to 5s "Try
// to keep it to 1 hour a day. Less if possible."; "Try to avoid screens for
// the hour before bed"; "Keep bedrooms and mealtimes free from screens."
//
// What does not. No UK body sets a number for children of school age. The UK
// Chief Medical Officers (7 February 2019, no withdrawal notice on GOV.UK)
// found the research "insufficiently conclusive" to support guidelines on
// optimal amounts of screen use, and advised "Leave phones outside the bedroom
// when it is bedtime" and screen free meal times (the PDF, read as text). The
// RCPCH archived its 2019 screen time guide, which set no limits, and says it
// "does not currently formally endorse resources on screen time" (its
// resources page, updated 29 May 2026).
//
// The CMO sentence carries a hyphenated compound, so the pages quote only the
// two words and paraphrase the rest (no dashes in copy, non negotiable 4).
export const SOURCES = {
  under5sNews: { label: 'Department for Education, New screen time guidance for parents of under 5s, 26 March 2026', url: 'https://www.gov.uk/government/news/new-screen-time-guidance-for-parents-of-under-5s' },
  under5s: { label: 'Best Start in Life, Baby and toddler screen time guidance, updated 29 June 2026', url: 'https://www.beststartinlife.gov.uk/screen-time-under-5s' },
  cmo: { label: 'UK Chief Medical Officers, commentary and advice for parents on screen time and social media, 7 February 2019', url: 'https://www.gov.uk/government/publications/uk-cmo-commentary-on-screen-time-and-social-media-map-of-reviews' },
  rcpch: { label: 'Royal College of Paediatrics and Child Health, Screen time and online harms resources, updated 29 May 2026', url: 'https://www.rcpch.ac.uk/resources/screen-time-online-harms-resources-members' },
  carter: { label: 'Carter and others, bedtime media device use and sleep, JAMA Pediatrics 2016', url: 'https://jamanetwork.com/journals/jamapediatrics/fullarticle/2571467' },
  hiniker: { label: 'Hiniker and others, Screen Time Tantrums, CHI 2016', url: 'http://faculty.washington.edu/jkientz/papers/Hiniker-Tantrums-CHI2016.pdf' },
  ofcom: { label: 'Ofcom, Children and Parents: Media Use and Attitudes 2026', url: 'https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/media-literacy-research/children/2026-children-and-parents-report/children-and-parents-media-use-and-attitudes-report-2025-6.pdf' },
} satisfies Record<string, Source>

export type SourceKey = keyof typeof SOURCES
