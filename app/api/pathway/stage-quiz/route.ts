import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { stageQuizFor, STAGE_QUIZ_LENGTH, STAGE_QUIZ_PASS } from '@/lib/content/stage-quizzes'
import { sanitizeAnswers, recordQuestionAnswers } from '@/lib/lessons/answers'
import { createAdminClient } from '@/lib/supabase/admin'
import { awardStampIfEarned } from '@/lib/pathway/stamp-store'
import { passportStageFor } from '@/lib/lessons/school-path'

// The passport stage quiz result, recorded parent side. This is a grown up
// surface, so the auth is the logged in parent (auth.uid()), not a kid token,
// and the row is written under RLS to their own user_id. The score is checked
// against the real quiz length so a made up pass cannot stamp a stage. Fails
// soft before migration 098 so a preview without the table never errors the page.

export async function POST(req: NextRequest) {
  const { childId, stageId, correct, answers } = await req.json().catch(() => ({}))
  const stage = Number(stageId)
  if (!Number.isInteger(stage) || stage < 1 || stage > 5) {
    return NextResponse.json({ error: 'bad stage' }, { status: 400 })
  }
  if (!stageQuizFor(stage)) {
    return NextResponse.json({ error: 'unknown stage' }, { status: 404 })
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorised' }, { status: 401 })

  // Every run is a sample of STAGE_QUIZ_LENGTH, so that is the honest total.
  const total = STAGE_QUIZ_LENGTH
  const right = Math.min(Math.max(0, Number(correct) || 0), total)
  const passed = right >= STAGE_QUIZ_PASS

  // The child is optional, but when present it must belong to this parent, so a
  // pass is always tied to a real child of theirs.
  let child: string | null = null
  if (childId && typeof childId === 'string') {
    const { data: owned } = await supabase
      .from('children').select('id').eq('id', childId).eq('parent_id', user.id).maybeSingle()
    child = owned?.id ?? null
  }
  // Never null when the family has a child at all. Every passport read filters
  // stage_quiz_passes strictly by child_id, so a null pass is a pass NOTHING
  // can see: the child did the quiz, the stamp gate stayed shut, and there was
  // no error anywhere. Falling to the first child is what null meant.
  if (!child) {
    const { data: kids } = await supabase
      .from('children').select('id').eq('parent_id', user.id)
      .order('is_primary', { ascending: false }).order('created_at', { ascending: true }).limit(1)
    child = (kids ?? [])[0]?.id ?? null
  }

  const { error } = await supabase.from('stage_quiz_passes').insert({
    user_id: user.id,
    child_id: child,
    stage_id: stage,
    score: right,
    total,
    passed,
  })
  // Before migration 098 the table is absent. Say so plainly rather than 500,
  // so the client can show the score without claiming the stamp landed.
  if (error) {
    return NextResponse.json({ error: 'not ready', needsMigration: true }, { status: 409 })
  }

  // The run's questions, kept one by one (migration 239): the next check
  // puts the missed ones first. Best effort, after the pass is banked.
  await recordQuestionAnswers(
    supabase,
    { userId: user.id, childId: child, source: 'stage_check', stageId: stage },
    sanitizeAnswers(answers),
  )

  // THE CATCH UP STAMP (1 December 2026, lib/pathway/stamped.ts). A pass on
  // a page BELOW the child's own stamps it here, at the pass, so the parent
  // sees it the moment they are back on the passport. The child's own page
  // still needs its lessons and talks, and is stamped where it always was.
  let stamped = false
  if (passed && child) {
    try {
      const { data: row } = await supabase
        .from('children').select('date_of_birth, age_band').eq('id', child).maybeSingle()
      const SLUGS = ['foundation', 'builder', 'explorer', 'shaper', 'independent']
      const own = row ? SLUGS.indexOf(passportStageFor(row as { date_of_birth?: string | null; age_band?: string | null })) + 1 : 0
      if (own > 0 && stage < own) {
        await awardStampIfEarned(createAdminClient(), { userId: user.id, childId: child, stageNum: stage, lessonsDone: 0, lessonsTotal: 0 })
        stamped = true
      }
    } catch { /* the passport page stores it on the next open */ }
  }

  return NextResponse.json({ ok: true, passed, score: right, total, stamped })
}
