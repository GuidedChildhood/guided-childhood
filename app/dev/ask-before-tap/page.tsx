import { readFileSync } from 'node:fs'
import path from 'node:path'
import KidAskBeforeTap, { type TapAnswer } from '@/components/kid/KidAskBeforeTap'
import { STAGES } from '@/lib/content/stages'
import { characterForStage } from '@/lib/content/stage-characters'
import { resolveTheme } from '@/lib/kid/theme'
import { isSituationKey, stepsWithRule, helpLinesFor, type SituationKey } from '@/lib/kid/ask-before-tap'
import { isPromiseKind } from '@/lib/kid/show-grown-up'

// Dev fixture: Ask before you tap, the child's screen (DiGi feature F).
// Made up child, no database: the answers are read from the migration file
// itself, so the fixture shows exactly the seeded words.
//
//   /dev/ask-before-tap                        Builder (8 to 10), the list
//   /dev/ask-before-tap?stage=explorer         any stage slug
//   /dev/ask-before-tap?open=photo             land on one answer
//   /dev/ask-before-tap?open=photo&told=1      after Tell my grown up
//   /dev/ask-before-tap?box=1                  with Tell me what is happening (feature G)
//   /dev/ask-before-tap?box=1&open=photo&from=box   the answer the box found
//   /dev/ask-before-tap?box=1&none=1           the box could not tell
//   /dev/ask-before-tap?show=1                 I need to show you something
//   &promise=no_take|no_cross  &state=saved|unopened|opened  &parent=none
//
// Tell my grown up posts to the real route with a fixture token and fails,
// which shows the did not send line.

export const dynamic = 'force-dynamic'

function answersFor(stage: string): TapAnswer[] {
  let sql = ''
  try { sql = readFileSync(path.join(process.cwd(), 'supabase/migrations/412_ask_before_you_tap.sql'), 'utf8') } catch { return [] }
  const re = /select '([a-z]+)', '([a-z]+)', '((?:[^']|'')*)', '((?:[^']|'')*)',\s*'((?:[^']|'')*)',\s*'((?:[^']|'')*)'::jsonb,\s*'((?:[^']|'')*)', \d+/g
  const un = (s: string) => s.replace(/''/g, "'")
  return [...sql.matchAll(re)].filter(m => m[1] === stage && isSituationKey(m[2])).map(m => {
    const key = m[2] as SituationKey
    const headline = un(m[5])
    return { key, label: un(m[3]), emoji: un(m[4]), headline, steps: stepsWithRule({ situation_key: key, headline, steps: JSON.parse(un(m[6])) }), tellHint: un(m[7]), help: helpLinesFor(key, stage) }
  })
}

export default async function AskBeforeTapFixture({ searchParams }: { searchParams: Promise<{ stage?: string; open?: string; told?: string; accent?: string; box?: string; from?: string; none?: string; show?: string; promise?: string; state?: string; parent?: string }> }) {
  const q = await searchParams
  const st = STAGES.find(s => s.name.toLowerCase() === q.stage) ?? STAGES[1]
  const slug = st.name.toLowerCase()
  const f = characterForStage(st.id)
  const t = resolveTheme(q.accent ?? null)
  return (
    <KidAskBeforeTap
      token="0123456789abcdef01"
      childName="Jonny"
      friend={f ? { name: f.name, img: f.cutout } : { name: 'DiGi', img: '/digi-squad/DiGi-star-3d.png' }}
      answers={answersFor(slug)}
      theme={{ bg: t.bg, ink: t.ink, inkSoft: t.inkSoft, inkMuted: t.inkMuted, panel: t.panel, panelBorder: t.panelBorder, shadow: t.shadow }}
      initialOpen={isSituationKey(q.open) ? q.open : null}
      initialTold={q.told === '1'}
      askBox={q.box === '1'}
      initialFromBox={q.from === 'box'}
      initialNone={q.none === '1'}
      show={{
        stage: slug, parentName: q.parent === 'none' ? null : 'Sam',
        promise: isPromiseKind(q.promise) ? { kind: q.promise, madeAt: '2026-12-22T12:00:00Z' } : null,
        state: q.state === 'saved' || q.state === 'unopened' || q.state === 'opened' ? q.state : 'none',
        sentAt: q.state ? new Date().toISOString() : null,
      }}
      initialShow={q.show === '1'}
    />
  )
}
