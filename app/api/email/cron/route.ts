import { withHeartbeat } from '@/lib/ops/heartbeat'
import { APP_ORIGIN } from '@/lib/config/site'
import { identityKey, leadTeaserDay, leadTeaserWindowDays } from '@/lib/email/floor'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { interestUrl } from '@/lib/email'
import { parentFirstName } from '@/lib/email/parent-name'
import { sendEmail, emailConfigured, unsubscribeUrl, leadUnsubscribeUrl, starterCtaUrl, type EmailKind } from '@/lib/email'
import { welcomeEmail, howDidItGoEmail, openTheirAppEmail, day2StageEmail, triedTheWordsEmail, day3TourEmail, day4DigiEmail, day7FounderEmail, weeklyDigestEmail, trialEndingEmail, winBackEmail, founderPrechargeEmail, leadNurtureEmail, childPhoneEmail, screenTimeEmail, lessonsEmail, schoolRemindersEmail, familyAgreementEmail, printablesRevealEmail, balanceRevealEmail, mentalHealthRevealEmail, passportRevealEmail, digiTeaserEmail, appsTeaserEmail, scriptsTeaserEmail, printablesTeaserEmail, balanceTeaserEmail, mentalHealthTeaserEmail, safetyTeaserEmail, passportTeaserEmail, founderLeadEmail, curriculumStrandsEmail, curriculumSchoolEmail, digiBrainEmail, digiLearnsEmail, digiFeedbackLoopEmail, digiChecksEmail, winBackUnusedEmail, winBackLastEmail, paidUnlockedEmail, paidAskMeEmail, paidCommonQuestionsEmail, pastDueEmail, paidChildSideEmail, paidTellYouEmail, paidReadAheadEmail, paidTheNumbersEmail, paidWholeFamilyEmail } from '@/lib/email/templates'
import type { EmailContent } from '@/lib/email/templates'
import { founderStoryEmail, philosophyEmail, researchAnchorsEmail, wisdomInsightsEmail, jobsStarsEmail, checkinEvidenceEmail, scriptsDeepEmail, schoolWeekEmail, deviceTimeEmail, yearAheadEmail } from '@/lib/email/weekly-programme'
import { METHOD_WEEK } from '@/lib/email/method-week'
import { tasterStageEmail, tasterFullPackEmail, tasterSeriesPageEmail, turnsFourEmail } from '@/lib/email/templates'
import { TURNS_FOUR_KEY, londonMonth } from '@/lib/starter/turns-four'
import { getTaster, etsyUrl, seriesPage, tasterPdf, tasterPreview } from '@/lib/magnets/tasters'
import { tasterEmailDue, TASTER_STAGE_KEY, TASTER_STAGE_DAY, TASTER_NURTURE_WINDOW_DAYS, seriesEmailDue, seriesPageNumber, SERIES_STAGE_KEY, SERIES_FULL_PACK_KEY, SERIES_ORDER } from '@/lib/magnets/taster-nurture'
import { getCourse, courseDayDue, courseDayKey, COURSE_WINDOW_DAYS } from '@/lib/courses/registry'
import { courseEmailFor } from '@/lib/courses/email'
import { lifecycleState, trialDaysLeft, trialEndsWord } from '@/lib/email/lifecycle'
import { TRIAL_DAYS, founderStillOffered } from '@/lib/access'
import { STAGES, getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'
import { FOUNDER_CAP } from '@/lib/stripe'
import { askUrl } from '@/lib/asks/stalled'
import { howDue, howUrl, HOW_KEY } from '@/lib/asks/how-did-it-go'
import { londonToday } from '@/lib/pathway/today'
import { LONG_PROGRAMME } from '@/lib/email/lean'
import { comebackUrl, COMEBACK_KEY } from '@/lib/comeback'
import { getFamilyHandover, offerableChildren, childrenAwaitingApp } from '@/lib/handover/settled'
import { scriptsOpenTo } from '@/lib/scripts/openable'
import { worryPath, worryScripts, type EmailConcern, type EmailScript } from '@/lib/email/worry-script'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

// Daily lifecycle email run, called by Vercel Cron (see vercel.json).
// Welcome, the day 2 to day 7 sequence, the service reveals, trial ending and
// win back, plus the pre sign up lead drip. Every send is recorded in email_log
// with a unique (user_id, email_key), so re-runs and overlapping windows can
// never double send.
//
// The weekly digest and the monthly review are NOT here. They are their own
// routes, for the reason set out at the foot of this handler.

interface ProfileRow {
  id: string
  email: string | null
  full_name: string | null
  created_at: string
  subscription_status: string | null
  trial_ends_at: string | null
  trial_started_at: string | null
  plan_choice: string | null
  open_access_until?: string | null
  subscription_tier: string | null
  email_opt_out: boolean
  onboarding_complete: boolean | null
}

function daysSince(iso: string): number {
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)
}

