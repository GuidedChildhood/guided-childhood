// The 21 module curriculum manifest: the shop window data for the
// curriculum map (/educator/curriculum). Source of truth for the module
// list is plans/schools-lesson-build-spec.md section 5; this mirrors it
// for display. Playable lesson CONTENT stays in the database
// (school_lessons rows). A module here with a matching school_lessons row
// is live; without one it shows as in production.
//
// Character casting follows spec section 9.4 and digi-squad/README.md.
// Emoji emblems are stand ins until the Higgsfield character stills land
// (blocked on credits); the colour is the character's canonical accent.

export type KeyStage = 'EYFS' | 'KS1' | 'KS2' | 'KS3' | 'KS4' | 'KS5'

export type CharacterKey = 'pebble' | 'bloop' | 'orbit' | 'digi' | 'nova' | 'cosmo'

// The Planet Friends carry the school curriculum too, so one cast runs across
// the whole platform. Each owns a strand of digital life and, roughly, an age
// that tracks the key stages: Pebble the first safe steps, Bloop the habits,
// Orbit the checks and big questions, Nova the choices, Cosmo the readiness
// years. DiGi, the golden star, closes every lesson. The cutout art URLs are
// pinned here rather than imported from stage-characters, so this file has no
// parent side dependency and can move with the schools product; if the cast
// art is ever re rolled, update the URLs in both places (they change once a
// month at most). The soft band and ink are the school card tints. The emblem
// is a small stand in on the tightest chips where the art would be too small
// to read.
const ART = 'https://d8j0ntlcm91z4.cloudfront.net/user_3DfAawD3Umi5iqU3oLyR59j3JKD/'
export const CHARACTERS: Record<CharacterKey, {
  name: string
  emblem: string
  img: string    // the real Planet Friend art, used where there is room
  accent: string // border, ring, chips
  soft: string   // card header band
  ink: string    // text on the soft band
  // THE EXPRESSION STILLS (13 September 2026). Three faces per friend, made
  // from the cutout above as the reference so nothing drifts off model:
  // happy (eyes shut with joy, arms up; Nova quietly pleased), wave (one arm
  // raised in hello) and thinking (a hand to the chin, looking up). Fifteen
  // stills on GPT Image 2.5 with a true transparent background, one credit
  // each, approved by Justin the same day. FriendPlate swaps the art with the
  // mood and keeps its motion, so a right answer and a question now change
  // the friend's face and not only its bounce. DiGi keeps DigiCharacter.
  moods?: { happy: string; wave: string; thinking: string }
}> = {
  pebble: {
    name: 'Pebble', emblem: '🌱', img: ART + 'hf_20260723_135533_4b42a90b-68d8-4975-93a8-1600028de47e.png', accent: '#C99A28', soft: '#FBEED0', ink: '#7A5A0E',
    moods: {
      happy: ART + 'hf_20260913_081336_a59c4be7-6376-4ae4-ba56-64c325f62f76.png',
      wave: ART + 'hf_20260913_081941_ae89dd93-bfd1-4fc5-a17c-650010cd2b8c.png',
      thinking: ART + 'hf_20260913_081941_94f99d58-43dc-44ea-b008-da43d1697aac.png',
    },
  },
  bloop: {
    name: 'Bloop', emblem: '🧩', img: ART + 'hf_20260723_135534_b8fa0227-f964-442f-849f-b72e42fb09f9.png', accent: '#6C9E38', soft: '#E4F0D4', ink: '#3F5E1E',
    moods: {
      happy: ART + 'hf_20260913_081941_2bd12dc6-4139-49cc-92e0-4f18da51ad25.png',
      wave: ART + 'hf_20260913_081941_9c7bd6fb-0355-4013-9d51-0a3b70e0d161.png',
      thinking: ART + 'hf_20260913_081941_dc593bff-1176-4069-8238-796de6f8233d.png',
    },
  },
  orbit: {
    name: 'Orbit', emblem: '🔭', img: ART + 'hf_20260723_135535_d2a3f8b1-f5b8-473c-a1f2-27a97968efe6.png', accent: '#3E86BC', soft: '#DCEBF7', ink: '#1F4E6E',
    moods: {
      happy: ART + 'hf_20260913_081941_d1d3b931-a843-4cf8-bd72-145e24d54981.png',
      wave: ART + 'hf_20260913_081941_1f06ef4d-0832-4aac-ba3a-9b5228fff25c.png',
      thinking: ART + 'hf_20260913_081941_4f68e598-3542-4311-bf32-9a664328403e.png',
    },
  },
  digi: { name: 'DiGi', emblem: '⭐', img: '/digi-squad/DiGi-star-3d.png', accent: '#C99A28', soft: '#FDF4D9', ink: '#7A5A0E' },
  nova: {
    name: 'Nova', emblem: '🧭', img: ART + 'hf_20260725_090735_80eecf61-9864-4a94-9800-da51aa2b7d3d.png', accent: '#7E5AB0', soft: '#ECE3F7', ink: '#4A2F73',
    moods: {
      happy: ART + 'hf_20260913_082028_709d33a3-d8c5-4458-8749-98daaef54152.png',
      wave: ART + 'hf_20260913_081941_2e68342c-1634-4e8d-a8f9-0012fbada22b.png',
      thinking: ART + 'hf_20260913_081941_a81ce764-3e17-4640-90af-9b5e81594c26.png',
    },
  },
  cosmo: {
    name: 'Cosmo', emblem: '🚀', img: ART + 'hf_20260725_090730_c0428406-c720-4b1f-97e7-5aaea2d9bb6c.png', accent: '#CE7328', soft: '#FBE4D0', ink: '#8F4A12',
    moods: {
      happy: ART + 'hf_20260913_081941_f602f40f-76e7-4554-bcbd-e363c9c33981.png',
      wave: ART + 'hf_20260913_081946_2e7b931e-915d-4c11-a3cf-f69d39ad497a.png',
      thinking: ART + 'hf_20260913_081945_e1d8ce39-dd16-4736-81b4-10396e81491a.png',
    },
  },
}

