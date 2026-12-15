// THE DEMO FAMILY (Justin, 15 December 2026: "yes build both").
//
// The whole thesis is one visible change: a parent names a worry, tries the
// words, and the worry gets smaller. The review on 15 December found that
// nothing could show it. No real family had finished a day since 28 September,
// and a fresh account opens on a baseline with nothing after it, so a film or
// a live walkthrough had no real screen to stand on.
//
// This writes that story into ONE account the founder names, as ordinary rows
// in the ordinary tables, so every real page reads it the way it would read a
// real family: the check in, What is working, the passport, the weekly email
// and the bell. Nothing in the app knows the rows are made up, which is the
// point, and also the reason for the three rules below.
//
//   1. Never on a real family. The SQL stops unless the child belongs to the
//      account, and the command asks for both ids by hand.
//   2. Never mixed into a real story. If the child already has this worry, the
//      SQL stops instead of adding scores to somebody's true history.
//   3. Always removable. Every row has an id worked out from the account, so
//      `remove` takes back exactly what `seed` put in and nothing else.
//
// What it must never be used for: a screenshot or a number presented as a real
// family's result. The story is ours, the screens are real.
//
// Pure: it only builds SQL text, so it is tested with no database
// (lib/demo/demo-family.test.ts). scripts/demo-family.mjs prints it.

import { createHash } from 'node:crypto'
import { LABEL } from '@/lib/concerns/worry-map'

/** The worry the story is told with: the nightly switch off fight. */
export const DEMO_SLUG = 'wont-put-down'

/** A stamp row carries this created_at so `remove` can tell it from a real one. */
export const DEMO_STAMP_MARK = '2000-01-01T00:00:00Z'

export type DemoInput = {
  userId: string
  childId: string
  /** The child's current passport page, 1 to 5. The page before it is stamped. */
  stageNum: number
  /** The moment the story ends on. Everything is dated back from here. */
  now: Date
}

/** One reading in the story: how many days ago, and what the parent tapped. */
export type DemoStep = {
  daysAgo: number
  event: 'flagged' | 'checked' | 'tried' | 'resolved'
  /** 1 to 10, the top of the band tapped. Two stars is 4, five stars is 10. */
  score: number | null
  answer: 'better' | 'same' | null
  source: string
  linkedType: 'tonight' | null
}

// Three weeks, the same shape the check in would write tap by tap
// (app/api/daily/concern-check/route.ts): the first rating is the baseline, a
// better band moves open to improving, and the next better tap resolves it,
// logged as the resolution itself. One step tried in between, because a score
// that climbs with nothing done would be a story about luck.
export const DEMO_STEPS: DemoStep[] = [
  { daysAgo: 21, event: 'flagged', score: null, answer: null, source: 'checkin', linkedType: null },
  { daysAgo: 21, event: 'checked', score: 4, answer: 'same', source: 'daily', linkedType: null },
  { daysAgo: 20, event: 'tried', score: null, answer: null, source: 'tonight', linkedType: 'tonight' },
  { daysAgo: 14, event: 'checked', score: 4, answer: 'same', source: 'daily', linkedType: null },
  { daysAgo: 9, event: 'checked', score: 8, answer: 'better', source: 'daily', linkedType: null },
  { daysAgo: 2, event: 'resolved', score: 10, answer: 'better', source: 'daily', linkedType: null },
]

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function isUuid(v: unknown): v is string {
  return typeof v === 'string' && UUID.test(v)
}

/** A stable id for one demo row, so seeding twice writes nothing twice. */
export function demoId(userId: string, childId: string, name: string): string {
  const h = createHash('sha256').update(`gc-demo:${userId}:${childId}:${name}`).digest('hex')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`
}

function check(input: DemoInput): void {
  if (!isUuid(input.userId) || !isUuid(input.childId)) throw new Error('userId and childId must be uuids')
  if (!Number.isInteger(input.stageNum) || input.stageNum < 1 || input.stageNum > 5) throw new Error('stageNum must be 1 to 5')
}

const at = (now: Date, daysAgo: number, hour = 19) => {
  const d = new Date(now.getTime() - daysAgo * 86_400_000)
  d.setUTCHours(hour, 30, 0, 0)
  return d.toISOString()
}

const q = (s: string | null) => (s === null ? 'null' : `'${s.replace(/'/g, "''")}'`)

