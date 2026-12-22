// WHICH NOTE IS NEXT (22 December 2026).
//
// Justin: "build loops for emails to signups or anyone showing interest so we
// get them research info, encouragement to join free trials."
//
// Five notes to a parent who said yes to emails and has no account: four
// checked findings, chosen by their child's stage and the worry they gave us,
// then one that says it is the last. After that, silence. One a week, because
// every send but the first asked for one goes through the shared floor.
//
// The clock is lead_email_log, not the date they first gave an address: a
// parent who took a printable in May and says yes in December starts at note
// one in December. Pure, so npm run notes-test covers it without a database.

export type NoteId = 'endings' | 'calming' | 'spending' | 'phone' | 'group-chat' | 'parent-phone' | 'ai' | 'last'

export const LAST_NOTE: NoteId = 'last'
/** Findings before the last note. */
export const FINDINGS_PER_PARENT = 4
/** A yes older than this that never got a first note is stale: leave them be. */
export const NOTE_START_WINDOW_DAYS = 30
const DAY = 86400000

export const noteKey = (id: NoteId) => `note-${id}`
export const isNoteKey = (key: unknown): key is string => typeof key === 'string' && /^note-[a-z]+(-[a-z]+)*$/.test(key)

const BY_STAGE: Record<number, NoteId[]> = {
  1: ['endings', 'calming', 'parent-phone', 'spending'],
  2: ['endings', 'spending', 'phone', 'ai'],
  3: ['phone', 'group-chat', 'spending', 'ai'],
  4: ['ai', 'phone', 'parent-phone', 'spending'],
  5: ['ai', 'parent-phone', 'spending', 'phone'],
}
// Nobody told us the age: the four that hold at most ages, the warning first.
const ANY_AGE: NoteId[] = ['endings', 'parent-phone', 'phone', 'spending']

const BY_WORRY: Record<string, NoteId> = {
  wont_put_down: 'endings',
  endless_youtube: 'endings',
  game_spending: 'spending',
  asking_for_phone: 'phone',
  bedtime_screens: 'phone',
  group_chats: 'group-chat',
  ai_chatbots: 'ai',
}

/** The four findings for this parent, their own worry first. */
export function notesFor(stage: number | null, worry: string | null): NoteId[] {
  const base = (stage && BY_STAGE[stage]) || ANY_AGE
  // The endings study is about preschoolers, so it never leads for a teenager.
  const first = worry && Object.hasOwn(BY_WORRY, worry) ? BY_WORRY[worry] : null
  if (!first || (first === 'endings' && !!stage && stage > 2)) return base
  return [first, ...base.filter(n => n !== first)].slice(0, FINDINGS_PER_PARENT)
}

/**
 * The note to try today, or null. `sent` is every note key already logged. The
 * week between notes is the floor's job (lib/email/floor.ts), not this one's.
 */
export function noteDue(p: { stage: number | null; worry: string | null; sent: string[]; saidYesAt: string; now?: number }): NoteId | null {
  const sent = new Set(p.sent)
  if (sent.has(noteKey(LAST_NOTE))) return null
  const had = [...sent].filter(isNoteKey).length
  if (had === 0) {
    const days = ((p.now ?? Date.now()) - Date.parse(p.saidYesAt)) / DAY
    // Never the same day: they have just had the thing they asked for.
    if (!(days >= 1 && days <= NOTE_START_WINDOW_DAYS)) return null
  }
  if (had >= FINDINGS_PER_PARENT) return LAST_NOTE
  return notesFor(p.stage, p.worry).find(n => !sent.has(noteKey(n))) ?? LAST_NOTE
}

export type NoteLead = { stage_id?: unknown; answers?: unknown; taster_at?: unknown }

/** What the stage check told us, if they did it. */
export function noteFacts(lead: NoteLead): { stage: number | null; worry: string | null } {
  const n = Number(lead.stage_id)
  const concerns = (lead.answers as { concerns?: unknown } | null)?.concerns
  return {
    stage: Number.isInteger(n) && n >= 1 && n <= 5 ? n : null,
    worry: Array.isArray(concerns) && typeof concerns[0] === 'string' ? concerns[0] : null,
  }
}

/**
 * Two groups said yes to something else. A free taster page asks only for its
 * own five day series, and the under 4 list is promised one email the month
 * the child turns 4.
 */
export function askedForSomethingElse(lead: NoteLead): boolean {
  return !!lead.taster_at || !!(lead.answers as { turnsFour?: unknown } | null)?.turnsFour
}

// Which note a guide shows the opening of, and sends first, by the guide's issue.
const BY_GUIDE: Record<string, NoteId> = {
  ai_friend: 'ai', homework_displacement: 'ai',
  class_group_chat: 'group-chat', group_chat_nasty: 'group-chat', strangers: 'group-chat',
  first_phone: 'phone', night_phone: 'phone', sneaking: 'phone', social_media_request: 'phone', ban_2027: 'phone',
  in_game_spending: 'spending',
  mealtime_phones: 'parent-phone', constant_battle: 'parent-phone', shouted_guilt: 'parent-phone',
}
export function noteForGuide(issueKey: string): NoteId {
  return Object.hasOwn(BY_GUIDE, issueKey) ? BY_GUIDE[issueKey] : 'endings'
}

const FINDINGS = new Set<string>(['endings', 'calming', 'spending', 'phone', 'group-chat', 'parent-phone', 'ai'])
/** A note a page may ask to go first. Never the last one. */
export const isFinding = (v: unknown): v is NoteId => typeof v === 'string' && FINDINGS.has(v)
