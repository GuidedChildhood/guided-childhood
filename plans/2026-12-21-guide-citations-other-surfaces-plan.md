# 21 December 2026: the retired AAP and RCPCH citations, off every other surface

Lane: platform code and email copy, one small PR stacked on PR 2087. No migration.

PR 2087 brought the balance panel up to date. The same two bodies are still
named as current backing for our guide in four live emails, the starter pack
result, and the schools philosophy page.

1. Check what is live: which of the emails have gone out, and whether any copy
   is stored outside the code.
2. Re-verify every line we will newly say at the primary source
   (citation-verifier).
3. Correct `lib/email/templates.ts` (balance teaser, balance reveal, paid 7),
   `lib/email/weekly-programme.ts` (week 19), the rule comments there and in
   `lib/email/method-week.ts`, `app/(marketing)/starter-pack/ResultScreen.tsx`,
   and the RCPCH entry on `schools/app/philosophy/page.tsx`.
4. Check whether any user facing copy rests on the RCPCH comments in
   `StarChartSheet.tsx` and `school-window.ts`.
5. Decide the `11-13` line in `BAND` (a couple of hours beside a 90 minute guide).
6. Founder voice review, extend the screen guide guard, log the decision.
