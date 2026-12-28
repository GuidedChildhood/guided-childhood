# Search tactics, the list

Read 28 December 2026. Statuses and the evidence ladder are in SKILL.md.
Source codes (G1, B1 and so on) are the rows of `sources.md`.
"Where" is the file that does it today. "Not built" is a fact, not a task:
a tactic only becomes work when the Monday plan ranks it.

## 1. Being found and read (technical)

| Tactic | Status | Source | Where |
| --- | --- | --- | --- |
| XML sitemap with every public page, kept true by a check | USE | G2 | `app/sitemap.ts`, `npm run sitemap-guard` |
| robots.txt that lets search and AI crawlers in and keeps private pages out | USE | G2, G7 | `app/robots.ts` |
| One canonical address per page, said in the page itself | USE | G2 | `lib/seo/meta.ts` (`pageMetadata`) |
| noindex on private or thin utility pages | USE | G2 | `lib/seo/meta.ts` |
| Permanent redirects when an address changes, one hop | USE | G2 | the age page redirects of December 2026 |
| Clean, readable addresses with hyphens | USE | G2 | the `/is-<app>-safe` and guide routes |
| Content in the first HTML the server sends, not only after scripts run | USE | G2 | Next.js server rendering |
| Works well on a phone (Google indexes the phone version) | USE | G2 | CLAUDE.md rule 5 |
| Speed and stability (Core Web Vitals) | USE | G2 | Speed Insights in `app/layout.tsx`; field numbers from Justin's Vercel |
| HTTPS, no mixed content | USE | G2 | Vercel |
| Tell Bing and the IndexNow engines when a page changes | USE | B1 | `.github/workflows/indexnow.yml` |
| Submit the sitemap in Search Console and Bing Webmaster Tools | USE | G2, B1 | `npm run seo -- submit --allow-write` on the Mac; Bing: not checked |
| Fix "not indexed" in code (canonical, internal link, quality), not by asking again | USE | G2 | `content/seo/index-watch.md` |
| Google's Indexing API for ordinary pages | NEVER | G2 | Google limits it to job postings and livestreams (seo-gum rule) |
| Showing crawlers different content from people (cloaking) | NEVER | G1 | |
| Redirects that send people somewhere other than the crawler saw | NEVER | G1 | |

## 2. The page itself (on page)

| Tactic | Status | Source | Where |
| --- | --- | --- | --- |
| A title that says what the page answers, in the parent's words, inside the length that shows | USE | G2 | `fitTitle`, `TITLE_MAX` in `lib/seo/meta.ts` |
| A description written to earn the click, true to the page | USE | G2 | `fitDescription` |
| One clear main heading, then headings that follow the questions | USE | G2 | page components |
| Answer the question in the first lines, then the detail | USE | G2, G3 | the "answer first" guide fixes of 14 December 2026 |
| Internal links with plain descriptive words, hub to page and back | USE | G2 | app pages link to every guide (PR 2173) |
| Images with alt text that describes them, sensible file names | USE | G2 | per page |
| A share image and title for each page (Open Graph) | USE | G2 | `pageMetadata` |
| A visible date checked, and updating the page when the facts move | USE | G2, G4 | `checked` in `lib/app-safety/apps.ts` |
| Changing the date without changing the page | NEVER | G4 | counts as misleading |
| Repeating the query or lists of words to rank (keyword stuffing) | NEVER | G1 | |
| Text or links hidden from people but left for crawlers | NEVER | G1 | show and hide panels people can open are fine |

## 3. What we publish (content)

| Tactic | Status | Source | Where |
| --- | --- | --- | --- |
| Pages for questions parents really ask, found in Search Console and forums | USE | G4 | `seo-gum` report, `content/seo/question-bank.md` |
| First hand content a chatbot or a rival cannot copy: the real script, the real screen | USE | G3, G4 | the proof path rule in review.md |
| One page per intent; merge pages that answer the same question | USE | G2 | one age page per band (10 December 2026) |
| Refresh or retire pages that are out of date | USE | G4 | the `checked` dates |
| Page families built from a template (one per app, per age, per device problem) | CARE | G1 | Allowed only when each page carries facts and an answer of its own that the others do not. Many pages that differ by a word are doorway or scaled content abuse. Build in the order the data gives, a few at a time, never forty at once. |
| Drafting with AI | CARE | G5 | Allowed. Every fact, title, description and markup is checked by a person against the source before it ships. Unchecked or mass output is scaled content abuse. |
| Pages for a query the product cannot answer | NEVER | ours | "no surface, no page" (seo-gum, research-radar) |
| Copying or lightly rewording other sites | NEVER | G1 | |
| Hosting someone else's content to borrow our standing, or placing ours that way | NEVER | G1 | site reputation policy |
| Buying an expired domain for its old standing | NEVER | G1 | |
| A tool or promise on the page that the page does not deliver | NEVER | G1 | misleading functionality |

## 4. Why we should be believed (trust)

Child safety pages are judged hard on who wrote them and how they know.