async function handler(req: NextRequest) {
  const auth = req.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!emailConfigured()) {
    return NextResponse.json({ skipped: true, reason: 'RESEND_API_KEY not set' })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY!
  )

  // EVERYONE who finished onboarding. No created_at window.
  //
  // Justin, 8 August 2026: "the emails are not just new sign ups we need to be
  // emailing everyone that registers including users".
  //
  // The window used to be on this query, and wherever it was set it was a
  // silent ceiling on the entire system: a parent who registered a day past it
  // was not loaded at all, so no win back, no trial nurture, no service help,
  // permanently and with nothing logged to say so. Widening it only moves the
  // day that happens.
  //
  // It survives as a guard on the onboarding programme below (days <= 200),
  // where it belongs: the 26 week programme genuinely IS a function of how long
  // someone has been here, and without the guard, widening this query would
  // have restarted it from week 1 for every existing member. The state tracks
  // are not a function of tenure and now see the whole table.
  //
  // Everything the loop needs is read in bulk, because the loop now runs over
  // every member and a query inside it would be one round trip per member.
  const [{ data: profiles }, { data: log }, { data: children }, { data: firstQuests }, { data: firstSessions }, { data: firstLinks }] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, email, full_name, created_at, subscription_status, trial_ends_at, trial_started_at, open_access_until, plan_choice, subscription_tier, email_opt_out, onboarding_complete')
      .eq('onboarding_complete', true),
    supabase.from('email_log').select('user_id, email_key, sent_at'),
    // EVERY child, not the primary one. Justin, 18 August 2026: "emails need
    // to have both children, or all 3, however many, in each email."
    //
    // These are the drip and service emails, and Justin has been clear they
    // stay ONE email about the household rather than one per child. What was
    // wrong is narrower than the weekly and monthly summaries: they are written
    // around a single childName, and it was always the eldest, so a sentence
    // like "a few ideas for Teo this week" quietly told a parent of two that we
    // had forgotten one of them.
    supabase.from('children').select('parent_id, name, age_band, stage_id, is_primary')
      .order('is_primary', { ascending: false }).order('created_at', { ascending: true }),
    // The method week's anchor, in bulk. See the block below for why it is
    // first USE rather than signup. Each of these is guarded on its own so a
    // table that is unavailable costs the anchor and nothing else.
    supabase.from('family_quests').select('user_id, created_at'),
    supabase.from('device_sessions').select('user_id, started_at'),
    supabase.from('kid_links').select('user_id, created_at'),
  ])

  const sentKeys = new Set((log ?? []).map(l => `${l.user_id}:${l.email_key}`))
  const alreadySent = (userId: string, key: string) => sentKeys.has(`${userId}:${key}`)

  // When a given email actually went out, so a sequence can pace itself off the
  // previous send instead of off a signup date. That is what lets a win back
  // run properly for someone who registered eleven months ago.
  const sentAt = new Map((log ?? []).map(l => [`${l.user_id}:${l.email_key}`, l.sent_at as string]))
  function daysSinceSent(userId: string, key: string): number | null {
    const at = sentAt.get(`${userId}:${key}`)
    return at ? daysSince(at) : null
  }

  // First per parent, primary then oldest, which is what every single child
  // reading below already meant. The stage and the age band still come from
  // this one: a drip email about the pathway has to pick a stage, and the
  // eldest is the honest choice on an email the whole household reads.
  // ── THE WORRIES THEY GAVE US, FOR THE FIRST TWO EMAILS (28 November 2026) ──
  //
  // Only for families inside their first week, because only the welcome and
  // day 2 use them, and read in one go rather than per family. Guarded on its
  // own: a failed read costs the worry block and the emails still go.
  const newIds = ((profiles ?? []) as { id: string; created_at: string }[])
    .filter(pr => daysSince(pr.created_at) <= 7).map(pr => pr.id)
  const concernsByParent = new Map<string, EmailConcern[]>()
  let emailScripts: EmailScript[] = []
  if (newIds.length > 0) {
    try {
      const [{ data: cs }, { data: sc }] = await Promise.all([
        supabase.from('concerns').select('id, user_id, slug, label, status, times_flagged').in('user_id', newIds),
        supabase.from('scripts').select('id, sort_order, title, situation, category, stage_id, say_this, starter_set'),
      ])
      for (const c of (cs ?? []) as (EmailConcern & { user_id: string })[]) {
        concernsByParent.set(c.user_id, [...(concernsByParent.get(c.user_id) ?? []), c])
      }
      emailScripts = (sc ?? []) as EmailScript[]
    } catch { /* the emails go without the worry block */ }
  }
  const SCRIPT_STAGES = ['foundation', 'builder', 'explorer', 'shaper', 'independent']

  const childByParent = new Map<string, Record<string, unknown>>()
  const kidsByParent = new Map<string, Record<string, unknown>[]>()
  for (const c of (children ?? []) as Record<string, unknown>[]) {
    const pid = c.parent_id as string
    if (!childByParent.has(pid)) childByParent.set(pid, c)
    kidsByParent.set(pid, [...(kidsByParent.get(pid) ?? []), c])
  }

  /**
   * How this family's children are named in a sentence: "Teo", "Teo and
   * Olgie", "Teo, Olgie and Alma".
   *
   * Every drip template drops this into ordinary prose, so it has to read as
   * English rather than as a list. Falls back to "your child" when nobody has a
   * real name yet, which is what each of those templates said before.
   */
  const namesFor = (parentId: string): string => {
    const real = (kidsByParent.get(parentId) ?? [])
      .map(c => (c.name as string | null) ?? '')
      .filter(n => n && n !== 'Your child')
    if (real.length === 0) return 'your child'
    if (real.length === 1) return real[0]
    return real.slice(0, -1).join(', ') + ' and ' + real[real.length - 1]
  }

  // THE METHOD WEEK'S ANCHOR: the day this family's loop became real.
  //
  // The earliest of their first job, their first timed session and their first
  // child link. Not signup, on purpose. Days 0 to 7 already carry five emails,
  // and a lecture about the timer on day one lands before there is a single
  // screen session to apply it to. For one family the anchor is day two and for
  // another it is day forty, and both get the method at the moment it means
  // something rather than at the moment a calendar says so.
  //
  // Derived rather than stored: no migration, no write, and it cannot drift out
  // of step with the rows it is supposed to describe.
  const firstUse = new Map<string, string>()
  const noteFirst = (rows: unknown[] | null, at: string) => {
    for (const r of (rows ?? []) as Record<string, string>[]) {
      const userId = r.user_id
      const when = r[at]
      if (!userId || !when) continue
      const held = firstUse.get(userId)
      if (!held || when < held) firstUse.set(userId, when)
    }
  }
  noteFirst(firstQuests, 'created_at')
  noteFirst(firstSessions, 'started_at')
  noteFirst(firstLinks, 'created_at')

  let founderRemaining: number | null = null
  async function getFounderRemaining(): Promise<number> {
    if (founderRemaining === null) {
      const { count } = await supabase
        .from('profiles')
        .select('id', { count: 'exact', head: true })
        .eq('is_founder', true)
        .eq('subscription_status', 'active')
      founderRemaining = Math.max(0, FOUNDER_CAP - (count ?? 0))
    }
    return founderRemaining
  }

  const results: Record<string, number> = { welcome: 0, day1How: 0, openApp: 0, day2: 0, day3: 0, day4: 0, day7: 0, svcChildPhone: 0, svcScreenTime: 0, svcLessons: 0, svcSchool: 0, svcAgreement: 0, revealPrintables: 0, revealBalance: 0, revealMind: 0, revealPassport: 0, curriculumStrands: 0, curriculumSchool: 0, digiBrain: 0, digiLearns: 0, digiFeedbackLoop: 0, digiChecks: 0, weekFounder: 0, weekPhilosophy: 0, weekResearch: 0, weekWisdom: 0, weekJobsStars: 0, weekEvidence: 0, weekScripts: 0, weekSchoolWeek: 0, weekDeviceTime: 0, weekYearAhead: 0, methodTimer: 0, methodEarned: 0, methodOffline: 0, methodWeek: 0, trialEnding: 0, founderPrecharge: 0, winback: 0, winback2: 0, winback3: 0, winbackTease: 0, pastDue: 0, throttled: 0, paid1: 0, paid2: 0, paid3: 0, paid4: 0, paid5: 0, paid6: 0, paid7: 0, paid8: 0, leadNurture: 0, leadTeaser: 0, tasterStage: 0, tasterFullPack: 0, course: 0, turnsFour: 0, errors: 0 }

  // ONE EMAIL PER PERSON PER RUN.
  //
  // Justin, 9 August 2026, with a screenshot of his inbox: three of ours at
  // 09:00, svc-screentime, svc-school and svc-agreement, all to the same
  // address. Checked against email_log and it was one account, not three test
  // ones.
  //
  // The cause is that the service drip is written as independent `if (days >=
  // N && !alreadySent(...))` blocks. Each one is correct on its own. Together
  // they are not, because an account past day 42 that has set none of those
  // services up satisfies every condition on the same run and gets the lot in
  // one minute. The block's own comment says "one benefit email per service"
  // and nothing in the code made that true.
  //
  // The guard lives here rather than in the twenty odd call sites, so every
  // sender inherits it, including the pillar reveals below and anything added
  // later. Same reasoning as the child quiet hours gate: a rule enforced at
  // the call sites is a rule somebody forgets.
  //
  // Per RUN, not per day: the cron can fire more than once, and the email_log
  // unique key already stops the same email going twice. What this stops is
  // three DIFFERENT ones arriving together, which is the fastest way to get
  // marked as spam by somebody who liked us yesterday.
  const emailedThisRun = new Set<string>()

  async function deliver(userId: string, email: string, key: string, content: { subject: string; html: string }, counter: string, kind: EmailKind = 'programme') {
    if (emailedThisRun.has(userId)) return
    const { error: logError } = await supabase.from('email_log').insert({ user_id: userId, email_key: key })
    if (logError) return // unique violation means another run got here first
    // Claimed before the send, not after. Two emails cannot both be in flight
    // for one person, and a send that fails still counts as this person's turn
    // rather than freeing the slot for the next template in the same run.
    emailedThisRun.add(userId)
    const sent = await sendEmail({ to: email, subject: content.subject, html: content.html, kind, key })
    if (sent.ok) {
      results[counter] += 1
    } else {
      // A throttle is not a failure, it is a not yet, and counting it as an
      // error would have the health alert crying wolf every morning. Either way
      // the log row goes back so the same email is due again tomorrow.
      if (sent.skipped) results.throttled += 1
      else results.errors += 1
      await supabase.from('email_log').delete().eq('user_id', userId).eq('email_key', key)
    }
  }

  // ── PASS ZERO · THE PRE CHARGE REMINDER, BEFORE ANYTHING ELSE ────────────
  //
  // Justin, 14 August 2026: "Send a reminder email on day 3, before the first
  // charge. UK subscription rules under the new consumer act expect a pre
  // charge reminder."
  //
  // FIRST, AND OUTSIDE THE MAIN LOOP, for three reasons that are all the same
  // reason. Nothing in this file may quietly suppress it.
  //
  //   the opt out   the loop below skips anybody carrying email_opt_out, which
  //                 is correct for a programme and wrong for this. Opting out
  //                 of our writing is not consent to be charged unannounced.
  //   the throttle  sent as transactional, so the one a week programme floor
  //                 in lib/email/floor.ts cannot hold it past the charge date.
  //   the pile up   deliver() gives one email per person per run, first come.
  //                 Running this pass first means the reminder takes that slot
  //                 rather than the week's nurture taking it instead.
  //
  // Only path one, because only path one has a card. A no card trial charges
  // nothing on day five, so there is nothing to warn about and the existing
  // trial-ending email already covers them.
  //
  // DAY 3 IS COUNTED FROM THE START, which is what trial_started_at is for.
  // Two whole days elapsed is day three, and with four free days that leaves
  // at least a full day before the money moves whichever hour the cron runs.
  //
  // Greater than or equal rather than exactly, so a missed run sends it late
  // rather than never. The trial_ends_at guard keeps late honest: once the
  // charge has happened a reminder about it is not a reminder, and the
  // email_log key stops it going twice.
  const PRECHARGE_AFTER_DAYS = 2
  for (const profile of (profiles ?? []) as ProfileRow[]) {
    if (!profile.email) continue
    if (profile.plan_choice !== 'founder') continue
    if (!profile.trial_started_at || !profile.trial_ends_at) continue
    if (daysSince(profile.trial_started_at) < PRECHARGE_AFTER_DAYS) continue
    if (new Date(profile.trial_ends_at).getTime() <= Date.now()) continue
    if (alreadySent(profile.id, 'founder-precharge')) continue

    await deliver(
      profile.id,
      profile.email,
      'founder-precharge',
      founderPrechargeEmail({
        tier: profile.subscription_tier,
        childName: namesFor(profile.id),
        // Their own date, in their own words. "3 days left" in an email read
        // four days later is worse than no email at all.
        chargeDate: new Intl.DateTimeFormat('en-GB', {
          weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London',
        }).format(new Date(profile.trial_ends_at)),
        unsubscribe: unsubscribeUrl(profile.id),
      }),
      'founderPrecharge',
      'transactional',
    )
  }

  for (const profile of (profiles ?? []) as ProfileRow[]) {
    if (!profile.email || profile.email_opt_out) continue
    const days = daysSince(profile.created_at)
    const name = profile.full_name?.split(' ')[0] ?? 'there'
    // The welcome asks a stricter question than the rest: not "what is in the
    // name column" but "do we actually KNOW their name". A starter pack signup
    // has the email address sitting in that column (see lib/email/parent-name),
    // and the one email where being greeted by your own login looks worst is
    // the first one. Null makes the greeting drop the name instead.
    const greetName = parentFirstName(profile.full_name, profile.email)
    const unsubscribe = unsubscribeUrl(profile.id)

    const child = childByParent.get(profile.id)
    const childName = namesFor(profile.id)
    const stage = child?.age_band ? getStageFromAgeBand(child.age_band as AgeBand) : STAGES[2]

    // ── THE SAME FALLBACK CANNOT PICK A PLANET FRIEND ──────────────────────
    //
    // `stage` above falls back to Explorer for a member with no child row or no
    // age band, and for WORDS that is the right call: an email has to be about
    // some stage, and the middle one is the least wrong guess.
    //
    // For a Friend it is not. The Friend is presented as the character that
    // marks THIS child's stage, so guessing it tells a family that Orbit is
    // theirs on the basis of an assumption they never made. Two different jobs
    // wearing one variable, which is exactly how the check in came to read done
    // for a child it had never asked about.
    //
    // Null means the email simply shows no art, which is the default for every
    // other email anyway. See lib/email/friends.ts.
    const friendStageId = child?.age_band ? stage.id : null

    const state = lifecycleState(profile)

    // ── THE TRIAL CLOCK (Justin, 25 September 2026) ────────────────────────
    //
    // The welcome, days two to four and the trial ending note are sent as
    // 'trial' mail while the account is inside its free days: suppression
    // still holds, the one a week floor does not (see EmailKind). Before this
    // the welcome's own send held day two back six days, and the trial ending
    // email could never land inside a trial at all.
    //
    // Only INSIDE the window. An older account that somehow missed day three
    // gets it as ordinary programme mail, on the floor, never as a burst.
    const trialClock = profile.trial_ends_at
      ? new Date(profile.trial_ends_at).getTime() > Date.now()
      : days <= TRIAL_DAYS
    const trialKind: EmailKind = trialClock ? 'trial' : 'programme'

    // Trial ending on the LAST day goes first, ahead of Pass A, because
    // deliver() gives one email per person per run and this is the one with a
    // deadline. Earlier in the window (two days left) it waits its turn in
    // Pass B, so day two's stage email still lands on day two. With four free
    // days that reads: welcome day 0, stage day 2, trial ending day 3.
    const trialEndingDue = state === 'trial_ending' && !alreadySent(profile.id, 'trial-ending')
    const trialEndingLeft = trialDaysLeft(profile.trial_ends_at) ?? 1
    const sendTrialEnding = () => deliver(profile.id, profile.email!, 'trial-ending', trialEndingEmail({
      childName, when: trialEndsWord(profile.trial_ends_at), unsubscribe,
    }), 'trialEnding', 'trial')
    if (trialEndingDue && trialEndingLeft <= 1) await sendTrialEnding()

    // ── LAPSED: THE WIN BACK GOES FIRST (28 November 2026) ─────────────────
    //
    // Justin asked whether lapsed sign ups should get another chance at the
    // founding rate. They were meant to: win back 3 carries it. But not one
    // win back had ever been sent. deliver() gives each person one email per
    // run, the programme is held to one a week, and the win back sat at the
    // bottom of this loop, so every week the slot went to the next programme
    // email above it and the win back never got its turn (32 lapsed families,
    // 0 win backs, on 28 November).
    //
    // So for a lapsed parent the win back is asked first. Its steps are spaced
    // (two days after the lapse, then a week, then three weeks), and on a day
    // none is due the run falls through to the programme exactly as before.
    if (state === 'lapsed' && !alreadySent(profile.id, 'winback-1')) {
      // Give it a couple of days after the lapse so it does not land the same
      // day as the day 7 founder email. A cancellation (no trial date) sends.
      const left = trialDaysLeft(profile.trial_ends_at)
      if (left == null || left <= -2) {
        await deliver(profile.id, profile.email, 'winback-1', winBackEmail({
          childName, askUrl: askUrl(profile.id),
          // The free week back leads now (12 December 2026), not five weeks in.
          comebackUrl: alreadySent(profile.id, COMEBACK_KEY) ? null : comebackUrl(profile.id),
          unsubscribe,
        }), 'winback')
      }
    }

    // Win back 2 and 3, paced off the previous send rather than off signup,
    // which is the point: a parent who registered eleven months ago and lapsed
    // last week gets a properly spaced sequence, where before they got one
    // email or, past the window, none at all.
    //
    // Each step re-checks state, so paying at any point stops the rest of the
    // sequence dead on the next run.
    if (state === 'lapsed' && !alreadySent(profile.id, 'winback-2')) {
      const since1 = daysSinceSent(profile.id, 'winback-1')
      if (since1 != null && since1 >= 7) {
        await deliver(profile.id, profile.email, 'winback-2', winBackUnusedEmail({
          childName, stageName: stage.name,
          comebackUrl: alreadySent(profile.id, COMEBACK_KEY) ? null : comebackUrl(profile.id),
          unsubscribe,
        }), 'winback2')
      }
    }

    if (state === 'lapsed' && !alreadySent(profile.id, 'winback-3')) {
      const since2 = daysSinceSent(profile.id, 'winback-2')
      if (since2 != null && since2 >= 21) {
        const remaining = founderStillOffered(profile) ? await getFounderRemaining() : null
        await deliver(profile.id, profile.email, 'winback-3', winBackLastEmail({
          childName, remaining,
          comebackUrl: alreadySent(profile.id, COMEBACK_KEY) ? null : comebackUrl(profile.id),
          unsubscribe,
        }), 'winback3')
      }
    }

    // Weekly teases after the three win backs, for the ones who disappear when
    // the trial ends.
    //
    // Justin, 8 August: "make sure we tease sign ups that disappear after trial
    // ends and keep emailing them weekly to entice back."
    //
    // These reuse the pre signup teaser bank rather than adding seven more
    // templates, and that is the right call rather than a lazy one: a lapsed
    // parent is in exactly the position a lead is in, holding an email address
    // and no subscription, and each teaser is already one service, one hook,
    // one door. The only difference is the unsubscribe link, which is theirs
    // rather than the lead one, so it is passed in.
    //
    // Seven weeks of these on top of the three win backs is ten weekly emails
    // over about eleven weeks, and then this track genuinely ends. The weekly
    // digest carries on regardless.
    //
    // And they are MEMBERS, with an account, so the button is the way back
    // into their app, not "See the free starter pack" (15 October 2026).
    const back = `${APP_ORIGIN}/dashboard`
    const teases: [string, EmailContent, string][] = [
      ['wb-tease-digi', digiTeaserEmail(unsubscribe, back, 'member'), 'DiGi'],
      ['wb-tease-scripts', scriptsTeaserEmail(unsubscribe, back, 'member'), 'scripts'],
      ['wb-tease-printables', printablesTeaserEmail(unsubscribe, back, 'member'), 'printables'],
      ['wb-tease-balance', balanceTeaserEmail(unsubscribe, back, 'member'), 'balance'],
      ['wb-tease-mind', mentalHealthTeaserEmail(unsubscribe, back, 'member'), 'mind'],
      ['wb-tease-safety', safetyTeaserEmail(unsubscribe, back, 'member'), 'safety'],
      ['wb-tease-passport', passportTeaserEmail(unsubscribe, back, 'member'), 'passport'],
    ]
    if (LONG_PROGRAMME && state === 'lapsed') {
      // One a week, in order, and only ever one per run: find the first unsent
      // one and check a week has passed since whatever went before it. Sending
      // the whole backlog at once to someone the cron reaches for the first
      // time is the failure mode this guards against, and with the window now
      // gone that is every lapsed parent from before today.
      const prevKeys = ['winback-3', ...teases.map(t => t[0])]
      for (let i = 0; i < teases.length; i++) {
        const [key, content] = teases[i]
        if (alreadySent(profile.id, key)) continue
        const sincePrev = daysSinceSent(profile.id, prevKeys[i])
        if (sincePrev != null && sincePrev >= 7) {
          await deliver(profile.id, profile.email, key, content, 'winbackTease')
        }
        break // only the next one in the run, never a catch up burst
      }
    }

    // ── Pass A · the 26 week onboarding programme ──
    //
    // The 200 day guard is what the query filter used to be. It has to live
    // somewhere: without it, removing the window would start week 1 of the
    // programme over again for every member who joined before it existed.
    //
    // And never to a lapsed family (22 December 2026): the leftovers arrived
    // weeks late, saying "three days in" with buttons that open the paywall.
    // They have the win backs and the weekly tease above.
    if (days <= 200 && state !== 'lapsed') {

    // Day 0 welcome, the moment onboarding is done. Held to genuinely new
    // accounts (first couple of days) so switching this on never lands a
    // welcome in an established parent's inbox on the next run.
    // The script for each worry they ticked: the welcome opens with the first,
    // day 2 with the second (lib/email/worry-script.ts).
    const picked = child?.age_band
      ? worryScripts(concernsByParent.get(profile.id) ?? [], SCRIPT_STAGES[stage.id - 1] ?? null, emailScripts)
      : worryScripts(concernsByParent.get(profile.id) ?? [], null, emailScripts)
    const worries = picked.map(w => ({ ...w, ...worryPath(w, scriptsOpenTo(profile)) }))
    // The day 3 question is answered on the script's own page, so it only goes
    // to a parent that page will open for. Anyone else keeps the tour on day 3.
    const tryable = worries[0]?.inApp ? worries[0] : null

    if (days <= 2 && !alreadySent(profile.id, 'welcome')) {
      await deliver(profile.id, profile.email, 'welcome', welcomeEmail({ parentName: greetName, childName, unsubscribe, worry: worries[0] ?? null }), 'welcome', trialKind)
    }

    // Day 1, how did it go. The morning after the first evening, about the one
    // worry the welcome gave them words for, answered from the email with no
    // sign in (lib/asks/how-did-it-go.ts). It goes ahead of everything else on
    // day 1 because a second score is the only thing that shows a parent
    // whether anything moved, and almost none came back to the app to give it.
    const asked = picked[0]?.concernId ?? (concernsByParent.get(profile.id) ?? []).find(c => (c.status ?? 'open') !== 'settled')?.id
    if (asked && howDue(profile.created_at) && !alreadySent(profile.id, HOW_KEY)) {
      const about = (concernsByParent.get(profile.id) ?? []).find(c => c.id === asked)?.label.trim()
      const today = londonToday()
      if (about) await deliver(profile.id, profile.email, 'day1-how', howDidItGoEmail({
        worry: about, url: band => howUrl(profile.id, asked, today, band), unsubscribe,
      }), 'day1How', trialKind)
    }

    // Day 1, their app tonight. Days one to three only, so a family who opens
    // it late never gets it after the trial; fails soft so a handover read can
    // never stop the drip. The morning after joining, so it is in the inbox
    // before the evening it asks about.
    if (days >= 1 && days <= 3 && !alreadySent(profile.id, 'open-their-app')) {
      try {
        const [family, { data: links }] = await Promise.all([
          getFamilyHandover(supabase, profile.id),
          supabase.from('kid_links').select('child_id, last_seen_at').eq('user_id', profile.id),
        ])
        const waiting = childrenAwaitingApp(family, (links ?? []) as { child_id: string; last_seen_at: string | null }[])
        if (waiting.length > 0) {
          await deliver(profile.id, profile.email, 'open-their-app', openTheirAppEmail({
            childNames: waiting.map(c => (c.name ?? '').trim()), unsubscribe,
          }), 'openApp', trialKind)
        }
      } catch { /* the rest of the drip still runs */ }
    }

    if (days >= 2 && !alreadySent(profile.id, 'day2-stage')) {
      await deliver(profile.id, profile.email, 'day2-stage', day2StageEmail({
        childName, stageName: stage.name, stageFocus: stage.focus.toLowerCase(), unsubscribe,
        stageId: friendStageId,
        worry: worries[1] ?? worries[0] ?? null,
      }), 'day2', trialKind)
    }

    // Day 3 asks whether the welcome's words were tried (habit review, 28
    // November 2026). A parent with a worry script hears that first and the
    // tour moves to day 5; a parent without one keeps the tour on day 3.
    // Not when day 1 already asked: one question about the same evening is plenty.
    if (tryable && days >= 3 && !alreadySent(profile.id, 'day3-tried') && !alreadySent(profile.id, HOW_KEY) && !emailedThisRun.has(profile.id)) {
      await deliver(profile.id, profile.email, 'day3-tried', triedTheWordsEmail({ worry: tryable, unsubscribe }), 'day3', trialKind)
    }

    if (LONG_PROGRAMME && days >= (tryable ? 5 : 3) && !alreadySent(profile.id, 'day3-tour')) {
      // With a worry script the tour has given its day 3 slot to the question
      // above, so it arrives on day 5, after the free days, as a programme
      // email under the weekly floor. The trial clock still carries six.
      await deliver(profile.id, profile.email, 'day3-tour', day3TourEmail({
        parentName: name, childName, unsubscribe,
      }), 'day3', tryable ? 'programme' : trialKind)
    }

    if (LONG_PROGRAMME && days >= 4 && !alreadySent(profile.id, 'day4-digi')) {
      await deliver(profile.id, profile.email, 'day4-digi', day4DigiEmail({ childName, unsubscribe }), 'day4', trialKind)
    }

    if (days >= 7 && !alreadySent(profile.id, 'day7-founder') && profile.subscription_status !== 'active') {
      const remaining = await getFounderRemaining()
      if (remaining > 0) {
        await deliver(profile.id, profile.email, 'day7-founder', day7FounderEmail({ remaining, unsubscribe }), 'day7')
      }
    }

    // Everything from here to the end of pass A waits on the switch in
    // lib/email/lean.ts.
    if (LONG_PROGRAMME) {
    // ── The method week ──
    //
    // Justin, 10 August 2026: "emails to show this one week", about the timer,
    // the offline balance, and jobs done equals device time.
    //
    // It sits HERE, above the service drip and the reveals, because deliver()
    // allows one email per person per run and the order in this file is
    // therefore the priority order. A parent learning why the loop works beats
    // a nudge about a feature they have not switched on.
    //
    // The programme already taught this at day 147 and day 175. That is five
    // and six months in, months after a family has either found the habit alone
    // or stopped trying. Content was never the gap; timing was.
    const anchor = firstUse.get(profile.id)
    if (anchor) {
      const sinceUse = daysSince(anchor)
      for (const step of METHOD_WEEK) {
        if (sinceUse >= step.day && !alreadySent(profile.id, step.key)) {
          await deliver(profile.id, profile.email, step.key, step.make({ childName, unsubscribe }), step.counter)
          break // one a run, and the next one waits for tomorrow
        }
      }
    }

    // The service drip: one benefit email per service through the second week,
    // each only sent when that service is NOT set up yet, so it is a genuine
    // "here is why, here is where" nudge and never nags about something done.
    // The setup signal is only queried once the day and the log both allow it.
    // The child phone email is the one service in this drip a family can
    // legitimately have decided AGAINST, rather than merely not got round to.
    // The others are all "not set up yet", which is a gap. This one can be a
    // choice, and emailing "Give Olga her own version" to a parent who told us
    // Olga has no phone is the product not listening. Reads the same predicate
    // every other surface now reads, and fails soft to the old behaviour so a
    // drip run never dies over a handover check.
    if (days >= 14 && !alreadySent(profile.id, 'svc-childphone') && !!child?.age_band && child.age_band !== '4-7') {
      const { data: links } = await supabase.from('kid_links').select('child_id').eq('user_id', profile.id)
      const linked = new Set((links ?? []).map(l => l.child_id as string))
      let stillOffering = linked.size === 0
      if (stillOffering) {
        try {
          const family = await getFamilyHandover(supabase, profile.id)
          stillOffering = offerableChildren(family, linked).length > 0
        } catch { /* keep the old behaviour rather than skip the drip */ }
      }
      if (stillOffering) await deliver(profile.id, profile.email, 'svc-childphone', childPhoneEmail({ childName, unsubscribe }), 'svcChildPhone')
    }

    if (days >= 21 && !alreadySent(profile.id, 'svc-screentime')) {
      const { count } = await supabase.from('family_quests').select('id', { count: 'exact', head: true }).eq('user_id', profile.id).eq('active', true)
      if ((count ?? 0) === 0) await deliver(profile.id, profile.email, 'svc-screentime', screenTimeEmail({ childName, unsubscribe }), 'svcScreenTime')
    }

    if (days >= 28 && !alreadySent(profile.id, 'svc-lessons')) {
      // A PASSING completion, or a legacy row from before scoring (passed
      // null). Any row used to do, and since a failed run writes one, a
      // child's first fail switched this email off for a family that had
      // never passed anything. Plan v10, item 1.3.
      const { data: done } = await supabase.from('lesson_completions').select('lesson_id').eq('user_id', profile.id).not('passed', 'is', false).limit(1).maybeSingle()
      if (!done) await deliver(profile.id, profile.email, 'svc-lessons', lessonsEmail({ childName, unsubscribe }), 'svcLessons')
    }

    if (days >= 35 && !alreadySent(profile.id, 'svc-school')) {
      const [{ data: conn }, { data: act }] = await Promise.all([
        supabase.from('school_connections').select('id').eq('user_id', profile.id).eq('active', true).maybeSingle(),
        supabase.from('school_actions').select('id').eq('user_id', profile.id).limit(1).maybeSingle(),
      ])
      if (!conn && !act) await deliver(profile.id, profile.email, 'svc-school', schoolRemindersEmail({ childName, unsubscribe, yesUrl: interestUrl(profile.id, 'school-alerts', 'yes'), noUrl: interestUrl(profile.id, 'school-alerts', 'no') }), 'svcSchool')
    }

    if (days >= 42 && !alreadySent(profile.id, 'svc-agreement')) {
      const { data: agreement } = await supabase.from('family_agreements').select('id').eq('user_id', profile.id).limit(1).maybeSingle()
      if (!agreement) await deliver(profile.id, profile.email, 'svc-agreement', familyAgreementEmail({ childName, unsubscribe }), 'svcAgreement')
    }

    // The pillar reveals: one warm feature spotlight each, spaced through the
    // third and fourth week so the free plan keeps giving. Sent once each, so a
    // parent who already lives in that feature simply never sees a second one.
    if (days >= 49 && !alreadySent(profile.id, 'reveal-printables')) {
      await deliver(profile.id, profile.email, 'reveal-printables', printablesRevealEmail({ childName, unsubscribe, stageId: friendStageId }), 'revealPrintables')
    }
    if (days >= 56 && !alreadySent(profile.id, 'reveal-balance')) {
      await deliver(profile.id, profile.email, 'reveal-balance', balanceRevealEmail({ childName, unsubscribe }), 'revealBalance')
    }
    if (days >= 63 && !alreadySent(profile.id, 'reveal-mind')) {
      await deliver(profile.id, profile.email, 'reveal-mind', mentalHealthRevealEmail({ unsubscribe }), 'revealMind')
    }
    if (days >= 70 && !alreadySent(profile.id, 'reveal-passport')) {
      await deliver(profile.id, profile.email, 'reveal-passport', passportRevealEmail({ childName, unsubscribe, stageId: friendStageId }), 'revealPassport')
    }

    // Weeks 5 to 7. The first four weeks show the tools; these explain the
    // thinking underneath them, because a parent this far in has stopped
    // needing a tour and started asking whether the thing they are trusting is
    // any good. Spaced every three days rather than every two: six straight
    // weeks at onboarding pace stops reading as help.
    if (days >= 77 && !alreadySent(profile.id, 'curriculum-strands')) {
      await deliver(profile.id, profile.email, 'curriculum-strands', curriculumStrandsEmail({
        childName, keyStage: stage.keyStage, unsubscribe,
      }), 'curriculumStrands')
    }
    if (days >= 84 && !alreadySent(profile.id, 'curriculum-school')) {
      await deliver(profile.id, profile.email, 'curriculum-school', curriculumSchoolEmail({
        childName, stageName: stage.name, stageId: stage.id, unsubscribe,
      }), 'curriculumSchool')
    }
    if (days >= 91 && !alreadySent(profile.id, 'digi-brain')) {
      await deliver(profile.id, profile.email, 'digi-brain', digiBrainEmail({ childName, unsubscribe }), 'digiBrain')
    }
    if (days >= 98 && !alreadySent(profile.id, 'digi-learns')) {
      await deliver(profile.id, profile.email, 'digi-learns', digiLearnsEmail({ unsubscribe }), 'digiLearns')
    }
    if (days >= 105 && !alreadySent(profile.id, 'digi-feedback-loop')) {
      await deliver(profile.id, profile.email, 'digi-feedback-loop', digiFeedbackLoopEmail({ childName, unsubscribe }), 'digiFeedbackLoop')
    }
    if (days >= 112 && !alreadySent(profile.id, 'digi-checks')) {
      await deliver(profile.id, profile.email, 'digi-checks', digiChecksEmail({ unsubscribe }), 'digiChecks')
    }

    // The weekly service programme, weeks 17 to 26 (Justin, 8 August: one a
    // week, cover everything). Each teaches one part of the service, the
    // philosophy behind it, and one thing to do today. Content in
    // lib/email/weekly-programme.ts; same once only lock as everything above.
    const weekly: [number, string, EmailContent, string][] = [
      [119, 'week-founder-story', founderStoryEmail({ unsubscribe }), 'weekFounder'],
      [126, 'week-philosophy', philosophyEmail({ unsubscribe }), 'weekPhilosophy'],
      [133, 'week-research', researchAnchorsEmail({ unsubscribe }), 'weekResearch'],
      [140, 'week-wisdom', wisdomInsightsEmail({ unsubscribe }), 'weekWisdom'],
      [147, 'week-jobs-stars', jobsStarsEmail({ unsubscribe }), 'weekJobsStars'],
      [154, 'week-evidence', checkinEvidenceEmail({ unsubscribe }), 'weekEvidence'],
      [161, 'week-scripts', scriptsDeepEmail({ unsubscribe }), 'weekScripts'],
      [168, 'week-school-week', schoolWeekEmail({ unsubscribe }), 'weekSchoolWeek'],
      [175, 'week-device-time', deviceTimeEmail({ unsubscribe }), 'weekDeviceTime'],
      [182, 'week-year-ahead', yearAheadEmail({ unsubscribe }), 'weekYearAhead'],
    ]
    for (const [day, key, content, counter] of weekly) {
      if (days >= day && !alreadySent(profile.id, key)) {
        await deliver(profile.id, profile.email, key, content, counter)
      }
    }

    } // end of the long programme
    } // end pass A

    // ── Pass B · the state tracks, for everyone ──
    //
    // Branch on where the contact actually is rather than on tenure, with no
    // window, so a parent who joined last year is reached exactly as one who
    // joined last week. Trial nurture stops on payment (an active member is
    // never in trial_ending or lapsed) and win back starts on lapse.

    // Trial ending with two days left, if nothing else took this run's slot.
    // On the last day it has already gone above Pass A. See THE TRIAL CLOCK.
    if (trialEndingDue) await sendTrialEnding()


    // The failed card. Not a decision, an accident, and the cheapest save in
    // the system. past_due fell through lifecycleState to 'unknown' before
    // this, so a member who wanted to stay simply stopped being one, silently.
    if (state === 'past_due' && !alreadySent(profile.id, 'past-due')) {
      // Their card stopped working and Stripe is counting down to cutting
      // them off. Holding this back because they read a digest on Tuesday
      // would cost them the membership they are trying to keep.
      await deliver(profile.id, profile.email, 'past-due', pastDueEmail({ parentName: name, unsubscribe }), 'pastDue', 'transactional')
    }

    // The paid service track. They have already bought, so all three give
    // rather than ask. Paying members were the worst served group in here
    // before this: the same onboarding as everyone else, and nothing of their
    // own, ever.
    //
    // Day 60 start keeps it clear of the dense opening weeks. Anyone who
    // upgrades later than that gets it on the next run, which is the right
    // moment anyway: just after they paid is exactly when to show them what
    // they just bought.
    if (state === 'active' && days >= 60 && !alreadySent(profile.id, 'paid-1')) {
      await deliver(profile.id, profile.email, 'paid-1', paidUnlockedEmail({
        parentName: name, childName, unsubscribe,
      }), 'paid1')
    }

    if (state === 'active' && !alreadySent(profile.id, 'paid-2')) {
      const since1 = daysSinceSent(profile.id, 'paid-1')
      if (since1 != null && since1 >= 14) {
        await deliver(profile.id, profile.email, 'paid-2', paidAskMeEmail({
          parentName: name, childName, unsubscribe,
        }), 'paid2')
      }
    }

    if (state === 'active' && !alreadySent(profile.id, 'paid-3')) {
      const since2 = daysSinceSent(profile.id, 'paid-2')
      if (since2 != null && since2 >= 30) {
        await deliver(profile.id, profile.email, 'paid-3', paidCommonQuestionsEmail({ childName, unsubscribe }), 'paid3')
      }
    }

    // The paid depth track, three weeks apart, on ground none of the other
    // forty odd emails walk. Two of the five are about what the CHILD
    // experiences, which nothing had covered: every other email in the system
    // is written to the parent about the parent's side of the glass.
    //
    // Same one at a time rule as the win back teases. With the window gone,
    // every long standing member becomes eligible for this track on the same
    // day, and firing five emails into their inbox at once would be the worst
    // possible first impression of a track meant to reward paying.
    const depth: [string, EmailContent, string][] = [
      ['paid-4', paidChildSideEmail({ childName, unsubscribe }), 'paid4'],
      ['paid-5', paidTellYouEmail({ childName, unsubscribe }), 'paid5'],
      ['paid-6', paidReadAheadEmail({ childName, stageName: stage.name, unsubscribe }), 'paid6'],
      ['paid-7', paidTheNumbersEmail({ childName, unsubscribe }), 'paid7'],
      ['paid-8', paidWholeFamilyEmail({ childName, unsubscribe }), 'paid8'],
    ]
    if (state === 'active') {
      const prevDepth = ['paid-3', 'paid-4', 'paid-5', 'paid-6', 'paid-7']
      for (let i = 0; i < depth.length; i++) {
        const [key, content, counter] = depth[i]
        if (alreadySent(profile.id, key)) continue
        const sincePrev = daysSinceSent(profile.id, prevDepth[i])
        if (sincePrev != null && sincePrev >= 21) {
          await deliver(profile.id, profile.email, key, content, counter)
        }
        break // one per run, never a catch up burst
      }
    }
  }

  // CONSENT (13 November 2026, migration 396). Every lead read below skips
  // anyone who did not tick the box. Until 22 December 2026 a blank counted as a
  // yes, which was every stage check lead: they had been told their plan was
  // saved, not asked about emails. The stage check asks now, so only true is a
  // yes, and a read that fails sends nothing rather than dropping the filter.
  // THE TASTER NURTURE (11 November 2026). A lead who took a free taster on
  // /free/<slug> gets the stage check on day 1 and the rest of the pack on day
  // 7 (lib/magnets/taster-nurture.ts), the taster itself having gone at once.
  // It runs BEFORE the generic nurture and the teasers on purpose: on day 1 a
  // taster lead must get the stage check, not the generic "start your trial"
  // note as well, so this block stamps nurtured_at and the generic one passes
  // them by. The teasers after it are held by the floor until a week later.
  //
  // Deduped in lead_email_log like the teasers. Anyone with an account drops
  // out. If migration 392 is not applied yet the read errors and the block is
  // skipped, which leaves every other lead email exactly as it was.
  {
    const windowStart = new Date(Date.now() - TASTER_NURTURE_WINDOW_DAYS * 86400000).toISOString()
    const tasterQuery = () => supabase
      .from('starter_leads')
      .select('*') // every column, so this read works before and after 396 adds marketing_consent
      .not('taster_at', 'is', null)
      .gte('taster_at', windowStart)
      .lte('taster_at', new Date(Date.now() - TASTER_STAGE_DAY * 86400000).toISOString())
      .limit(500)
    const { data: tasterLeads, error: tasterErr } = await tasterQuery().is('unsubscribed_at', null).eq('marketing_consent', true)
    const rows = tasterErr ? [] : (tasterLeads ?? []).filter(l => !!l.email && !!l.taster_slug)
    if (rows.length > 0) {
      const originals = rows.map(l => l.email as string)
      const [{ data: accounts }, { data: sentLog }] = await Promise.all([
        supabase.from('profiles').select('email').in('email', originals),
        supabase.from('lead_email_log').select('email, email_key').in('email', originals),
      ])
      const hasAccount = new Set((accounts ?? []).map(p => identityKey(p.email as string)).filter(Boolean))
      const sentByEmail = new Map<string, Set<string>>()
      for (const l of sentLog ?? []) {
        const k = (l.email as string).toLowerCase()
        if (!sentByEmail.has(k)) sentByEmail.set(k, new Set())
        sentByEmail.get(k)!.add(l.email_key as string)
      }

      for (const lead of rows) {
        const email = lead.email as string
        if (hasAccount.has(identityKey(email))) continue
        const taster = getTaster(lead.taster_slug as string)
        if (!taster) continue
        // A ticked box (migration 396) gets the five day series, daily, as kind
        // 'series' (Justin, 13 November 2026: "Yes, daily for the series").
        // Anyone captured before the box keeps the taster week: day 1 and day 7.
        const onSeries = lead.marketing_consent === true
        const sentKeys = sentByEmail.get(email.toLowerCase()) ?? new Set<string>()
        const age = daysSince(lead.taster_at as string)
        const due: string | null = onSeries ? seriesEmailDue(age, sentKeys, taster.pages.length) : tasterEmailDue(age, sentKeys)
        if (!due) continue

        // The generic day 1 nudge says the same thing less well. Stamped
        // whatever happens next, so it never reaches a taster lead.
        if (!lead.nurtured_at) {
          await supabase.from('starter_leads').update({ nurtured_at: new Date().toISOString() })
            .eq('email', email).is('nurtured_at', null)
        }

        const unsub = leadUnsubscribeUrl(email)
        const fullPack = (when?: string) => tasterFullPackEmail({
          tasterTitle: taster.title, pageCount: taster.pageCount, tasterPages: taster.pages.length,
          etsyUrl: etsyUrl(taster), inApp: taster.inApp, unsubscribe: unsub, joinUrl: `${APP_ORIGIN}/join`, when,
        })
        const stage = () => tasterStageEmail({ tasterTitle: taster.title, unsubscribe: unsub, cta: starterCtaUrl(email) })
        const page = onSeries ? seriesPageNumber(due as (typeof SERIES_ORDER)[number]) : null
        const content = page
          ? tasterSeriesPageEmail({
            tasterTitle: taster.title, page, pages: taster.pages.length,
            ...seriesPage(taster, page),
            imageUrl: `${APP_ORIGIN}${tasterPreview(taster.slug, page)}`,
            pdfUrl: `${APP_ORIGIN}${tasterPdf(taster.slug)}`,
            next: page < taster.pages.length ? `page ${page + 1}, and a tip for it` : 'which stage your child is at, in three questions',
            unsubscribe: unsub,
          })
          : due === TASTER_STAGE_KEY || due === SERIES_STAGE_KEY ? stage()
          : fullPack(due === SERIES_FULL_PACK_KEY ? 'This week' : undefined)

        const { error: logErr } = await supabase.from('lead_email_log').insert({ email, email_key: due })
        if (logErr) continue // another run got here first
        const sent = await sendEmail({ to: email, subject: content.subject, html: content.html, key: due, kind: onSeries ? 'series' : 'programme' })
        if (sent.ok) {
          if (onSeries) results.tasterSeries += 1
          else if (due === TASTER_STAGE_KEY) results.tasterStage += 1
          else results.tasterFullPack += 1
        } else {
          if (sent.skipped) results.throttled += 1
          else results.errors += 1
          await supabase.from('lead_email_log').delete().eq('email', email).eq('email_key', due)
        }
      }
    }
  }

  // THE TOPIC EMAIL COURSES (16 November 2026, lib/courses/registry.ts). A
  // parent who asked for a course on the stage check result page got day 1 at
  // once; this sends the rest, one a morning, as kind 'series' (asked for by
  // name, so no weekly floor, and the stop link still wins). The start row in
  // lead_email_log is the clock. Members keep getting a course they asked for:
  // making an account halfway through a week is no reason to stop it.
  // A lead who has since clicked stop, or whose consent reads false, is skipped.
  {
    const windowStart = new Date(Date.now() - COURSE_WINDOW_DAYS * 86400000).toISOString()
    const { data: starts, error: startsErr } = await supabase
      .from('lead_email_log').select('email, email_key, sent_at')
      .like('email_key', 'course:%:start').gte('sent_at', windowStart).limit(500)
    const rows = startsErr ? [] : (starts ?? [])
    if (rows.length > 0) {
      const emails = [...new Set(rows.map(r => r.email as string))]
      const [{ data: sentLog }, { data: leadRows }] = await Promise.all([
        supabase.from('lead_email_log').select('email, email_key').in('email', emails).like('email_key', 'course:%'),
        // '*', not named columns: until migration 396 is applied, naming
        // marketing_consent errors the read, and an empty read would let a
        // lead who clicked stop keep getting the course.
        supabase.from('starter_leads').select('*').in('email', emails),
      ])
      // No read at all means no way to honour a stop, so send nothing today.
      if (!leadRows) rows.length = 0
      const stopped = new Set((leadRows ?? []).filter(l => l.unsubscribed_at || l.marketing_consent === false).map(l => (l.email as string).toLowerCase()))
      const sentByEmail = new Map<string, Set<string>>()
      for (const l of sentLog ?? []) {
        const k = (l.email as string).toLowerCase()
        if (!sentByEmail.has(k)) sentByEmail.set(k, new Set())
        sentByEmail.get(k)!.add(l.email_key as string)
      }
      for (const row of rows) {
        const email = row.email as string
        if (stopped.has(email.toLowerCase())) continue
        const slug = (row.email_key as string).slice('course:'.length, -':start'.length)
        const course = getCourse(slug)
        if (!course) continue
        const day = courseDayDue(daysSince(row.sent_at as string), sentByEmail.get(email.toLowerCase()) ?? new Set(), course)
        if (!day) continue
        const content = courseEmailFor(email, course, day)
        if (!content) continue
        const key = courseDayKey(course.slug, day)
        const { error: logErr } = await supabase.from('lead_email_log').insert({ email, email_key: key })
        if (logErr) continue // another run got here first
        const sent = await sendEmail({ to: email, subject: content.subject, html: content.html, key, kind: 'series' })
        if (sent.ok) results.course += 1
        else {
          if (sent.skipped) results.throttled += 1
          else results.errors += 1
          await supabase.from('lead_email_log').delete().eq('email', email).eq('email_key', key)
        }
      }
    }
  }

  // The under 4 list (lib/starter/turns-four.ts): one email, the month the
  // child turns 4. Leads saved from the "We start at 4" card carry the month in
  // answers.turnsFour; an existing lead who added a month is read the same way.
  // Logged under TURNS_FOUR_KEY first, so a second run that month sends nothing.
  {
    const month = londonMonth()
    const fourQuery = () => supabase
      .from('starter_leads')
      .select('email, answers')
      .eq('answers->>turnsFour', month)
      .limit(500)
    let { data: fourLeads, error: fourErr } = await fourQuery().is('unsubscribed_at', null)
    if (fourErr) ({ data: fourLeads, error: fourErr } = await fourQuery())
    const rows = fourErr ? [] : (fourLeads ?? []).filter(l => !!l.email)
    if (rows.length > 0) {
      const emails = rows.map(l => l.email as string)
      const [{ data: accounts }, { data: sentLog }] = await Promise.all([
        supabase.from('profiles').select('email').in('email', emails),
        supabase.from('lead_email_log').select('email').in('email', emails).eq('email_key', TURNS_FOUR_KEY),
      ])
      const hasAccount = new Set((accounts ?? []).map(p => identityKey(p.email as string)).filter(Boolean))
      const sent = new Set((sentLog ?? []).map(l => (l.email as string).toLowerCase()))
      for (const lead of rows) {
        const email = lead.email as string
        if (hasAccount.has(identityKey(email)) || sent.has(email.toLowerCase())) continue
        const { error: logErr } = await supabase.from('lead_email_log').insert({ email, email_key: TURNS_FOUR_KEY })
        if (logErr) continue
        const content = turnsFourEmail({ unsubscribe: leadUnsubscribeUrl(email), cta: starterCtaUrl(email) })
        const r = await sendEmail({ to: email, subject: content.subject, html: content.html, key: TURNS_FOUR_KEY })
        if (r.ok) results.turnsFour += 1
        else {
          if (r.skipped) results.throttled += 1
          else results.errors += 1
          await supabase.from('lead_email_log').delete().eq('email', email).eq('email_key', TURNS_FOUR_KEY)
        }
      }
    }
  }

  // Lead nurture: emails captured before an account exists (magnet downloads
  // and quiz drop offs). One warm nudge to come start the free trial, at least
  // a day after capture, guarded once by nurtured_at. Anyone who already has
  // an account is excluded, so a real member never gets a start your trial
  // email (the converted flag is not reliably set, so profiles is the source
  // of truth here).
  //
  // Skips anyone who has clicked stop and anyone who did not ask (CONSENT, above).
  const dayAgo = new Date(Date.now() - 86400000).toISOString()
  const nurtureQuery = () => supabase
    .from('starter_leads')
    .select('email')
    .is('nurtured_at', null)
    .lte('created_at', dayAgo)
    .limit(200)
  const { data: leads, error: leadsErr } = await nurtureQuery().is('unsubscribed_at', null).eq('marketing_consent', true)

  const leadEmails = (leads ?? []).map(l => l.email as string).filter(Boolean)
  if (leadEmails.length > 0) {
    const { data: existing } = await supabase
      .from('profiles').select('email').in('email', leadEmails)
    // Matched on identityKey, not on a lowercased string, and that is the fix
    // for the fault Justin hit: he joined the waitlist on one address and made
    // the account on another form of the same gmail inbox, so an exact compare
    // could not tell they were one person and kept telling a member to go and
    // fetch the starter pack he already had. See lib/email/floor.ts for why
    // this is a different question from the one normaliseAddress answers.
    const hasAccount = new Set((existing ?? []).map(p => identityKey(p.email as string)).filter(Boolean))

    // Deduped by address, not by row. Two rows can carry the same address, and
    // then this loop would run twice for one person: same email, same minute.
    // It has never happened because the table has a unique index on email, but
    // the guard below was trusted to catch it and it cannot, so the honest fix
    // is to not generate the duplicate in the first place.
    const seen = new Set<string>()
    for (const email of leadEmails) {
      const key = email.toLowerCase()
      if (hasAccount.has(identityKey(email))) continue
      if (seen.has(key)) continue
      seen.add(key)
      // Stamp first so a send failure never re-sends on the next run.
      //
      // AND READ THE ROW BACK, which is the whole point of the select. This
      // used to test `error` alone, and an update that matches no rows is not
      // an error in Postgres: it is a success that changed nothing. So the
      // check that was supposed to mean "I claimed this lead" actually meant
      // "the database was reachable", and every racing run sailed through it.
      const { data: claimed, error: stampErr } = await supabase
        .from('starter_leads').update({ nurtured_at: new Date().toISOString() })
        .eq('email', email).is('nurtured_at', null)
        .select('email')
      if (stampErr || !claimed || claimed.length === 0) continue
      const sent = await sendEmail({
        to: email, key: 'lead-nurture',
        ...leadNurtureEmail(leadUnsubscribeUrl(email), starterCtaUrl(email)),
      })
      if (sent.ok) results.leadNurture += 1
      else {
        if (sent.skipped) results.throttled += 1
        else results.errors += 1
        await supabase.from('starter_leads').update({ nurtured_at: null }).eq('email', email)
      }
    }
  }

  // Lead teaser drip: the pre sign up sequence. One clever thing per email,
  // one a week, each earning the sign up by showing not telling.
  //
  // THE WINDOW AND THE DAYS MATCH THE ONE A WEEK RULE (23 November 2026). The
  // schedule used to say day 3 to 15 inside a thirty day window, but every one
  // of these meets the six day floor (lib/email/floor.ts, Justin's one a week),
  // so a lead got the day 1 nurture and about four teasers before falling out
  // of the window: safety, passport and the founder close almost never went.
  // Now each teaser's day is when the floor actually lets it go, one step of
  // the floor apart from day 7, and the window covers the whole run.
  //
  // Leads have no account id, so the sequence is deduped in lead_email_log,
  // mirroring the account email_log. Anyone who has
  // since made an account drops out, so a real member never gets a teaser.
  if (LONG_PROGRAMME) {
    const teasers: { key: string; make: (unsub: string, cta: string) => EmailContent }[] = [
      { key: 'teaser-digi', make: (u, c) => digiTeaserEmail(u, c) },
      // Second on purpose: the free app guide gives before it asks.
      { key: 'teaser-apps', make: (u, c) => appsTeaserEmail(u, c) },
      { key: 'teaser-scripts', make: (u, c) => scriptsTeaserEmail(u, c) },
      { key: 'teaser-printables', make: (u, c) => printablesTeaserEmail(u, c) },
      { key: 'teaser-balance', make: (u, c) => balanceTeaserEmail(u, c) },
      { key: 'teaser-mind', make: (u, c) => mentalHealthTeaserEmail(u, c) },
      { key: 'teaser-safety', make: (u, c) => safetyTeaserEmail(u, c) },
      { key: 'teaser-passport', make: (u, c) => passportTeaserEmail(u, c) },
    ]
    const schedule = teasers.map((t, i) => ({ ...t, day: leadTeaserDay(i) }))
    const windowStart = new Date(Date.now() - leadTeaserWindowDays(teasers.length) * 86400000).toISOString()
    const teaserQuery = () => supabase
      .from('starter_leads')
      .select('email, created_at')
      .gte('created_at', windowStart)
      .lte('created_at', dayAgo)
      .limit(500)
    const { data: teaserLeads, error: teaserErr } = await teaserQuery().is('unsubscribed_at', null).eq('marketing_consent', true)
    const rows = (teaserLeads ?? []).filter(l => !!l.email)
    if (rows.length > 0) {
      const originals = rows.map(l => l.email as string)
      const [{ data: accounts }, { data: sentLog }] = await Promise.all([
        supabase.from('profiles').select('email').in('email', originals),
        supabase.from('lead_email_log').select('email, email_key').in('email', originals),
      ])
      // Same identity match as the nurture read above, for the same reason.
      const hasAccount = new Set((accounts ?? []).map(p => identityKey(p.email as string)).filter(Boolean))
      const leadSent = new Set((sentLog ?? []).map(l => `${(l.email as string).toLowerCase()}:${l.email_key}`))

      // Day 1 is the existing nurture above, so the teasers start a floor
      // later, on day 7, and come one a week (leadTeaserDay in floor.ts).
      // Each teaser carries a real one click stop keyed to the address it is
      // going to, so a parent who has since joined under a different address
      // can end the sequence themselves. The account check below only ever
      // catches the same address, and it always will.

      const deliverLead = async (email: string, key: string, content: EmailContent) => {
        const { error: logErr } = await supabase.from('lead_email_log').insert({ email, email_key: key })
        if (logErr) return // unique violation means another run got here first
        const sent = await sendEmail({ to: email, subject: content.subject, html: content.html, key })
        if (sent.ok) results.leadTeaser += 1
        else {
          // The shared floor lives here in practice. On 12 August five leads got
          // a nurture and a teaser 1.1 seconds apart, because this block and the
          // one above run in the same pass over overlapping windows and each
          // deduped perfectly against a ledger the other could not see. Now the
          // second one is turned away by the address itself and comes back in
          // six days, which is what a drip is supposed to feel like.
          if (sent.skipped) results.throttled += 1
          else results.errors += 1
          await supabase.from('lead_email_log').delete().eq('email', email).eq('email_key', key)
        }
      }

      for (const lead of rows) {
        const email = lead.email as string
        if (hasAccount.has(email.toLowerCase())) continue
        const age = daysSince(lead.created_at as string)
        // At most one teaser per lead per run, the earliest milestone they have
        // reached and not yet had, so a lead found late catches up one email a
        // day rather than a burst all at once.
        const due = schedule.find(s => age >= s.day && !leadSent.has(`${email.toLowerCase()}:${s.key}`))
        const unsub = leadUnsubscribeUrl(email)
        const cta = starterCtaUrl(email)
        if (due) {
          await deliverLead(email, due.key, due.make(unsub, cta))
        } else if (age >= leadTeaserDay(teasers.length) && !leadSent.has(`${email.toLowerCase()}:teaser-founder`)) {
          // The founder close, only while places remain.
          const remaining = await getFounderRemaining()
          if (remaining > 0) await deliverLead(email, 'teaser-founder', founderLeadEmail({ remaining, unsubscribe: unsub, cta }))
        }
      }
    }
  }

  // The weekly digest and the monthly balance review used to live here, as the
  // last two blocks of this handler, and that is exactly why neither reached
  // anybody. Everything above still works because it runs first; those two ran
  // last and the sixty second budget was gone by the time it got to them. The
  // digest degraded as the data grew (5 of 12 parents in week 29, then none at
  // all), and the monthly review never sent a single email in its life.
  //
  // They are their own routes now, /api/email/digest and /api/email/monthly,
  // each with its own budget and each self healing across the days of its
  // period. Adding a phase back here would recreate the fault.

  // `processed` is what the health board reads (lib/ops/heartbeat.ts,
  // processedFrom); none of this route's fifty odd counters matched its
  // known field names, so the platform's single busiest, most critical cron
  // ran every day with its actual output invisible to the board. Sent, not
  // attempted: errors and throttled holds are not work done.
  const sent = Object.entries(results).reduce(
    (total, [key, count]) => (key === 'errors' || key === 'throttled' ? total : total + count),
    0,
  )
  return NextResponse.json({ ok: true, ...results, processed: sent })
}

export const GET = withHeartbeat('/api/email/cron', handler)
