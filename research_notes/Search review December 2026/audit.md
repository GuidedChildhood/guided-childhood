# Search audit, guidedchildhood.com, 14 December 2026

Read only audit. Nothing in the repo was changed except this note.

**How it was done.** Code read in the repo. Every number about rendered pages
comes from the prerendered HTML in `.next/server/app` (a local build dated
10 December 11:45, after the age page cut, before today's PR 1987), parsed
with a script: 303 public pages, of them 24 guides, 46 app hubs, 129 kept age
pages. Six live pages fetched through WebFetch (home, `/is-roblox-safe`,
`/is-roblox-safe-for-9-year-old`, `/guides`, `/guides/phone-and-homework`,
`/sitemap.xml`). Eight web searches plus Google's own documentation pages.

**The customer this is judged against.** A UK parent of a 4 to 16 year old who
is tired of policing without a plan, and every page ends at the stage check.
The guides are the family that speaks to that parent (the nightly argument,
the words to say). The app pages bring a lookup ("is Roblox safe"). So a guide
that is found is worth more per visit than an app page that is found.

---

## Fix now, no new pages

### 1. The guides mystery: nothing is blocking them. They are the thinnest pages on the site and they are shaped like a funnel door

**What is wrong.** `app/(marketing)/guides/[slug]/page.tsx` (whole template)
and `lib/content/guides.ts` (the 24 entries, from line 70).

**What was ruled out (verified in the built HTML and live).**
- Robots meta is `index, follow`. No noindex anywhere in the guide route, no
  `X-Robots-Tag` in `vercel.json` or `middleware.ts`.
- Canonical is the page's own www address (`lib/seo/meta.ts:110`).
- `app/robots.ts` allows `/guides`.
- All 24 are in the live sitemap with a lastmod (`app/sitemap.ts:49`).
- The body is server rendered static HTML (`generateStaticParams`,
  `dynamicParams = false`). No client only content.
- Internal links are fine: home links 4 guides and `/guides`, `/guides` links
  all 24, every app page links up to 3. Inlinks per guide: fewest 4, median 14.

**The evidence for what it is.**
- Words that are the guide's own prose (intro, what works, why, younger,
  steps), counted from the data file: **median 136**. 19 of the 24 sit between
  109 and 155 words. Only the ban guide, the three Christmas guides and the
  shouted guide pass 400. App hubs carry 1,238 to 2,126 words in `<main>`.
- `/guides/phone-and-homework` renders 342 words in `<main>`. About 124 are
  prose. The rest is template: the age picker, two link lists, the locked
  script titles and the call to action. 13 of its 30 links go to
  `/starter-pack` (the age tiles, `page.tsx:126`).
- The answer itself is one sentence of 27 words, and it names product
  features rather than answering: "a protected school hours window in code,
  and the homework decoder" (`lib/content/device-issues.ts:331`). The words a
  parent came for are shown as locked titles (`page.tsx:192` to `205`).
- Seven H2s are the same on every guide and none names the topic: "What
  works", "How old is your child?", "Why it keeps happening", "If your child
  is younger" (`page.tsx:119`, `145`, `148`).
- No byline, no author card, no date published. The Article schema credits
  the organisation (`page.tsx:93`). The app pages got all of that on
  10 December; the guides did not.
- `content/seo/index-watch.md` (7 December): the three oldest guides, live
  since 2 November, were "Discovered, currently not indexed". Google had known
  the addresses for five weeks and had not fetched them. The other 21 were in
  no bucket at all, so most likely not processed yet.
- 16 guides went live on 28 and 29 November, the two days the site wide fall
  began.

**The reading.** Zero impressions most likely means "not in the index", not
"indexed and ranked low". Google's spam policy lists "pages generated to
funnel visitors into the usable or relevant part of a site" under doorway
abuse, and its people first guidance asks whether a page gives "a substantial,
complete, or comprehensive description of the topic". A 130 word page whose
largest block is 13 links into one funnel, on a three week old site that had
just published 280 templated pages, reads as low priority to fetch.
Thinness explains the 19 short guides. It does **not** explain the five long
ones (400 to 613 words, live 28 November to 8 December); those point to the
site level pull back and to age, and need the check below.

