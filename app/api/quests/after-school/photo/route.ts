import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { DIGI_MODEL, DIGI_MODEL_FALLBACKS } from '@/lib/config/digi'
import { firstText } from '@/lib/digi/text'
import { starWeekStart } from '@/lib/quests/star-week'
import { chartSectionsFor, jobSections, parseChartRead, photoStreak, proposeTicks, weekDates, type ListQuest } from '@/lib/quests/after-school'

// Photo of the fridge chart, read into proposed ticks (the After school list,
// Justin, 30 November 2026).
//
// WHAT THIS DOES AND DOES NOT DO.
//   It reads which star boxes are filled and returns a list of proposed ticks.
//   It saves nothing. The parent sees the proposal, changes what is wrong, and
//   only their confirm writes anything, through /api/quests/approve, the same
//   path every other parent tick takes.
//
// THE PHOTO IS NEVER KEPT. It arrives in the request body, goes to the model
// in memory, and is gone when this function returns. It is not written to
// storage, not put in a table, and never logged: there is no console call in
// this file on purpose, and the error paths return a word, never the body.
// The screen asks for the chart only, no people in the frame.
//
// The model comes from DIGI_MODEL (lib/config/digi.ts), with the same fallback
// ladder the rest of DiGi uses, never a name written here.

export const dynamic = 'force-dynamic'
export const maxDuration = 60

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY ?? 'build-placeholder' })

// A phone photo resized in the browser is well under this. The cap stops a
// full resolution original being sent by a client that skipped the resize.
const MAX_BASE64 = 7_000_000
const TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const
type ImageType = typeof TYPES[number]