/** The ids `seed` writes, in one place so `remove` cannot drift from it. */
export function demoIds(userId: string, childId: string) {
  return {
    concern: demoId(userId, childId, 'concern'),
    events: DEMO_STEPS.map((_, i) => demoId(userId, childId, `event-${i}`)),
    alert: demoId(userId, childId, 'alert'),
  }
}

/** The SQL that writes the story. Safe to run twice. */
export function demoSeedSql(input: DemoInput): string {
  check(input)
  const { userId, childId, stageNum, now } = input
  const ids = demoIds(userId, childId)
  const label = LABEL[DEMO_SLUG] ?? 'Coming off screens'
  const last = DEMO_STEPS[DEMO_STEPS.length - 1]

  const events = DEMO_STEPS.map((s, i) =>
    `  ('${ids.events[i]}', '${ids.concern}', '${userId}', ${q(s.event)}, ${s.score ?? 'null'}, ${q(s.answer)}, ${q(s.source)}, ${q(s.linkedType)}, '${at(now, s.daysAgo, s.event === 'flagged' ? 18 : 19)}')`,
  ).join(',\n')

  // The page before the child's own, stamped the day the worry was sorted. A
  // child on page one has no earlier page, so that family gets no stamp.
  const stamp = stageNum > 1
    ? `
insert into passport_pages (user_id, child_id, stage_num, stamped_at, created_at)
values ('${userId}', '${childId}', ${stageNum - 1}, '${at(now, 6, 17)}', '${DEMO_STAMP_MARK}')
on conflict (child_id, stage_num) do nothing;
`
    : ''

  return `-- Guided Childhood demo family. Made up rows in one named account.
-- Take them back with: npm run demo-family -- remove --user ${userId} --child ${childId}
begin;

do $$
begin
  if not exists (select 1 from children where id = '${childId}' and parent_id = '${userId}') then
    raise exception 'That child does not belong to that account. Nothing written.';
  end if;
  if exists (
    select 1 from concerns
    where user_id = '${userId}' and child_id = '${childId}' and slug = '${DEMO_SLUG}' and id <> '${ids.concern}'
  ) then
    raise exception 'This child already has a real "${label}" worry. Nothing written, so a true history is not mixed with a made up one.';
  end if;
end $$;

insert into concerns (id, user_id, child_id, source, slug, label, status, times_flagged, last_flagged_at, last_checked_at, created_at)
values ('${ids.concern}', '${userId}', '${childId}', 'checkin', '${DEMO_SLUG}', ${q(label)}, 'resolved', 1, '${at(now, 21, 18)}', '${at(now, last.daysAgo)}', '${at(now, 21, 18)}')
on conflict (id) do nothing;

insert into concern_events (id, concern_id, user_id, event, score, answer, source, linked_type, created_at)
values
${events}
on conflict (id) do nothing;
${stamp}
insert into ask_before_tap_alerts (id, user_id, child_id, situation_key, via, created_at)
values ('${ids.alert}', '${userId}', '${childId}', 'photo', 'tap', '${new Date(now.getTime() - 3_600_000).toISOString()}')
on conflict (id) do nothing;

commit;
`
}

/** The SQL that takes the story back: only the rows `seed` wrote. */
export function demoRemoveSql(input: Pick<DemoInput, 'userId' | 'childId'>): string {
  if (!isUuid(input.userId) || !isUuid(input.childId)) throw new Error('userId and childId must be uuids')
  const { userId, childId } = input
  const ids = demoIds(userId, childId)
  return `-- Guided Childhood demo family: remove.
begin;
delete from ask_before_tap_alerts where id = '${ids.alert}' and user_id = '${userId}';
delete from concern_events where concern_id = '${ids.concern}' and user_id = '${userId}';
delete from concerns where id = '${ids.concern}' and user_id = '${userId}';
delete from passport_pages where child_id = '${childId}' and user_id = '${userId}' and created_at = '${DEMO_STAMP_MARK}';
commit;
`
}