// SUPERSEDED, 19 September 2026. Kept only so the `rshe` keys on the module
// rows below still typecheck; nothing renders from it any more.
//
// This list was described in the comment it replaces as "the named topics of
// the DfE RSHE statutory guidance". It was not. The guidance has twenty eight
// strands and one hundred and ninety five numbered curriculum content items,
// and this is ten themes someone chose. The whole compliance story rendered
// from it, so nothing downstream could be more accurate than the list, and the
// list had never been checked against the document.
//
// The audit checked it (GDC_SCHOOLS_2026_COMPLIANCE_AUDIT.md) and found two
// topics marked as covered that the lessons do not teach. The real mapping now
// lives in shared/schools-rshe-2026.ts: fifty seven requirements, quoted
// verbatim, each held to phrases that must appear in the named modules'
// live slides by scripts/check-rshe-coverage.mjs.
//
// Delete this block and the `rshe` field together, once someone has a spare
// minute and the twenty five module rows can be edited in one pass.
export const RSHE_2025_TOPICS = [
  { key: 'online_safety', label: 'Online safety and harms' },
  { key: 'respectful_relationships', label: 'Respectful relationships, online and offline' },
  { key: 'mental_wellbeing', label: 'Mental wellbeing' },
  { key: 'pornography', label: 'Harms of pornography' },
  { key: 'misogyny_incel', label: 'Misogynistic online cultures and incel groups' },
  { key: 'deepfakes_ai', label: 'Deepfakes and AI generated content' },
  { key: 'gambling', label: 'Online gambling and gambling style mechanics' },
  { key: 'illegal_online', label: 'Illegal online behaviours' },
  { key: 'consent_images', label: 'Consent and image sharing' },
  { key: 'scams_financial', label: 'Online financial harms and scams' },
] as const

export type Rshe2025Key = typeof RSHE_2025_TOPICS[number]['key']

export type CurriculumModule = {
  n: number
  moduleId: string
  title: string
  keyStage: KeyStage
  yearBand: string
  // THE TRUE LENGTH, PUBLISHED (21 September 2026). The sum of every slide's
  // minutes in this module, and nothing else. The rubric used to hold the
  // scheme to a 45 to 60 minute window, which it marked as a decision somebody
  // wrote down rather than a finding with a source. Twenty six of the twenty
  // nine lessons run past sixty, median sixty nine, so the window was a number
  // the product did not keep. The call on 21 September was to print what the
  // lessons actually run and to guide a short period in the teacher notes,
  // rather than to cut teaching to fit a rule with nothing behind it.
  //
  // It is safe to print because it is checkable: scripts/check-lesson-minutes.mjs
  // holds every figure here to the slide sum in content/modules, and those files
  // are hash proved equal to the production rows. So this cannot drift into a
  // claim a lesson does not keep. It is our scripted timing, not a measurement
  // of a real class, and no page should say otherwise.
  minutes: number
  outcome: string
  blurb: string
  character: CharacterKey
  castLine: string // how the cast reads on the card
  dsl?: boolean
  crown?: boolean
  // Which RSHE 2025 named topics this module teaches. Honest tags only:
  // a module is tagged when it substantively teaches the topic, not when
  // it brushes past it. Foundations at primary count where the guidance
  // recommends age appropriate seeding.
  rshe?: Rshe2025Key[]
}