async function readChart(params: Omit<Anthropic.MessageCreateParamsNonStreaming, 'model'>): Promise<Anthropic.Message> {
  const models = [DIGI_MODEL, ...DIGI_MODEL_FALLBACKS.filter(m => m !== DIGI_MODEL)]
  let lastError: unknown
  for (const model of models) {
    try {
      return await anthropic.messages.create({ ...params, model })
    } catch (err) {
      const isModelError = err instanceof Anthropic.APIError && (err.status === 404 || err.status === 400)
      if (!isModelError) throw err
      lastError = err
    }
  }
  throw lastError
}

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })

  const body = await req.json().catch(() => null) as { child_id?: unknown; image?: unknown; media_type?: unknown } | null
  const childId = typeof body?.child_id === 'string' ? body.child_id : ''
  const image = typeof body?.image === 'string' ? body.image.replace(/^data:[^,]+,/, '') : ''
  const mediaType = (TYPES as readonly string[]).includes(String(body?.media_type)) ? body!.media_type as ImageType : 'image/jpeg'
  if (!childId || !image) return NextResponse.json({ error: 'bad request' }, { status: 400 })
  if (image.length > MAX_BASE64) return NextResponse.json({ error: 'too big' }, { status: 413 })

  const { data: child } = await supabase
    .from('children').select('id, name').eq('id', childId).eq('parent_id', user.id).maybeSingle()
  if (!child) return NextResponse.json({ error: 'unknown child' }, { status: 404 })

  const { data: quests } = await supabase
    .from('family_quests').select('*')
    .eq('user_id', user.id).eq('active', true)
  // Every job row on the printed chart, in the order it printed. A bonus job
  // is a real job and is read like any other; the stand in row that prints
  // when a child has no bonus job is not, so a star on it is theirs to enjoy.
  const sections = jobSections(chartSectionsFor((quests ?? []) as (ListQuest & { schedule_days?: number[] | null })[], childId))
  const list = sections.flatMap(s => s.rows.map(r => ({ ...r, bonus: s.key === 'bonus' })))
  const hasBonusJobs = list.some(r => r.bonus)
  if (list.length === 0) return NextResponse.json({ error: 'no list' }, { status: 400 })

  const monday = starWeekStart()
  const dates = weekDates(monday)
  const today = new Date().toISOString().slice(0, 10)

  const rows = list.map((q, i) => `${i + 1}. ${q.title}${q.bonus ? ` (on the weekly chart, printed in the pink band at the foot as "Bonus: ${q.title.toLowerCase()}")` : ''}`).join('\n')
  // Monday 0, for a day sheet: its circles are today's and nobody else's.
  const todayIndex = dates.indexOf(today)
  // Two sheets print (children.chart_style), and a parent can switch between
  // them while last week's paper is still on the fridge. So the reader is
  // told about both and says which one it sees, rather than being told which
  // to expect and reading the wrong grid into the right jobs.
  const system = `You read a printed children's job chart from a photo. It is one of two sheets.

WEEK: a weekly star chart. A grid with one row per job down the left, in sections, and seven columns, Monday to Sunday, each with one star box or a short dash where the job is not due. ${hasBonusJobs ? 'The pink rows at the foot are jobs too, listed below.' : 'Ignore the pink Bonus row at the foot.'}

DAY: a day sheet, titled with the child's name and the word "day". One row per job with a drawing, the job's name and ONE circle at the right. No day columns. A wide yellow bar about screen time is not a job.

A box or circle counts as filled when it has been coloured in, ticked, crossed, drawn on, or has a sticker or cut out paper star on it. An empty printed outline is not filled, and a dash is never filled.

The jobs printed on this chart, in order, are:
${rows}

Rules:
1. Report only what you can see. If you cannot make out the rows, set readable to false.
2. One entry per job row you can see, using the row number and the job title as printed.
3. For WEEK, days is exactly seven true or false values, Monday first. For DAY, done is true or false.
4. Describe nothing else in the photo. If there is anything other than the chart, ignore it.

Reply with ONLY this JSON, no prose. For WEEK:
{"readable": true, "layout": "week", "rows": [{"row": 1, "title": "Reading record", "days": [true, false, false, false, false, false, false]}]}
For DAY:
{"readable": true, "layout": "day", "rows": [{"row": 1, "title": "Reading record", "done": true}]}`

  let raw = ''
  try {
    const res = await readChart({
      max_tokens: 800,
      system,
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
          { type: 'text', text: 'Which boxes or circles are filled?' },
        ],
      }],
    })
    raw = firstText(res)
  } catch {
    return NextResponse.json({ error: 'could not read' }, { status: 502 })
  }

  const read = parseChartRead(raw, todayIndex)
  if (!read.readable) return NextResponse.json({ readable: false, ticks: [] })

  const { data: approvedRows } = await supabase
    .from('quest_ticks').select('quest_id, tick_date')
    .eq('user_id', user.id).eq('child_id', childId).eq('status', 'approved')
    .gte('tick_date', monday).lte('tick_date', today)
  const already = new Set((approvedRows ?? []).map(t => `${t.quest_id}|${t.tick_date}`))

  const ticks = proposeTicks(read, list.map(q => ({ id: q.id, title: q.title })), dates, today, already)

  // The week is collected: a chart that was read counts for the photo streak
  // (migration 416) whether or not it found anything new, because the habit
  // being rewarded is bringing the paper week back, not how full it was.
  // Best effort: a database still short of 416 just shows no streak.
  const streak = await recordPhotoWeek(supabase, user.id, childId, monday)
  return NextResponse.json({ readable: true, ticks, alreadyDone: already.size, streak })
}

type Db = Awaited<ReturnType<typeof createClient>>

async function readStreak(supabase: Db, childId: string, throughWeek: string): Promise<number> {
  try {
    const { data, error } = await supabase
      .from('chart_photo_weeks').select('week_start').eq('child_id', childId)
      .order('week_start', { ascending: false }).limit(60)
    if (error) return 0
    return photoStreak((data ?? []).map(r => String(r.week_start)), throughWeek)
  } catch { return 0 }
}

async function recordPhotoWeek(supabase: Db, userId: string, childId: string, week: string): Promise<number> {
  try {
    await supabase.from('chart_photo_weeks')
      .upsert({ user_id: userId, child_id: childId, week_start: week }, { onConflict: 'child_id,week_start', ignoreDuplicates: true })
  } catch { /* the read still counts for the parent; the streak waits for 416 */ }
  return readStreak(supabase, childId, week)
}
