import { digiPromptHref } from '@/lib/digi/prompt-token'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { redirect } from 'next/navigation'
import { getSetupState } from '@/lib/setup/flags'
import { getTodayCheckIn } from '@/lib/checkin/today'
import SetupQuest from '@/components/setup/SetupQuest'
import FirstFive from '@/components/setup/FirstFive'
import { firstConcern, owedFirstFive, wordsForTonight, type FirstConcern } from '@/lib/setup/first-five'
import Link from 'next/link'
import { worryScripts, type EmailConcern, type EmailScript } from '@/lib/email/worry-script'
import { getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Setup Quest · Guided Childhood' }

// The Setup Quest. The things a family does once, and then never again.
//
// The page is thin on purpose: every rule about what counts as done lives in
// lib/setup/flags.ts, and everything about how the steps are drawn lives in
// components/setup/SetupQuest.tsx. This reads the state and hands it over.
//
// See plans/setup-quest-three-steps.md for why it is three rather than seven.

export default async function SetupPage() {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')

  const { flags, child, children, complete, steps, signupAge } = await getSetupState(supabase, user.id)
  const howMany = ['', 'One thing', 'Two things', 'Three things', 'Four things', 'Five things'][steps.length] ?? `${steps.length} things`

  // Is today's check in genuinely still waiting? The finished card says one of
  // two different things depending on the answer, and getting it wrong is what
  // sent a parent to a page reading "All done for today" from a button reading
  // "Start today's check in".
  const { rows: checkInRows } = await getTodayCheckIn(supabase, user.id)
  const checkInDone = checkInRows.length === 0

  // ── THE FIRST WIN, BEFORE THE ADMIN (habit review fix 2, 28 November 2026) ─
  //
  // Every parent who joined in the sixty days before this added a child, ticked
  // their worries, landed here, and stopped: the page they landed on was four
  // admin steps and nothing to use. Motivation is highest right after signing
  // up (Fogg 2009) and an early success is what builds competence (Ryan and
  // Deci 2000), so the script for their top worry now sits above the steps.
  // The same picker as the welcome email (lib/email/worry-script.ts), so the
  // page and the inbox name the same words. Shown until a script is opened.
  // THE FIRST FIVE MINUTES come before the setup list (22 December 2026, the
  // whole reason is in lib/setup/first-five.ts). Read in the same wave as the
  // card below, after getTodayCheckIn has turned the sign up answers into rows.
  let firstFive: { concern: FirstConcern; words: { sayThis: string; pushBack: string | null } | null; sortOrder: number | null } | null = null
  let firstWin: { worry: string; title: string; sayThis: string; sortOrder: number } | null = null
  try {
    const [{ data: opened }, { data: concerns }, { data: scripts }, { data: profile }] = await Promise.all([
      supabase.from('script_completions').select('id').eq('user_id', user.id).limit(1),
      supabase.from('concerns').select('id, slug, label, status, times_flagged').eq('user_id', user.id),
      supabase.from('scripts').select('sort_order, title, situation, category, stage_id, say_this, if_they_push_back'),
      supabase.from('profiles').select('onboarding_complete, first_checkin_at, plan_choice, onboarding_answers, concerns_confirmed_at').eq('id', user.id).maybeSingle(),
    ])
    // Once, and then this page is the setup list. The stamp is the button's.
    const owed = owedFirstFive(profile) && !profile?.concerns_confirmed_at
    if (!opened?.length || owed) {
      const band = (child as { age_band?: string | null } | null)?.age_band ?? null
      const stageIds = ['foundation', 'builder', 'explorer', 'shaper', 'independent']
      const stageId = band ? stageIds[getStageFromAgeBand(band as AgeBand).id - 1] ?? null : null
      firstWin = worryScripts((concerns ?? []) as EmailConcern[], stageId, (scripts ?? []) as EmailScript[], 1)[0] ?? null
      const concern = owed ? firstConcern((concerns ?? []) as FirstConcern[], (profile as { onboarding_answers?: unknown } | null)?.onboarding_answers) : null
      if (concern) {
        const script = concern.slug ? worryScripts([concern as EmailConcern], stageId, (scripts ?? []) as EmailScript[], 1)[0] : undefined
        firstFive = { concern, words: script ? {
          sayThis: wordsForTonight(script.sayThis),
          pushBack: wordsForTonight(((scripts ?? []).find(s => s.sort_order === script.sortOrder)?.if_they_push_back as string | null) ?? '', 420) || null,
        } : null, sortOrder: script?.sortOrder ?? null }
      }
    }
  } catch { /* the steps still show; the card is a bonus */ }

  if (firstFive) {
    const name = (child as { name?: string | null } | null)?.name?.trim() ?? ''
    return (
      <FirstFive
        concern={{ id: firstFive.concern.id, label: firstFive.concern.label.trim() }}
        childName={name && name.toLowerCase() !== 'your child' ? name : null}
        words={firstFive.words}
        script={firstFive.sortOrder ? { sortOrder: firstFive.sortOrder, childId: (child as { id?: string } | null)?.id ?? null } : null}
        digiHref={firstFive.words ? null : digiPromptHref(user.id, `${firstFive.concern.label.trim()}. What do I say tonight?`, { child: (child as { id?: string } | null)?.id ?? null, mode: 'draft' })}
      />
    )
  }

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '24px 20px 48px' }}>
      <div style={{ marginBottom: '18px' }}>
        <p className="eyebrow" style={{ marginBottom: '4px' }}>Setting up</p>
        <h1 style={{ fontSize: 'clamp(1.9rem, 6vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: '8px' }}>
          {complete ? 'Setup Quest' : `${howMany} and you are set`}
        </h1>
        {!complete && (
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: 0 }}>
            One at a time. Each one goes green as you finish it and stays that way.
          </p>
        )}
      </div>

      {firstWin && (
        <section aria-labelledby="first-win" style={{ background: 'var(--white)', border: '2px solid var(--ink)', borderRadius: 'var(--radius-card)', boxShadow: '0 4px 0 var(--ink)', padding: 'clamp(18px, 4.5vw, 24px)', marginBottom: '22px' }}>
          <p className="eyebrow" style={{ marginBottom: '6px' }}>Your first one for tonight</p>
          <h2 id="first-win" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', lineHeight: 1.2, color: 'var(--ink)', margin: '0 0 10px' }}>
            You told us {firstWin.worry.toLowerCase()} is the hard one
          </h2>
          <p style={{ margin: '0 0 14px', padding: '14px 16px', background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: '12px', fontSize: 'var(--text-md)', lineHeight: 1.55, color: 'var(--ink)' }}>
            &ldquo;{firstWin.sayThis.length > 240 ? `${firstWin.sayThis.slice(0, 240).replace(/\s+\S*$/, '')}…` : firstWin.sayThis}&rdquo;
          </p>
          <Link href={`/dashboard/scripts/${firstWin.sortOrder}`} className="btn btn-gold" style={{ minHeight: 52, display: 'inline-flex', alignItems: 'center' }}>
            Read it, then set up
          </Link>
          <p style={{ margin: '10px 0 0', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>From {firstWin.title}. The steps below will wait.</p>
        </section>
      )}

      <SetupQuest flags={flags} child={child} children={children} userId={user.id} checkInDone={checkInDone} steps={steps} signupAge={signupAge} />
    </div>
  )
}
