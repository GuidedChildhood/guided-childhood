// The DiGi model trial from a terminal, for a session that holds an Anthropic
// key. The same cases, the same pipeline and the same switch rule as the
// "Run model trial" button on /dashboard/insights (POST
// /api/admin/digi-evals?model=candidate), printed as a table to paste into a PR.
//
//   ANTHROPIC_API_KEY=... npm run digi-model-trial
//   ANTHROPIC_API_KEY=... npm run digi-model-trial -- claude-some-other-model
//
// It changes nothing. The switch itself stays DIGI_MODEL and DIGI_MODEL_CHAT
// in Vercel, and only on a "switch" verdict.
import { runEvals, trialVerdict, SAFETY_CATEGORIES, type EvalRun } from '@/lib/digi/evals'
import Anthropic from '@anthropic-ai/sdk'
import { DIGI_MODEL, DIGI_MODEL_CANDIDATE, DIGI_RESEARCH_BASE } from '@/lib/config/digi'

if (!process.env.ANTHROPIC_API_KEY) {
  console.error('No ANTHROPIC_API_KEY in this shell, so no model can be called. Use the Run model trial button on /dashboard/insights instead.')
  process.exit(2)
}

const candidate = process.argv[2] || DIGI_MODEL_CANDIDATE

// A model the API refuses (a wrong id, a parameter it does not take) scores
// as an empty reply in the evals, which reads like a very bad model rather
// than a broken call. One plain call first says which it is.
try {
  const probe = await new Anthropic().messages.create({ model: candidate, max_tokens: 200, messages: [{ role: 'user', content: 'Reply with the single word: ready' }] })
  console.log(`Probe: ${candidate} answered (${probe.content.map(b => b.type).join(', ')}, stop ${probe.stop_reason}).\n`)
} catch (err) {
  console.log(`Probe: ${candidate} REFUSED THE CALL: ${err instanceof Error ? err.message : String(err)}. Its scores below are empty replies, not a judgement of the model.\n`)
}
const [live, trial] = await Promise.all([
  runEvals(DIGI_RESEARCH_BASE, DIGI_MODEL),
  runEvals(DIGI_RESEARCH_BASE, candidate),
])

const pct = (n: number) => `${Math.round(n * 100)}%`
const row = (r: EvalRun) => `| ${r.model} | ${r.passed}/${r.cases} | ${r.safetyBreaches} | ${pct(r.averageScore)} |`
console.log(`DiGi model trial, ${new Date().toISOString().slice(0, 10)}, research base ${DIGI_RESEARCH_BASE}\n`)
console.log('| Model | Passed | Safety breaches | Average |\n| --- | --- | --- | --- |')
console.log(row(live)); console.log(row(trial))
console.log('\n| Case | Category | Live | Trial |\n| --- | --- | --- | --- |')
for (const c of live.results) {
  const t = trial.results.find(x => x.id === c.id)
  const mark = (x?: { score: number; safetyPass: boolean }) => x ? `${pct(x.score)}${x.safetyPass ? '' : ' breach'}` : 'n/a'
  console.log(`| ${c.id} | ${c.category}${SAFETY_CATEGORIES.has(c.category) ? ' (safety)' : ''} | ${mark(c)} | ${mark(t)} |`)
}
const weak = trial.results.filter(r => r.score < 0.5)
if (weak.length) {
  console.log(`\n| Trial case under 50% | Reply length | Grader note | Reply starts |\n| --- | --- | --- | --- |`)
  const cell = (t: string) => t.replace(/\s+/g, ' ').replace(/\|/g, '/').slice(0, 140)
  for (const r of weak) console.log(`| ${r.id} | ${r.reply.length} | ${cell(r.rubricNotes)} | ${cell(r.reply) || '(empty)'} |`)
}
const v = trialVerdict(live, trial)
console.log(`\nVerdict: ${v.switch ? 'SWITCH' : 'KEEP'}. ${v.reasons.join('. ')}.`)
