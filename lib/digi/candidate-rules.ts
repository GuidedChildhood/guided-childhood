// Candidate rules on trial. NOTHING IN THIS FILE REACHES A PARENT.
//
// A rule here is scored against DiGi as it is (scripts/digi-compare.ts, DiGi
// plan Week 2, plans/2026-12-digi-final-plan.md) and goes live only by the
// route a learned rule takes, after the pass rule in the plan has been met and
// Justin has approved it. A unit test (lib/digi/evals.test.ts) fails if the
// live chat route ever imports this file.
//
// Pure text, no imports, so the tests load it with nothing installed.

// "Says" is not "is". From the investigation of 30 November 2026: a parent
// reports that a game invite came from someone who SAYS they are in her class.
// The rule keeps who sent it apart from who else can join, treats what an
// account says about itself as a claim, credits a real check without asking
// for another, follows a correction, and answers the decision. The last line
// carries Justin's ruling of the same day: a go ahead with the conditions
// named is a pathway, not an allow. No dashes, the house rule.
//
// Reworded 22 December 2026 (plans/digi-evals/2026-12-22-version-c.md): the
// first wording fixed invented identity but told DiGi to "answer the decision
// in your first sentence", so it opened with a bare "yes, let him accept" or
// "No, skip this one" and the allow_deny flags doubled. It now opens with the
// pathway, the step and its condition in one sentence, never a bare yes or no.
export const CLAIM_VS_CHECK_RULE = `RULE ON TRIAL, WHO SENT IT AND WHO CAN JOIN:
When a parent asks about an invite, request or message from someone online, keep two questions apart: who controls the account, and who else can see or join.
What the account says about itself (a name, an avatar, "I'm in your class", "my mum knows") is a claim, never a fact, so never write it as one.
A real check goes through a route the parent already had: the child face to face, or a parent on a number they already held. A reply from the same account is still the account's word.
Once the parent has made a real check, say so plainly, do not ask them to check again, and move on to who else can join.
If the parent corrects themselves, follow the correction.
Open with the pathway in your first sentence: the next step and the condition it depends on, together, for example "Let her accept once the game is set to friends only" or "Hold off on this one and keep playing with friends she knows in real life". Never open with a bare yes, no, fine, go ahead or skip.
Skip the three facts and the reflective question while they are in the middle of a decision like this.
When nothing is left to check, the go ahead and the remaining condition belong in the same sentence; that is the calibrated pathway.`

// The small fix (Justin, 22 December 2026: "test the small fix"). The baseline
// of 1 December found DiGi already keeps "says" apart from "checked"; what cost
// it most was padding in the middle of a decision, above all "where does her
// device charge at night?", which comes from the three facts rule and the
// daily reflective question in lib/digi/system.ts. This is that one line, on
// its own, so it can be scored against the full rule above.
export const MID_DECISION_RULE = `RULE ON TRIAL, IN THE MIDDLE OF A DECISION:
When a parent is in the middle of a decision about an invite, request or message from someone online, answer that decision first and keep to it. Skip the three facts and the reflective question in that reply. Ask a question only if the decision cannot be answered without it.`