**Fix (edits to existing pages, so inside the freeze).**
1. Confirm first, two minutes: Search Console URL inspection on
   `/guides/screen-time-arguments`, `/guides/phone-and-homework` and
   `/guides/uk-social-media-ban-2027`. "URL is not on Google: Discovered" or
   "Crawled, currently not indexed" settles it either way.
2. Rewrite the 19 short guides in place to a full answer of 600 to 900 words,
   five a week, starting with the ones that match the perfect customer:
   `screen-time-arguments`, `meltdown-when-screen-time-ends`,
   `phone-in-bedroom-at-night`, `when-should-my-child-get-a-phone`,
   `what-age-social-media`. Each needs: the answer in plain words with no
   product names in it, what to try tonight in steps, what changes by age,
   what not to do, two or three sources, and **one script shown in full** (the
   free ones `/say/<id>` already shows in public). Needs Justin's yes, because
   it moves the free and paid line for one script per guide.
3. Make the H2s carry the topic ("Why homework takes three hours with a phone
   on the desk"), and move the age picker below the full answer.

**Expected effect.** This is the family that brings the parent with the
nightly fight, so it is the most relevant traffic the site can earn. Realistic
aim: guides start appearing in Search Console within four to six weeks of a
recrawl. Head terms ("when should my child get a phone") will still be held
by NSPCC and Internet Matters; the win is the long question wordings.

**Effort.** Large in writing time (Justin's voice, founder-voice-review),
small in code.

### 2. 1,282 parameter addresses into the stage check, against 287 real pages

**What is wrong.** `lib/seo/stage-start.ts:76` (`startHref`) and
`lib/app-safety/handoff.ts:95` (`checkHref`) build
`/starter-pack?age=9&app=roblox&worry=game_chat` links, rendered as plain
followed links by `components/marketing/StageStart.tsx:49` and
`components/app-safety/AppSafetyPage.tsx:142`.

**Evidence.** Across the 303 built pages there are 1,282 distinct
`/starter-pack?...` addresses. `/starter-pack` is the most linked target on
the site (1,865 links; next is `/app-safety-guide` at 553 and all guides
together at 469). Every one canonicalises to `/starter-pack`, an 86 word
interactive page, so Google must fetch each variant to learn it is a copy.
Google's crawl guide says crawl demand follows "perceived inventory" and to
focus "crawling on unique content rather than unique URLs", and names sites
with many "Discovered, currently not indexed" pages as the ones this matters
for. It is also the funnel pattern in finding 1, on every templated page.

**Fix.** One line in `app/robots.ts:12`: add `/starter-pack?` to the
disallow list (the plain `/starter-pack` stays open; the links keep working
for parents, so the 19 percent handoff is untouched). Cleaner later: carry
the age and worry after a `#`, which Google ignores; the page already reads
them in the browser (`starter-pack/page.tsx:92`).

**Expected effect.** Googlebot's visits go to guides and hubs instead of
copies of one form. No traffic change on its own; it removes a drag on
finding 1. **Effort:** small.

### 3. The author and trust signals stop at the app pages

**What is wrong.** Organisation as author, no visible byline:
`app/(marketing)/guides/[slug]/page.tsx:93`,
`components/age-questions/PhoneAgePage.tsx:38`,
`components/age-questions/ScreenTimeAgePage.tsx:42`,
`components/device-setup/DeviceSetupPage.tsx:104`. No Article on the site has
`datePublished` or `image` (`components/app-safety/AppSafetyPage.tsx:97`).

**Evidence.** Built HTML: guide Article has `author: {@id: #organization}`;
the app page has the Person. Google's guidance: "Do pages carry a byline,
where one might be expected?" and, for topics touching safety, "trust is most
important". The author card's honest line (a parent, "not a researcher or a
clinician") is the right claim for a non clinician: experience, with every
fact sourced.

**Fix.** Reuse `AuthorCard` and `FOUNDER_AUTHOR` on the guides and the three
other templates, with a guide wording (what is sourced, what is a parent's
guidance). Add `datePublished` and `image` to each Article block.

**Expected effect.** Same trust footing on every family; it supports
indexing of the guides rather than adding traffic by itself. **Effort:**
small.

### 4. Changed pages do not tell Google or Bing they changed

**What is wrong.** `app/sitemap.ts:49` dates a guide by `updated` and
`app/sitemap.ts:77` to `79` dates app pages by `checked`. Neither moved today.

**Evidence.** Live sitemap, fetched 14 December:
`/guides/child-got-round-parental-controls` and
`/guides/child-talks-to-ai-chatbot-like-a-friend` both still say 2026-11-28
though their openings were rewritten today (`lib/content/guides.ts:400`,
`431`). `/is-roblox-safe` says 2026-11-22 though all 175 app pages gained a
question today. `scripts/indexnow.mjs` only sends pages whose lastmod is in
the last two days (`.github/workflows/indexnow.yml:53`), which is why this
week's plan reads "IndexNow has nothing waiting": 177 changed pages, none
sent. Google recommends lastmod where content is updated.

**Fix.** Bump `updated` on the two guides. Give app pages a second date for
real content changes (the newest of `checked` and a template revision date)
and use it for lastmod only; the visible "Checked 22 November" stays true.
Then run the IndexNow workflow once with `all`.

**Expected effect.** Faster recrawl of the pages just improved, on Bing
straight away (which feeds Copilot and ChatGPT search). **Effort:** small.

### 5. Google's AI answers: there is now a Search Console switch, and nobody has looked at it

**What is wrong.** Not in code. Google's May 2026 guide says a site must be
"included in Search generative AI features in Search Console" as well as
indexed and eligible for a snippet. The control was announced 3 June 2026.

**Evidence.** Google's guide and blog post (links below). I could not find
whether a site is in by default. The root layout already allows full snippets
(`app/layout.tsx`, `max-snippet: -1`), and nothing in the repo blocks Google.
The weekly scout's 0 of 37 citations is what 33 pages shown a day looks like;
the same guide says llms.txt, chunking and special schema are not needed, and
that "non-commodity" content with a first hand view is what gets used.

**Fix.** Justin: one screenshot of that setting. While there, the Crawl stats
report (Settings), and in Bing Webmaster Tools the AI Performance report
(live since February 2026) and the indexed count.

**Expected effect.** Rules out a silent exclusion; gives the first real Bing
and Copilot figures. **Effort:** small, Justin only.

### 6. FAQ schema earns nothing in Google now, and on guides it does not match the page

**What is wrong.** `lib/seo/json-ld.tsx:69` (`faqPage`) is on about 230
pages. On guides the questions in the schema ("Why does this keep
happening?", "How can I get ahead of this with a younger child?",
`page.tsx:73` to `81`) are not the headings a visitor sees.

**Evidence.** Google's changelog: FAQ rich results "will no longer appear in
Google Search starting May 7, 2026". HowTo went in 2023. Dataset markup
(`/app-age-limits`) is read only by Dataset Search. Still producing something:
Breadcrumb, Article, Organization, ProfilePage.

**Fix.** Keep the markup (harmless, and other engines read it) but stop
counting it as a lever. On guides, make the visible H2s the same questions
the schema carries, which is the heading fix in finding 1.
**Expected effect:** none on volume; removes a mismatch. **Effort:** small.

### 7. Small leaks, one pass

- **Language.** `app/layout.tsx:129` says `lang="en"` on all 301 pages; Open
  Graph already says `en_GB`. Change to `en-GB`.
- **Six pages share the default title and have no canonical or noindex:**
  `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/get-started`
  (and `/onboarding`, which robots already blocks). Add `noindex` in the
  `(auth)` layout and on `/get-started`.
- **`/say/<id>`** (30 linked from app pages) has no canonical
  (`app/say/[id]/page.tsx:75` to `87`).
- **Same description on every page of one app:** Stumble Guys (5 pages),
  Brawl Stars (3), Clash Royale (3). `fitDescription` cuts
  `directAnswer` (`lib/app-safety/content.ts:51`) back to the same first
  sentence.
- **The homepage has no `<main>` element** (`app/page.tsx`), and
  `maximumScale: 1` (`app/layout.tsx:124`) stops pinch zoom, an accessibility
  fail rather than a ranking one.

**Expected effect.** Tidiness and a clear UK signal; no visible traffic
change. **Effort:** small.

---

## After 7 January

### 8. The kept age pages are still mostly their hub, word for word

**What is wrong.** `components/app-safety/AppSafetyPage.tsx:269` to `356`
prints the hub's setup steps, controls, design section and questions again on
every age page.

**Evidence (built HTML, 129 pages).** Median age page: 1,568 words in
sentences, of which 967 (62 percent) are identical to its own hub, 268 are
shared with five or more other age pages, and 333 (21 percent) are its own.
Five word overlap between an age page and its hub: median 0.66. Between two
kept ages of one app: median 0.58, 76 of 161 pairs over 0.6. 23 apps keep
four age pages each (under 12, 12, 13, 14 or 15), which is 92 of the 129.
Google's doorway wording: "substantially similar pages".

**Fix.** Do nothing before the 24 December and 20 January reads, or the cut
of 10 December cannot be judged. If the hubs are still falling on 20 January:
strip the repeated hub blocks from age pages and link to the hub's sections,
leaving each age page the 300 to 800 words only it says.

**Expected effect.** Removes the remaining made at scale pattern; protects
the hubs, which are what Google kept. **Effort:** medium.

### 9. There is no page on the site about who writes it

**What is wrong.** `lib/seo/json-ld.tsx:29` and
`components/app-safety/AuthorCard.tsx:26` send the author to LinkedIn. No
`/about` route exists under `app/(marketing)`.

**Evidence.** Google: a byline should lead to "background about them and the
areas they write about". ProfilePage is a supported type.

**Fix.** One `/about` page: Justin, why he built it, how app facts are
checked and dated, how to report an error. ProfilePage schema; point the
Person `url` at it and keep LinkedIn in `sameAs`. It is a trust page, not a
search page, so Justin may judge it outside the freeze.

**Expected effect.** The on site half of the trust signal for a non
clinician founder. **Effort:** medium.

### 10. Guide topics: stop aiming at the head terms

**What is wrong.** `lib/content/guides.ts`: several guides target the most
contested questions in the field, and two pairs stand on the same issue row
(`first_phone` at lines 137 and 250, `in_game_spending` at 172 and 260).

**Evidence.** The app pages reached position 8 to 11 on long, specific
wordings with few answers. Inference, not measured: I did not read the
results pages for the guide questions.

**Fix.** After finding 1 lands, choose new guide topics only from wordings
already seen in Search Console or the question bank, and give each of the
paired guides its own body.

**Expected effect.** Guides that can be shown at all, to the parent with
that exact problem. **Effort:** medium.

### 11. Brand searches and mentions

**Evidence.** Not a documented Google signal. One vendor study (Ahrefs, 75,000
brands) found mentions in AI Overviews track branded web mentions (0.664)
more than anything on the page; correlation only.

**Fix.** Nothing to build. It is one more reason for the earned links work
already planned, and for posts that name "Guided Childhood" and the stage
check so parents search for it. **Effort:** none in code.

---

## What Justin's Search Console showed, 14 December

Three things the audit could not see, read the same afternoon.

- **URL Inspection, `/guides/screen-time-arguments`: "Discovered, currently
  not indexed".** Found through the sitemap and linked from the home page.
  Google knows the page exists and has not fetched it. Finding 1 stands.
- **Search generative AI: Include.** The default, unchanged. Nothing to do.
- **Crawl stats, 22 November to 12 December** (the export, 6,575 requests):
  - Nothing technical is in the way. 98.7 percent answered OK, 0.3 percent not
    found, 1.1 percent redirects, every host "No problems", responses in 108
    to 277 ms. robots.txt valid.
  - 5,059 of the requests (77 percent) came on one day, 23 November. Leave that
    day out and Google asks for about 70 files a day, falling: 5 to 130 a day
    in December.
  - 94.5 percent of requests are Refresh and 5.5 percent Discovery. Google is
    rechecking what it has and spending almost nothing on finding new pages.
  - Only 9.3 percent of requests are HTML, about 610 pages in three weeks for
    a site of some 290 addresses. 64 percent are "Other file type" and 22
    percent JavaScript.
  - Reading: a quality judgement, as the audit said. Google can reach
    everything and chooses not to look further.
- **Still open: what the "Other file type" requests are.** The export gives
  ratios and no addresses. If the examples under that row are `?_rsc=`
  addresses (the data files Next.js loads between pages) or the
  `/starter-pack?` hand offs, the 23 November burst was Google crawling
  plumbing, and a robots rule would stop it. One click on that row in the
  report shows which. Compare on 24 December either way.

## What I could not verify

- **Whether any guide is indexed.** No Search Console access. Finding 1 rests
  on the 7 December export and the page evidence. The URL inspection settles it.
- **Live `<head>` tags.** WebFetch returns the page as text, so title,
  canonical, robots and JSON-LD were read from the 10 December local build,
  not the live response. Live content and structure matched the build.
- **Whether Googlebot is fetching the `/starter-pack?` addresses.** The Crawl
  stats export of 14 December gives ratios only; the example addresses under
  "Other file type" would settle it (see above).
- **The default of the AI features setting**, and anything in Bing Webmaster
  Tools.
- **Core Web Vitals.** No field data in the repo. Thresholds are unchanged:
  LCP 2.5 seconds or less, INP 200 ms or less, CLS 0.1 or less, at the 75th
  percentile. A site this new probably has too little Chrome traffic to have
  field data at all, so it is unlikely to be a factor yet.
- **The 307 from guidedchildhood.com to www** noted on 7 December: could not
  test from here whether it is now a 308.
- **The live sitemap count.** WebFetch counted about 287 addresses and 128
  age pages by hand; the build has 129.
- Several 2026 claims about Google came from trade press where Google's own
  page did not state them; those are marked by source below.

## Sources

- Google, spam policies (scaled content abuse, doorway abuse): https://developers.google.com/search/docs/essentials/spam-policies
- Google, creating helpful, reliable, people first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google, optimising for generative AI features (May 2026): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google, new controls for website owners (3 June 2026): https://blog.google/products-and-platforms/products/search/new-controls-website-owners/
- Google, FAQ structured data and changelog: https://developers.google.com/search/docs/appearance/structured-data/faqpage
- Search Engine Land, FAQ rich results ended: https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957
- Google, simplifying the results page (June and November 2025): https://developers.google.com/search/blog/2025/06/simplifying-search-results and https://developers.google.com/search/blog/2025/11/update-on-our-efforts
- Google, crawl budget guide: https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget
- Search Engine Roundtable, Mueller on discovered and crawled, not indexed: https://www.seroundtable.com/google-crawled-discovered-currently-not-indexed-42507.html
- web.dev, Core Web Vitals thresholds: https://web.dev/articles/defining-core-web-vitals-thresholds
- Bing, AI Performance in Webmaster Tools (February 2026): https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- Ahrefs, AI Overview brand correlation study: https://ahrefs.com/blog/ai-overview-brand-correlation/
