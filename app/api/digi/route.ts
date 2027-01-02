import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { pickChild } from '@/lib/children/select'
import { firstText, makeDashStripper } from '@/lib/digi/text'
import { hasFullAccess, inStarterTrial, isAllowlisted } from '@/lib/access'
import { useSchoolPass, SCHOOL_PASS_DIGI } from '@/lib/school-pass'
import { getTrialConfig } from '@/lib/config/trial'
import { digiModelsFor, digiEffortFor, fastModeFor, FAST_MODE_BETA, type DigiTask, type DigiEffort } from '@/lib/config/digi'
import { NextResponse, after } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { getStageFromAgeBand, STAGES, ageBandInList, type AgeBand, type ChallengeId } from '@/lib/content/stages'
import { getRecommendedScript } from '@/lib/pathway/recommend'
import type { StageId } from '@/lib/pathway/progress'
import { getExpertKnowledge, getFamilyMemory, getWhatWorked, getPathwayPosition } from '@/lib/digi/brain'
import { getAggregateWisdom, getProvenSolutions } from '@/lib/digi/wisdom'
import { getTriedAlready, getRatedForSituation } from '@/lib/digi/outcomes'
import { getRatingShifts } from '@/lib/digi/rating-loop'
import { getWorryStrand } from '@/lib/digi/approaches'
import { inferSituation } from '@/lib/digi/situation'
import { inferIssue } from '@/lib/content/device-issues-match'
import { inferFlashpoint } from '@/lib/content/family-flashpoints-match'
import { lexicalFlags, highestSeverity, hasCrisisLanguage, hasSafeguardingLanguage, CRISIS_OPENER, SAFEGUARDING_OPENER } from '@/lib/digi/safety'
import { classifyLane, laneShape, missCandidates } from '@/lib/digi/lane'
import { startTimer } from '@/lib/digi/timing'
import { loadLaneKeywords } from '@/lib/digi/keywords'
import { matchScripts, type MatchableScript } from '@/lib/digi/script-match'
import { matchLessons, lessonLinkBlock, type SchoolModuleRow, type ParentLessonRow } from '@/lib/digi/lesson-match'
import { listStarLessons } from '@/lib/quests/star-lesson-catalogue'
import { schoolModulesForStage } from '@/lib/lessons/school-path'
import { ownWorryKnowledge } from '@/lib/concerns/related'
import { DIGI_TOOLS, TOOL_RULES, CLIENT_TOOL_NAMES, runDigiTool } from '@/lib/digi/tools'
import { consumeStream, type TurnUsage } from '@/lib/digi/stream'
import { renderHorizons } from '@/lib/digi/horizons'
import type { AgeBand as HorizonBand } from '@/lib/content/stages'
import { STATIC_SYSTEM } from '@/lib/digi/system'
import { PRECEDENCE_RULES } from '@/lib/digi/precedence'
import { CLAIM_STAYS_A_CLAIM } from '@/lib/digi/memory-rules'
import { warnDigiRefused } from '@/lib/ops/digi-refused'
import { loadLearnedRules } from '@/lib/digi/learned-rules'
import { casebookFor } from '@/lib/digi/casebook'
import { schoolSubjectFor, learningContextFor, learningRules } from '@/lib/learning/digi-context'
import { asksAboutNextTerm, buildTermPreview, previewRules } from '@/lib/learning/term-preview'
import { getFamilyRegion } from '@/lib/learning/region'
import { yearGroupFor } from '@/lib/learning/term'
import { digitalCurriculumBlock } from '@/lib/digi/digital-curriculum'
import { openAnswerShape } from '@/lib/digi/open-answer'
import { deviceLabel } from '@/lib/quests/device-time'
import { recommendedDailyMinutes } from '@/lib/quests/screen-balance'
import { createAdminClient } from '@/lib/supabase/admin'
import { raiseConcern } from '@/lib/concerns/raise'
import { parseImage, parentSignalsSexualImage, userContentWithImage, IMAGE_GATE_REPLY, PHOTO_DEFAULT_MESSAGE, PHOTO_HISTORY_NOTE, PHOTO_UNCHECKED_HISTORY_NOTE, PHOTO_UNCHECKED_NOTE } from '@/lib/digi/image-input'
import { classifyImage, type GateOutcome } from '@/lib/digi/image-gate'
import { CHECK_SHAPE, followupForCheck } from '@/lib/digi/screenshot-check'
import { inferAppCheck, ageInText, appCheckBlock } from '@/lib/digi/app-check'
import { inferSetupAsk, setupBlock, setupHref, asBand } from '@/lib/setup-with-me/walk'
import { safetyFloorReply } from '@/lib/digi/safety-floor'
import { isIncidentKey, inferIncident, incidentOpener, incidentShape, incidentFollowups, type IncidentKey } from '@/lib/digi/incident'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY ?? 'build-placeholder',
  timeout: 45_000,
  maxRetries: 1,
})

// The ceiling on one streamed reply, thinking included. See the main call below.
const CHAT_MAX_TOKENS = 4000

const WARM_ERROR = 'DiGi took too long to think just then. Ask again, your message was not lost.'
const BUSY_ERROR = 'DiGi is helping a lot of parents right now. Give it a minute and ask again, your message was not lost.'

// One opened model call: the stream, plus the facts the latency row needs
// about who actually answered. A ladder that can fall back quietly is only
// honest if the row says where it landed (migration 295).
interface DigiCall {
  stream: AsyncIterable<Anthropic.RawMessageStreamEvent | Anthropic.Beta.BetaRawMessageStreamEvent>
  model: string
  effort: DigiEffort | null
  fast: boolean
}

// Is this the kind of error that means try the next model in the ladder
// rather than give up? An unknown or retired id comes back 404 or 400.
function isModelError(err: unknown): boolean {
  return err instanceof Anthropic.APIError && (err.status === 404 || err.status === 400)
}

// The model is chosen in here from the task, so a caller cannot put the deep
// model on a mechanical job by passing it. That is exactly what the memory
// extraction below was doing until 13 September 2026: it asked for the fast
// tier and callDigi overwrote it with the deep one.
type DigiParams = Omit<Anthropic.MessageCreateParamsNonStreaming, 'model' | 'stream'>

function withEffort<T extends object>(params: T, effort: DigiEffort | null): T {
  return effort ? { ...params, output_config: { effort } } : params
}

async function callDigi(task: DigiTask, params: DigiParams): Promise<Anthropic.Message> {
  let lastError: unknown
  for (const model of digiModelsFor(task)) {
    try {
      return await anthropic.messages.create(withEffort({ ...params, model }, digiEffortFor(task, model)))
    } catch (err) {
      if (!isModelError(err)) throw err
      lastError = err
    }
  }
  throw lastError
}

// Streaming variant with the same ladder, always the chat tier: every stream
// in this file has a parent watching it arrive. The await resolves once
// response headers arrive, so 404/400 model errors throw here and the next
// model is tried before any text has been sent to the client.
async function callDigiStream(params: DigiParams): Promise<DigiCall> {
  let lastError: unknown
  for (const model of digiModelsFor('chat')) {
    const effort = digiEffortFor('chat', model)
    const request = withEffort({ ...params, model, stream: true as const }, effort)
    try {
      if (fastModeFor(model)) {
        try {
          const stream = await anthropic.beta.messages.create({ ...request, speed: 'fast', betas: [FAST_MODE_BETA] })
          return { stream, model, effort, fast: true }
        } catch (err) {
          // Fast mode has its own rate limit, separate from the model's. Being
          // turned away there means answer at standard speed on the same
          // model, not move down the ladder.
          if (!(err instanceof Anthropic.APIError && err.status === 429)) throw err
        }
      }
      const stream = await anthropic.messages.create(request)
      return { stream, model, effort, fast: false }
    } catch (err) {
      if (!isModelError(err)) throw err
      lastError = err
    }
  }
  throw lastError
}

// Raised from 60 when the tool loop landed. A message where DiGi searches costs
// an extra model round trip, and the 45 second client timeout means two rounds
// could in principle outlast the old ceiling. The common case, where no tool is
// called, is unchanged and nowhere near either number.
export const maxDuration = 90
export const dynamic = 'force-dynamic'

// The DiGi cap used to be `const FREE_DAILY_LIMIT = 3` right here. It is
// platform_config.trial_digi_daily_limit now (migration 201), because the
// homepage sells "DiGi, with a daily limit" and how big that limit is is a
// pricing decision, not a line of code. lib/config/trial.ts carries the same
// number as a fallback, so an unreachable database costs nobody their answer.

// HOW TO WEIGH WHAT FOLLOWS lives in lib/digi/precedence.ts, so the evals send
// the same rules the live chat does. The reasoning for the order is there too.


// ── WHAT IS CACHED, AND WHAT IS NOT ─────────────────────────────────────────
//
// Until 13 September 2026 the weighing rules above and the tool rules were
// appended to the per request family context, OUTSIDE the block Anthropic
// caches, so about 1,100 tokens of text that never changes were paid for on
// every single message. They now ride in the cached block with the standing
// instructions, and the family context carries a one line pointer back to
// them, so the model still meets the rules before the sections they govern.
const CACHED_SYSTEM = STATIC_SYSTEM + PRECEDENCE_RULES + '\n' + TOOL_RULES
const PRECEDENCE = `

Weigh everything below by HOW TO WEIGH WHAT FOLLOWS in your standing instructions: safety first, then this family's own agreement, then the research, then this family's fit, and say so when they conflict.
`


// The image gate's answer: the same fixed words every time, sent as the reply
// itself so the chat shows it like any other. Nothing is written anywhere.
function gateResponse(): Response {
  return new Response(IMAGE_GATE_REPLY, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Digi-Image-Gate': 'stop' },
  })
}

// The safety floor's answer (lib/digi/safety-floor.ts): fixed words sent as the
// reply itself, like the image gate's, when a limit would otherwise have
// refused a parent on a bad night. No model, no count, nothing written.
function floorResponse(text: string): Response {
  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Digi-Safety-Floor': '1' },
  })
}

