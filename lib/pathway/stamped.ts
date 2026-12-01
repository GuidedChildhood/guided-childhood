import type { StageProgress } from './progress'

// ONE DEFINITION OF STAMPED.
//
// The audit of 2 September 2026 found four. The parent's flip book stamped a
// page on the stage's content being complete AND this child passing the big
// check. The child's sticker book stamped it on the content alone. The
// public verify page stamped it on the content alone. A fourth, on an
// unreachable child route, stamped it on the check alone. So a child who
// finished every lesson and script but had not sat the check held a
// Foundation Stamp in their book while their parent's passport said In
// progress, which is the opposite of the sync Justin asked for.
//
// This is the rule, and every surface reads it: the stage's lessons and
// scripts all done, AND the big check passed by this child. Both halves are
// the child's own work, and both are what a parent means by "finished the
// stage".
//
// Since 17 October 2026 a stamp is also STORED, once, the first time a page is
// earned (migration 378, lib/pathway/stamp-store.ts), and a stored stamp wins:
// adding a module to a key stage must never take a stamp back. Pass `stored`
// wherever a surface has it.

export function isStageStamped(
  progress: Pick<StageProgress, 'contentComplete'> | undefined | null,
  passedStages: Set<number>,
  stageNum: number,
  stored?: Set<number> | null,
  /** The child's own page, 1 to 5. Given, a page BELOW it is a catch up page. */
  currentStage?: number | null,
): boolean {
  if (stored?.has(stageNum)) return true
  // THE CATCH UP CHECK (Justin, 1 December 2026). A child who joins at nine
  // has the First steps page behind them, and its 63 steps were written for a
  // five year old. An earlier page is stamped by passing its big check
  // together: five questions, four right. It proves the knowledge without the
  // years, and the certificate at sixteen keeps needing all five stamps. This
  // replaces "earlier pages are optional" (17 October), which left a late
  // joiner with a passport that could never be complete.
  if (currentStage && stageNum < currentStage && passedStages.has(stageNum)) return true
  return !!progress?.contentComplete && passedStages.has(stageNum)
}