export const KEY_STAGE_META: Record<KeyStage, { label: string; years: string; strapline: string }> = {
  EYFS: { label: 'EYFS', years: 'Reception', strapline: 'Screens with a grown up, and the first seed of real versus made.' },
  KS1: { label: 'KS1', years: 'Years 1 and 2', strapline: 'Kind screens, calm bodies, and spotting when a picture might not be real.' },
  KS2: { label: 'KS2', years: 'Years 3 to 6', strapline: 'Routines, games, algorithms and the first habits of a careful mind.' },
  KS3: { label: 'KS3', years: 'Years 7 to 9', strapline: 'The detective years: feeds, fakes, scams and honest self checks.' },
  KS4: { label: 'KS4', years: 'Years 10 and 11', strapline: 'The serious cases: persuasion, consent, the law, and readiness at 16.' },
  KS5: { label: 'KS5', years: 'Years 12 and 13', strapline: 'AI mastery, data rights and the working life ahead.' },
}

// WHY each stage's content lands at that age, one line per stage, written
// once here so the marketing page and the curriculum map can never drift
// apart (the White Rose habit: the map explains its own order). The KS3
// line leans on the Cambridge windows finding and stays inside what it
// shows: timing, never causation.
export const KEY_STAGE_WHY: Record<KeyStage, string> = {
  EYFS: 'Screens shared with a grown up, and the first seed of real versus made. The very first lesson also teaches the adult move that matters most: stay calm, stay curious, so telling a grown up always feels safe.',
  KS1: 'Feelings and screens, kindness, and the first spotting skills. Children learn to name how screen time makes their body feel, and that a picture can be made up.',
  KS2: 'The habits years, before the first phone. Routines that hold, what games want, and how the feed decides, taught with a paper algorithm before any child meets a real one.',
  KS3: 'The detective years, timed on purpose. Cambridge research points to windows of sensitivity in early adolescence, so this is where feeds, fakes, scams and honest self checks land: before the pressure peaks, not after.',
  KS4: 'The serious cases, named plainly and taught calmly: persuasion, consent and the law, sextortion, radicalisation. The crown module prepares full access in the ban world, because the ban removes the apps, it does not build the judgement.',
  KS5: 'Past the gate. AI used well and checked properly, data rights, and the working life ahead: the module a sixth former actually needs before the first CV.',
}

// The ten behaviours that spiral through every stage, deeper each time.
// Naming them is what turns a list of topics into a progression.
export const SPIRAL_BEHAVIOURS = [
  'Privacy', 'Verification', 'Persuasion resistance', 'AI judgement',
  'Help seeking', 'Footprint', 'Balance', 'Money', 'Identity', 'Kindness',
] as const