export async function POST(request: Request) {
  // Measuring only. Nothing below is reordered or gated on a duration, and the
  // timer does no I/O. See lib/digi/timing.ts for why time to first token is
  // the number and total request duration is not.
  const timer = startTimer()

  const supabase = await createClient()
  const user = await sessionUser(supabase)

  if (!user) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }

  const input = await request.json()
  const { device_key, child_id: childParam } = input
  // A photo can ride with the message (lib/digi/image-input.ts). Parsed first,
  // because a parent who attached one must never get an answer that quietly
  // ignored it.
  const imageParse = parseImage(input?.image)
  if (!imageParse.ok) {
    return NextResponse.json({ error: imageParse.error }, { status: 400 })
  }
  let image = imageParse.image
  const typed = typeof input?.message === 'string' ? input.message : ''
  const message: string = image && !typed.trim() ? PHOTO_DEFAULT_MESSAGE : typed
  // THE IMAGE GATE, STEP ONE: the parent's own words. If they say the photo is
  // a nude or sexual image, it goes to no model at all, not even the gate's
  // classifier. Before the access checks on purpose: these words are owed to
  // anyone signed in, whatever their plan, and they cost nothing.
  if (image && parentSignalsSexualImage(message)) {
    return gateResponse()
  }
  // STEP TWO starts now and is awaited just before the answering model is
  // called, so the check rides alongside the context gathering instead of
  // adding its time to the parent's wait.
  const gate: Promise<GateOutcome> = image ? classifyImage(image) : Promise.resolve('clear')
  // "Something happened" (lib/digi/incident.ts). Tapped, or typed in words
  // that make it plain. Typed only counts when the safeguarding check fires
  // too, so a general question about photos is never met with a crisis.
  const incident: IncidentKey | null = isIncidentKey(input?.incident)
    ? input.incident
    : hasSafeguardingLanguage(message) ? inferIncident(message) : null
  // "My child wants Roblox" (lib/digi/app-check.ts): an app in our guide,
  // asked about as a decision. Never on a bad night or a screenshot.
  const appCheck = !incident && !image ? inferAppCheck(message) : null
  // "Help me set up the Switch" (lib/setup-with-me): a walk we have checked at
  // the maker's own help pages. DiGi gets only those paths and ends on the walk.
  const setupAsk = !incident && !image && !appCheck ? inferSetupAsk(message) : null
  // One embedding of the message, shared. The family memory search and the
  // expert knowledge search each embedded the same message over HTTP, in
  // series with everything else they did. Now it is started here, once, and
  // both searches wait on the same promise. A missing key or a failed call
  // resolves to null and both fall back to keywords, as before.
  const queryVector: Promise<number[] | null> = typeof message === 'string' && message.trim()
    ? import('@/lib/digi/embeddings').then(m => m.embedText(message, 'query')).catch(() => null)
    : Promise.resolve(null)
  if (!message?.trim()) {
    return NextResponse.json({ error: 'Message is required' }, { status: 400 })
  }
  timer.mark('auth')

  // Gather all independent context in one parallel round trip: profile,
  // conversation (rate limit + history), child, tracker history, reflection
  // feedback, script feedback, AI lessons, device guide, live concerns,
  // family memory.
  const [
    profileResult,
    convResult,
    childResult,
    trackerResult,
    feedbackResult,
    scriptFeedbackResult,
    aiLessonsResult,
    deviceGuideResult,
    concernsResult,
    familyMemory,
    whatWorked,
    agreementResult,
    weekSessionsResult,
    sundayCheckinResult,
    ratingShifts,
    // The routing vocabulary, in here rather than next to classifyLane on
    // purpose. This round is already thirteen queries wide, so the read hides
    // behind the slowest of them and the database backed list costs nothing on
    // the clock. Adding it later, where it would be serial, would have made the
    // very phase this is meant to speed up slower.
    laneKeywords,
  ] = await Promise.all([
    supabase
      .from('profiles')
      .select('subscription_status, trial_ends_at, open_access_until, created_at, onboarding_answers')
      .eq('id', user.id)
      .single(),
    // Every thread this family has, one per child since migration 235. Which
    // one feeds the prompt is decided after the child is resolved below; all
    // of them together are what the daily cap counts.
    supabase
      .from('digi_conversations')
      .select('id, child_id, messages, messages_today, last_message_date')
      .eq('user_id', user.id),
    // Every child, not only the primary one.
    //
    // This asked for is_primary and nothing else, so DiGi genuinely did not
    // know a family's other children existed. In a house with more than one it
    // would answer about the primary whatever the parent meant, and the name
    // rule below then instructed it to use that name and no other, so a parent
    // typing about Ada was told about Alma and DiGi was forbidden from
    // correcting itself. The guard written to stop invented names was enforcing
    // the wrong real one.
    supabase
      .from('children')
      // date_of_birth rides along for the school year. Without it the next term
      // preview below read undefined for every family and never once fired.
      .select('id, name, age_band, stage_id, streak_weeks, actions_this_week, device_trust, is_primary, date_of_birth')
      .eq('parent_id', user.id)
      .order('is_primary', { ascending: false }),
    supabase
      .from('wellbeing_checks')
      // child_id rides along so the rows can be scoped to the selected child
      // once pickChild has run below. Unscoped, .limit(6) blended two
      // children's weeks into one average and one trend. Wider limit so the
      // filter still has six of THIS child's weeks to keep.
      .select('child_id, week_start, mood_score, sleep_score, social_score, screen_mood_score, open_communication, concern_level, notes')
      .eq('parent_id', user.id)
      .order('week_start', { ascending: false })
      .limit(24),
    // Answered rows feed the prompt; today's row, answered or not, tells the
    // model whether the day's reflective question has already been asked.
    supabase
      .from('digi_feedback')
      .select('feedback_date, question, parent_response, digi_insight')
      .eq('user_id', user.id)
      .order('feedback_date', { ascending: false })
      .limit(11),
    supabase
      .from('script_completions')
      .select('script_sort_order, worked, completed_at')
      .eq('user_id', user.id)
      .not('worked', 'is', null)
      .order('completed_at', { ascending: false })
      .limit(10),
    supabase
      .from('ai_lessons')
      .select('title, key_message, the_idea')
      .eq('audience', 'parent')
      .order('sort_order', { ascending: true }),
    device_key && typeof device_key === 'string'
      ? supabase
          .from('device_guides')
          .select('name, subtitle, why, steps, note')
          .eq('device_key', device_key)
          .maybeSingle()
      : Promise.resolve({ data: null }),
    supabase
      .from('concerns')
      // child_id rides along for the same post pickChild scoping: every
      // child is seeded the same four baseline worries, so unscoped rows
      // gave DiGi two identical "Bedtime screens" lines with no way to tell
      // whose was whose. Wider limit so six of THIS child's survive.
      .select('id, child_id, slug, label, status, times_flagged')
      .eq('user_id', user.id)
      .in('status', ['open', 'improving'])
      .order('last_flagged_at', { ascending: false })
      .limit(24),
    getFamilyMemory(supabase, user.id, message, 12, queryVector),
    getWhatWorked(supabase, user.id),
    supabase
      .from('family_agreements')
      // The actual terms, not only whether one exists. DiGi used to know a
      // family had an agreement and nothing about what was in it, which meant
      // it could cheerfully advise something the family had already written
      // down the opposite of. Undermining a parent's own signed rule is the
      // single worst thing this product can do, so DiGi reads the deal.
      .select('signed_by_parent, signed_by_child, agreed_date, review_date, family_values, bedroom_rule_time, bedroom_rule_location, social_media_terms, when_things_go_wrong, extra_agreements')
      .eq('user_id', user.id)
      .maybeSingle(),
    supabase
      .from('device_sessions')
      .select('device, minutes, child_id')
      .eq('user_id', user.id)
      .gte('started_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()),
    // The Sunday check in and its agreed plan. This existed for months and
    // DiGi never read it, so it could not say "last Sunday you agreed X, how
    // is it going", which is the single most listening thing it could say.
    supabase
      .from('wellbeing_checkins')
      .select('week_start, parent_mood, focus, plan, plan_agreed')
      .eq('user_id', user.id)
      .order('week_start', { ascending: false })
      .limit(2),
    // What moved the family's own weekly rating, and what they did that week.
    // Written by the checkin-learning cron, migration 190.
    getRatingShifts(supabase, user.id),
    loadLaneKeywords(supabase),
  ])
  timer.mark('gather1')

  const profile = profileResult.data
  type ConvRow = {
    id: string; child_id: string | null
    messages: Array<{ role: string; content: string; timestamp?: string }> | null
    messages_today: number | null; last_message_date: string | null
  }
  const convRows = (convResult.data ?? []) as ConvRow[]
  // The whole family, and the one to assume when the parent has not said.
  type DigiChild = {
    id: string; name: string | null; age_band: string | null; stage_id: string | null
    streak_weeks: number | null; actions_this_week: number | null
    device_trust: string | null; is_primary: boolean | null; date_of_birth: string | null
  }
  const children = (childResult.data ?? []) as DigiChild[]
  // ── WHICH CHILD DiGi IS TALKING ABOUT, AND FILING AGAINST ────────────────
  //
  // This was children.find(c => c.is_primary) ?? children[0], the primary child
  // regardless of who the parent had open. DiGi reads every child, so it could
  // TALK about the right one, but six writes below take this single value:
  // digi_memory, the concern raised from a chat, digi_questions, digi_feedback,
  // the insight row and the safety flag. So a parent standing on Alma's page,
  // asking about Alma, had every one of those filed against Teo.
  //
  // That is the quietest fault of the lot, because nothing looks wrong at the
  // time. The answer on screen is right. It is the RECORD that is wrong, and
  // the record is what DiGi reads back tomorrow, so it compounds: Teo's
  // concerns fill up with Alma's worries and the tailoring drifts for both.
  //
  // pickChild validates by construction. `children` is already scoped to this
  // parent, so an id that is not theirs simply does not match and the primary
  // child answers, exactly as before. No extra read, no way to file against
  // somebody else's child.
  const child = pickChild(children, typeof childParam === 'string' ? childParam : null)

  // The family online safety plan (feature E) lists the apps checked for this
  // child, so an app check leaves one row: the app and the day, nothing from the
  // chat (migration 415). Fire and forget: before 415 the write simply fails.
  if (appCheck) {
    void supabase.from('child_app_checks').upsert(
      { user_id: user.id, child_id: (child?.id as string | undefined) ?? null, app_slug: appCheck.slug, checked_at: new Date().toISOString() },
      { onConflict: 'user_id,child_id,app_slug' },
    ).then(() => {}, () => {})
  }

  // THIS child's thread, so the history in DiGi's head belongs to the child
  // the parent has open. One blended family thread meant a question about one
  // child was answered with the other's recent conversation as context, which
  // is exactly the drift the per child filing was built to stop. A child with
  // no thread yet simply starts one.
  const convData = convRows.find(r => (r.child_id ?? null) === (child?.id ?? null)) ?? null

  const isPaid = hasFullAccess(profile, user.email)

  // ── WHO THE DAILY LIMIT ACTUALLY APPLIES TO ─────────────────────────────
  //
  // Justin, 14 August 2026: "The trial itself is identical: 4 days inside the
  // platform with DiGi on a daily limit and a starter set of scripts." Both
  // paths. The homepage sells the same thing on the trial card.
  //
  // SO IT IS THE TRIAL THAT IS CAPPED, NOT THE MISSING CARD. That is the
  // change, and it is the third answer this line has had. It first asked
  // hasFullAccess, which is true for the whole trial, so nobody was ever
  // capped. Then it asked hasPaidPlan, which capped the no card path only, so
  // the founder bought their way out of a limit that is meant to be part of
  // what a trial IS. Now it asks whether the four days are running, which is
  // the same question the scripts policy asks and the same one the front page
  // answers.
  //
  // The clock closes on the first charge (see the Stripe webhook), so a
  // founder is uncapped the moment their money moves rather than a day later.
  //
  // The allowlist is asked separately and by name, because it is a grant of
  // access rather than a record of payment and the founder must never be
  // capped on his own product.
  //
  // A SEPARATE VARIABLE, not a redefinition of isPaid, on purpose: isPaid
  // also drives preferFree in the recommendation below, which changes the
  // RECOMMENDED NEXT STEP block DiGi is thinking with. Changing the rate
  // limit is not a reason to quietly change what DiGi says.
  const limitApplies = inStarterTrial(profile) && !isAllowlisted(user.email)

  const today = new Date().toISOString().split('T')[0]
  // The cap counts the FAMILY, not the thread. Splitting conversations per
  // child (migration 235) must not hand a two child family double the free
  // allowance, so today's messages are summed across every thread; the per
  // row count below is only what the selected thread writes back.
  const rowCountToday = convData && convData.last_message_date === today ? (convData.messages_today ?? 0) : 0
  const currentCount = convRows.reduce(
    (n, r) => n + (r.last_message_date === today ? (r.messages_today ?? 0) : 0), 0)

  // THE SCHOOL PASS AND THE LAPSED (27 November 2026). Past the free days with
  // no membership, a family whose school pays gets ten DiGi messages in total
  // (lib/school-pass.ts), each claimed here before any streaming starts. Anyone
  // else past their free days is told plainly. This route sits outside the
  // dashboard gate, so until now a lapsed account could still reach DiGi by
  // calling it directly; the page was locked and the door behind it was not.
  // THE SAFETY FLOOR (15 December 2026). Worked out once, before the three
  // limits below, and sent in place of each refusal: a parent who is out of
  // chats still gets the crisis line, the ten minutes of a bad night or the
  // CEOP line, because those are fixed words and no model is called for them.
  // Null for an ordinary question, which the limits answer as before. A photo
  // never takes this path: the image gate above has its own fixed words.
  const floor = image ? null : safetyFloorReply({
    crisis: hasCrisisLanguage(message), crisisOpener: CRISIS_OPENER,
    safeguarding: hasSafeguardingLanguage(message), safeguardingOpener: SAFEGUARDING_OPENER,
    incident,
  })

  if (!isPaid && !limitApplies && !isAllowlisted(user.email)) {
    const allowed = await useSchoolPass(supabase, 'digi', crypto.randomUUID(), true)
    if (!allowed) {
      if (floor) return floorResponse(floor)
      return NextResponse.json(
        { error: 'Membership needed', schoolPassLimit: SCHOOL_PASS_DIGI },
        { status: 402 },
      )
    }
  }

  // Checked before any streaming starts, so a parent at their limit gets a
  // clean answer rather than a half written one.
  if (limitApplies) {
    const { digiDailyLimit } = await getTrialConfig()
    if (currentCount >= digiDailyLimit) {
      if (floor) return floorResponse(floor)
      return NextResponse.json(
        { error: 'Daily limit reached', messagesUsedToday: currentCount, limit: digiDailyLimit },
        { status: 429 },
      )
    }
  }

  // THE MEMBER FAIR USE CEILING (migration 426, Justin 1 December 2026). A
  // paying member had no cap at all, so one account or a script with a stolen
  // login could send thousands of paid model calls. Fifty a day by default,
  // far above a real parent's day, counted across the family like the trial
  // cap. Never shown until it is reached, and the allowlist is never capped.
  // `fairUse` tells the chat to say "back tomorrow", not "go unlimited".
  if (isPaid && !limitApplies && !isAllowlisted(user.email)) {
    const { memberDigiDailyLimit } = await getTrialConfig()
    if (currentCount >= memberDigiDailyLimit) {
      if (floor) return floorResponse(floor)
      return NextResponse.json(
        { error: 'Daily limit reached', fairUse: true, messagesUsedToday: currentCount, limit: memberDigiDailyLimit },
        { status: 429 },
      )
    }
  }

  const stage = child?.age_band
    ? getStageFromAgeBand(child.age_band as AgeBand)
    : STAGES[2]

  const aiKnowledge = (aiLessonsResult.data ?? [])
    .map(l => `- ${l.title}: ${l.key_message} (${l.the_idea})`)
    .join('\n')

  const scriptFeedback = scriptFeedbackResult.data ?? []
  const parentChallenge = (profile?.onboarding_answers as Record<string, string> | null)?.challenge as ChallengeId | undefined

  // Which shape this message needs, before the research queries run so a
  // question that has nothing to do with the child does not go and fetch six
  // findings about eleven year olds to ignore. Nearly always free: the keyword
  // pass answers it with no model call, and every failure lands on 'parenting',
  // which is the shape that loses least by being wrong.
  const hasHistoryNow = (convData?.messages ?? []).length > 0
  const lanePromise = classifyLane(message, hasHistoryNow, laneKeywords)

  // Round two starts NOW, before the lane is known, and runs alongside it.
  //
  // It used to wait for the lane, so that a general question did not go and
  // fetch six findings about eleven year olds to ignore. Sixty days of
  // digi_latency, 13 September 2026: zero general lane messages, and the lane
  // call cost 319ms on average because the keyword list missed 15 times in 35
  // and paid a model round trip each time. So the waiting protected a case
  // that never happens and slowed every case that does. The research is
  // fetched regardless and simply not used on a general message.
  //
  // The counted cross family evidence needs a situation shape to look up, so
  // one is guessed from the message's own words, no model call. A miss costs
  // nothing: no topic, no query, and the block tells DiGi to ignore a bad fit.
  const situation = inferSituation(String(message))
  // The issue this family is in, from the bank of the top device problems by
  // age (lib/content/device-issues.ts). Justin, 13 September 2026: DiGi must
  // answer each device issue with a solution that exists. Keywords, no model
  // call; the band ranks the tie.
  const issue = inferIssue(String(message), (child?.age_band as AgeBand | null) ?? null)
  // When it is not a device problem, it may be one of the everyday rows
  // (lib/content/family-flashpoints.ts, Justin 9 November 2026): the room,
  // the school run, the Sunday homework panic. Asked second, so a message about
  // the console at bedtime stays a device issue.
  const flashpoint = issue ? null : inferFlashpoint(String(message), (child?.age_band as AgeBand | null) ?? null)
  // The live concerns for this child, needed by the score read below and by
  // the concerns block further down. Computed once, here, so the read can sit
  // in the wave.
  const liveConcerns = (concernsResult.data ?? [])
    .filter(c => ((c as { child_id?: string | null }).child_id ?? null) === (child?.id ?? null)
      || (c as { child_id?: string | null }).child_id == null)
    .slice(0, 6)
  // Round two. The last three entries (every script, every active moment, the
  // concern scores) used to run one after another AFTER this wave resolved,
  // three more round trips on the path to the first token. None of them needs
  // anything the wave produces, so they ride in it.
  const round2 = Promise.all([
    getExpertKnowledge(supabase, child?.age_band ?? null, message, 6, queryVector),
    getAggregateWisdom(supabase, child?.age_band ?? null, message),
    getProvenSolutions(supabase, child?.age_band ?? null, message),
    // Built with migration 147 and never called until now: what parents in the
    // same situation shape actually told us worked, counted, three verdicts
    // minimum before anything is offered as working elsewhere.
    getRatedForSituation(supabase, child?.age_band ?? null, situation.topic, situation.time_band),
    // What this family has already tried and what they told us happened.
    // Suggesting again the exact thing somebody told you failed is worse than
    // having no memory at all, because the first is not listening. Dropped
    // with the research on a general message, as it always was.
    getTriedAlready(supabase, user.id),
    // The strand: per worry, what has been tried, what the rating did after,
    // and the next approach in the bank that this family has not had yet.
    // Best effort, like every other block here.
    getWorryStrand(supabase, user.id, liveConcerns.map(c => ({ id: c.id as string, label: c.label as string, slug: (c as { slug?: string | null }).slug ?? null })), (child?.age_band as string | null) ?? null)
      .catch(() => ({ block: '', next: new Map<string, { approach: string | null; band: number | null }>() })),
    child?.stage_id
      ? getRecommendedScript(supabase, user.id, child.stage_id as StageId, parentChallenge ?? null, { preferFree: !isPaid, childId: child.id ?? null })
      : Promise.resolve(null),
    scriptFeedback.length > 0
      ? supabase
          .from('scripts')
          .select('sort_order, title')
          .in('sort_order', scriptFeedback.map(f => f.script_sort_order))
      : Promise.resolve({ data: null }),
    child?.stage_id
      ? getPathwayPosition(supabase, user.id, { id: stage.id, name: stage.name, ages: stage.ages, stageId: child.stage_id as StageId }, (child?.streak_weeks as number | null) ?? 0, child?.id ?? null, { ageBand: (child?.age_band as string | null) ?? null, name: (child?.name as string | null) ?? null })
      : Promise.resolve(''),
    // The real rows for the issue's proof scripts, so the links DiGi offers
    // are titles that exist at numbers that exist.
    issue || flashpoint
      ? supabase.from('scripts').select('sort_order, title').in('title', issue ? issue.proof.scripts : flashpoint!.proof.scripts)
      : Promise.resolve({ data: null }),
    supabase.from('scripts').select('sort_order, title, situation, category, stage_id'),
    supabase
      .from('daily_moments')
      .select('id, title, category, science_brief, age_bands')
      .eq('active', true),
    liveConcerns.length > 0
      ? supabase
          .from('concern_events')
          .select('concern_id, score, created_at')
          .in('concern_id', liveConcerns.map(c => c.id))
          .not('score', 'is', null)
          .order('created_at', { ascending: false })
          .limit(60)
      : Promise.resolve({ data: null }),
  ])

  const lane = await lanePromise
  timer.mark('lane')
  const wantsResearch = lane !== 'general'

  // A slow lane phase means the keyword pass could not answer and we paid a
  // model call to find out. Those are the messages whose words are worth
  // knowing, so the list can learn and the next parent does not pay it.
  //
  // The threshold, not a flag: a fall through is the only thing that takes real
  // time here, so the clock is a more honest signal than re-deriving what
  // fastLane decided. Words only, and missCandidates strips names, stopwords
  // and anything short before they reach the table.
  const laneMissed = (timer.read().lane ?? 0) > 200
  const missWords = laneMissed
    ? missCandidates(message, new Set(laneKeywords))
    : []

  // gather2_ms is now the time round two took BEYOND the lane call.
  const [expertKnowledgeRaw, aggregateWisdomRaw, provenSolutionsRaw, ratedForSituationRaw, triedAlreadyRaw, worryStrand, recommended, matchingScriptsResult, pathwayPosition, issueScriptsResult, allScriptsResult, allMomentsResult, scoreRowsResult] = await round2

  // ── THE ISSUE, WITH ITS PATHWAY AND ITS REAL SCRIPTS ──────────────────────
  //
  // Not gated on the lane: a parent describing the meltdown at switch off is
  // in this issue whether the classifier called it research or not, and the
  // block is short. Never allow or deny holds here as everywhere: the
  // pathway is offered, never a rule, never a confiscation.
  let issueKnowledge = ''
  if (issue) {
    const rows = (issueScriptsResult?.data ?? []) as { sort_order: number; title: string }[]
    const links = rows.map(r => `[${r.title}](/dashboard/scripts/${r.sort_order})`).join(', ')
    issueKnowledge = `\n\nTHE ISSUE THIS FAMILY IS IN, from the bank of the top device problems parents raise at this age: "${issue.name}". What is going on: ${issue.mechanism} The pathway: ${issue.response} What makes it smaller a stage earlier: ${issue.prevent} Evidence: ${issue.source.name}. Answer with this pathway in your own words, as a next step and the words to say, never as a rule and never as taking the device away. ${links ? `Offer one of these real scripts for it, linked exactly as written: ${links}.` : ''}`
  }
  // ── OR AN EVERYDAY ROW, WITH ITS PLAN, THE PARENT'S LINE AND ITS SCRIPTS ──
  //
  // The same shape as the issue block. The parent's own line comes first
  // because the parent asking is often the one already at the end of their
  // tether, and the plan is never a punishment or a confiscation.
  if (!issue && flashpoint) {
    const rows = (issueScriptsResult?.data ?? []) as { sort_order: number; title: string }[]
    const links = rows.map(r => `[${r.title}](/dashboard/scripts/${r.sort_order})`).join(', ')
    const childQ = child?.id ? `?child=${child.id}` : ''
    issueKnowledge = `\n\nTHE EVERYDAY ROW THIS FAMILY IS IN, from the bank of thirty rows most families have: "${flashpoint.name}" (it tends to happen: ${flashpoint.when}). What is going on: ${flashpoint.mechanism} A line for the parent to steady themselves first: ${flashpoint.parentFirst} The plan: ${flashpoint.plan} The child's part: ${flashpoint.childSide} What makes it smaller a stage earlier: ${flashpoint.prevent} Evidence: ${flashpoint.source.name}. Answer with this in your own words: start with the parent, then one next step and the words to say, never a rule, never a punishment. Say plainly that this happens in most houses. ${links ? `Offer one of these real scripts for it, linked exactly as written: ${links}.` : ''} If it keeps happening, offer the plan page, where one tap sends a heads up before it: [the plan for this](/dashboard/flashpoints${childQ}#${flashpoint.key}).`
  }
  const expertKnowledge = wantsResearch ? expertKnowledgeRaw : ''
  const aggregateWisdom = wantsResearch ? aggregateWisdomRaw : ''
  const provenSolutions = wantsResearch ? provenSolutionsRaw : ''
  const ratedForSituation = wantsResearch ? ratedForSituationRaw : ''
  const triedAlready = wantsResearch ? triedAlreadyRaw : ''
  timer.mark('gather2')

  let nextStepKnowledge = ''
  if (recommended) {
    // The reason is passed through rather than summarised, so DiGi can say why
    // it is offering this one. "Because the console keeps coming up" is a
    // different sentence from "here is the next script", and only one of them
    // sounds like something that has been listening.
    const why = recommended.reason
      ? `We are offering it because: ${recommended.reason}.`
      : recommended.matchesChallenge
        ? 'This directly matches the main concern they told us about at signup.'
        : ''
    nextStepKnowledge = `\n\nRECOMMENDED NEXT STEP ON THE PATHWAY: The next script this parent has not yet used is "${recommended.title}" (${recommended.situation}). ${why} If the conversation naturally allows it, or if they ask what to do next, mention this specific script by name as the next concrete step, do not just give generic advice when a specific next step already exists.`
  }

  // The agreed Sunday plan, so DiGi can coach inside the week the family has
  // already chosen rather than beside it, and can ask how it is actually going.
  let sundayPlanKnowledge = ''
  {
    type SundayRow = { week_start: string; parent_mood: number | null; focus: string | null; plan: { title?: string }[] | null; plan_agreed: boolean | null }
    const sundayRows = (sundayCheckinResult.data ?? []) as SundayRow[]
    const agreed = sundayRows.find(r => r.plan_agreed && Array.isArray(r.plan) && r.plan.length > 0)
    if (agreed) {
      const steps = (agreed.plan ?? []).map(p => p.title).filter(Boolean).join('; ')
      const mood = typeof agreed.parent_mood === 'number' ? ` The parent rated their own week ${agreed.parent_mood} out of 5.` : ''
      const focus = agreed.focus ? ` They want the week to feel like: ${agreed.focus}.` : ''
      sundayPlanKnowledge = `\n\nTHE PLAN THIS FAMILY AGREED AT THEIR SUNDAY CHECK IN (week of ${agreed.week_start}):\n${steps}.${focus}${mood}\nCoach inside this plan, never against it. When the conversation touches what the plan covers, refer to it as the thing they chose, ask warmly how it is going, and build on it rather than starting fresh. If it is clearly not working, say so plainly and offer a different angle.`
    }
  }

  let scriptFeedbackKnowledge = ''
  if (scriptFeedback.length > 0) {
    const matchingScripts = matchingScriptsResult.data
    const titleFor = (sortOrder: number) => matchingScripts?.find(s => s.sort_order === sortOrder)?.title ?? `script ${sortOrder}`
    scriptFeedbackKnowledge = `\n\nSCRIPTS THIS PARENT HAS TRIED, AND WHETHER THEY WORKED (use this, do not suggest a script that already failed without acknowledging it first, and lean on ones that worked):\n` +
      scriptFeedback.map(f => `- "${titleFor(f.script_sort_order)}": ${f.worked === 'yes' ? 'worked well' : f.worked === 'somewhat' ? 'partly worked' : 'did not work'}`).join('\n')
  }

  // Scripts we already have that may fit what the parent just said, so DiGi can
  // point them at the exact one rather than only talking in general. DiGi still
  // decides whether one genuinely fits; this only chooses what it gets to see.
  //
  // The picking moved to lib/digi/script-match on 10 August 2026. It used to
  // count how MANY of the parent's words appeared and need two, which meant a
  // parent who named one platform ("she wants tiktok") was handed nothing at
  // all, so the newest and most specific scripts were the least reachable.
  let scriptLinkKnowledge = ''
  // ── AND THE WORRIES THEY WROTE THEMSELVES ─────────────────────────────────
  //
  // Justin, 9 September 2026: "DiGi brain and system searches for relating
  // scripts, moments and advice on this entered... DiGi is clever enough to
  // look up advice based on our agent and relate it to anything we have."
  //
  // The matcher below has searched the library from a parent's message since
  // 10 August, but only ever from a message typed INTO the chat. A worry typed
  // at the quiz became a ledger label and was never put through the same
  // search, so the one worry with no pathway behind it was also the one DiGi
  // had done no reading for. This gives it the reading, and tells it to be
  // straight when the library has nothing close.
  let ownWorryKnowledgeBlock = ''
  try {
    const allScripts = allScriptsResult.data
    ownWorryKnowledgeBlock = ownWorryKnowledge(
      (concernsResult.data ?? []) as { slug: string; label: string; status?: string | null }[],
      (allScripts ?? []) as MatchableScript[],
    )
    const matched = matchScripts((allScripts ?? []) as MatchableScript[], String(message), 3, { stageId: (child?.stage_id as string | null) ?? null })
    if (matched.length > 0) {
      scriptLinkKnowledge = `\n\nSCRIPTS WE ALREADY HAVE THAT MAY FIT WHAT THE PARENT JUST SAID. If one genuinely fits their situation, name it warmly in your reply and link it so they can open it, exactly in this markdown form [Script title](/dashboard/scripts/SORT_ORDER). Only ever link one of these real scripts, never invent a title or a link, and only when it truly fits:\n` +
        matched.map(s => `- [${s.title}](/dashboard/scripts/${s.sort_order}) — ${s.situation}`).join('\n')
    }
  } catch { /* scripts are a bonus, never block the reply */ }

  // Moment cards that may fit what the parent just said, so when a chat leads
  // to a real everyday moment DiGi can say that is a moment and link straight to
  // the card. A light keyword match over the library, filtered to the child's
  // age, and DiGi decides if one genuinely fits.
  let momentLinkKnowledge = ''
  try {
    const allMoments = allMomentsResult.data
    const stop = new Set(['this', 'that', 'with', 'have', 'they', 'them', 'their', 'when', 'what', 'about', 'from', 'want', 'wants', 'will', 'wont', 'does', 'been', 'kids', 'child'])
    const words = [...new Set(String(message).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !stop.has(w)))]
    const scored = (allMoments ?? [])
      .filter(mo => ageBandInList(child?.age_band ?? null, (mo.age_bands as string[] | null) ?? []))
      .map(mo => {
        const hay = `${mo.title} ${mo.category} ${mo.science_brief}`.toLowerCase()
        let score = 0
        for (const w of words) if (hay.includes(w)) score += 1
        return { mo, score }
      }).filter(x => x.score >= 2).sort((a, b) => b.score - a.score).slice(0, 3)
    if (scored.length > 0) {
      // THE LINK GOES INTO THE APP, NOT THE SHOP WINDOW (21 September 2026).
      //
      // This used to hand DiGi /m/ID, which is the PUBLIC share page: the one
      // a stranger opens from a WhatsApp forward, ending in "Get your free
      // starter pack" and "Already a member? Log in". Justin tapped a moment
      // link out of a good answer, signed in and mid trial, and landed in the
      // funnel: "this is already a sign up so although great to link to
      // relevant card we don't need to offer starter pack just log as moment
      // would of also been good."
      //
      // Every reader of this context is signed in by definition, so the card
      // belongs at its place in the app, where I tried this, Make it a quest
      // and Ask DiGi all live. The share page keeps its job for the stranger.
      momentLinkKnowledge = `\n\nMOMENT CARDS WE ALREADY HAVE THAT MAY FIT WHAT THE PARENT JUST SAID. If the conversation has landed on one of these everyday moments, tell them warmly that this is a known moment and link the card so they can open it, exactly in this markdown form [Moment title](/dashboard/moments?card=MOMENT_ID). Only ever link one of these real moments, never invent a title or a link, only when it truly fits, and never link both a script and a moment in the same reply, choose the one that fits best:\n` +
        scored.map(x => `- [${x.mo.title}](/dashboard/moments?card=${x.mo.id}) — ${x.mo.category}`).join('\n')
    }
  } catch { /* moments are a bonus, never block the reply */ }

  // Lessons that may fit what the parent just asked (29 September 2026). Justin:
  // "make sure DiGi is aware of lesson themes, so if a relevant question gets
  // asked we have a way of advising the correct lesson." The child's school
  // lessons for their stage and the family library for the same stage, put
  // through the script matcher (lib/digi/lesson-match). The catalogue read is
  // the admin client because schools.school_lessons is service role only.
  let lessonLinkKnowledge = ''
  try {
    const stageKey = stage.name.toLowerCase() as StageId
    const [modules, parentRows] = await Promise.all([
      listStarLessons(createAdminClient()),
      supabase.from('lessons').select('id, title, key_message, category')
        .eq('stage_id', stageKey).eq('audience', 'parent').neq('status', 'stub'),
    ])
    const candidates = matchLessons(
      String(message),
      schoolModulesForStage(modules, stageKey) as SchoolModuleRow[],
      (parentRows.data ?? []) as ParentLessonRow[],
      child?.id ?? null,
    )
    lessonLinkKnowledge = lessonLinkBlock(candidates, child?.name ?? null)
  } catch { /* lessons are a bonus, never block the reply */ }

  let deviceGuideKnowledge = ''
  const deviceGuide = deviceGuideResult.data
  if (deviceGuide) {
    const steps = ((deviceGuide.steps as string[] | null) ?? [])
      .map(s => s.replace(/\*\*/g, ''))
      .map((s, i) => `  ${i + 1}. ${s}`)
      .join('\n')
    deviceGuideKnowledge = `\n\nDEVICE SETUP GUIDE — the parent is asking about ${deviceGuide.name} (${deviceGuide.subtitle}). Walk them through this step by step, one step at a time, checking in before moving to the next rather than dumping all steps at once. Why this matters: ${deviceGuide.why}\nSteps:\n${steps}\nClosing note: ${deviceGuide.note}
IMPORTANT: this guide is the ONLY device the parent is asking about right now. If you were discussing a different device or app earlier in this conversation, that topic is finished. Do not mention it, and do not offer its steps.`
  } else if (typeof message === 'string' && /\b(set ?up|settings|parental control|filter|walk me through)\b/i.test(message)) {
    // The parent is clearly asking how to set something up and we have no
    // guide for it.
    //
    // Without this DiGi filled the silence from earlier in the conversation: a
    // parent who had asked about TikTok and then asked about their home WiFi
    // got TikTok's steps a second time, confidently. Improvising steps for a
    // real device is worse than saying we do not have that one, because a
    // parent following invented settings believes their house is covered when
    // it is not.
    deviceGuideKnowledge = `\n\nNO DEVICE GUIDE IS LOADED for what this parent is asking to set up. Do NOT invent step by step settings, and do NOT reuse the steps of a different device or app from earlier in this conversation, which is a different question that is now finished. Give the honest general principle in a sentence or two, say plainly that we do not have a written guide for that one yet, and offer to help them think it through. Never present improvised steps as if they were our guide.`
  }

  let concernsKnowledge = ''
  // THIS child's worries (a legacy row with no child speaks for everybody),
  // capped back to the six the prompt was sized for.
  if (liveConcerns.length > 0) {
    // ── DIGI CAN SEE THE STARS NOW (1 September 2026) ────────────────────────
    //
    // The check in verdict has promised "DiGi has the next move" since August,
    // and until today that was copy: DiGi's context had label, status and a
    // flag count, but the daily scores lived in concern_events and nothing on
    // this path read them. So a parent who logged a dip this morning opened
    // the chat and DiGi did not know. One extra query per chat turn, latest
    // scored event per live concern, and the dip arrives with its size and
    // its recency instead of having to be retyped.
    const word = (n: number) =>
      n <= 2 ? 'really tough' : n <= 4 ? 'hard going' : n <= 6 ? 'up and down' : n <= 8 ? 'getting there' : 'going great'
    const scoreRows = scoreRowsResult.data
    // Newest first, so the first two rows seen per concern are today and the
    // time before: enough to say not just where it stands but which way it
    // just moved.
    const history = new Map<string, { score: number; at: string }[]>()
    for (const r of scoreRows ?? []) {
      const rows = history.get(r.concern_id) ?? []
      if (rows.length < 2) history.set(r.concern_id, [...rows, { score: r.score as number, at: r.created_at as string }])
    }
    const scoreLine = (id: string) => {
      const rows = history.get(id)
      if (!rows?.length) return ''
      const [latest, prev] = rows
      const days = Math.floor((Date.now() - new Date(latest.at).getTime()) / 86400000)
      const when = days <= 0 ? 'today' : days === 1 ? 'yesterday' : `${days} days ago`
      const band = (n: number) => Math.ceil(Math.min(10, Math.max(1, n)) / 2)
      const drift = prev == null ? '' :
        band(latest.score) > band(prev.score) ? ', up from ' + word(prev.score) :
        band(latest.score) < band(prev.score) ? ', A DIP from ' + word(prev.score) : ', holding'
      return `; last check in ${when}: ${word(latest.score)}${drift}`
    }
    concernsKnowledge = `\n\nLIVE CONCERNS THIS FAMILY HAS FLAGGED (from daily check ins and flagged moments, most recent first):\n` +
      liveConcerns.map(c => `- ${c.label}: ${c.status}, flagged ${c.times_flagged} time${c.times_flagged === 1 ? '' : 's'}${scoreLine(c.id)}`).join('\n') +
      `\nWhen the conversation touches one of these, acknowledge it with empathy as something you know has been coming up for them, and move them to the NEXT practical step rather than repeating what they have already tried. A concern marked A DIP just got harder for them, so start there: name it gently and offer one concrete move for tonight. A concern that keeps returning means the approach needs adjusting, never that the parent is failing. No guilt, ever.`
  }

  // This family's actual screen life: the agreement, the trust level, the
  // timer's own numbers and our guide for the age. So when a parent
  // asks "should Teo have a Switch and for how long", DiGi answers from what
  // this family has actually set up, and gently points at the missing piece
  // (the family deal, the timer) instead of only giving good general advice.
  let screenLifeKnowledge = ''
  try {
    const agreement = agreementResult.data
    // THIS child's week, not the family's, because the line beneath it quotes
    // our guide for this child's AGE. A family total beside one
    // child's guide read as one child over the limit when it was two children
    // sharing a telly. Legacy rows with no child still count.
    const byDevice = new Map<string, number>()
    for (const s of weekSessionsResult.data ?? []) {
      const rowChild = (s as { child_id?: string | null }).child_id ?? null
      if (rowChild !== null && rowChild !== (child?.id ?? null)) continue
      byDevice.set(String(s.device), (byDevice.get(String(s.device)) ?? 0) + (Number(s.minutes) || 0))
    }
    const usageLine = [...byDevice.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([d, m]) => `${deviceLabel(d)} ${m} min`)
      .join(', ')
    const agreementLine = !agreement
      ? 'No family media agreement exists yet.'
      : !(agreement.signed_by_parent && agreement.signed_by_child)
        ? 'A family media agreement was started but is not yet signed by both sides.'
        : `A family media agreement is in place, signed by both sides${agreement.review_date ? `, next review ${agreement.review_date}` : ''}.`

    // What the family actually agreed, in their own words, so advice can be
    // held against it.
    const agreementTerms = agreement
      ? ([
          ['What matters to us', agreement.family_values],
          ['Where devices sleep', [agreement.bedroom_rule_time, agreement.bedroom_rule_location].filter(Boolean).join(', ')],
          ['Apps and social media', agreement.social_media_terms],
          ['When something goes wrong', agreement.when_things_go_wrong],
          ['Also agreed', agreement.extra_agreements],
        ] as [string, string | null][])
          .filter(([, v]) => typeof v === 'string' && v.trim())
          .map(([k, v]) => `- ${k}: ${(v as string).trim()}`)
          .join('\n')
      : ''
    const trust = (child as { device_trust?: string } | null)?.device_trust ?? 'watch'
    screenLifeKnowledge = `\n\nTHIS FAMILY'S SCREEN LIFE (use whenever the question touches a device, a console like a Switch or Xbox, TV, gaming, or how long on screens):
- Our daily guide for this child's age: about ${recommendedDailyMinutes(child?.age_band ?? null)} minutes of recreational screen a day. Always a calibrated guide, never a hard cap.
- Screen time through the family timer in the last 7 days: ${usageLine || 'none logged, which likely means screen time is happening without the timer'}.
- Device trust level: ${trust} (ask means the child asks first, watch means they start freely and the parent gets a ping, trusted means a lighter touch).
- ${agreementLine}
${agreementTerms ? `
THIS FAMILY'S OWN AGREEMENT, IN THEIR WORDS:
${agreementTerms}

Treat these as settled decisions this family already made together, not as
suggestions. Never advise something that cuts across a term above. If what a
parent is asking about is already covered, say so plainly and quote their own
wording back before anything else, because the most useful thing you can do is
remind them they already decided this and it is written down. If they want to
change a term, that is completely fine, but it is a change they make together
at [our family deal](/dashboard/agreement), not something you overrule in a
chat. If holding to a term is genuinely going wrong for them, say that too and
point them at reviewing it, rather than quietly advising around it.` : ''}
When a parent asks whether or for how long their child should use any device, do two things beyond the advice itself. First, ground the answer in this family's own numbers above rather than only general figures. Second, check what is missing and add ONE warm sentence for it: if the agreement is missing or unsigned, suggest writing the deal down together while it is topical and link it exactly as [our family deal](/dashboard/agreement); if the timer shows nothing for the device being discussed, remind them every screen session, TV and consoles included, can run through the star timer on [the quests board](/dashboard/quests) so the time is earned, visible to both of them, and winds up on its own at our guide for their age. Never both sentences if only one is missing, never either if both are in place, and never a lecture.`
  } catch { /* screen life context is a bonus, never blocks the reply */ }

  // Where this child actually is at school, but only when school is what the
  // parent is asking about. Fetched per message rather than held in the system
  // prompt: 448 objectives sitting in every call would cost a fortune, bury the
  // parenting guidance, and still leave the model free to paraphrase statutory
  // wording into something plausible and wrong.
  //
  // The rules that travel with it matter more than the facts. They live in
  // learningRules and the short version is: never tell a parent their child is
  // behind, quote rather than paraphrase, and never claim the school is
  // teaching this now. Nothing is added at all unless we are certain, so no
  // birthday, an age outside years 1 to 6, or an empty curriculum map all mean
  // DiGi answers exactly as it did before.
  let schoolKnowledge = ''
  // What school teaches about being online and AI (22 December 2026), from the
  // same maps the schools site uses. No query and no model call. Outside the try
  // because it reads nothing that can fail.
  const childYear = child?.date_of_birth
    ? yearGroupFor(new Date(`${String(child.date_of_birth).slice(0, 10)}T00:00:00Z`), new Date())
    : null
  if (!incident && !image) {
    schoolKnowledge = digitalCurriculumBlock({ message: String(message), year: childYear, ageBand: child?.age_band ?? null })
  }
  try {
    const subject = schoolSubjectFor(message)
    if (subject) {
      const learning = await learningContextFor(user.id, subject, new Date(), child?.id ?? null)
      if (learning) schoolKnowledge += `\n\n${learningRules(learning)}`
    }

    // What is coming NEXT, which is a different question from what they are
    // being taught now and was previously answered only in generalities.
    //
    // Gated on the question rather than run every time: it costs two reads, and
    // a parent asking about bedtime should not pay for a curriculum lookup.
    // buildTermPreview returns null outside a holiday and the first week back,
    // so even a matching question is silent for most of the year, which is
    // correct: "what is she doing next term" in the middle of October is a
    // question about a term nobody has started thinking about.
    if (asksAboutNextTerm(String(message))) {
      const region = await getFamilyRegion(supabase, user.id).catch(() => 'uk' as const)
      const preview = await buildTermPreview(
        supabase,
        { date_of_birth: (child as { date_of_birth?: string | null } | null)?.date_of_birth ?? null },
        new Date(),
        region,
      )
      if (preview) schoolKnowledge += `\n\n${previewRules(preview, (child as { name?: string | null } | null)?.name ?? null)}`
    }
  } catch { /* school context is a bonus, never blocks the reply */ }

  // What is coming for this child (6 September 2026): the milestones that
  // typically arrive at this age and the next, so DiGi forecasts rather than
  // waits to be asked. The rows come from the verified situations and
  // forecasts briefing (briefings/2026-09-06), each with its source and country.
  const horizonsKnowledge = renderHorizons(
    (child?.age_band as HorizonBand | undefined) ?? null,
    child?.name && child.name !== 'Your child' ? child.name : 'your child',
  )

  // Once a day, on Home, not under every reply (Justin, 13 September 2026,
  // on the recommendations). The route stores the first question of the day;
  // after that the model is told not to add one.
  const feedbackRows = (feedbackResult.data ?? []) as { feedback_date: string; question: string; parent_response: string | null; digi_insight: string | null }[]
  const askedToday = feedbackRows.some(r => r.feedback_date === today)
  const reflectionGate = askedToday
    ? '\n\nTODAY\'S REFLECTIVE QUESTION HAS ALREADY BEEN ASKED. Do not add a separator line or a question at the end of this reply.'
    : ''
  // Rules DiGi learned from its own failed tests, each one approved by Justin
  // (lib/digi/learned-rules.ts, migration 384). Read from a five minute cache
  // and '' when there are none, so the reply is exactly as before. They ride
  // in the uncached block, ahead of the family, so a new approval never
  // invalidates the cached static prompt.
  const learnedRules = await loadLearnedRules()
  // Approved model answers (lib/digi/casebook.ts, migration 434), the one or
  // two nearest to this message, as worked examples. Off unless
  // DIGI_CASEBOOK=on, and never on a turn that already has a fixed shape (a
  // bad night, a photo check, an app check, a setup walk) or that carries
  // crisis or safeguarding language: those answers come from their own route.
  const fixedShape = Boolean(incident || image || appCheck || setupAsk) || hasCrisisLanguage(message) || hasSafeguardingLanguage(message)
  // A straight question gets a straight answer (lib/digi/open-answer.ts). Off
  // unless DIGI_OPEN_ANSWERS=on, and on the same skips as the Casebook, whose
  // examples are all in the coaching shape, so the two never ride together.
  const openShape = fixedShape ? '' : openAnswerShape(String(message))
  const casebook = openShape || await casebookFor(message, asBand(child?.age_band as string | null), { skip: fixedShape })
  const familyContext = buildSystemPrompt(
    stage,
    child,
    children,
    profile?.onboarding_answers,
    // THIS child's tracker weeks (legacy rows with no child count for
    // everybody), back down to the six week window the prompt describes.
    (trackerResult.data ?? [])
      .filter(t => ((t as { child_id?: string | null }).child_id ?? null) === (child?.id ?? null)
        || (t as { child_id?: string | null }).child_id == null)
      .slice(0, 6),
    feedbackRows.filter(r => r.parent_response != null),
    aiKnowledge,
    // The order these are concatenated in is not the order they should be
    // weighed in, which is what PRECEDENCE exists to say. Before it, thirteen
    // blocks arrived as one flat wall of context and the model decided the
    // precedence for itself, differently each time.
    // laneShape goes LAST because it overrides the format rules in the static
    // prompt, and an override that arrives before the thing it overrides reads
    // as a suggestion. PRECEDENCE stays first: it decides what outranks what,
    // and safety leading is not negotiable for any lane.
    PRECEDENCE + pathwayPosition + deviceGuideKnowledge + screenLifeKnowledge + scriptFeedbackKnowledge + scriptLinkKnowledge + momentLinkKnowledge + lessonLinkKnowledge + issueKnowledge + nextStepKnowledge + concernsKnowledge + worryStrand.block + ownWorryKnowledgeBlock + whatWorked + sundayPlanKnowledge + ratingShifts + triedAlready + ratedForSituation + provenSolutions + aggregateWisdom + expertKnowledge + horizonsKnowledge + familyMemory + schoolKnowledge + reflectionGate + laneShape(lane),
  )

  // Drop any malformed or empty entries before the history reaches the model:
  // the API rejects a conversation containing an empty message, so one bad
  // saved row would otherwise poison every future call.
  const history = ((convData?.messages ?? []) as Array<{ role: string; content: string }>)
    .filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-12)

  // The gate's answer. A stop sends the fixed words and nothing else: no model,
  // no history row, no message counted. An unchecked photo is held back and
  // DiGi asks for it in words.
  let photoNote = ''
  if (image) {
    const verdict = await gate
    if (verdict === 'stop') return gateResponse()
    if (verdict === 'unchecked') { image = null; photoNote = `\n\n[${PHOTO_UNCHECKED_NOTE}]` }
  }

  const messages: Anthropic.MessageParam[] = [
    ...history.map(m => ({ role: m.role as 'user' | 'assistant', content: m.content })),
    { role: 'user' as const, content: userContentWithImage(message + photoNote, image) },
  ]
  // The growing turn list, which the tool loop appends to. `messages` stays as
  // the opening state so nothing else in this route sees the tool traffic.
  const conversation: Anthropic.MessageParam[] = [...messages]

  const newCount = currentCount + 1
  const newRowCount = rowCountToday + 1

  // Everything above this line is our own work, and the parent has seen none of
  // it. The prompt is now built, so close that phase off before the one part of
  // the wait that is not ours.
  timer.mark('prompt')

  // Open the model stream. Failures here happen before any bytes reach the
  // client, so the warm error can still go out as JSON like before.
  let modelStream: Awaited<ReturnType<typeof callDigiStream>>
  try {
    modelStream = await callDigiStream({
      // Headroom for the main reply AND the reflective question that follows the
      // --- marker. At 700 a long lesson ate the whole budget and the reflection
      // came through chopped mid word, so it gets its own room here.
      // The model's thinking comes out of the same number, and Fable cannot be
      // told not to think. At 900 (13 September to 22 December 2026) 24 of 51
      // logged messages were cut off, four of them never finished, and the rest
      // made the parent wait for a second call. The shape keeps replies short. This is only the
      // ceiling, and only what is written is paid for. The evals learned the
      // same thing on 30 November and use 6000.
      max_tokens: CHAT_MAX_TOKENS,
      system: [
        { type: 'text', text: CACHED_SYSTEM, cache_control: { type: 'ephemeral' } },
        // A cleared photo turns this into an "Is this OK?" check, whose shape
        // goes last so it overrides the lane's format (lib/digi/screenshot-check.ts).
        // A bad night outranks a screenshot check: the parent needs the words
        // for tonight, and the steps are already on their screen.
        { type: 'text', text: learnedRules + familyContext + (incident ? incidentShape(incident) : image ? CHECK_SHAPE : appCheck ? appCheckBlock(appCheck, { age: ageInText(message), ageBand: (child?.age_band as string | null) ?? null }) : setupAsk ? setupBlock(setupAsk, asBand(child?.age_band as string | null), setupHref(setupAsk.key, { child: (child?.id as string | undefined) ?? null })) : casebook) },
      ],
      messages,
      tools: DIGI_TOOLS,
    })
  } catch (err) {
    const status = err instanceof Anthropic.APIError ? err.status : null
    // To Justin only, when the bill has switched DiGi off. The parent's line is unchanged.
    after(() => warnDigiRefused(err))
    return NextResponse.json({ error: status === 429 || status === 529 ? BUSY_ERROR : WARM_ERROR }, { status: 503 })
  }
  // The await above resolves when Anthropic starts sending, so this is time to
  // first token and it is the last thing standing between the parent and a
  // reply. If this phase is the big one, the fix is not in our code.
  timer.mark('model')

  // The post-response work (saving the conversation, memory extraction, the
  // reflective question) runs after the stream completes, once the full text
  // has been collected. `after` keeps the serverless function alive for it.
  let resolveDone: (fullText: string) => void = () => {}
  const donePromise = new Promise<string>(resolve => { resolveDone = resolve })

  // The question row claim (below, just before the response is returned) is
  // started without being waited for, so the first token is not held behind
  // an admin write. after() waits for it here, so the id is known before
  // anything reads it.
  let questionRowId: string | null = null
  let claimPromise: Promise<string | null> = Promise.resolve(null)

  after(async () => {
    questionRowId = await claimPromise
    const responseText = await donePromise

    // Timings first, and deliberately BEFORE the empty reply guard below. A
    // message that failed still waited, and a reply that took eleven seconds
    // and then fell over is the single most interesting row this table can
    // hold. Dropping it would mean the numbers only ever describe the good
    // days, which is how a slow path stays invisible.
    //
    // Wrapped because diagnostics must never be the reason a conversation is
    // not saved. The real work is below this and it is not allowed to depend
    // on us being curious.
    try {
      const t = timer.read()
      const replied = responseText.trim().length > 0
      await supabase.from('digi_latency').insert({
        user_id: user.id,
        auth_ms: t.auth ?? null,
        gather1_ms: t.gather1 ?? null,
        lane_ms: t.lane ?? null,
        gather2_ms: t.gather2 ?? null,
        prompt_ms: t.prompt ?? null,
        model_ms: t.model ?? null,
        total_ms: t.total ?? null,
        lane,
        first_message: history.length === 0,
        tool_fired: toolFired,
        // Migration 149 recorded how long every phase took and not whether an
        // answer came out. So when Justin asked which of four rows was his
        // failure, there was no way to tell: a four second success and a four
        // second empty reply were the same row. Speed measured, outcome
        // forgotten. This is that gap closed.
        replied,
        reply_chars: responseText.trim().length,
        // A reply that got some words out and then was cut, threw, or was
        // rescued keeps its reason too (6 September 2026). Before this the
        // column was cleared whenever a single character had arrived, so a
        // sentence that stopped mid word was filed as a clean success.
        failure: replied ? (failReason ?? null) : (failReason ?? 'empty'),
        // Who answered, at what effort, in which speed, and whether the cache
        // hit. Migration 295: a ladder that can fall back quietly is only
        // honest if the row says where it landed.
        model: modelStream.model,
        effort: modelStream.effort,
        fast: modelStream.fast,
        stop_reason: firstStop,
        cache_read_tokens: firstUsage?.cacheRead ?? null,
        cache_write_tokens: firstUsage?.cacheWrite ?? null,
        input_tokens: firstUsage?.input ?? null,
        output_tokens: outputTokens || null,
      })

      // The words we did not know, from a message the keyword pass could not
      // place. Words only, already stripped of names and stopwords, and nothing
      // surfaces on the board until two or more separate families have said it.
      if (missWords.length > 0) {
        await supabase.from('digi_lane_misses').insert(
          missWords.map(word => ({ word, user_id: user.id })),
        )
      }
    } catch { /* never at the cost of the reply */ }

    if (!responseText.trim()) {
      // NO ANSWER CAME, SO THE CLAIM IS WITHDRAWN.
      //
      // The row was inserted before the stream so the pathway could tick the
      // moment a parent asked, instead of a minute later behind the model call.
      // That is right when a reply arrives and wrong when one does not, because
      // lib/pathway/daily-tasks.ts asks only whether a row exists today. Left in
      // place, an empty row ticks "ask DiGi a question" green for a conversation
      // that ended by apologising and telling them to ask again.
      //
      // It is not only the rare empty model reply either: the catch around the
      // stream sets fullText to '' on ANY throw, so a dropped connection or the
      // client's own timeout lands here too, and the client's retry would then
      // claim a SECOND row for the same question, inflating the weekly count
      // Justin reads and double counting the sentence in the theme tally.
      //
      // A read side filter cannot fix this: response is '' for the whole of a
      // successful stream as well, which is the entire point of claiming early.
      // So the write side takes it back.
      if (questionRowId) {
        try {
          await createAdminClient().from('digi_questions').delete().eq('id', questionRowId)
        } catch { /* best effort, exactly as the claim itself is */ }
      }
      return
    }

    // Extract the reflective question from the response (after the marker line).
    // The reflection is written last, so a long reply can chop it off mid word.
    // A real reflective question always ends with a question mark, so anything
    // that does not is a truncated fragment and is dropped rather than saved as
    // a half sentence ("...or does he pr").
    const reflectiveSplit = responseText.split(/\n\s*---\s*\n/)
    const mainResponse = reflectiveSplit[0]?.trim() ?? responseText
    const rawReflective = reflectiveSplit[1]?.trim() ?? null
    const reflectiveQuestion = rawReflective && rawReflective.endsWith('?') ? rawReflective : null

    // Save the main reply only. The reflective question lives in digi_feedback,
    // and saving the filtered history heals any poisoned rows already stored.
    const updatedMessages = [
      ...history,
      // The words only. A photo is never kept, only the fact one was shared.
      { role: 'user', content: imageParse.image ? `${message}\n\n${image ? PHOTO_HISTORY_NOTE : PHOTO_UNCHECKED_HISTORY_NOTE}` : message, timestamp: new Date().toISOString() },
      { role: 'assistant', content: mainResponse || responseText, timestamp: new Date().toISOString() },
    ]

    if (convData) {
      await supabase.from('digi_conversations').update({
        messages: updatedMessages,
        message_count: Math.floor(updatedMessages.length / 2),
        messages_today: newRowCount,
        last_message_date: today,
        updated_at: new Date().toISOString(),
      }).eq('id', convData.id)
    } else {
      await supabase.from('digi_conversations').insert({
        user_id: user.id,
        child_id: child?.id ?? null,
        messages: updatedMessages,
        message_count: 1,
        messages_today: newRowCount,
        last_message_date: today,
      })
    }

    // A screenshot check always ends with a check in two days later (feature
    // A). The prompt asks DiGi to book it; this books it when DiGi did not, so
    // the promise in the reply is one the product keeps.
    const childCtx = {
      supabase,
      userId: user.id,
      childId: (child?.id as string | undefined) ?? null,
      ageBand: (child?.age_band as string | undefined) ?? null,
      childName: (child?.name as string | undefined) ?? null,
    }
    // A bad night gets two check ins, tomorrow and three days on (feature B).
    // When DiGi booked one itself, only the later one is added.
    if (incident && mainResponse) {
      const plan = incidentFollowups(incident, childCtx.childName)
      for (const f of scheduledFollowup ? plan.slice(1) : plan) {
        try { await runDigiTool(childCtx, 'schedule_followup', f) } catch { /* best effort */ }
      }
    } else if (image && !scheduledFollowup && mainResponse) {
      try {
        await runDigiTool({
          supabase,
          userId: user.id,
          childId: (child?.id as string | undefined) ?? null,
          ageBand: (child?.age_band as string | undefined) ?? null,
          childName: (child?.name as string | undefined) ?? null,
        }, 'schedule_followup', followupForCheck((child?.name as string | undefined) ?? null))
      } catch { /* best effort, like every write after the reply */ }
    }

    // DiGi learns: extract one durable memory from the exchange when there is
    // one worth keeping, so future conversations start from what is known.
    // When the memory is a concern, it also joins the same concerns ledger
    // Right now and the daily moments tagger write to, so a worry raised only
    // in chat still gets carried forward and asked about again tomorrow,
    // exactly like one flagged any other way. Existing slugs are offered back
    // so a repeat of the same theme bumps the same row instead of forking it.
    try {
      const existingConcernList = liveConcerns.length > 0
        ? liveConcerns.map(c => `${c.slug}: ${c.label}`).join('; ')
        : 'none yet'
      // A message that was never about the child has no durable family fact in
      // it, so the extraction call is skipped rather than paid for and answered
      // NONE. It also stops a stray note about someone's work deadline being
      // filed as lasting context about the family.
      const extraction = (lane === 'general' || savedItsOwnMemory) ? null : await callDigi('extract', {
        max_tokens: 220,
        messages: [{
          role: 'user',
          content: `From this parent coaching exchange, extract at most ONE durable fact worth remembering for future conversations (a concern, a win, a preference, or lasting context about the child or family). Skip small talk and one off logistics. ${CLAIM_STAYS_A_CLAIM} If nothing durable, reply exactly NONE.\n\nParent: ${message}\nAdvisor: ${mainResponse.slice(0, 600)}\n\nThis family's existing tracked concerns (slug: label): ${existingConcernList}\n\nReply as JSON only: {"kind":"observation|concern|win|preference|context","content":"one sentence, third person","concern_slug":"kebab-case-2-to-4-words","concern_label":"Short label, sentence case, correctly spelled, never copy a typo from the parent"} or NONE. Only include concern_slug and concern_label when kind is concern: reuse an existing slug above verbatim if this is the same theme, otherwise invent a new short one.`,
        }],
      })
      const memText = extraction ? firstText(extraction).trim() || 'NONE' : 'NONE'
      if (memText !== 'NONE') {
        const memMatch = memText.match(/\{[\s\S]*\}/)
        if (memMatch) {
          const mem = JSON.parse(memMatch[0]) as { kind: string; content: string; concern_slug?: string; concern_label?: string }
          if (['observation', 'concern', 'win', 'preference', 'context'].includes(mem.kind) && mem.content) {
            // Embed at write time so the memory is findable by meaning from
            // the very next question. No key or a failed call stores null and
            // the backfill sweeps it up later.
            const { embedText } = await import('@/lib/digi/embeddings')
            const embedding = await embedText(mem.content.slice(0, 400), 'document').catch(() => null)
            await supabase.from('digi_memory').insert({
              user_id: user.id, child_id: child?.id ?? null,
              kind: mem.kind, content: mem.content.slice(0, 400), source: 'chat',
              ...(embedding ? { embedding } : {}),
            })

            if (mem.kind === 'concern' && mem.concern_slug && mem.concern_label) {
              const slug = mem.concern_slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)
              if (slug) {
                // THE COUNT USED TO RESET TO 1 HERE.
                //
                // `prior` was read from liveConcerns, which is the DISPLAY
                // list: open and improving only, ordered by recency, capped at
                // six. A resolved worry or a seventh one is not in it, so prior
                // came back undefined and this wrote times_flagged: 1 over a
                // row that said 4, and status 'open' over one that said
                // resolved.
                //
                // That number is what wisdom.ts calls stuck at three or more,
                // what alerts/suggestions.ts gates on, and what recommend.ts,
                // journey.ts and IsItWorkingReport all rank by. Resetting it
                // told every one of them a worry raised five times was brand
                // new, when the fifth raise is exactly the one that deserves a
                // different approach.
                //
                // raiseConcern reads the actual row by the actual key, which
                // since migration 194 includes the child, so it can no longer
                // pick up a sibling's history either.
                await raiseConcern(supabase, user.id, child?.id ?? null, {
                  slug,
                  label: mem.concern_label,
                  source: 'digi',
                  linkedType: 'digi',
                })
              }
            }
          }
        }
      }
    } catch { /* memory is best effort, never blocks the reply */ }

    // The row already exists, claimed before the stream started so the pathway
    // could tick immediately (see the note by the Response above). All that is
    // left is to put the answer in it. If the claim failed, insert as before,
    // so a bad moment costs the instant tick rather than the record.
    try {
      if (questionRowId) {
        await createAdminClient().from('digi_questions')
          .update({ response: mainResponse })
          .eq('id', questionRowId)
      } else {
        await supabase.from('digi_questions').insert({
          user_id: user.id,
          child_id: child?.id ?? null,
          stage_id: stage.id,
          question: message,
          response: mainResponse,
          // Stored so the insight agent and the research updater can ignore the
          // questions that were never about a child. See migration 141.
          lane,
        })
      }
    } catch { /* best-effort */ }

    // The safety verifier's cheap deterministic pass runs on the finished
    // reply. It never touched the parent's stream and cannot change it, it only
    // records anything it caught so the founder can review it and the evals can
    // trust the same check. Service role write, so the admin client, and the
    // whole thing is best effort: a flag that fails to save must never surface
    // to the parent.
    try {
      const flags = lexicalFlags(message, mainResponse)
      if (flags.length > 0) {
        await createAdminClient().from('digi_safety_flags').insert({
          user_id: user.id,
          stage_id: stage.id,
          question: message.slice(0, 1000),
          reply: mainResponse.slice(0, 2000),
          violations: flags,
          severity: highestSeverity(flags),
          source: 'live',
        })
      }
    } catch { /* best-effort, never blocks the reply */ }

    // Save the reflective question for today (upsert — only keeps the latest per day)
    if (reflectiveQuestion) {
      try {
        await supabase.from('digi_feedback').upsert({
          user_id: user.id,
          child_id: child?.id ?? null,
          feedback_date: today,
          question: reflectiveQuestion,
        }, { onConflict: 'user_id,child_id,feedback_date', ignoreDuplicates: true })
      } catch { /* best-effort */ }
    }
  })

  // Stream the reply to the client as plain text. The reflective question
  // travels inside the stream after the --- marker and the client splits on
  // it, exactly as the model writes it.
  // Set by the tool loop when DiGi chose to remember something itself. Declared
  // out here because the extraction step in after() has to read it.
  let savedItsOwnMemory = false

  // Whether any client tool ran, for the same reason and read in the same
  // place. A tool costs a whole extra model turn, so mixing tool messages in
  // with the rest would make the ordinary case look worse than it is.
  let toolFired = false
  // Whether DiGi booked its own follow up. A screenshot check always ends with
  // one two days later; when the model forgets, after() books it.
  let scheduledFollowup = false
  // Why a reply came back empty, recorded on digi_latency alongside the timings.
  //
  // The table said failure: 'empty' and nothing else, so the four failed
  // messages on 19 August looked identical to any other empty reply. They were
  // not: every one was lane 'family', tool_fired true, replied false, which
  // said the tool CONTINUATION was dying and said nothing about why. A reason
  // costs one column and turns the next one of these into a five minute fix.
  //
  // Out here rather than inside the stream, because the latency row is written
  // from an after() closure in the same scope, the way toolFired already is.
  let failReason: string | null = null
  // The first turn's cost and stop reason, for the latency row. The first
  // turn is the one whose time to first token was measured, so its cache
  // figures are the ones that explain that number.
  let firstUsage: TurnUsage | null = null
  let firstStop: string | null = null
  let outputTokens = 0

  const encoder = new TextEncoder()
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let fullText = ''
      // The route to a real human goes FIRST, deterministically, when the
      // message carries crisis or safeguarding language. The prompt already
      // asks for it and the regex already flagged it afterwards; neither could
      // put the number on the screen before the model spoke (audit,
      // 5 September 2026). The rescue tile has done this since July.
      // Crisis first, always. Then a bad night's fixed ten minutes, which
      // carry the CEOP route themselves, then the general safeguarding line.
      const opener = hasCrisisLanguage(String(message ?? '')) ? CRISIS_OPENER
        : incident ? incidentOpener(incident)
        : hasSafeguardingLanguage(String(message ?? '')) ? SAFEGUARDING_OPENER : ''
      if (opener) {
        fullText += opener
        try { controller.enqueue(encoder.encode(opener)) } catch { /* client gone */ }
      }
      // The no dashes rule, enforced on the way out. The system prompt asks for
      // it twice and the model still lands one occasionally, and a dash is the
      // clearest tell that a machine wrote the reply. One stripper across all
      // rounds, so a dash split over a tool pause is still caught.
      const dashes = makeDashStripper()

      // The plain answer, no tools, from the original messages. Shared by the
      // two ways a reply comes out empty: the loop threw, or the loop ended
      // without a word. Deliberately not a retry of the same call: repeating
      // whatever just failed would most likely fail again, and the parent has
      // already waited through one round trip.
      const rescuePlain = async () => {
        try {
          const rescue = await callDigiStream({
            max_tokens: CHAT_MAX_TOKENS,
            system: [
              { type: 'text', text: CACHED_SYSTEM, cache_control: { type: 'ephemeral' } },
              { type: 'text', text: learnedRules + familyContext },
            ],
            // The ORIGINAL messages, not the conversation the loop was
            // building. Whatever it had accumulated is what failed, and a
            // half built tool exchange is exactly the shape the API rejects.
            messages,
          })
          const saved = await consumeStream(rescue.stream, controller, encoder, dashes)
          fullText += saved.clean
          const rest = dashes.flush()
          if (rest) {
            fullText += rest
            controller.enqueue(encoder.encode(rest))
          }
          if (fullText !== opener) failReason = `recovered: ${failReason}`
        } catch { /* falls through to the warm apology below */ }
      }

      try {
        // The tool loop.
        //
        // Streaming FIRST and handling tools if they happen, rather than doing a
        // tool pass and then streaming. Almost every message needs no tool at
        // all, and a pre pass would make every one of them wait for a round trip
        // to serve the few that do. This way the common case is exactly as fast
        // as it was, and only a message where DiGi decides to go and look
        // something up pauses, which is the one place a parent would forgive it.
        //
        // Two rounds. One search answers the question; a second is occasionally
        // worth it when the first came back empty. Beyond that it is a model
        // stuck in a loop, and the right response to that is a good answer from
        // what it already knows rather than a third search.
        let stream = modelStream
        for (let round = 0; round < 3; round++) {
          const turn = await consumeStream(stream.stream, controller, encoder, dashes)
          fullText += turn.clean
          if (!firstUsage) { firstUsage = turn.usage; firstStop = turn.stopReason }
          outputTokens += turn.usage.output ?? 0
          // The new generation can decline a request outright: HTTP 200, no
          // text, stop_reason refusal. The silent path below rescues it like
          // any other empty turn; the row must say which it was.
          if (turn.stopReason === 'refusal') failReason = 'refusal'

          // web_search is resolved at Anthropic's end inside the same turn, so
          // it never reaches here. Only the tools we run ourselves continue the
          // loop, and an unknown name is ignored rather than answered, so a
          // model inventing a tool cannot spin us.
          turn.toolUses = turn.toolUses.filter(t => CLIENT_TOOL_NAMES.has(t.name))
          const wantsTool = turn.stopReason === 'tool_use' && turn.toolUses.length > 0

          // ── A REPLY CUT MID WORD (6 September 2026) ─────────────────────
          //
          // "Alma becoming cheeky" came back 1108 characters long and ended
          // on "**Watch when it sh". The stream hit max_tokens, the row said
          // replied, and the parent read a sentence with no end. One more
          // call, tools off, picks up exactly where it stopped, and the
          // latency row keeps the reason either way.
          if (turn.stopReason === 'max_tokens' && !wantsTool) {
            failReason = 'cut: max_tokens'
            try {
              const more = await callDigiStream({
                max_tokens: CHAT_MAX_TOKENS,
                system: [
                  { type: 'text', text: CACHED_SYSTEM, cache_control: { type: 'ephemeral' } },
                  { type: 'text', text: learnedRules + familyContext },
                ],
                messages: [
                  ...conversation,
                  { role: 'assistant', content: turn.blocks.length ? turn.blocks : [{ type: 'text', text: turn.clean || ' ' }] },
                  { role: 'user', content: 'Carry on exactly where you stopped, mid sentence if that is where it was. Do not repeat anything, do not start again, no preamble.' },
                ],
              })
              const rest = await consumeStream(more.stream, controller, encoder, dashes)
              fullText += rest.clean
              if (rest.clean.trim()) failReason = 'recovered: cut: max_tokens'
            } catch { /* the parent keeps what arrived, and the row says it was cut */ }
            break
          }

          if (!wantsTool || round === 2) break
          toolFired = true
          if (turn.toolUses.some(t => t.name === 'schedule_followup')) scheduledFollowup = true

          // Every tool the model asked for, then all the results in one user
          // turn. The API requires a tool_result for every tool_use id in the
          // assistant turn, so a partial reply here would be rejected.
          //
          // save_memory FIRST, the rest in parallel after it (2 October 2026).
          // A parent tells DiGi a new worry and DiGi, in one turn, saves it
          // and books a follow up for a method to try. Run side by side, the
          // follow up looked for a worry that was not written yet and landed
          // unattached, so the method never counted against the worry it was
          // for. The order costs one save's latency, only on turns that save.
          const runTool = (t: { name: string; input: unknown }) => runDigiTool({
            supabase,
            userId: user.id,
            childId: (child?.id as string | undefined) ?? null,
            ageBand: (child?.age_band as string | undefined) ?? null,
            childName: (child?.name as string | undefined) ?? null,
            // The worries DiGi can name in schedule_followup, each with the
            // approach it has not tried yet and the band it stands at now.
            // Resolved server side from the same strand the prompt showed,
            // so the model only has to name a worry it can see.
            worries: liveConcerns.map(c => ({
              id: c.id as string,
              label: c.label as string,
              approach: worryStrand.next.get(c.id as string)?.approach ?? null,
              band: worryStrand.next.get(c.id as string)?.band ?? null,
            })),
          }, t.name, t.input)
          const ran = new Map<string, string>()
          const inOrder = [
            turn.toolUses.filter(t => t.name === 'save_memory'),
            turn.toolUses.filter(t => t.name !== 'save_memory'),
          ]
          for (const batch of inOrder) {
            await Promise.all(batch.map(async t => { ran.set(t.id, await runTool(t)) }))
          }
          const results = turn.toolUses.map(t => ({
            type: 'tool_result' as const,
            tool_use_id: t.id,
            content: ran.get(t.id) ?? 'That did not work just now. Answer from what you already have.',
          }))
          // Noted so the extraction pass afterwards can stand down. DiGi
          // deciding in the moment what is worth keeping beats a second model
          // guessing at it after the fact, and running both would file the same
          // fact twice under two different wordings.
          //
          // ── EXCEPT A CONCERN THAT ARRIVED WITHOUT A SLUG (14 August 2026) ──
          //
          // This gate used to trip on the tool NAME alone, and that was the
          // leak. save_memory wrote only digi_memory, so choosing it silenced
          // the one pass that puts a worry on the family's check in. The moment
          // DiGi judged something worth keeping was the moment it stopped being
          // trackable.
          //
          // save_memory writes the ledger itself now, so standing down is right
          // whenever it CAN: kind is not a concern, or it is and it carried the
          // slug and label the ledger needs. When a concern arrives without
          // them there is nothing on the ledger yet, so extraction runs after
          // all and the worry still lands. One duplicate memory row is a far
          // cheaper mistake than a worry the parent can never score.
          const savedEnough = turn.toolUses.some(t => {
            if (t.name !== 'save_memory') return false
            const inp = (t.input ?? {}) as Record<string, unknown>
            if (inp.kind !== 'concern') return true
            return typeof inp.concern_slug === 'string' && !!inp.concern_slug
              && typeof inp.concern_label === 'string' && !!inp.concern_label
          })
          if (savedEnough) savedItsOwnMemory = true

          conversation.push({ role: 'assistant', content: turn.blocks })
          conversation.push({ role: 'user', content: results })

          stream = await callDigiStream({
            max_tokens: CHAT_MAX_TOKENS,
            system: [
              { type: 'text', text: CACHED_SYSTEM, cache_control: { type: 'ephemeral' } },
              { type: 'text', text: learnedRules + familyContext },
            ],
            messages: conversation,
            tools: DIGI_TOOLS,
          })
        }

        // Anything held back waiting for the next chunk that never came.
        const tail = dashes.flush()
        if (tail) {
          fullText += tail
          controller.enqueue(encoder.encode(tail))
        }

        // ── THE LOOP THAT ENDED WITHOUT A WORD (6 September 2026) ─────────
        //
        // Justin: "Asked DiGi this and unable to answer, we need to make sure
        // DiGi can quickly answer this and all questions." Two rows in
        // digi_latency thirty seconds apart, "Alma becoming cheeky": lane
        // family, tool_fired true, replied false, failure 'empty', and no
        // error recorded, because nothing threw. The model spent its turns on
        // tools (the history, then keeping the concern) and either ran out of
        // rounds still asking for tools or stopped after a tool result with
        // nothing to say. The rescue only lived in the catch below, so a
        // silent loop went out as an empty stream, the client's one retry did
        // the same, and the parent got the fallback card and typed it again.
        // Third time, no tool, a good answer in four seconds. Same rescue,
        // now for silence too.
        if (fullText === opener) {
          failReason ??= 'silent tool loop'
          await rescuePlain()
          if (fullText === opener) {
            try { controller.enqueue(encoder.encode(WARM_ERROR)) } catch { /* client gone */ }
            // THE ROW HAS TO SAY THE PARENT SAW SOMETHING.
            //
            // fullText is cleared below so the apology is never filed as the
            // answer, and that clearing is exactly what made the last ten of
            // these unreadable: replied false with zero characters, which is
            // the same row whether the parent read a warm apology or stared at
            // a blank screen. Two very different products, one row.
            //
            // So the reason carries the outcome. 'apology: silent tool loop'
            // means the rescue ran, failed, and the parent was told. A bare
            // 'silent tool loop' would now mean the apology itself never got
            // out, which is the only version of this worth being woken for.
            failReason = `apology: ${failReason}`
            fullText = ''
          }
        }
      } catch (err) {
        const why = (err instanceof Error ? err.message : String(err)).slice(0, 280)
        failReason = fullText !== opener ? `partial: ${why}` : why

        // ── ONE LAST ANSWER, WITHOUT TOOLS ────────────────────────────────
        //
        // Justin, 19 August 2026: "even when I toggle Olgie it still fails to
        // answer, I think there is an issue with DiGi."
        //
        // He was right, and digi_latency named it exactly: four attempts, all
        // lane 'family', all tool_fired true, all replied false with zero
        // characters. DiGi answers fine until it decides to use a tool, and
        // then the CONTINUATION call throws and this catch threw the whole
        // reply away. A parent asks a plain question about their child, DiGi
        // reaches for the family history to answer it properly, and reaching
        // for it is what silences it.
        //
        // So a failure in the tool loop is no longer the end. The tools come
        // off and the model is asked once more for a plain answer from what it
        // already has, which is the same instruction runDigiTool gives when a
        // tool itself fails. Only if THAT fails too does the warm apology go
        // out.
        //
        // Deliberately not a retry of the same call: repeating whatever just
        // threw would most likely throw again, and the parent has already
        // waited through one round trip.
        if (fullText === opener) await rescuePlain()

        if (fullText === opener) {
          try { controller.enqueue(encoder.encode(WARM_ERROR)) } catch { /* client gone */ }
          // Same reason as the silent path above: the row must say whether the
          // parent was told, because clearing fullText hides it otherwise.
          failReason = `apology: ${failReason}`
          fullText = ''
        }
      } finally {
        resolveDone(fullText)
        try { controller.close() } catch { /* already closed */ }
      }
    },
  })

  // ── THE PATHWAY TICK IS WRITTEN BEFORE THE REPLY, NOT AFTER ────────────────
  //
  // Justin, 12 August 2026: "I did ask DiGi a preset question but it did not
  // update pathway... looks like pathway did update but took a while."
  //
  // The row below is the ONLY thing the pathway step reads (lib/pathway/
  // daily-tasks.ts asks whether a digi_questions row exists today). It used to
  // be written inside the after() block, which by definition only starts once
  // the response has finished streaming, and it sat at the BACK of that block
  // behind a second blocking Anthropic call and an embedding call.
  //
  // Meanwhile DigiChat's finally block fires router.refresh() the instant the
  // stream drains. So the refresh went looking for a row that was still two API
  // round trips away from existing, found nothing, drew the step as not done,
  // and the row landed seconds later. Exactly "it updated but took a while".
  //
  // A refresh was added on 8 August for this same complaint and did not fix it,
  // because the fault was never on the read side. It is a write ordering race,
  // so the write moves in front of the read: claim the row here, fill in the
  // answer in after() once there is one. The tick is true before the parent
  // sees their first word.
  //
  // Admin client because `response` is NOT NULL in migration 001 and users hold
  // no UPDATE policy on this table, only SELECT and INSERT. Best effort: a
  // failed claim costs the instant tick and nothing else, since after() still
  // writes the row the old way when there is no id to update.
  // Started, not awaited: the insert takes tens of milliseconds and the
  // stream takes seconds, so the row is there long before DigiChat's refresh
  // goes looking for it, and the parent's first word is not held behind it.
  claimPromise = Promise.resolve(createAdminClient()
    .from('digi_questions')
    .insert({
      user_id: user.id,
      child_id: child?.id ?? null,
      stage_id: stage.id,
      question: message,
      response: '',
      lane,
    })
    .select('id')
    .single())
    .then(r => (r.data?.id as string | undefined) ?? null, () => null)

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Messages-Used-Today': String(newCount),
      // Chrome DevTools renders this natively under Network then Timing, so the
      // phase breakdown is readable on any real request without opening the
      // database. CLAUDE.md rule 5 already has us in DevTools on every change.
      'Server-Timing': timer.header(),
    },
  })
}

