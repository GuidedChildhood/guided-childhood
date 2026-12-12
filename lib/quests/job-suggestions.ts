// The few jobs worth adding next, for one child, and why.
//
// Justin, 12 December 2026: Quests could be more clever and simple, offering
// which jobs to use and add, and why. The ideas list holds every good job for
// the age, ranked; a parent scrolling twelve of them is still choosing. This
// picks up to three the child does not have, leading with what is missing
// from their week (nothing outside, no routine, nothing kind), so the
// suggestion reads as advice about this child rather than a catalogue.
//
// Pure, so the board and the test read the same answer.

import { bestJobsFor, kindForTitle, type BestJob, type JobKind } from '@/lib/quests/best-jobs'

export type JobSuggestion = BestJob & {
  /** Why this one, for this child: the gap it fills, or the age reason. */
  reason: string
}

// Jobs that cover the same ground, so a child with "Brush teeth" is not
// offered "Teeth brushed, no reminders". Read from the words, as kindForTitle.
const TOPICS: [string, RegExp][] = [
  ['teeth', /teeth|tooth/],
  ['dressed', /dressed|ready on time|at the door/],
  ['outside', /outside|outdoor|bike|scoot|run about|exercise|sport/],
  ['table', /table|dishwasher|kitchen/],
  ['shoes', /shoes/],
  ['reading', /read|book/],
  ['bag', /bag packed|plan tomorrow/],
  ['clothes', /clothes|washing|laundry|basket/],
  ['pet', /pet|dog/],
  ['kind', /kind thing|kindness/],
  ['sibling', /brother|sister|sibling/],
  ['tidy', /toys|tidy|room reset|bedroom/],
  ['charge', /charge|charging/],
  ['tv', /tv waits|telly/],
  ['homework', /homework|revision/],
  ['screen', /screen time|handed it back|screen free/],
  ['cook', /cook|dinner|meal/],
  ['bins', /bins/],
]

function topicOf(title: string): string | null {
  const t = title.toLowerCase()
  for (const [key, re] of TOPICS) if (re.test(t)) return key
  return null
}

// The line that names the gap, in the parent's words.
const GAP: Partial<Record<JobKind, string>> = {
  play: 'Nothing on the list gets them outside yet.',
  routine: 'No morning or bedtime routine on the list yet.',
  kind: 'Nothing kind on the list yet.',
  grow: 'Nothing that keeps screens in their place yet.',
  school: 'No reading or homework on the list yet.',
  home: 'No help around the house yet.',
}

// The gaps that matter most first: play is what the screen crowds out, then
// the routine that removes the morning fight, then the screen habit.
const GAP_ORDER: JobKind[] = ['play', 'routine', 'grow', 'kind', 'school', 'home']

export function suggestJobs(opts: {
  ageBand: string | null | undefined
  titles: string[]
  max?: number
}): JobSuggestion[] {
  const max = opts.max ?? 3
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const haveTitles = new Set(opts.titles.map(norm))
  const haveTopics = new Set(opts.titles.map(topicOf).filter(Boolean) as string[])
  const haveKinds = new Set(opts.titles.map(kindForTitle))

  const { jobs } = bestJobsFor(opts.ageBand)
  const seen = new Set<string>()
  const free = jobs.filter(j => {
    const n = norm(j.title)
    if (seen.has(n) || haveTitles.has(n)) return false
    seen.add(n)
    const topic = topicOf(j.title)
    return !(topic && haveTopics.has(topic))
  })

  const picked: JobSuggestion[] = []
  const takenTopics = new Set<string>()
  const take = (j: BestJob, reason: string) => {
    picked.push({ ...j, reason })
    const topic = topicOf(j.title)
    if (topic) takenTopics.add(topic)
  }
  const usable = (j: BestJob) =>
    !picked.some(p => p.title === j.title) && !takenTopics.has(topicOf(j.title) ?? '\u0000')

  // A child with no jobs at all has no gaps to name; the age ranking leads.
  if (opts.titles.length > 0) {
    for (const kind of GAP_ORDER) {
      if (picked.length >= max) break
      if (haveKinds.has(kind)) continue
      const j = free.find(x => x.kind === kind && usable(x))
      // The gap, then the first line of the age reason: two short sentences
      // read on a phone, four did not (checked at 390 wide).
      if (j) take(j, `${GAP[kind]} ${j.why.split(/(?<=\.)\s/)[0]}`)
    }
  }
  for (const j of free) {
    if (picked.length >= max) break
    if (usable(j)) take(j, j.why)
  }
  return picked
}
