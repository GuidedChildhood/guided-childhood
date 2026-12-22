// WHAT SCHOOL TEACHES ABOUT SCREENS, ONLINE LIFE AND AI, for DiGi.
//
// Justin, 22 December 2026: DiGi should be able to answer anything on screens,
// online life, children and AI, "and factor in school curriculum on teaching
// that". Until now DiGi's only school map was maths, English and reading for
// Years 1 to 6 (lib/learning/digi-context.ts), so "what will she learn about AI
// at school" was answered with maths objectives. The right data was already in
// the repo for the schools site. This file hands DiGi the few lines that fit.
//
// THREE SOURCES, and DiGi must keep them apart:
//   RSHE       statutory guidance, in force since 1 September 2026
//   computing  the programme of study in force since 2014. It never names AI
//   draft      the new curriculum, out for consultation. Not law, not taught yet
//
// Pure: no database, no model. Never a claim about this child or their school.
import { COMPUTING_POS, type ComputingKeyStage } from '@gc/shared/schools-computing-pos'
import { RSHE_2026 } from '@gc/shared/schools-rshe-2026'
import { NEW_CURRICULUM_STATUS } from '@gc/shared/schools-new-curriculum'
import { NC_DRAFT_DIGITAL } from '@/lib/digi/nc-draft-digital'

export type DigitalTopic =
  | 'ai' | 'misinformation' | 'algorithms' | 'coding' | 'scams' | 'gaming' | 'privacy'
  | 'strangers' | 'bullying' | 'images' | 'screen_time' | 'social_media' | 'body_image' | 'harmful_content'

