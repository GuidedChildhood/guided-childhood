# 21 December 2026: the balance report's sources, brought up to date

Lane: platform code, one small PR. No migration.

A citation check found the "Where this guide comes from" panel on the parent
balance report showing two bodies as current that have since moved (AAP 2016,
replaced January 2026; RCPCH 2019, archived 2026) and a closing line that reads
as a summary of bodies who word theirs as caps.

1. Re-verify every line at the primary source (citation-verifier).
2. Update `SCREEN_GUIDE_SOURCES` and the comment above `BAND` in
   `lib/quests/screen-balance.ts`, the closing line in
   `components/balance/BalanceReport.tsx`, and the one other reader of the list
   (`components/setup/SetupQuest.tsx`).
3. Say plainly whether the `BAND` daily minutes still have a basis.
4. Check `/ref-balance` at 390 wide. Log the decision.
