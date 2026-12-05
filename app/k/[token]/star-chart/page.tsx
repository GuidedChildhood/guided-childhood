import { notFound } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/admin'
import KidScreenChrome from '@/components/kid/KidScreenChrome'
import { readTodayState } from '@/lib/kid/today-state'
import AfterSchoolSheets from '@/components/quests/AfterSchoolSheets'
import { gatherChartSheets } from '@/lib/quests/chart-sheets'
import { printPass } from '@/lib/quests/print-pass'

// THE CHILD'S STAR CHART IS THE FAMILY'S STAR CHART (Justin, 5 December 2026:
// "Alma's for example is not using the same chart, so quests, jobs and charts
// need to be the same").
//
// This page ran the older custom builder (10 August 2026): a child ticked
// jobs off a menu, wrote their own, and printed a sheet of their own making.
// That was right while it was the only chart. Since 30 November the parent
// prints the Jobs and star chart sheet, built from the real job list, read
// back by a photo, and tied to the timer and the passport. Two charts meant
// the one on the fridge and the one on the child's phone could disagree about
// what the jobs even were, and a photo of the child's own sheet matched
// nothing.
//
// So this is now the same sheet from the same reader the parent's print page
// uses (lib/quests/chart-sheets.ts): this child's jobs, in the family's
// order, in the style the parent chose for them (weekly, big pictures or one
// day at a time), with this week's agreed stars filled in. A child can look
// at it or print it; changing the jobs stays with the grown up.
//
// Same trust model as the rest of the child app: the link token scopes
// everything to one child, and the reader is given that one child's id.

export const dynamic = 'force-dynamic'

export const metadata = { title: 'My star chart ⭐' }

export default async function KidStarChartPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  if (!/^[0-9a-f]{18}$/.test(token)) notFound()

  const supabase = createAdminClient()
  const { data: link } = await supabase
    .from('kid_links').select('user_id, child_id').eq('token', token).maybeSingle()
  if (!link) notFound()

  // One child's sheet, never a sibling's: the reader is scoped to this id.
  const { sheets, week } = await gatherChartSheets(supabase, link.user_id as string, link.child_id as string)
  // An installed iPhone app cannot open the print dialog, so the same signed,
  // short lived pass the parent's page uses hands the sheet to Safari.
  const pass = printPass(link.user_id as string, link.child_id as string, false)

  const todayState = await readTodayState(supabase, link.child_id)
  const todayTab = {
    left: todayState.left,
    total: todayState.steps.length,
    complete: todayState.complete,
    opened: todayState.done.length > 0,
  }

  return (
    <KidScreenChrome token={token} current="print" today={todayTab}>
    // A light surface, because the sheet is white paper and the anthracite
    // child background would swallow its edges.
    <div style={{ minHeight: '100dvh', background: 'var(--cream)', fontFamily: 'var(--font-body)', paddingBottom: 'calc(96px + env(safe-area-inset-bottom, 0px))' }}>
      <AfterSchoolSheets
        sheets={sheets} week={week} stars={false}
        back={`/k/${token}?tab=print`} backLabel="Printables"
        safariPath={pass ? `/print/chart?pass=${pass}` : null}
      />
    </div>
    </KidScreenChrome>
  )
}