// `ask` is how a parent says it. `line` is how the curriculum says it.
const TOPICS: Record<DigitalTopic, { ask: RegExp; line: RegExp }> = {
  ai: {
    ask: /\b(artificial intelligence|chat ?gpt|chat ?bots?|gemini|copilot|character\.?ai|my ai|the ai|use ai|using ai|about ai|does ai|is ai|ai (?:tools?|apps?|homework|friends?|companions?|lessons?|literacy)|generative|machine learning)\b/i,
    line: /\bAI\b|artificial intelligence/,
  },
  misinformation: { ask: /\b(misinformation|disinformation|fake news|deep ?fakes?|conspirac\w+|fact ?check\w*|media literacy|fake (?:videos?|photos?|images?|pictures?)|what(?:'s| is) real)\b/i, line: /misinformation|disinformation|misleading|deepfake|critical approach|discerning|false information|sources of information/i },
  algorithms: { ask: /\b(algorithms?|for you page|fyp|feeds?|recommend(?:ed|s|ation\w*)|targeted ads?|adverts?|advertising)\b/i, line: /algorithm|targeted|selected and (?:targeted|ranked)/i },
  coding: { ask: /\b(coding|code club|programming|scratch|python|computer science|computing)\b/i, line: /program|algorithm|digital content|artefact/i },
  scams: { ask: /\b(scams?|scammed|fraud|phishing|hacked)\b/i, line: /scam|fraud/i },
  gaming: { ask: /\b(gaming|games?|roblox|fortnite|minecraft|loot ?box\w*|robux|v ?bucks|gambling)\b/i, line: /gaming|gambling|computer games/i },
  privacy: { ask: /\b(privacy|private|personal information|personal data|passwords?|location|footprint)\b/i, line: /personal information|privacy|personal data|sharing any information|circulated/i },
  strangers: { ask: /\b(strangers?|grooming|groomed|people (?:he|she|they) (?:doesn't|don't|does not) know|online friends?|catfish\w*)\b/i, line: /never met|grooming|adults they may encounter/i },
  bullying: { ask: /\b(bull(?:y|ied|ying|ies)|cyber ?bull\w+|group chats?|mean messages?|trolling)\b/i, line: /bullying|respectful in online|escalations/i },
  images: { ask: /\b(nudes?|sexting|sextortion|sexual images?|explicit (?:photos?|images?|pictures?)|consent)\b/i, line: /indecent|sexual images|sextortion|personal material/i },
  screen_time: { ask: /\b(screen ?time|too long on|hours on|limits?)\b/i, line: /limiting time/i },
  social_media: { ask: /\b(social media|tik ?tok|instagram|snapchat|minimum age|under 16|the ban|influencers?)\b/i, line: /social media/i },
  body_image: { ask: /\b(body image|filters?|comparing|looks online)\b/i, line: /body image|idealised|comparison/i },
  harmful_content: { ask: /\b(porn\w*|violent (?:videos?|content)|andrew tate|incels?|misogyn\w+|extremis\w+|radicalis\w+)\b/i, line: /pornography|misogyny|upsetting|inappropriate/i },
}

export function digitalTopicsFor(message: string): DigitalTopic[] {
  // "AI" on its own counts only in capitals, so a slip of the thumb never fires it.
  return (Object.keys(TOPICS) as DigitalTopic[]).filter(k => TOPICS[k].ask.test(message) || (k === 'ai' && /\bAI\b|\bA\.I\./.test(message)))
}

/** The message is about the digital world at all, so it is never a maths question by default. */
const DIGITAL_WORDS = /\b(phones?|smartphones?|screens?|tablets?|ipads?|laptops?|devices?|online|internet|apps?|social media|youtube|whatsapp|video games?)\b/i
export function isDigitalQuestion(message: string): boolean {
  return DIGITAL_WORDS.test(message) || digitalTopicsFor(message).length > 0
}

/** Is the parent asking what school teaches, rather than mentioning school in passing? */
const TEACHES = /\b(curriculum|syllabus|rshe|pshe|computing|key stage|ks ?[1-5]|gcse|(?:school|schools|class|teachers?|year \d{1,2}|reception)\b.{0,60}\b(?:teach\w*|taught|cover\w*|learn\w*|lessons?)|(?:teach\w*|taught|cover\w*|learn\w*|lessons?)\b.{0,60}\b(?:school|schools|class|teachers?|year \d{1,2}|reception))\b/i
export function asksWhatSchoolTeaches(message: string): boolean {
  return TEACHES.test(message)
}

/** The year group a parent names, 0 for Reception, or null. */
export function yearInText(message: string): number | null {
  if (/\breception\b/i.test(message)) return 0
  const m = message.match(/\b(?:year|yr)\s?(\d{1,2})\b(?!\s*olds?\b)/i)
  const n = m ? Number(m[1]) : NaN
  return n >= 1 && n <= 13 ? n : null
}

const BAND_STAGES: Record<string, ComputingKeyStage[]> = {
  '4-7': ['KS1'], '8-10': ['KS2'], '11-13': ['KS2', 'KS3'], '13-15': ['KS3', 'KS4'], '16+': ['KS4'],
}

/** The key stages to read: the year when it is known, the age band when it is not. */
export function keyStagesFor(year: number | null, ageBand: string | null): ComputingKeyStage[] {
  if (year !== null) {
    // Before Reception and after Year 11 these programmes of study say nothing.
    if (year < 0 || year > 11) return []
    return year <= 2 ? ['KS1'] : year <= 6 ? ['KS2'] : year <= 9 ? ['KS3'] : ['KS4']
  }
  return (ageBand ? BAND_STAGES[ageBand] : undefined) ?? ['KS1', 'KS2', 'KS3', 'KS4']
}

const SENSITIVE = /sexual|indecent|pornograph|sextortion|suicide|self-harm|misogyn/i

const clip = (t: string) => (t.length <= 260 ? t : `${t.slice(0, 257).replace(/\s+\S*$/, '')}...`)

export type CurriculumPick = {
  rshe: { phase: string; text: string }[]
  computing: { keyStage: string; text: string }[]
  draft: { stages: string; subject: string; text: string }[]
}

/** The lines on these topics at these key stages. No topic means the safety and AI spine. */
export function pickCurriculum(topics: DigitalTopic[], stages: ComputingKeyStage[], each = 4): CurriculumPick {
  const res = (topics.length ? topics : (['ai', 'misinformation', 'privacy', 'screen_time'] as DigitalTopic[])).map(t => TOPICS[t].line)
  // The law on sexual images also mentions AI, so a homework question about
  // ChatGPT would have met it. Those lines come only when that is the subject.
  const plain = !topics.some(t => t === 'images' || t === 'harmful_content')
  // Best covered first, then the line that is ABOUT the topic, which names it
  // early, ahead of one that mentions it in passing near the end.
  const at = (text: string) => Math.min(...res.map(re => { const n = text.search(re); return n < 0 ? Infinity : n }))
  const best = <T extends { text: string }>(rows: T[]): T[] => rows
    .filter(r => !(plain && SENSITIVE.test(r.text)))
    .map(r => ({ r, hits: res.filter(re => re.test(r.text)).length, at: at(r.text) }))
    .filter(x => x.hits > 0).sort((a, b) => b.hits - a.hits || a.at - b.at).slice(0, each).map(x => x.r)
  const phases = new Set(stages.map(s => (s === 'KS1' || s === 'KS2' ? 'primary' : 'secondary')))
  // The computing curriculum in force has one use technology safely line a key
  // stage. It holds for every online topic, so it is read as well as the matches.
  const pos = COMPUTING_POS.filter(s => stages.includes(s.keyStage))
  const safety = pos.filter(s => /safely|affect safety/.test(s.text))
  const matched = best(pos).filter(s => !safety.includes(s))
  return {
    rshe: best(RSHE_2026.filter(r => phases.has(r.phase))).map(r => ({ phase: r.phase, text: clip(r.text) })),
    computing: [...safety, ...matched].slice(0, each).map(s => ({ keyStage: s.keyStage, text: clip(s.text) })),
    draft: best(NC_DRAFT_DIGITAL.filter(r => r.stages.some(s => (stages as string[]).includes(s))))
      .map(r => ({ stages: r.stages.join(' and '), subject: r.subject, text: clip(r.text) })),
  }
}

/** The lines as text, each under a heading that says what standing it has. */
export function renderCurriculum(pick: CurriculumPick): string {
  const part = (head: string, lines: string[]) => (lines.length ? `${head}\n${lines.map(l => `- ${l}`).join('\n')}` : '')
  return [
    part('IN FORCE NOW, relationships and health education (DfE statutory guidance, in force 1 September 2026). It is set by the end of primary or the end of secondary, not year by year:',
      pick.rshe.map(r => `[by the end of ${r.phase}] ${r.text}`)),
    part('IN FORCE NOW, computing (national curriculum in England, in force since September 2014, which does not mention AI):',
      pick.computing.map(c => `[${c.keyStage}] ${c.text}`)),
    part(`DRAFT ONLY, the proposed new curriculum (DfE, out for consultation from ${NEW_CURRICULUM_STATUS.consultation}, final version expected ${NEW_CURRICULUM_STATUS.publication}, first teaching planned for ${NEW_CURRICULUM_STATUS.firstTeaching}):`,
      pick.draft.map(d => `[${d.stages}, ${d.subject}] ${d.text}`)),
  ].filter(Boolean).join('\n')
}

export const CURRICULUM_RULES = [
  'Rules for using this:',
  '1. Keep the two standings apart. Say "schools have to teach" only for what is in force. Say "the draft says" or "is planned from September 2028" for the draft. Never call the draft law, and never say it is being taught.',
  '2. Never say this child\'s school is teaching it now, or has taught it. You know what the curriculum covers, not what this class has done. The honest next move is one question the parent can ask the class teacher, or the computing or PSHE lead.',
  '3. Never say or imply the child is behind or ahead. You hold no assessment.',
  '4. Put it in plain words. If you use quotation marks, the words inside must be exactly the words below.',
  '5. This is the curriculum in England. For Scotland, Wales or Northern Ireland, say theirs is different and that you do not have it here.',
  '6. School is half of it. Join it to one thing to do at home that uses the same idea, so the child hears it twice.',
].join('\n')

// Topics a child is taught, where home and school can say the same thing. On
// these the parent gets the link to school without having to ask for it. The
// rest (a row about gaming, a bad night) stay as they were unless they ask.
const TEACHABLE = new Set<DigitalTopic>(['ai', 'misinformation', 'algorithms', 'scams', 'coding'])

export type CurriculumAsk = { message: string; year: number | null; ageBand: string | null }

/** The block for DiGi, or '' when school has nothing to do with the question. */
export function digitalCurriculumBlock({ message, year, ageBand }: CurriculumAsk): string {
  const asked = asksWhatSchoolTeaches(message)
  const topics = digitalTopicsFor(message)
  const digital = isDigitalQuestion(message)
  if (asked ? !digital && !/\b(rshe|pshe|computing)\b/i.test(message) : !topics.some(t => TEACHABLE.has(t))) return ''
  const named = yearInText(message)
  const y = named ?? year
  const stages = keyStagesFor(y, ageBand)
  if (stages.length === 0) return ''
  const body = renderCurriculum(pickCurriculum(asked ? topics : topics.filter(t => TEACHABLE.has(t)), stages, asked ? 4 : 2))
  if (!body) return ''
  const where = y !== null ? (y === 0 ? 'Reception (the lines below start in Year 1)' : `Year ${y}`) : 'year group not known, so these are the key stages that fit the age range'
  const use = asked
    ? 'The parent is asking what school teaches, so ANSWER THAT FIRST, from these lines.'
    : 'The parent did not ask about school. If one line genuinely helps, use it as your one extra line, to join what you suggest at home to what school covers. Otherwise leave it out.'
  return `\n\nWHAT SCHOOLS IN ENGLAND TEACH ON THIS (${where}). ${use}\n${body}\n${CURRICULUM_RULES}`
}

/** The school_curriculum tool: any topic, any year, including another child's. */
export function lookUpCurriculum(topic: string, year: number | null, ageBand: string | null): string {
  const y = year !== null && Number.isInteger(year) && year >= 0 && year <= 13 ? year : null
  const topics = digitalTopicsFor(topic)
  const stages = keyStagesFor(y, ageBand)
  if (stages.length === 0) return 'The national curriculum lines held here cover Years 1 to 11 only. Say so, and suggest asking the school or college.'
  const body = renderCurriculum(pickCurriculum(topics, stages, 5))
  const missed = topics.length ? '' : 'That topic did not match our map, so these are the general online safety and AI lines. If they do not answer the question, say what you do not have.\n'
  return `${missed}${body}\n${CURRICULUM_RULES}`
}