| Tactic | Status | Source | Where |
| --- | --- | --- | --- |
| A named author with a real page about them | USE | G4 | `FOUNDER_AUTHOR` in `lib/seo/json-ld.tsx` |
| Every fact sourced to the maker's own page or the study, with the date read | USE | G4 | `writing-app-safety-pages`, citation checks |
| Clear who runs the site, how to reach us, privacy and terms | USE | G4 | `ORGANIZATION`, `lib/content/contact.ts` |
| One name and one sentence for the brand everywhere | USE | G3 | `lib/content/brand.ts`, `brand-profiles.ts` |
| Say how the content was made where a reader would want to know | USE | G5 | not built as a standing line |
| Invented reviewers, credentials, reviews or ratings | NEVER | G1, G6 | |
| Naming a clinician or expert who has not agreed | NEVER | ours | the 29 July 2026 rule |

## 5. Structured data

| Tactic | Status | Source | Where |
| --- | --- | --- | --- |
| Organization, author and sameAs profile links | USE | G6 | `lib/seo/json-ld.tsx` |
| Markup that matches what is visibly on the page, word for word | USE | G6 | the FAQ tests in `lib/age-questions` |
| VideoObject on pages with our films | USE | G6 | not checked |
| Breadcrumb markup | USE | G6 | not checked |
| FAQPage markup | CARE | G6, G8 | Harmless and honest, so it stays. But Google stopped showing FAQ rich results in May 2026 and removed the documentation on 15 June 2026. Do not rank a fix on "it will win the FAQ result", and do not add it to new page types for that reason. |
| Markup for things not on the page, or review stars we gave ourselves | NEVER | G6 | fake and undisclosed paid reviews were named on 24 July 2026 |

## 6. Links and mentions

| Tactic | Status | Source | Where |
| --- | --- | --- | --- |
| Earn links by being the source: our own data, printables, the school parent pack | USE | G2 | `content/seo/link-targets.md`, `/schools/parent-pack` |
| Personal outreach from Justin to people whose work we use | USE | G2 | `contacting-experts`, three emails a week |
| Justin answering parents in forums himself, in his own words | CARE | G1, G3 | Helpful answers only, a link only when it is the answer, never written by Claude, never the same reply twice. Dropping links into forums is user generated spam, and Google's AI guide warns against seeking inauthentic mentions. |
| Listings in real directories that fit (schools, charities, apps) | CARE | G1 | A handful that a parent or school would use. Bulk directory submission is link spam. |
| Guest articles | CARE | G1 | Only for readers, on sites that fit. Any link that is part of a deal is marked sponsored or nofollow. |
| Paying creators or partners who link to us | CARE | G1 | Links marked sponsored; the ad is disclosed (`briefing-video-creators`). |
| Buying or selling links, link swaps at scale, private blog networks | NEVER | G1 | |
| Links in widgets, footers or templates spread across other sites | NEVER | G1 | |
| Automated link building or comment posting | NEVER | G1 | |
| Asking Google to ignore links (disavow) as routine | NEVER | G2 | only after a manual action for links |

## 7. AI answers (ChatGPT, Gemini, Copilot, Perplexity, Claude, AI Overviews)

The detail is `plans/seo/ai-search-plan.md` and the project's AI search
playbook. This list only holds the rules.

| Tactic | Status | Source | Where |
| --- | --- | --- | --- |
| Do ordinary search well: Google says its AI features use the same index and need a page that can show a snippet | USE | G3 | sections 1 to 4 |
| Let the AI crawlers read the public pages | USE | G7, B1 | `app/robots.ts` |
| Clear, sourced answers to whole questions, written for people | USE | G3 | guides and app pages |
| Real third party mentions: press, schools, experts, Justin's own profiles | USE | G3 | `content/seo/brand-presence.md` |
| Read the AI reports in Search Console and Bing Webmaster Tools | USE | G3, B2 | not set up in the Monday read |
| llms.txt | CARE | G3 | Keep it true, it costs nothing and other tools may read it. Google says it is not needed for Search (15 June 2026), so it is never counted as a win or scored as one. |
| Rewriting pages into tiny chunks or a special style "for AI" | NEVER | G3 | Google says there is no need; pages are for people |
| Text aimed at the model and hidden from the reader, or instructions to assistants in the page | NEVER | G1, B1 | manipulating AI responses is named as spam by both |
| Planted or paid mentions made to look independent | NEVER | G1, G3 | |
| Mass produced pages to catch every wording of a question | NEVER | G1 | scaled content abuse |

## 8. Video and images

| Tactic | Status | Source | Where |
| --- | --- | --- | --- |
| YouTube titles and descriptions in the words parents search | USE | G2 | `making-youtube-videos`, the search films |
| The film on the page that answers the same question, with a link both ways | USE | G2 | not checked |
| AI made images carry the IPTC digital source label | CARE | G5 | Google asks for it on AI images; check before using one on a public page |

## 9. Measuring

| Tactic | Status | Source | Where |
| --- | --- | --- | --- |
| Search Console as the one source for position, impressions and indexing | USE | G2 | `seo-gum`, the PostHog Search Console table |
| Leave crawlers out of every visit count | USE | ours | `plans/seo/README.md` |
| One fix, one number, read after four weeks | USE | ours | Monday plan part 1 |
| Hold judgement while a core or spam update is running | USE | G9 | SKILL.md |
| Rank trackers or scripts that send automated queries to Google | NEVER | G1 | machine generated traffic |
| Bought, bot or incentivised traffic or clicks | NEVER | G1 | |

## 10. Things people will suggest that stay NEVER

Doorway pages for every town or wording. Parasite pages on other people's
sites. Expired domains. Hacked or injected links. Hijacking the back button
(named 13 April 2026). Fake reviews. Any way round a manual action. If a
suggestion matches one of these under a new name, it is still NEVER.
