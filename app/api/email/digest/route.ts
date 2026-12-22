import { withHeartbeat } from '@/lib/ops/heartbeat'
import { pickSpotlight, renderSpotlight } from '@/lib/email/spotlights'
import { isSchoolHoliday } from '@/lib/learning/holidays'
import { isRegion, DEFAULT_REGION } from '@/lib/learning/region'
import { NextRequest, NextResponse } from 'next/server'
import { emailConfigured, unsubscribeUrl } from '@/lib/email'
import { lifecycleState } from '@/lib/email/lifecycle'
import { weeklyDigestEmail } from '@/lib/email/templates'
import { getWeekParentReport } from '@/lib/balance/week-report'
import { STAGES, getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'
import { loadPassportToday, kidOf } from '@/lib/pathway/passport-today'
import { stagePace, paceLine } from '@/lib/pathway/pace'
import { pageLeft } from '@/lib/pathway/page-count'
import { catchupPlan, type CatchupPlan } from '@/lib/pathway/catchup-plan'
import { SITE_URL } from '@/lib/config/site'
import {
  adminClient, cronAuthorised, daysSince, deadline, deliverOnce, digestKey,
  loadSentKeys, type ProfileRow,
} from '@/lib/email/cron-kit'

// The weekly digest, on its own route and its own clock.
//
// It used to be the second to last block of one long daily handler, and it had
// stopped reaching anybody: last sent 13 July, with twelve parents eligible and
// weeks 30 and 31 sending nothing at all. Of the five it did reach in week 29,
// seven others never got it, because the run died partway down the loop and the
// Monday only gate meant next week carried a different key. They were skipped,
// not delayed.
//
// Runs DAILY now, not only on Mondays. The key is the ISO week, so Monday's run
// sends the week's digest to everyone and the rest of the week costs two
// queries and sends nothing. The only parents a later run finds are the ones a
// previous run could not reach, which is exactly the failure that was silent
// before.

export const dynamic = 'force-dynamic'
export const maxDuration = 60

// Stop with room to spare. The point is to finish properly and report what is
// left, rather than be killed mid loop with no record of how far it got.
const BUDGET_MS = 45_000

async function handler(req: NextRequest) {
  if (!cronAuthorised(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!emailConfigured()) {
    return NextResponse.json({ skipped: true, reason: 'RESEND_API_KEY not set' })
  }

  const clock = deadline(BUDGET_MS)
  const supabase = adminClient()
  const now = new Date()
  const key = digestKey(now)

  const [sentKeys, { data: profiles }] = await Promise.all([
    loadSentKeys(supabase),
    supabase
      .from('profiles')
      .select('id, email, full_name, created_at, subscription_status, trial_ends_at, email_opt_out, onboarding_complete, school_id, school_region')
      .eq('onboarding_complete', true)
      .eq('email_opt_out', false),
  ])

  // Everyone still owed this week's digest, worked out up front so the reply
  // can say how many were left behind rather than leaving it to be guessed
  // from the absence of rows.
  const due = ((profiles ?? []) as ProfileRow[]).filter(p =>
    p.email && !sentKeys.has(`${p.id}:${key}`) && daysSince(p.created_at) >= 7
    // Not to a lapsed family: it counts what they did this week and every
    // button in it opens the paywall. They have the win back track instead.
    && lifecycleState(p) !== 'lapsed',
  )

  let sent = 0, failed = 0, skipped = 0
  let remaining = due.length

  for (const profile of due) {
    // Checked between parents, never mid send. A stop here can only ever leave
    // work for tomorrow, never an email logged but not delivered.
    if (clock.out()) break
    remaining -= 1

    try {
      const [{ data: kidRows }, { data: completions }, { data: shownRows }] = await Promise.all([
        // EVERY child, not the primary one.
        //
        // Justin, 18 August 2026: "all week summaries, monthly checks, pills
        // etc need to consider multi children."
        //
        // One email per family is still right, and he said so: most of a weekly
        // digest is about the household and sending two would be a worse
        // product, not a more thorough one. What was wrong is that everything
        // INSIDE it described one child, so a parent with two read a summary of
        // their week that silently left one of them out.
        supabase.from('children').select('id, name, age_band, is_primary, date_of_birth, streak_weeks').eq('parent_id', profile.id)
          .order('is_primary', { ascending: false }).order('created_at', { ascending: true }),
        supabase.from('script_completions').select('completed_at').eq('user_id', profile.id),
        supabase.from('spotlight_shown').select('spotlight_key').eq('user_id', profile.id),
      ])
      // The lead child frames the email, the same one the digest has always been
      // written around, so a one child family reads exactly what it read before.
      type Kid = { id: string; name: string | null; age_band: string | null; date_of_birth?: string | null; streak_weeks?: number | null }
      const kids = ((kidRows ?? []) as Kid[])
      const child = kids[0] ?? null
      const named = (k: Kid) => (k.name && k.name !== 'Your child' ? k.name : 'your child')
      const childName = child ? named(child) : 'your child'
      const stage = child?.age_band ? getStageFromAgeBand(child.age_band as AgeBand) : STAGES[2]
      const weekAgo = Date.now() - 7 * 86400000
      const total = (completions ?? []).length
      const thisWeek = (completions ?? []).filter(c => new Date(c.completed_at).getTime() >= weekAgo).length

      // The one balance signal worth reaching a parent who has not opened the
      // app: the young age phone flag. Deliberately the only screen time line in
      // the weekly digest (the monthly review carries the routine verdict), so a
      // parent is never marked on the clock every week. Fail soft, a balance
      // read that errors must never block the digest.
      // Read for EVERY child, because a flag on the younger one is exactly the
      // thing a parent would never see if this only ever looked at the eldest.
      // Still at most one paragraph: the children who flagged are named
      // together rather than each getting their own block, so a family with
      // three does not receive three times the email.
      let balanceNote: string | null = null
      const flagged: string[] = []
      for (const k of kids) {
        const report = await getWeekParentReport(supabase, profile.id, { id: k.id, name: k.name, age_band: k.age_band }).catch(() => null)
        if (report?.topState.key === 'phone') flagged.push(named(k))
      }
      if (flagged.length === 1) {
        balanceNote = `One thing from ${flagged[0]}'s balance this week. Phone and social time showed up, and at this age we keep that near zero. It is the type of screen, not the total, so there is no need for alarm. A quick hands on swap sets it right.`
      } else if (flagged.length > 1) {
        const list = flagged.slice(0, -1).join(', ') + ' and ' + flagged[flagged.length - 1]
        balanceNote = `One thing from this week's balance, for ${list}. Phone and social time showed up for both, and at these ages we keep that near zero. It is the type of screen, not the total, so there is no need for alarm. A quick hands on swap sets it right.`
      }

      // One service a week, newest first among the ones this parent has not had.
      // Null once they have seen them all, and a digest with no spotlight is a
      // perfectly good digest.
      const shown = new Set(((shownRows ?? []) as { spotlight_key: string }[]).map(r => r.spotlight_key))
      const chosen = pickSpotlight({
        childName,
        ageBand: (child?.age_band as AgeBand | null) ?? null,
        hasSchool: Boolean(profile.school_id),
        scriptsDoneTotal: total,
        // The family's own term dates. Defaulted to UK only when unset, never
        // assumed: a family in the US would otherwise be told the holidays
        // had started on British dates, in the middle of their school term.
        inHolidays: isSchoolHoliday(now, isRegion(profile.school_region) ? profile.school_region : DEFAULT_REGION),
      }, shown)
      const spotlight = chosen ? renderSpotlight(chosen, childName) : null

      // Each child's passport page, one row each, from the one function the
      // passport card on Home reads (lib/pathway/passport-today.ts). Fail soft
      // per child: a passport read that errors drops that row, never the email.
      const passport: { line: string; nextLine: string; href: string; img: string; pace?: string | null; recordHref?: string | null; plan?: (CatchupPlan & { talksHref: string }) | null }[] = []
      // A WAY THROUGH A LONG PAGE (15 December 2026, lib/pathway/catchup-plan.ts).
      // At most one per email, for the child with the most left: a family with
      // three long pages is told how to start on one, never sent three plans.
      let planFor: { row: number; left: number; plan: CatchupPlan; childId: string } | null = null
      for (const k of kids) {
        const t = await loadPassportToday(supabase, { userId: profile.id, child: k, paid: false }).catch(() => null)
        if (!t) continue
        // THE GENTLE REMINDER (17 November 2026, plan part 4). Justin asked for
        // reminders from time to time so a stage gets done in good time. The
        // 17 October decision stands (no new push: five texts a week raised
        // opt outs by 58 percent), so the reminder rides the one weekly email
        // that already carries the passport: the page's own pace line, the
        // same words as the passport page, and the printed steps. Nothing is
        // added for a page that is already stamped.
        const dobRaw = k.date_of_birth ? new Date(k.date_of_birth) : null
        // The same total the row prints, big check included (pageLeft). Until
        // 15 December 2026 this left the check out, so a row read "0 of 80
        // done" with "79 left" under it.
        const left = pageLeft(t.count)
        const stage = stagePace(t.stageNum, left, dobRaw && !Number.isNaN(dobRaw.getTime()) ? dobRaw : null)
        const pace = t.stamped ? null : paceLine(stage, kidOf(k.name), t.stageNum)
        const plan = t.stamped ? null : catchupPlan({ kid: named(k), count: t.count, pace: stage, together: t.stageNum === 1 })
        if (plan && (!planFor || left > planFor.left)) planFor = { row: passport.length, left, plan, childId: k.id }
        passport.push({
          line: t.line, nextLine: t.nextLine,
          pace,
          recordHref: t.stamped ? null : `${SITE_URL}/dashboard/keepsakes/passport-print/record?child=${encodeURIComponent(k.id)}&src=email_digest`,
          href: `${SITE_URL}/dashboard/pathway?open=${t.stageNum}&child=${encodeURIComponent(k.id)}&src=email_digest#page`,
          img: `${SITE_URL}${t.emailImg}`,
        })
      }
      if (planFor) {
        passport[planFor.row].plan = { ...planFor.plan, talksHref: `${SITE_URL}/dashboard/scripts?child=${encodeURIComponent(planFor.childId)}&src=email_digest_plan` }
      }

      const result = await deliverOnce(supabase, profile.id, profile.email!, key, weeklyDigestEmail({
        childName, stageName: stage.name, scriptsDoneTotal: total, scriptsDoneThisWeek: thisWeek,
        // Every child by name, so a family email reads as the family's and
        // never as the lead child's with a sibling's page in it.
        kidNames: kids.map(named),
        unsubscribe: unsubscribeUrl(profile.id), balanceNote, spotlight, passport,
      }))

      // Recorded only once the email actually went. A spotlight marked as shown
      // on a send that failed would be silently skipped forever, which is the
      // one way this feature could quietly lose a parent a service.
      if (chosen && result === 'sent') {
        await supabase.from('spotlight_shown')
          .insert({ user_id: profile.id, spotlight_key: chosen.key })
          .then(undefined, () => {}) // already shown, or unreadable. Never block the digest.
      }
      if (result === 'sent') sent += 1
      else if (result === 'failed') failed += 1
      else skipped += 1
    } catch {
      // One parent's bad data must never end the run for everyone behind them.
      // That is precisely how this whole route came to be silent. They are left
      // due, so tomorrow tries again.
      failed += 1
      remaining += 1
    }
  }

  return NextResponse.json({
    ok: true, key, due: due.length, sent, failed, skipped, remaining,
    spentMs: clock.spentMs(),
  })
}

export const GET = withHeartbeat('/api/email/digest', handler)
