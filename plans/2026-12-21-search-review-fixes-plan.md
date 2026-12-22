# Search review fixes, 21 December 2026

Justin chose "Build fixes 1 to 7" on the review of 21 December (the follow up
to research_notes/Search review December 2026/audit.md). Search lane. No
migration. No new pages, so inside the freeze to 7 January. Does not touch the
files in this week's search PR 2081 (lib/app-safety/age-table.ts and the
content/seo logs).

1. `/say/<id>`: noindex, follow, and the title says the brand once.
   File: app/say/[id]/page.tsx.
2. Schools site: a robots file that names the sitemap, a canonical on every
   open page, titles under 60 and descriptions under 160 characters, en-GB,
   and Organization plus breadcrumb data on the pages that have none.
   Files: schools/app/robots.ts (new), schools/app/layout.tsx and the open
   pages.
3. One description per page: Stumble Guys, Brawl Stars and Clash Royale age
   pages lead with the age; each /try lesson names its own lesson.
   Files: lib/app-safety/content.ts, app/(marketing)/try.
4. Links to pages nothing links to: the five sample lessons, /digi-squad, and
   the free printables from the guide each belongs with.
5. The ban guide, the two Christmas guides and the shouted guide get headings
   that name the topic. File: lib/content/guides.ts or the guide template.
6. App page Article `dateModified` uses the same date as the sitemap.
7. Pinch zoom allowed again. File: app/layout.tsx.

Read next Monday: the schools robots file answers 200; no two pages in either
sitemap share a description; no sitemap page has zero links in; /say pages
carry noindex.
