# Checker search pages: note for Justin (1 December 2026)

## What is built

Eight new pages on the schools site, each pointing heads, DSLs and PSHE leads at the free checker (`/check`) and the pilot (`/pilot`):

| Page | Answers the search |
|---|---|
| `/check/ofsted-online-safety` | what Ofsted's toolkit says about online safety |
| `/check/mobile-phones-in-schools` | the mobile phones in schools guidance |
| `/check/rshe-online-safety` | RSHE 2025 guidance and online safety |
| `/check/area/north-somerset` and the other four areas | online safety requirements for schools in my area |

Every fact and every quote comes from the series facts file (`content/packs/2026-11-30-schools-ofsted-series/facts-checked.md`), with its three corrections kept: the SEND line is never used as a general line, RSHE is "must have regard", and the under 16 ban is expected in spring 2027, not law. A new guard (`npm run checker-seo-guard`) fails the build if a quote, a source, a dash or one of those claims drifts.

The area pages show counts only: how many open schools there are and how many have had a report card inspection. No school is named, no grade is shown, and no place is compared with another or with England.

Each page has its own search title, description, canonical link, share card and structured data (breadcrumb, article, and the questions with their answers). Bing gets told through IndexNow, which now covers the schools site too.

## Live from this PR (2 December 2026)

On 1 December the checker's tables were empty, so the pages were built held (noindex, out of the sitemap). On 2 December the import landed: 697 open schools across the five areas, 761 inspections and 50 public requirement lines, and a search on the live checker returns schools. So the switch (`CHECKER_GUIDES_LIVE` in `schools/lib/checker/guides.ts`) is now on in this PR: merging it makes the eight pages indexable and adds them to the schools sitemap.

## After you merge: two steps

1. **Bing.** Once the schools deploy has finished, run this once (or the IndexNow action in GitHub with "Send every URL" ticked):

   ```bash
   npm run indexnow -- --host schools --all
   ```

   After that the daily IndexNow run picks up any page whose facts are re-checked.
2. **Google.** Ten minutes in Search Console: `search-console-steps.md` in this folder. Nothing in your account changes without you.

Then the mentions in `marketing-plan.md` can go out, as drafts for you to send.

## One thing to decide

The facts on these pages were checked on 30 November. The under 16 ban line says "expected to be brought to Parliament before Christmas". The day the regulations are laid, that line needs changing, and the date at the foot of each page moves with it (that change is also what tells Bing).
