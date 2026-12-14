# GDC 105. Six months in, more parents did not know

Claimed 14 December 2026, Monday LinkedIn pass. v1. Not approved, not posted.

- **Job:** recruit strangers. Opening: a number inside a complete sentence that cuts against what the reader expects (the rule was meant to give parents back control).
- **Lane:** the ban, ban neutral. Kept a week clear of 074, 099 and 100.
- **CTA type:** none (the question does the work; 104 uses the profile, never the same ask two posts running).
- **Suggested slot:** Tue 29 Dec 12:30.
- **Proof path:** the script "The account they already have is going to have to go" (`supabase/migrations/153_three_missing_scripts.sql`) and the daily check in (`components/daily/ConcernCheckIn.tsx`).

## Post

Six months into Australia's under 16 rules, more parents did not know their child was using social media than before they began.

eSafety, the regulator, is following 1,427 children aged 10 to 15 with a parent. The share of parents who didn't know their child was on social media went from 23.2 percent to 28.4 percent. Nearly all of that rise was in the 13 to 15 year olds.

To be fair to the rules, the same report has good news. Fewer children held a restricted account, and more said they hadn't argued with their parents about time online. Some families will say that's the point. They may be right.

It's a parent's own report with no comparison group, so it proves nothing on its own, but it fits something most of us remember from being teenagers ourselves: an account you're not allowed to have is an account you don't mention at tea.

The UK's version starts on 26 May. Whatever you think of it, the talk at home is the part no regulator can do, including the one where an account has to go.

If your child had an account they weren't allowed, would they tell you?

## First comment

eSafety, Social Media Minimum Age evaluation, Six Months On (December 2026): https://www.esafety.gov.au/sites/default/files/2026-12/SMMA-evaluation_Six-Months-on.pdf

## Checks

- Words: 198. Hook 128 characters, a complete sentence.
- Zero links in the body. No pointer to the comments. No founder scene.
- Guard PASS (`npm run ai-tells`), unicode dash regex 0, rhythm meter adjusted (sentence spread now near his).
- Figures (citation verifier, 14 Dec): 1,427 children aged 10 to 15 with one parent; "did not know their child was using social media" 23.2 to 28.4 percent; 13 to 15s 14.3 to 23.1, 10 to 12s 34.0 to 35.1; not argued about time online 36.7 to 42.3. **eSafety blocks automated reading (403): Justin, open the PDF and confirm the 23.2 and 28.4 and the base before posting.** The account figures (49.3 to 42.3) came only from secondary sources, so the post says "fewer" without a number.
- Ban neutral per THE-STORY.md. Never "the ban failed" (do not say list, `briefings/2026-12-13-australia-ban-one-year.md` in PR 1983).
- Hostile reader: descriptive, no control group, seasons differ between waves, panel attrition. Wellbeing was "largely stable" (distress slightly down, d -0.07): if someone raises it, agree.