export const CURRICULUM: CurriculumModule[] = [
  {
    n: 1, moduleId: 'eyfs-01-screens-kindness', keyStage: 'EYFS', yearBand: 'Reception', minutes: 42,
    title: 'Screens and kindness, real and not real',
    outcome: 'I can ask a grown up if something on a screen is real.',
    blurb: 'Co viewing, gentle routines, and the very first seed of AI literacy.',
    character: 'pebble', castLine: 'Pebble with DiGi Junior',
    rshe: ['online_safety', 'mental_wellbeing'],
  },
  {
    // THE UNDER 7 SHELF, 30 September 2026. Since PR 1178 a Foundation child's
    // own lessons are these rows, and there were three. Justin asked for the
    // best under 7 lessons there are; these four were built from what Smartie
    // the Penguin, Jessie and Friends and Common Sense K to 2 do well, and they
    // reach the EfCW early years to 7 outcomes the first three did not
    // (plans/2026-09-30-under-7-lessons-plan.md). This one is the nightly fight.
    n: 30, moduleId: 'eyfs-30-the-screen-never-says-stop', keyStage: 'EYFS', yearBand: 'Reception', minutes: 47,
    title: 'The screen never says stop',
    outcome: 'I can pick a stop and wave bye bye to the screen.',
    blurb: 'Why the next one starts by itself, and a stop picked before the screen goes on.',
    character: 'pebble', castLine: 'Pebble with DiGi Junior',
  },
  {
    n: 31, moduleId: 'eyfs-31-paws-off-ask-first', keyStage: 'EYFS', yearBand: 'Reception', minutes: 47,
    title: 'Paws off, ask first',
    outcome: 'I can spot a pop up, take my paws off, and ask.',
    blurb: 'Pop ups, adverts and buy buttons, and one move for any tap that wants something.',
    character: 'pebble', castLine: 'Pebble with DiGi Junior',
  },
  {
    n: 2, moduleId: 'ks1-02-kind-screens-calm-bodies', keyStage: 'KS1', yearBand: 'Years 1 to 2', minutes: 48,
    title: 'Kind screens, calm bodies',
    outcome: 'I can name how I feel after screen time and tell a grown up.',
    blurb: 'How screens make my body and mood feel, being kind, and who to tell.',
    character: 'pebble', castLine: 'Pebble', dsl: true,
    rshe: ['online_safety', 'mental_wellbeing', 'respectful_relationships'],
  },
  {
    n: 3, moduleId: 'ks1-03-real-pretend-computer', keyStage: 'KS1', yearBand: 'Years 1 to 2', minutes: 50,
    title: 'Real, pretend, or made by a computer',
    outcome: 'I can spot that a picture might not be real.',
    blurb: 'Photos and videos can be changed or made up, and AI can make pictures.',
    character: 'pebble', castLine: 'Pebble with DiGi Junior',
    // Dropped online_safety on 8 September. This deck teaches the three kinds
    // of picture and the detective question, and its own statutory hook says
    // EfCW managing online information. It is media literacy, not safety, and
    // the matrix prints an honesty note we have to keep.
    rshe: ['deepfakes_ai'],
  },
  {
    n: 32, moduleId: 'ks1-32-private-like-a-toothbrush', keyStage: 'KS1', yearBand: 'Years 1 to 2', minutes: 50,
    title: 'Private like a toothbrush',
    outcome: 'I can keep private things private, and ask before I share.',
    blurb: 'The four things that stay private online, why sharing online is different, and asking before a photo.',
    character: 'pebble', castLine: 'Pebble with DiGi Junior', dsl: true,
  },
  {
    // Contact at six, taught the way CEOP teaches it: players and messages,
    // never an adult reaching a child, and the secret as the one signal that
    // is always a tell. The machine half is the first rung of the AI strand.
    n: 33, moduleId: 'ks1-33-who-is-on-the-other-side', keyStage: 'KS1', yearBand: 'Years 1 to 2', minutes: 49,
    title: 'Who is on the other side?',
    outcome: 'I can notice who is on the other side, and act.',
    blurb: 'Someone I know, someone I do not know, or a machine, and what to do with each.',
    character: 'pebble', castLine: 'Pebble with DiGi Junior', dsl: true,
  },
  {
    n: 4, moduleId: 'ks2-04-screen-routines', keyStage: 'KS2', yearBand: 'Years 3 to 6', minutes: 69,
    title: 'Screen routines that work',
    outcome: 'One routine the child sets tonight.',
    blurb: 'After school, bedtime, mealtimes and homework, without the daily fight.',
    character: 'bloop', castLine: 'Bloop',
    // Dropped online_safety on 8 September. This deck is routines, the cool
    // down lap and where screens sleep; its own statutory hook says RSHE
    // health and wellbeing. Tagging it safety was padding.
    rshe: ['mental_wellbeing'],
  },
  {
    n: 5, moduleId: 'ks2-05-gaming-time-spend', keyStage: 'KS2', yearBand: 'Years 3 to 6', minutes: 73,
    title: 'Gaming: time, intensity and spend',
    outcome: 'I can spot when a game is trying to get me to spend.',
    blurb: 'Loot boxes, in game spend, and the free that costs.',
    character: 'bloop', castLine: 'Bloop',
    rshe: ['gambling', 'scams_financial', 'online_safety'],
  },
  {
    n: 6, moduleId: 'ks2-06-how-algorithms-work', keyStage: 'KS2', yearBand: 'Years 3 to 6', minutes: 71,
    title: 'How algorithms work',
    outcome: 'I can explain why my feed keeps me watching.',
    blurb: 'Why the feed shows what it shows, with a paper algorithm and Scratch.',
    character: 'digi', castLine: 'DiGi',
    rshe: ['online_safety', 'mental_wellbeing'],
  },
  {
    n: 7, moduleId: 'ks2-07-privacy-reputation', keyStage: 'KS2', yearBand: 'Years 3 to 6', minutes: 71,
    title: 'Privacy and digital reputation',
    outcome: 'I can decide what not to share.',
    blurb: 'What is private, what lasts, and your digital footprint.',
    character: 'bloop', castLine: 'Bloop', dsl: true,
    rshe: ['online_safety'],
  },
  {
    n: 8, moduleId: 'ks2-08-kind-safe-online', keyStage: 'KS2', yearBand: 'Years 3 to 6', minutes: 71,
    title: 'Being kind and safe with others online',
    outcome: 'I know three things to do if someone is unkind online.',
    blurb: 'Group chats, fallout, and never being a bystander to online bullying.',
    character: 'bloop', castLine: 'Bloop', dsl: true,
    rshe: ['respectful_relationships', 'online_safety', 'mental_wellbeing'],
  },
  {
    n: 9, moduleId: 'ks2-09-copyright-ownership', keyStage: 'KS2', yearBand: 'Years 3 to 6', minutes: 71,
    title: 'My work and other people’s work',
    outcome: 'I can credit work that is not mine.',
    blurb: 'Owning what you make, using what others made, and where AI content comes from.',
    character: 'bloop', castLine: 'Bloop',
    rshe: ['online_safety', 'deepfakes_ai'],
  },
  {
    // The KS2 half of the competency ks3-22 covers at KS3, added 10 September
    // 2026. Numbered 23 for the same reason 22 was: the ids after KS3 carry
    // their numbers, and the array position is what puts it last in KS2.
    n: 23, moduleId: 'ks2-23-when-a-machine-talks-like-a-friend', keyStage: 'KS2', yearBand: 'Years 3 to 6', minutes: 72,
    title: 'When a machine talks like a friend',
    outcome: 'I can name two things a real friend can do that a machine cannot.',
    blurb: 'Talking helpers, who wrote the friendly words, and who to tell.',
    character: 'bloop', castLine: 'Bloop asks the question', dsl: true,
    rshe: ['online_safety', 'respectful_relationships'],
  },
  {
    n: 25, moduleId: 'ks2-25-stay-the-maker', keyStage: 'KS2', yearBand: 'Years 3 to 6', minutes: 63,
    title: 'Stay the maker',
    outcome: 'I can say what the job was, and which part of it I did myself.',
    blurb: 'Asking smaller, adding your own bit, and the ten second test for whether you really made it.',
    character: 'bloop', castLine: 'Bloop opens, DiGi closes',
    rshe: ['online_safety', 'deepfakes_ai'],
  },
  {
    n: 26, moduleId: 'ks2-26-why-thirteen', keyStage: 'KS2', yearBand: 'Years 3 to 6', minutes: 63,
    title: 'Why thirteen?',
    outcome: 'I can say what the number on an app is protecting.',
    blurb: 'What an age rule is protecting, and what switches off when it is wrong.',
    character: 'bloop', castLine: 'Bloop and DiGi',
  },
  {
    // Wave 2 of the draft curriculum gaps (1 December 2026, migration 424).
    // Years 5 and 6 only: it closes the jump from ks1-03 to ks3-12 and
    // teaches ks3-12's three checks a year or two early, without deepfakes.
    n: 35, moduleId: 'ks2-35-who-made-this-and-why', keyStage: 'KS2', yearBand: 'Years 5 and 6', minutes: 75,
    title: 'Who made this, and why?',
    outcome: 'I can ask who made this and why, and run three checks before I believe it.',
    blurb: 'Fact, opinion or false, why a post gets made, and three ways a picture is changed to mislead.',
    character: 'bloop', castLine: 'Bloop and DiGi',
  },
  {
    n: 27, moduleId: 'ks3-27-when-it-turns-on-you', keyStage: 'KS3', yearBand: 'Years 7 to 9', minutes: 63,
    title: 'When it turns on you',
    outcome: 'I can name what is happening, and say the thing that ends it.',
    blurb: 'Why online conflict escalates, what the four names are, and what ends it.',
    character: 'orbit', castLine: 'Orbit and DiGi', dsl: true,
  },
  {
    // DiGi only, maximum calm, the same register as sextortion and consent,
    // because the two halves of this lesson are the two a pupil is least
    // likely to raise by themselves. It pairs content that promotes self harm
    // with recruitment into drug supply on purpose: both arrive rather than
    // being sought, and both are met with the same silence for the same wrong
    // reason, that being sent a thing implicates you in it.
    n: 29, moduleId: 'ks4-29-did-not-go-looking', keyStage: 'KS4', yearBand: 'Years 10 to 11', minutes: 63,
    title: 'The content you did not go looking for',
    outcome: 'I know what to do with something I never asked to see, and that I am not in trouble for it.',
    blurb: 'Why the worst things online arrive rather than get searched for, and the three moves that deal with any of them.',
    character: 'digi', castLine: 'DiGi only, maximum calm', dsl: true,
    rshe: ['illegal_online', 'mental_wellbeing', 'online_safety'],
  },
  {
    n: 10, moduleId: 'ks3-10-mood-and-screens', keyStage: 'KS3', yearBand: 'Years 7 to 9', minutes: 69,
    title: 'Mood and screens',
    outcome: 'One honest self check the pupil runs for a week.',
    blurb: 'The honest, mixed evidence on screens and mood, and agency over habits.',
    character: 'orbit', castLine: 'Orbit with DiGi', dsl: true,
    rshe: ['mental_wellbeing', 'online_safety'],
  },
  {
    n: 11, moduleId: 'ks3-11-social-workarounds', keyStage: 'KS3', yearBand: 'Years 7 to 9', minutes: 71,
    title: 'Social media, group chats and the workarounds',
    outcome: 'I can explain the risk behind a workaround I might be tempted by.',
    blurb: 'How platforms work, VPNs and borrowed accounts, and why the rules exist.',
    character: 'orbit', castLine: 'Orbit', dsl: true,
    rshe: ['online_safety', 'illegal_online', 'respectful_relationships'],
  },
  {
    n: 12, moduleId: 'ks3-12-misinfo-deepfakes', keyStage: 'KS3', yearBand: 'Years 7 to 9', minutes: 75,
    title: 'Misinformation, deepfakes and AI content',
    outcome: 'I can run three checks before I believe or share something.',
    blurb: 'Spotting manufactured content with three checks that take under a minute.',
    character: 'orbit', castLine: 'Orbit', dsl: true,
    rshe: ['deepfakes_ai', 'online_safety'],
  },
  {
    n: 13, moduleId: 'ks3-13-scams-fraud-money', keyStage: 'KS3', yearBand: 'Years 7 to 9', minutes: 73,
    title: 'Scams, fraud and money online',
    outcome: 'I can spot a scam’s three tells.',
    blurb: 'Phishing, fake offers, get rich hype and account theft.',
    character: 'orbit', castLine: 'Orbit',
    rshe: ['scams_financial', 'illegal_online', 'online_safety'],
  },
  {
    n: 14, moduleId: 'ks3-14-bodies-image-pressure', keyStage: 'KS3', yearBand: 'Years 7 to 9', minutes: 71,
    title: 'Bodies, image and pressure online',
    outcome: 'I can name one way images online are made to make me feel worse.',
    blurb: 'Edited and idealised bodies, healthy self image, handled with care.',
    character: 'digi', castLine: 'DiGi carries the calm register', dsl: true,
    rshe: ['pornography', 'mental_wellbeing', 'online_safety'],
  },
  {
    // The twenty second module, added 10 September 2026, and the only one that
    // arrived from the other direction: the school AI governance tool named a
    // risk with no lesson behind it and said so on screen, in amber, to every
    // school that hit it. Numbered 22 rather than inserted at 15, because the
    // ids of the seven modules after it already carry their numbers and a
    // module labelled 16 with an id saying ks4-15 helps nobody. It sits here in
    // the array, so it reads last in KS3 everywhere the map groups by key
    // stage, which is where it belongs.
    n: 22, moduleId: 'ks3-22-when-an-ai-acts-like-a-friend', keyStage: 'KS3', yearBand: 'Years 7 to 9', minutes: 65,
    title: 'When an AI acts like a friend',
    outcome: 'I can explain what a friend does that a machine cannot.',
    blurb: 'Companion apps, warmth by design, and who to tell if it starts to matter.',
    character: 'orbit', castLine: 'Orbit asks the bigger question', dsl: true,
    rshe: ['online_safety', 'mental_wellbeing', 'respectful_relationships'],
  },
  {
    // Module 24, and the one the governance tool has been asking for. The
    // `dependence` link in shared/ai-governance/passport-links.ts resolved to
    // two KS5 modules, so a primary school answering no to its three questions
    // was routed to Years 12 to 13. This is the KS3 answer to it.
    //
    // NOT the companion lesson. ks3-22 covers AI that behaves like a friend,
    // which KCSIE treats as a contact risk. This covers AI that does your
    // thinking, which is a learning question and carries no disclosure prompt.
    n: 24, moduleId: 'ks3-24-is-it-doing-my-thinking', keyStage: 'KS3', yearBand: 'Years 7 and 8', minutes: 64,
    title: 'Is it doing my thinking?',
    outcome: 'I can decide which part of a task has to stay with me.',
    blurb: 'Hints against answers, the test the exam board already uses, and how to find out what you actually learned.',
    character: 'orbit', castLine: 'Orbit opens, DiGi closes',
    rshe: ['online_safety'],
  },
  {
    // The copyright and ownership strand had nothing between KS2 and KS5
    // (8 October 2026, after the Common Sense Education mapping showed it as
    // our thinnest Connected World strand). Taught last in KS3 because it
    // leans on ks3-12's checking habit and ks3-24's AI line. No RSHE tag: the
    // RSHE guidance names no copyright requirement; its statutory home is the
    // KS3 computing programme of study (plans/2026-10-08-copyright-ks3-lesson-plan.md).
    n: 34, moduleId: 'ks3-34-who-owns-what-you-make', keyStage: 'KS3', yearBand: 'Years 7 to 9', minutes: 59,
    title: 'Who owns what you make',
    outcome: 'I can say who owns what I make, and use other people’s work fairly.',
    blurb: 'Copyright you get for free, what posting gives the app, fair dealing, credit that is not permission, and AI made work.',
    character: 'orbit', castLine: 'Orbit opens, DiGi closes',
  },
  {
    n: 15, moduleId: 'ks4-15-manipulation-persuasion', keyStage: 'KS4', yearBand: 'Years 10 to 11', minutes: 69,
    title: 'Manipulation and persuasion',
    outcome: 'I can name the technique being used on me.',
    blurb: 'Dark patterns, engineered outrage, and who profits.',
    character: 'nova', castLine: 'Nova',
    // `gambling` was removed on 19 September 2026. The audit checked the live
    // slides and this module contains no gambling teaching at all: the word
    // does not appear in it, and the only gambling slide in the whole scheme is
    // one KS2 loot box slide in ks2-05. The module teaches persuasion and dark
    // patterns brilliantly and a tick in the gambling column was still a lie.
    // The KS4 gambling module now being written takes the key back.
    rshe: ['online_safety', 'mental_wellbeing'],
  },
  {
    // AFTER ks4-15, the lesson it calls itself the sequel to (its prior
    // knowledge line: "The direct sequel to manipulation and persuasion at
    // KS4"). It sat first in KS4 until 9 October 2026, so the map, the year
    // plan and a Year 10 child's road all taught the sequel two lessons before
    // the original (sync plan F5). Every position on every page is computed
    // from this order (positionOf), so moving the entry is the whole change.
    //
    // The `gambling` key, taken back from ks4-15 on 19 September 2026. It sat
    // there for a year on a module that never used the word. This one is the
    // scheme's whole answer to RSHE 2026's two gambling requirements, and to
    // the commerce category KCSIE 2026 names at paragraph 165.
    n: 28, moduleId: 'ks4-28-the-money-and-the-odds', keyStage: 'KS4', yearBand: 'Years 10 to 11', minutes: 63,
    title: 'The money and the odds',
    outcome: 'I can work out what a chance really costs me, and say when the loop has somebody.',
    blurb: 'The hidden price of a chance, the house edge, and why speed of the loop is the real risk.',
    character: 'nova', castLine: 'Nova and DiGi', dsl: true,
    rshe: ['gambling', 'mental_wellbeing', 'scams_financial'],
  },
  {
    n: 16, moduleId: 'ks4-16-consent-images-law', keyStage: 'KS4', yearBand: 'Years 10 to 11', minutes: 69,
    title: 'Consent, images and the law',
    outcome: 'I know the law and my options before anything is shared.',
    blurb: 'Consent, image sharing, pressure, and what the law actually says.',
    character: 'digi', castLine: 'DiGi only', dsl: true,
    rshe: ['consent_images', 'illegal_online', 'respectful_relationships'],
  },
  {
    n: 17, moduleId: 'ks4-17-sextortion', keyStage: 'KS4', yearBand: 'Years 10 to 11', minutes: 73,
    title: 'Sextortion',
    outcome: 'I know exactly who to tell and that it is not my fault.',
    blurb: 'Recognising, refusing, reporting, and the you are not in trouble message.',
    character: 'digi', castLine: 'DiGi only, maximum calm', dsl: true,
    rshe: ['consent_images', 'scams_financial', 'illegal_online', 'online_safety'],
  },
  {
    n: 18, moduleId: 'ks4-18-radicalisation-misogyny', keyStage: 'KS4', yearBand: 'Years 10 to 11', minutes: 69,
    title: 'Radicalisation and misogyny',
    outcome: 'I can recognise when content is grooming my beliefs.',
    blurb: 'Pipelines, extremist content and gendered harm, named plainly.',
    character: 'digi', castLine: 'DiGi only', dsl: true,
    rshe: ['misogyny_incel', 'respectful_relationships', 'online_safety'],
  },
  {
    n: 19, moduleId: 'ks4-19-readiness-at-16', keyStage: 'KS4', yearBand: 'Years 10 to 11', minutes: 72,
    title: 'Readiness at 16: the ban world',
    outcome: 'I can plan how I will handle full access when it arrives.',
    blurb: 'The ban removes the apps, it does not build judgement. This module does.',
    character: 'nova', castLine: 'Nova with DiGi', crown: true,
    rshe: ['online_safety', 'mental_wellbeing', 'illegal_online'],
  },
  {
    n: 20, moduleId: 'ks5-20-ai-mastery-data-rights', keyStage: 'KS5', yearBand: 'Years 12 to 13', minutes: 65,
    title: 'AI mastery and data rights',
    outcome: 'I can use an AI tool and defend where I checked its work.',
    blurb: 'Prompts, verification, bias, agents, and your data rights.',
    character: 'cosmo', castLine: 'Cosmo with DiGi',
    rshe: ['deepfakes_ai', 'online_safety'],
  },
  {
    n: 21, moduleId: 'ks5-21-digital-identity-future-work', keyStage: 'KS5', yearBand: 'Years 12 to 13', minutes: 65,
    title: 'Digital identity and the future of work',
    outcome: 'I can name the human skills I am building that AI cannot replace.',
    blurb: 'Identity, portfolio, the jobs AI reshapes, and the skills that endure.',
    character: 'cosmo', castLine: 'Cosmo with DiGi',
    rshe: ['online_safety', 'mental_wellbeing'],
  },
]