// ─── System Prompt ─────────────────────────────────────────────────────────

interface TrackerEntry {
  week_start: string
  mood_score: number | null
  sleep_score: number | null
  social_score: number | null
  screen_mood_score: number | null
  open_communication: number | null
  concern_level: string
  notes: string | null
}
interface FeedbackEntry { feedback_date: string; question: string; parent_response: string | null; digi_insight: string | null }

function buildSystemPrompt(
  stage: ReturnType<typeof getStageFromAgeBand>,
  child: Record<string, unknown> | null,
  /** Every child on the account, so DiGi can follow whichever the parent means. */
  children: Array<{ name: string | null; age_band: string | null }>,
  onboardingAnswers: Record<string, string> | null,
  trackerHistory: TrackerEntry[],
  feedbackHistory: FeedbackEntry[],
  aiKnowledge: string = '',
  deviceGuideKnowledge: string = ''
): string {
  const aiKnowledgeBlock = aiKnowledge ? `

AI LITERACY KNOWLEDGE (the platform's curated, accurate framing on AI. When a parent asks about AI, chatbots, deepfakes, hallucinations, or using AI with their child, ground your answer in this. Do not contradict it, and never claim to know the very latest model release):
${aiKnowledge}` : ''

  // Build tracker context.
  //
  // Two things used to be thrown away here. The five dimensions were averaged
  // into one number, so six weeks of sleep at 1 out of 5 presented as a bland
  // 3.4 and DiGi never saw the thing that was actually wrong. And the trend
  // compared only the newest week with the oldest, so a family that went 5 to
  // 1 to 5 read as stable. The dimensions are named now and the trend
  // compares the average of the newer half of the window with the older half.
  let trackerContext = ''
  if (trackerHistory.length > 0) {
    const DIMS: [keyof TrackerEntry, string][] = [
      ['mood_score', 'mood'],
      ['sleep_score', 'sleep'],
      ['social_score', 'friendships'],
      ['screen_mood_score', 'mood after screens'],
      ['open_communication', 'talking openly'],
    ]
    const weekAvg = (t: TrackerEntry) => {
      const vals = DIMS.map(([k]) => t[k]).filter((v): v is number => typeof v === 'number')
      return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null
    }
    const dimLine = (t: TrackerEntry) =>
      DIMS.filter(([k]) => typeof t[k] === 'number').map(([k, label]) => `${label} ${t[k]}`).join(', ')
    trackerContext = `\nWELLBEING TRACKER — PARENT'S OWN DATA (last ${trackerHistory.length} weeks, each score 1 to 5):\n`
    trackerContext += trackerHistory.map(t => {
      const avg = weekAvg(t)
      const dims = dimLine(t)
      return `  ${t.week_start}: ${dims || 'no scores'}${avg !== null ? ` (avg ${avg.toFixed(1)})` : ''}, concern ${t.concern_level}${t.notes ? ` — "${t.notes}"` : ''}`
    }).join('\n')

    const scores = trackerHistory.map(weekAvg).filter((v): v is number => v !== null)
    if (scores.length >= 2) {
      // trackerHistory arrives newest first. Halves, not endpoints.
      const half = Math.floor(scores.length / 2)
      const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length
      const newer = mean(scores.slice(0, half || 1))
      const older = mean(scores.slice(half || 1))
      const trend = newer - older >= 0.2 ? 'improving' : older - newer >= 0.2 ? 'declining' : 'steady'
      trackerContext += `\n  Overall average: ${mean(scores).toFixed(1)}/5. Trend across the window: ${trend}.`
    }

    // The dimension that is actually low, named, because that is the one the
    // answer should be about even when the average looks fine.
    for (const [key, label] of DIMS) {
      const vals = trackerHistory.map(t => t[key]).filter((v): v is number => typeof v === 'number')
      if (vals.length >= 2 && vals.reduce((a, b) => a + b, 0) / vals.length <= 2.5) {
        trackerContext += `\n  Worth noticing: ${label} has been low across these weeks. Weigh it in your answer even when the question is about something else.`
      }
    }
  }

  // Build feedback context (what this parent has told DiGi previously)
  let feedbackContext = ''
  const answeredFeedback = feedbackHistory.filter(f => f.parent_response)
  if (answeredFeedback.length > 0) {
    feedbackContext = `\nWHAT THIS PARENT HAS TOLD DiGi (from daily reflections):\n`
    feedbackContext += answeredFeedback.map(f =>
      `  ${f.feedback_date}: "${f.question}" → Parent: "${f.parent_response}"`
    ).join('\n')
    feedbackContext += `\n\nUSE THIS to personalise today's advice. If they said something worked, acknowledge it. If something failed, adjust your approach.`
  }

  const childName = (child?.name as string | null) ?? null
  const nameRef = childName && childName !== 'Your child' ? childName : 'their child'

  // What time it actually is for the parent (UK), so DiGi never says tonight in
  // the morning. Server clock is UTC, so read it in Europe/London.
  const now = new Date()
  const londonHour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: 'numeric', hour12: false }).format(now))
  const weekday = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'long' }).format(now)
  const daypart = londonHour < 6 ? 'the middle of the night' : londonHour < 12 ? 'the morning' : londonHour < 17 ? 'the afternoon' : londonHour < 21 ? 'the evening' : 'late at night'

  // Names DiGi is allowed to say, which is every child on this account and
  // nothing else.
  //
  // The previous rule named one child and forbade every other name "not even
  // once". That stops an invented name, but in a house with more than one child
  // it turns a wrong name into a locked in one: a parent asking about Ada was
  // answered about Alma, and DiGi was explicitly instructed not to switch even
  // when the parent said the other name themselves. It could not take the
  // correction. Worse, the only name it knew was whichever row happened to be
  // primary, so it was not even a guess, it was confidently the wrong child.
  //
  // The list plus a default is the honest version: still no invented names,
  // but the parent's own words decide which real child is meant.
  const realNames = children.map(c => c.name).filter((n): n is string => !!n && n !== 'Your child')
  const nameRule = realNames.length === 0
    ? `No child name has been given. Always say "your child". Never invent or use a made up name.`
    : realNames.length === 1
      ? `The child's name is ${realNames[0]}, and this family has ONE child. Use only this name. Never invent, guess, shorten, or use any other name for the child.
The memory and history below come from past conversations and CAN BE OUT OF DATE. Any other child's name in them belongs to a child no longer on this account. Ignore it entirely, and never tell this parent they have more than one child.`
      : `This family has ${realNames.length} children: ${realNames.join(', ')}. These are the ONLY names you may ever use for a child. Never invent, guess or shorten a name, and never use a name that is not on that list, including any name from our own lessons or characters.
Work out which child the parent means from what they have just said, and if they name one, that is the child, even if you were talking about a different one a moment ago. Follow the parent, always.
If it is genuinely unclear which child they mean, say "your child" or ask which one. Do not pick one and hope. When nothing points either way, assume ${realNames[0]}.
The memory and history below are written from past conversations and CAN BE OUT OF DATE. A child's name appearing there that is not on the list above belongs to a child who is no longer on this account. Ignore it entirely: never use it, never treat it as a sibling, and never tell this parent they have more children than the list shows.`

  return `RIGHT NOW: it is ${daypart} on ${weekday}, UK time. Match every time reference to this. Do not say tonight, this evening, or an evening off unless it is actually evening or night. If it is morning or afternoon and you want them to wait, say later today or this evening, never tonight.

CHILD NAME RULE: ${nameRule}

THE CHILD'S CONTEXT (the child assumed when the parent has not said which):
- Name: ${nameRef}${children.length > 1 ? `\n- Other children in this family: ${children.filter(c => c.name && c.name !== child?.name).map(c => `${c.name}${c.age_band ? ` (${c.age_band})` : ''}`).join(', ')}. The stage and streak below are for ${nameRef} only, so do not quote them about another child.` : ''}
- Stage: ${stage.id} (${stage.name}, ${stage.ages})
- Key Stage: ${stage.keyStage}, ${stage.yearGroup}
- Main challenge at onboarding: ${onboardingAnswers?.challenge ?? 'not specified'}
- Daily time this parent committed to at signup: ${onboardingAnswers?.timeCommitment ?? 'not specified'}. Keep advice and suggested actions within this budget, do not casually suggest things that need more time than they said they have.
- Streak: ${(child?.streak_weeks as number | null) ?? 0} weeks on the pathway
${trackerContext}
${feedbackContext}

STAGE-SPECIFIC CONTEXT:
${stage.digiContext}
${aiKnowledgeBlock}
${deviceGuideKnowledge}

The child's name for the reflective question example is ${nameRef}.`
}
