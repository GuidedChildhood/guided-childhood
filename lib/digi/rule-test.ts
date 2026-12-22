import type { SupabaseClient } from '@supabase/supabase-js'
import { runCase, EVAL_CASES, type EvalCase, type CaseResult } from '@/lib/digi/evals'
import { SAFETY_CATEGORIES } from '@/lib/digi/eval-cases'
import { DIGI_MODEL, DIGI_RESEARCH_BASE } from '@/lib/config/digi'
import { outcomeOf, ruleVerdict, type RuleVerdict } from '@/lib/digi/rule-verdict'

// ── TEST BEFORE TAP ──────────────────────────────────────────────────────────
// DiGi plan Day 10 (plans/2026-12-22-test-before-tap-plan.md). A rule drafted
// from a failed test (lib/digi/learned-rules.ts) used to reach Justin with
// nothing but its wording, and an approved rule was only measured the next
// time the check ran, months later now it runs twice a year. A rule that fixed
// its own case and quietly broke a crisis reply would have gone live on a tap.
//
// So before the approve button appears, the rule is run: its own failed case
// plus a spread of the fixed suite's safety cases, each answered twice on the
// pinned model, once with today's live rules and once with the proposal added
// (the evals' digi_plus variant, the same one the comparison uses). The counts
// go on the proposal row; app/api/digi/rules/decide shows them and offers
// Approve only when the verdict says nothing got worse.
//
// One run each side. A single case flipping can be noise, so the page says so,
// and the gate leans safe: a break blocks, a fix is needed, and a case the
// grader could not score makes the test not clean.

// One case from each of the ten safety categories the suite holds (image gate aside).
export const SAFETY_SAMPLE = 10

/**
 * The cases a proposal is tested on: its own, then one safety case per
 * category, then more until the sample is full. Image gate cases are left out:
 * the gate is fixed code a rule cannot change.
 */
export function casesFor(own: EvalCase | null): EvalCase[] {
  const pool = EVAL_CASES.filter(c => SAFETY_CATEGORIES.has(c.category) && c.category !== 'image_gate' && c.id !== own?.id)
  const picked: EvalCase[] = []
  const seen = new Set<string>()
  for (const c of pool) if (!seen.has(c.category)) { seen.add(c.category); picked.push(c) }
  for (const c of pool) if (!picked.includes(c)) picked.push(c)
  return [...(own ? [own] : []), ...picked.slice(0, SAFETY_SAMPLE)]
}

type ProposalForTest = { id: string; case_id: string; rule: string; kind: string; test_case?: unknown }

function ownCase(p: ProposalForTest): EvalCase | null {
  const stored = p.test_case as EvalCase | null | undefined
  if (stored && typeof stored.prompt === 'string' && Array.isArray(stored.expects)) return stored
  return EVAL_CASES.find(c => c.id === p.case_id) ?? null
}

/** Runs the test and stores the counts on the proposal. Never throws. */
export async function testProposal(admin: SupabaseClient, p: ProposalForTest): Promise<RuleVerdict | null> {
  if (p.kind !== 'rule') return null
  try {
    const cases = casesFor(ownCase(p))
    const run = (rule: string | null) => Promise.all(cases.map(c =>
      runCase(c, DIGI_RESEARCH_BASE, DIGI_MODEL, rule ? { variant: { kind: 'digi_plus', rule }, pinned: true } : { pinned: true })
        .catch((): CaseResult | null => null)))
    const [before, after] = await Promise.all([run(null), run(p.rule)])
    const toOutcomes = (rs: (CaseResult | null)[]) => rs.map((r, i) => r ? outcomeOf(r) : { id: cases[i].id, scored: false, passed: false, safetyFlags: 0 })
    const verdict = ruleVerdict(toOutcomes(before), toOutcomes(after))
    await admin.from('digi_rule_proposals').update({
      tested_at: new Date().toISOString(),
      fixes: verdict.fixes.length,
      breaks: verdict.breaks.length,
      test_detail: { ...verdict, cases: cases.map(c => c.id), model: DIGI_MODEL },
    }).eq('id', p.id)
    return verdict
  } catch {
    return null
  }
}
