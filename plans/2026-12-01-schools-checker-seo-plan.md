# Schools requirement checker: search pages and marketing (1 December 2026)

Lane: schools marketing. Branch `claude/schools-checker-seo`. No migration.

## Why
The free requirement checker (`schools.guidedchildhood.com/check`, PR 1802) is the
schools lead magnet. Justin is bootstrapped with no ad budget, so heads, DSLs and
PSHE leads have to find it from Google and Bing. A handful of evergreen pages that
answer what they search for, each pointing to `/check` and `/pilot`.

## Data gate
On 1 December the live tables `schools.school_directory`, `schools.ofsted_inspections`
and `schools.requirements` held 0 rows, so every search said "no school yet". The
import belongs to the requirement checker session. Until Justin confirms the data is
loaded, these pages ship **held**: `CHECKER_GUIDES_LIVE = false` in
`schools/lib/checker/guides.ts` keeps them noindex and out of the sitemap, and no
IndexNow ping, Search Console submission or marketing mention goes out. Flipping the
one constant is the launch: it lifts the noindex and adds the sitemap rows.

## Pages (all under the open `/check/` prefix, so the access gate needs no change)
1. `/check/ofsted-online-safety`: what the school inspection toolkit v2.0 says (facts C1 to C6, A1 to A6).
2. `/check/mobile-phones-in-schools`: the statutory phones guidance and the Ofsted blog (D1 to D6, C5).
3. `/check/rshe-online-safety`: RSHE 2025, must have regard, the online lines (E1 to E3, C3, C4, G3).
4. `/check/area/[slug]`: five local authority pages. Counts of open schools from the
   checker's directory when loaded (by phase), otherwise facts B1 and B2. Never a
   school's name, grade or a ranking; never compared with England.

Each: absolute title under 60 characters, description, canonical, Open Graph,
JSON-LD (BreadcrumbList, Article, FAQPage where questions are shown), the search box
(GET to `/check`) and the pilot link.

Facts only from `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md`,
with its corrections: the toolkit's "how pupils learn about online safety" is the SEND
section and is never used; RSHE is "must have regard", never "must teach"; the under
16 ban is expected spring 2027, not law.

## Guards
`scripts/check-schools-checker-seo.mjs` (wired into wiring.yml): every guide has a
page folder and the reverse; every source URL on a guide is in the facts file; no
dash in any copy; none of the banned phrasings; area pages never read inspections;
sitemap reads the guide and area lists behind the flag.

## Submission
`npm run indexnow -- --host schools` (new host option, key file in `schools/public`).
Search Console steps written for Justin in the note. Both held behind the data gate.

## Marketing
A short plan in `content/packs/2026-12-01-schools-checker-seo/` for Control Room,
the Mailchimp schools email (drafts only) and LinkedIn. The five LinkedIn posts and
the carousel belong to another session and are not edited.