export const KEY_STAGE_ORDER: KeyStage[] = ['EYFS', 'KS1', 'KS2', 'KS3', 'KS4', 'KS5']

/** The catalogue size, computed, so no page can carry a stale number (the
 *  schools review of 13 September 2026 found "21" on eleven pages of 25). */
export const MODULE_COUNT = CURRICULUM.length

/** The safeguarding flagged modules: the rows whose DSL note is required,
 *  mirrored here as `dsl: true` so a page with no database can count them and
 *  scripts/check-flagged-briefings.mjs can hold the staff briefings to them. */
export const FLAGGED_MODULES = CURRICULUM.filter(m => m.dsl)

/** WHERE A LESSON SITS IN ITS OWN KEY STAGE, which is the number a teacher is
 *  actually reading when they scan the map.
 *
 *  `n` is the BUILD number: the order the twenty five modules were written,
 *  and the stable key the lesson rows, the print routes and the passport
 *  stamps are all cut against. It was never a teaching position. But every
 *  page printed it as `M23` on a card in a per stage list, where a number in
 *  a list reads as a position, so KS2 ran 04 05 06 07 08 09 23 25, KS3 ran 10
 *  to 14 then 22 24, and a KS2 passport page numbered eight rings 4, 5, 6, 7,
 *  8, 9, 23, 25. Justin, 18 September 2026: "why are the lesson numbers out
 *  of sync?" Because two numbers were doing one job.
 *
 *  So the number a teacher READS is computed here from the order of this
 *  file, per key stage, and `n` stays exactly where it is. Nothing in the
 *  database moves, no print route changes, and a module keeps its id for
 *  ever. Add a module in the right place in CURRICULUM and every position on
 *  every page follows it, which is the other half of the fix: there is no
 *  second number to remember to update. */
export type LessonPosition = { index: number; total: number }

const POSITIONS = new Map<string, LessonPosition>()
for (const stage of KEY_STAGE_ORDER) {
  const inStage = CURRICULUM.filter(m => m.keyStage === stage)
  inStage.forEach((m, i) => POSITIONS.set(m.moduleId, { index: i + 1, total: inStage.length }))
}

export function positionOf(moduleId: string): LessonPosition | null {
  return POSITIONS.get(moduleId) ?? null
}

/** The compact chip, under a key stage heading, where the stage is already on
 *  screen: "3 of 8". No dashes, per the house rule. */
export function positionLabel(moduleId: string): string {
  const p = POSITIONS.get(moduleId)
  return p ? `${p.index} of ${p.total}` : ''
}

/** The compact code for a list that mixes stages, where "3" alone would be
 *  four different lessons: "KS3 3". This is the one that replaced `M22` in
 *  the RSHE matrix, so an inspector reading a row still gets an address, and
 *  the address is now one a teacher can find on the map. */
export function positionCode(moduleId: string): string {
  const p = POSITIONS.get(moduleId)
  const m = CURRICULUM.find(x => x.moduleId === moduleId)
  return p && m ? `${m.keyStage} ${p.index}` : ''
}
