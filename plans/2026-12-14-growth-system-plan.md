# 14 December 2026: growth system upgrade, audit and plan

Justin asked for an audit of the growth system across data, design, content
and software, filling gaps only, then a plan ordered by impact on sign ups.
This file is the audit and the plan. Nothing is built until he approves.

Context worth holding: five accounts in five weeks, none since 30 November;
Google impressions fell from about 7,500 a day to 192 between late November
and 11 December. Reach is the bottleneck, not the stage check page (rebuilt in
PR 1980). So reach and measurement items rank first.

## Step 1: the audit

| Item | Status | Where it lives |
|---|---|---|
| **Data** | | |
| Own search data and weekly SEO loop | Have it | `.claude/skills/seo-gum` (Search Console via gum), `plans/seo/README.md`, the Monday plans in `plans/seo/`, `content/seo/index-watch.md` |
| Competitor adverts | Have it | `.claude/skills/ad-studio` (+ `ad-library-watchlist.md`, `content/ads/swipe`, `results-log.md`) |
| Competitor keywords and rankings | Partly | One manual teardown, `plans/seo/2026-12-02-competitor-teardown.md`; `review-competitor-watch` agent reads the web. No ranking data source |
| AI visibility (do assistants name us) | Partly | `ai-search-scout` agent + `content/seo/ai-prompts.json` (37 questions) + dated logs in `content/seo/ai-visibility/`. But every run is a WebSearch stand in: no engine API key is saved, so ChatGPT, Claude, Gemini and Perplexity have never actually been asked |
| One weekly numbers report (views, saves, sign ups, stage checks, sales) | Partly | Pieces in four places: `/api/admin/product-pulse` and the review board pulse (in app behaviour), PostHog visits in the AI search log, LinkedIn screenshots in `content/analytics/`, Stripe nowhere weekly. No single page |
| **Design** | | |
| Swipe file the frontend skill reads | Partly | `design-refs/` has four notes files; Mobbin MCP is the live source. The frontend skill does not point at the folder, and there are no saved screens |
| Design canvas before code (Paper MCP) | Missing | Not connected |
| **Content** | | |
| One recording a week into posts, carousel and clips | Partly | All the parts exist (`talking-head-video`, `reel-engine`, `content-engine`, `sb-carousel`, `silent-ugc`) but nothing chains them from one recording |
| Title and structure check against outlier videos (vidIQ) | Missing | Not connected. `viral-post` covers LinkedIn only |
| Thumbnails from real brand assets only | Have it (rule) | `brand/GDC_SOCIAL_VISUAL_SYSTEM.md`, CLAUDE.md routing; no thumbnail step in the video skills |
| One review queue, approve in one sitting | Partly | `social-week` pinned "GDC posts" page covers Instagram and Facebook; LinkedIn, newsletter, videos and ads each have their own place |
| What worked written back into the skills | Partly | `linkedin-week` Friday review, `ad-studio` results log, `content/analytics/`; each skill keeps its own, nothing rolls up |
| **Software** | | |
| Guards on anything new | Have it | ~150 `scripts/check-*.mjs`, wiring, ai-tells, design-tells, context-guard, review.md |
| "One off or forever?" so a correction updates the skill | Partly | Voice corrections go to `content/brand-story/voice-bible.md` (founder-voice-review). No general step for skill, design or process corrections |

## Step 2: the plan, ordered by impact on sign ups

Every new skill keeps client details in separate brand and voice files
(`brand.md`, `voice.md` beside the skill, pointing at this repo's files), so
the engine can be reused for an agency. Guided Childhood content stays here.

1. **AI visibility checker (real engines).** Extends `ai-search-scout` and
   `content/seo/ai-prompts.json`. A script, `scripts/ai-visibility.mjs`, asks
   the top 20 parent questions to ChatGPT, Claude, Gemini and Perplexity with
   web search on, logs named or cited, who is named instead, and writes a
   dated JSON plus the markdown log, with a month on month diff. Keeps the
   WebSearch stand in for any engine without a key. Needs from Justin: four
   API keys saved as environment secrets (OpenAI, Anthropic, Gemini,
   Perplexity), each with a small prepaid balance. Cost: roughly £1 to £3 a
   full run (80 questions with web search); exact estimate shown before the
   first paid call, hard cap per run in the script. Effort: one session.
2. **Weekly numbers report.** Extends the review board pulse and
   `product-pulse`. One script and one page: stage checks started and
   finished, accounts, trials, paid, cancellations (Supabase and Stripe),
   site visits and sources (PostHog), search impressions (gum), plus the
   social numbers Justin pastes. Same three line summary every Monday.
   Needs: nothing new if the Stripe key in the app can be read by the script;
   social numbers stay manual until a Metricool connector is approved.
   Effort: one session.
3. **"Make my week".** A new skill that chains what exists: recording in,
   transcript, best moments, drafts through `talking-head-video`,
   `reel-engine`, `content-engine`, `sb-carousel`, thumbnails from brand
   assets only, then `founder-voice-review` and `ai-tells`, and stops at the
   review queue. Never posts. Needs: nothing new. Effort: one to two sessions.
4. **One review queue.** Extends the `social-week` pinned page so LinkedIn,
   the newsletter, clips and ads land on the same page with approve or
   change buttons; approvals are written back to the pack files. Effort: one
   session.
5. **Competitor keywords and rankings.** Extends `seo-gum` and the competitor
   teardown with a paid keyword source (DataForSEO pay as you go is the
   cheapest at about a penny a lookup; Semrush or Ahrefs if Justin already
   pays for one). Needs: a choice and a key. Effort: half a session.
6. **"One off or forever?" step.** A short section added to CLAUDE.md
   routing and `feedback-filter`: every correction is asked once, and a
   forever one goes into the owning skill or guard the same day. Effort:
   small.
7. **What worked, rolled up.** A Friday step that reads the analytics,
   results log and voice bible changes and writes one dated "what worked"
   note each skill reads first. Effort: half a session, after item 2.
8. **Swipe file wired in.** Point `frontend-design` at `design-refs/`, save
   Mobbin screens per area. Effort: small.
9. **vidIQ title and structure check** and **Paper MCP canvas step.** Only
   once Justin connects them. Effort: small each, after connection.

## Rules that hold

Everything in CLAUDE.md, including no dashes, real screens only, never a
synthetic person as a real parent, Justin writes anything posted in forums or
groups, nothing posted or scheduled without his approval, no data on private
individuals, and a cost shown before any paid call.

## Status (other sessions: read this first)

| Item | State | Where |
|---|---|---|
| 1 AI visibility checker | Built, merged (PR 2000). Not yet run live: waiting for engine keys in the environment settings (OpenAI, Gemini, Perplexity as network secrets; Claude as ANTHROPIC_API_KEY, Justin's choice) | `npm run ai-visibility`, `config/ai-visibility.json` |
| 3 Make my week | Built 15 December | `.claude/skills/make-my-week`, guard `scripts/check-make-my-week.mjs` |
| 2 Weekly numbers report | Next, unclaimed | |
| 4 to 9 | Not started, in plan order | |

The review queue is the existing Post Desk (`tools/post-desk/`), not a new page;
item 4 becomes "bring every surface onto the Post Desk".
