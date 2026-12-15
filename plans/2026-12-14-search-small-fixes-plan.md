# Search small fixes, 14 December 2026

Source: `research_notes/Search review December 2026/audit.md` (findings 2, 3, 4
and 7). Justin, 14 December: "revue all the best latest seo google etc
techniques ... and fix anyhting we nnned". No new pages (freeze to 7 January
2027); every change below is to a page or file that already exists.

## What is built

1. **Robots: the handoff links stop being 1,282 addresses to fetch.**
   `app/robots.ts` disallows `/starter-pack?age=`, `/starter-pack?app=` and
   `/starter-pack?worry=`. Not the whole `/starter-pack?`: `?src=`, `?utm_` and
   `?next=` are the addresses that get shared, and LinkedIn and Facebook read
   robots before drawing a link preview. The links keep working for parents.
2. **Guides carry the founder as author, as the app pages do.** Person author,
   `datePublished` and `image` in the Article block; the author card on the
   page with a guide wording. Each guide gets a `published` date from the
   commit that first shipped it.
3. **Changed pages say they changed.** `updated` moves to 14 December on the
   two guides rewritten today. App pages date their sitemap entry and
   `dateModified` by the later of the facts check and the last change to the
   template; the visible "Checked" date stays the day the facts were read.
4. **Small leaks.** `lang="en-GB"`; noindex on the sign in pages; a canonical
   on `/say/<id>`.

## Not in this PR

- The rewrite of the 19 short guides (finding 1). Needs Justin's yes on showing
  one script in full per guide, and his voice.
- The author card on the phone, screen time and device templates.
- Duplicate descriptions on three games, the homepage `<main>`, pinch zoom.
- Anything on the age keepers (frozen until 20 January).

## After deploy

Run the IndexNow workflow once with `all`, so Bing hears about the 177 pages
changed today.

## Read

24 December with the redirect read: are `/starter-pack?` addresses leaving the
Crawl stats, and has any guide moved out of "Discovered, currently not indexed".
