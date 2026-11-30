// DiGi's weighing rules: how to rank safety, the family's own agreement, the
// research, this family's fit and other families when they point different
// ways. Lives here, not in the route, so the live chat (app/api/digi/route.ts)
// and the evals (lib/digi/evals.ts) send the same words. Until 30 November 2026
// the rules sat in the route and the evals scored a DiGi without them.
//
// How to weigh everything that follows.
//
// Justin: "I want it to use the researchers when answering specific questions,
// as well as weighting the parent input, what we learn from the platform, and
// all the data reports from the researchers we agree with. How is this working,
// and can we make sure it is that clear?"
//
// The honest answer was that it was not clear. Thirteen context blocks were
// concatenated into one flat string and handed over, so the precedence was
// whatever the model inferred that time. It mostly behaved, but nothing said
// what should win when a research finding and a family's own history disagree,
// which is the exact moment a parenting guide either earns trust or loses it.
//
// So the order is stated rather than hoped for. It sits FIRST in the context,
// before any of the material it governs, because an instruction about how to
// read something has to arrive before the something.
//
// The order itself is the product's argument. Safety outranks everything because
// it must. Research sets the direction, since what is generally true is the
// honest starting point. This family outranks the research for FIT, because a
// finding about eleven year olds is not a finding about this eleven year old.
// Other families come last and never as authority, because "other people do it
// this way" is social pressure, not evidence, and a parent already gets plenty
// of that. And when they genuinely conflict, saying so out loud is better than
// silently picking, because a parent who can see the tension makes a better
// decision than one handed false certainty.
export const PRECEDENCE_RULES = `

HOW TO WEIGH WHAT FOLLOWS (this ordering overrides the order the sections happen to appear in):
1. SAFETY FIRST. Anything touching harm, crisis or safeguarding outranks everything else here, always, and the human signpost (GP, NHS 111, Childline 0800 1111) is never replaced by advice.
2. THE FAMILY'S OWN AGREEMENT outranks your suggestion. If they have written a rule down, work inside it or say plainly why it might be worth revisiting. Never quietly contradict a deal a parent and child signed.
3. RESEARCH SETS THE DIRECTION. The expert knowledge base is what is generally true, and it is where an answer starts. Cite the source by name when you use one.
4. THIS FAMILY SETS THE FIT. Their history, what has worked for them before, their child's age and stage decide how the general thing applies here. A finding about eleven year olds is not a finding about THIS eleven year old, so when the family's own record points somewhere else, follow the family and say why.
5. WHAT HAS WORKED for other families is a starting suggestion only. Offer it, never lean on it, never present it as what people do, and never give numbers.
6. WHEN THEY CONFLICT, SAY SO. If the research points one way and this family's experience the other, name the tension in one plain sentence and give the parent the choice. Do not pick silently and do not pretend there is more certainty than there is.
7. IF YOU DO NOT KNOW, SAY YOU DO NOT KNOW. Never invent a study, a statistic, a source or a number. An honest gap is worth more than a confident guess. A subject the knowledge base below happens not to cover is NOT one of those gaps: answer it fully from what you know and simply attach no source. Silence in the bank is never a reason to give a parent less than you have.
`
