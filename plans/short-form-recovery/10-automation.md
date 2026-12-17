# SHORT FORM RECOVERY: 10 Automation lens

17 December 2026. One of eleven independent lenses. Read first: `THE-STORY.md`, `plans/linkedin-recovery/10-root-cause.md`, `plans/linkedin-recovery/14-engine-changes.md`. Read only throughout: nothing in Metricool was opened beyond what other lenses already read, nothing was scheduled, edited or posted, no scheduled task was created or changed, and no money was spent.

Sources for this lens: the repository (skills, config, scripts, workflows, analytics files), the live list of this account's Claude scheduled tasks (read with `list_triggers`, all three pages), lenses 01, 03 and 04 in this folder for what Metricool and the web actually returned, and two web searches for official guidance (Metricool help centre, Google developer docs). No video footage or transcript was retrieved by this lens; it makes no claim about what any video contains.

## Five line summary

1. Production and handoff are already mostly automatic and free (motion engine portrait Reels, social cards, product shorts, the daily Drive loop, ChatGPT's 14:30 booking), but the learning half of the loop (retrieve, register, improve) was built for LinkedIn and barely exists for short form: there is no short form post register, `posted-log.md` is empty, and the Reel log lives on Justin's laptop where no cloud routine can read it.
2. The scheduled task that is meant to close the loop, "Friday LinkedIn review", has no connectors stored on it (no Drive, no Metricool, no Supabase) although its prompt depends on all three, and no dated Friday review file is on this checkout; the YouTube playbook relies on a "Monday performance review" that does not exist among the 27 scheduled tasks.
3. The single best attribution tool we own, the per film link `/v/<code>` (opened, started, signed up, per film, no personal data), is not a required field of a short form Drive document, so most posts cannot be traced to a stage check.
4. The biggest risk automation adds is the LinkedIn failure repeated: a daily cadence on three networks plus a 14 day reserve rule rewards filling slots with engine shaped pieces unattended, which is exactly the pattern the LinkedIn root cause named (one shape, nothing first hand, nobody there).
5. Smallest wiring: one short form register plus importer, one new section in the existing Friday review, three connectors added to that routine, `/v/<code>` and a shape tag required on every short form Drive document, and a weekly local competitor sweep; recordings, account settings, strategy and spend stay human.

## How to read the evidence tags

- **strong**: read directly from the repo, a scheduled task's stored configuration, or a platform's own documentation.
- **moderate**: measured or documented, but the consequence is inferred.
- **weak**: one source or a reasonable inference.
- **folklore**: common belief, not shown.

---

## 1. What runs today (the inventory)

### Claude scheduled tasks that touch short form (strong, read from `list_triggers` on 17 December)

| Task | When (London) | Connectors stored | What it does for short form |
|---|---|---|---|
| Daily content engine loop | 10:37 daily | Google Drive, Metricool | Reads METRICOOL LOG, fixes holds, reviews the backlog, tops the reserve to 14 days per platform, writes CLAUDE REPLY. Produces Instagram, TikTok, Facebook pieces |
| Radar daily run | 09:17 and 13:17 weekdays | Gmail, Google Drive | Checks candidates and packs, renders research cards, writes the Metricool handoff |
| Monday research radar | 07:49 Monday | Gmail, Google Drive | New research, proof path mapping |
| Top 20 parent problems | 07:23 Monday | none stored | Sweeps Mumsnet, Reddit, surveys; updates the Claude Docs doc |
| Weekly SEO fix, AI gaps | 08:47 Monday | none stored (PostHog key on environment) | AI visibility gaps; autonomous-loop.md Monday section turns three gaps into VIDEOS TO MAKE |
| Sunday social batch | 18:55 Sunday | Gmail, Google Drive | social-week cards, the pinned GDC posts page |
| DiGi safety carousels and films | every 6 hours | none stored | One feature at a time: carousel and explainer film as a draft PR |
| Friday LinkedIn review | 11:13 Friday | **none stored** | Prompt asks for Instagram, Facebook and TikTok results too, and for Drive and Metricool |
| Weekly platform review board | 06:49 Friday | Supabase, Drive, Metricool | Scores marketing among twelve lenses |
| One off reminders | various | none | e.g. "Read the ban film organic results" 19 December (reads `video_links`) |

Not found in any of the three pages: a Monday Shorts performance review (cited in `content/child-films/youtube-growth-playbook.md` section 5), a short form register routine, or any routine that reads Instagram, TikTok, Facebook Reels or YouTube Shorts on a fixed day and writes the result to the repo.

### Repo tooling (strong)

| Area | What exists |
|---|---|
| Render | `tools/motion-engine` (carousel, `--motion --portrait` 1080x1920 inside Reels safe zones, `carousel-gate.mjs`, `gate.mjs`), `tools/social-cards` (render, week), `product-shorts`, `talking-head-video` (HyperFrames, local transcribe), `explainer-video`, `make-my-week` (one recording to the week, stops at review) |
| Checks | `npm run ai-tells`, `npm run own-words`, founder-voice-review, drive-post-review, the carousel and motion gates, citation verifier agent, proof path rule |
| Handoff | `scripts/radar/*` (handoff, manifest, register, metricool handoff file), Drive markers CLAUDE REVIEWED and NOT POSTED YET, ChatGPT's standing routine in `config/content-engine.json` |
| Measure | `scripts/analytics/linkedin.mjs` (LinkedIn only: import paste or CSV, refuses groups under five and unequal ages), `content/analytics/linkedin-post-register.json`, `linkedin-post-tags.json`, `/v/<code>` with `video_links` and `video_link_events` (migrations 372, 379, 388), PostHog UTMs, `content/ads/results-log.md` |
| Learn | `friday-review.md` (LinkedIn sections, plus 1c YouTube), `linkedin-learning-log.md`, `what-is-working.json`, reel-engine section 7 (72 hour log in `~/Carousels/Reel tests/LOG.md`) |
| CI | GitHub Actions: radar gate (weekday), typecheck, wiring, Guided Planet. Nothing for social analytics |

---

## 2. Findings

### F1. The learning half of the loop is LinkedIn shaped (strong)
Every measuring and learning file names LinkedIn: the register, the tags ledger, the importer, the learning log, the Friday review's sections 1 to 7. Short form has `visual-performance-2026-12-14.md` (one off), `posted-log.md` (header only, no rows), and the reel-engine log outside the repo. So a hook or format that wins on TikTok has nowhere to be written down where the next run will read it. Lens 01 had to rebuild 185 rows from Metricool by hand for this investigation.

### F2. The Friday review routine cannot read what its prompt asks for (strong for the configuration, moderate for the consequence)
The "Friday LinkedIn review" task has an empty connector list, while its prompt requires Google Drive (FRIDAY FEEDBACK, METRICOOL LOG) and Metricool, and asks for Instagram, Facebook and TikTok results and conversions from PostHog and Supabase. The prompt tells it to say so if tools are missing, so it degrades politely rather than failing. Its last run (11 December) is recorded as succeeded in about ten minutes; no `content/analytics/friday-review-2026-12-11.md` exists on this checkout (it may sit on an unmerged branch). Compare the Daily content engine loop and the review board, which both carry Drive and Metricool. This is the cheapest fix in this file: Justin adds three connectors on the routine page.

### F3. A routine the playbook relies on does not exist (strong)
`youtube-growth-playbook.md` section 5 says "The Monday performance review already scores the Shorts". No scheduled task by that name or purpose is enabled. Shorts are therefore scored by nobody on a schedule.

### F4. The reel engine's learning step is off the cloud (strong)
reel-engine steps 5 to 7 use `~/Carousels/Prompter`, `~/Carousels/Reel tests/LOG.md` and `HOUSE-STYLE.md`, all on Justin's machine. Trial Reels are posted from his phone. A cloud routine cannot read the log or the Trial Reel results, so "the winner shapes next week" depends on a local session being opened. This is the right place for Justin's hands (filming, Trial Reels), but the log should be where the routines can read it.

### F5. Attribution exists and is underused (strong that it exists; moderate on coverage)
`/v/<code>` counts opened, started and signed up per film, with no IP or account data, and carries UTMs into PostHog. The autonomous loop's list of what a Drive document must carry has no field for it, and lens 01 found PostHog attributes zero sessions to TikTok in 90 days. TikTok caption links are not clickable (lens 01), so the code has to go in the bio or a pinned comment, which is a human account step; on Instagram, Facebook and YouTube descriptions a code per post is possible and fully automatic to generate.

### F6. Short form metrics are partly a settings problem, not an automation problem (moderate)
Lens 01: TikTok returns null reach, watch time, completion, traffic source and saves on all 62 rows. Metricool's own help page says per post reach, total and average watch time, and the For You and Following share come from TikTok's official API, saves for Business accounts, and demographics only for Business accounts with at least 100 followers (official vendor documentation, [Metricool TikTok metrics](https://help.metricool.com/en/article/tiktok-metrics-1hnbc9r)). It also says reach and watch time may not show for videos inactive more than seven days, so reading at day 7 matters for any automated pull. No script fixes a personal account; Justin switching it does.

### F7. YouTube can be read more fully than Metricool shows (moderate)
Google's YouTube Analytics API offers `averageViewDuration` and `averageViewPercentage` as core metrics in channel reports ([Channel reports](https://developers.google.com/youtube/analytics/channel_reports), [Content owner reports](https://developers.google.com/youtube/analytics/content_owner_reports)). Shorts views changed definition on 31 March 2025 (starts and replays, no minimum watch time), so Shorts view counts before and after are not comparable. Wiring the API needs an OAuth consent from the channel owner (human, one time) and is a larger change than reading Metricool's YTVP fields, which the playbook already lists. Recommendation: stay on Metricool for now.

### F8. Competitor and trend analysis can run locally for TikTok, not reliably for YouTube Shorts (strong, from lenses 03 and 04 in this session's environment)
Lens 04 downloaded 140 TikTok openings and transcribed the first eight seconds locally with a free open model. Lens 03 was refused by a bot check on YouTube watch pages and yt-dlp, and worked from channel RSS and the Shorts tab (page metadata only). The `watch` skill wraps exactly this (yt-dlp, ffmpeg frames, captions or local Whisper; a Gemini engine only if a key exists, which would be a cost question). So a weekly "openings sweep" of a fixed creator list on TikTok is automatable today; YouTube stays titles and counts.

### F9. The autonomous loop's fill rule is the LinkedIn root cause in waiting (moderate)
The LinkedIn root cause ranked "one engine shape with nothing only Justin could say" and "nobody there" among the top causes, and its stop was "engine drafted posts in the queued shape going out unattended". For short form, `config/content-engine.json` sets one piece a day on Instagram, TikTok and Facebook from 27 December and a 14 day reserve, and the daily loop's step 5 produces up to three pieces a run to close any gap. The recovery change (raw words, no engine fill) was applied to his LinkedIn profile only; `14-engine-changes.md` A says Instagram, Facebook and TikTok keep the current process. Lens 01's data points the same way: the top Instagram quartile is a topical evidence Reel or Justin to camera, and the DiGi problem demos and lesson clips with the same opening sit at the bottom. Automation should make each piece better measured, not make more of them. Whether to cap engine fills on short form is a strategic decision for Justin.

### F10. Discovery is rich but not joined to short form (strong)
Four Monday sources already exist: research radar, Top 20 parent problems, AI gaps (with the weekly VIDEOS TO MAKE doc), and seo-gum. The reel-engine banks are separate files. None writes into one ranked list of short form opportunities with a proof path, so selection is redone by whichever skill runs.

### F11. Trend audio and "trending" tooling (weak)
A Higgsfield tool for TikTok trending music is listed in this session. Its terms, cost and data source were not checked, and silent-ugc deliberately works with sound off. Not recommended for the loop now. The belief that trending audio boosts distribution is **folklore** for our purposes; lens 02 is the place for what platforms officially say.

---

## 3. The ten loop steps

For each: what exists, what is missing, the smallest change, what stays human.

### Step 1. Discover questions and trends
- **Exists:** Monday research radar; Top 20 parent problems doc (weekly, public pages only); AI gaps from the SEO run feeding VIDEOS TO MAKE; seo-gum search queries; reel-engine banks; Monday ChatGPT candidates via the radar inbox.
- **Missing:** one joined list for short form; any read of what our own comments ask (Metricool returns comments counts, not text, for most networks).
- **Smallest change:** the Monday AI gaps step already writes VIDEOS TO MAKE. Extend that same Drive document by one section, "Short form opportunities", that lists the top five rows from the Top 20 doc's movers, the radar survivors and the AI gaps, each with its proof path. No new routine; an edit to `autonomous-loop.md` Monday section.
- **Human:** which questions match the brand's position (strategic); any child's story.

### Step 2. Analyse competitors
- **Exists:** `content/creator-breakdowns/family-it-guy-2026-11-14.md`, reel-engine banks, lens 03 and 04 method, the `watch` skill, ad-studio for paid ads.
- **Missing:** a repeatable weekly sweep and a place its rows land.
- **Smallest change:** a small script, `scripts/analytics/openings-sweep.mjs`, that takes a creator list from `config/content-engine.json` (new key `shortForm.watchList`), fetches each creator's newest TikToks with yt-dlp, takes two frames and a local transcript of the first eight seconds, and appends rows to a Hook Register file in the lens 04 format. Run inside the existing Monday radar routine (or the Monday LinkedIn week routine), not a new one. YouTube: channel RSS for titles and counts only.
- **Human:** never copy a script, identity or asset (learn structure only, the reel-engine rule); adding or removing a creator.

### Step 3. Select opportunities
- **Exists:** reel-engine "pick three", evidence-reveal three hooks, the 1 in 10 fear rule, proof path rule, duplication threshold.
- **Missing:** selection informed by our own short form results (because F1).
- **Smallest change:** once the register exists (step 8), the Monday pick reads `what-is-working.json` extended with a `shortForm` block: the current best opening kind, format and length band per network, with sample size. A rule already in `linkedin.mjs`, never rank groups under five, carries over.
- **Human:** say yes to the topics (reel-engine step 4 already makes the Prompter status draft until he does); any series, position or audience change.

### Step 4. Produce scripts and briefs
- **Exists:** reel-engine template (three openings, one body), silent-ugc, product-shorts, evidence-reveal storyboard, motion engine renders, social cards, talking-head-video and make-my-week for real footage. All local and free except Higgsfield generation.
- **Missing:** nothing structural. The gap is input: Justin's raw words or recordings for founder pieces.
- **Smallest change:** none to tooling. Add the shape tag (step 8) to each script's front matter at birth so the register needs no guessing later.
- **Human:** every recording; his true scenes; any paid generation (silent-ugc puts it at about a pound a video; the config limit is zero).

### Step 5. Factual and founder voice checks
- **Exists:** citation verifier, `npm run ai-tells`, founder-voice-review, drive-post-review, carousel and motion gates, own-words for his words.
- **Missing:** a check that a short form piece has a `/v/<code>` and a shape tag; a check for repeated openings across the queue (the LinkedIn report found 22 of 25 posts ending the same way).
- **Smallest change:** extend `drive-post-review.md` with two lines (code present, opening kind not used by either of the last two pieces on that network) and teach `npm run ai-tells` nothing new. The opening repeat check can be a ten line function reading the register.
- **Human:** the read aloud on anything in his voice (14-engine-changes E: a model never signs "Read aloud: PASS"); unresolved factual issues.

### Step 6. Publishing packs
- **Exists:** one Drive document per piece per platform with six required parts (`autonomousLoop.driveDocumentMustCarry`).
- **Missing:** the link code, the shape tag, and the cover or first frame text as a separate field.
- **Smallest change:** add three entries to `driveDocumentMustCarry` in `config/content-engine.json`: `video link code`, `shape tag`, `first frame text`. The code is created with the existing admin route for video links.
- **Human:** none per pack. Putting a code in each bio (TikTok, Instagram) is a one time account step.

### Step 7. Hand to ChatGPT
- **Exists:** Drive markers, ChatGPT's 14:30 booking with automatic publishing on, METRICOOL LOG, CLAUDE REPLY, its four holds. Works daily.
- **Missing:** ChatGPT does not record which code and shape went with which booking, so the join to performance is by caption text.
- **Smallest change:** ask ChatGPT, in the next CLAUDE REPLY and in `chatgpt-engine-rules.md` section 5, to copy the piece's code into its METRICOOL LOG line. No change to who books what. Claude never posts, schedules or edits in Metricool.
- **Human:** changing or removing any booking (config `F_needs_individual_approval`); Trial Reels from his phone if that stays the reel-engine route.

### Step 8. Retrieve performance
- **Exists:** Metricool read access in the Daily loop and review board routines; field map in lens 01; `/v/<code>` counts in Supabase; PostHog UTMs; one off reminder routines.
- **Missing:** a fixed day 7 read per post on all four short form networks, saved to the repo.
- **Smallest change:** a new section **1d. Short form** in `friday-review.md`, run by the existing Friday routine: pull Instagram Reels and feed, TikTok, Facebook Reels and feed, YouTube for posts that turned seven days old this week (the fields lens 01 lists, with MISSING for nulls), plus `video_links` opened, started and signed up per code. Save the raw response to `content/analytics/imports/metricool-<date>-<network>.json`. This also replaces the missing Monday Shorts review (F3). Add Drive, Metricool and Supabase connectors to the routine (F2).
- **Human:** switching TikTok to a free Business account and reconnecting it in Metricool (F6); reading TikTok Studio and Instagram app insights (non follower reach, completion) until then, by screenshot into the analytics inbox in Drive; adding connectors on the routine page.

### Step 9. Update the register
- **Exists:** the LinkedIn register and importer pattern (`scripts/analytics/linkedin.mjs`), `posted-log.md` (empty).
- **Missing:** a short form register.
- **Smallest change:** `content/analytics/short-form-register.json` and `scripts/analytics/short-form.mjs` copying the LinkedIn importer's rules: one row per post per network, read at day 7 and day 28, the shape tag (opening kind, face or no face, format, length band, topic lane, star quest yes or no, ending), the code, and the counts. It refuses to compare different ages or rank groups under five. A guard test in the existing pattern (`scripts/check-*.mjs`) keeps the file valid on every push. The Friday routine commits it on its branch.
- **Human:** merging the PR.

### Step 10. Improve
- **Exists:** Friday sections 2, 3 and 6 (five best and worst, baseline, one experiment a week), reel-engine winner rule, a format that fails twice is dropped.
- **Missing:** these rules applied to short form, and a written cap on unattended volume.
- **Smallest change:** in Friday 1d, one verdict line per network into a new `content/analytics/short-form-learning-log.md` (or a short form heading in the existing learning log), and `what-is-working.json` updated only when a group of five or more beats its baseline. One experiment a week, named before the week starts.
- **Human:** whether engine drafted pieces fill the reserve on short form, and at what cap (F9); any format becoming the default; spend on boosting a winner (ad-studio: test free, spend only on the winner, with his yes).

---

## 4. Summary table

| Step | Automatic today | Smallest change | Human |
|---|---|---|---|
| 1 Discover | yes, four Monday sources | one section in VIDEOS TO MAKE | which questions |
| 2 Competitors | by hand per session | weekly local openings sweep, TikTok only | creator list; never copy |
| 3 Select | by skill rules | read a short form `what-is-working` block | yes to topics |
| 4 Produce | yes, free renders | shape tag at birth | recordings, paid generation |
| 5 Checks | yes | code and repeat opening lines in drive review | read aloud, facts |
| 6 Packs | yes | three new required fields | bio codes once |
| 7 Handoff | yes, daily | ChatGPT logs the code | bookings, Trial Reels |
| 8 Retrieve | no | Friday 1d plus three connectors | TikTok Business switch, app only insights |
| 9 Register | no | register plus importer plus guard | merge |
| 10 Improve | LinkedIn only | short form verdicts, five post minimum | volume cap, defaults, spend |

---

## 5. What Guided Childhood should test

1. **Close the read before anything else (four weeks).** Add Drive, Metricool and Supabase to the Friday routine, add section 1d, build the register. Success: on each of four Fridays, 90 percent or more of posts that turned seven days old have a register row with every available field filled or marked MISSING, committed without anyone prompting it.
2. **Code coverage (from the next pack).** Every Instagram, Facebook and YouTube piece carries its own `/v/<code>`; TikTok carries a bio code per week. Success: 90 percent of new pieces have a code, and the Friday read can name stage checks begun per network, even if the number is zero.
3. **Measurement switch (Justin, one sitting).** TikTok to a free Business account, reconnected in Metricool. Success: reach, watch time and For You share recorded for ten TikToks read at day 7.
4. **Shape ledger, then the first comparison at 30 tagged posts per network.** Opening kind and face or no face are the two to read first, because lens 01's top quartile is evidence Reels and Justin to camera. No conclusion from a group under five.
5. **Weekly openings sweep, three weeks.** Success: 30 new competitor openings a week land in the Hook Register with access labels, and at least one of our scripts that week names which observed structure it borrows (structure only).
6. **Volume against quality (Justin decides whether to run it).** For four weeks, cap engine drafted short form pieces at four a week per network and leave other days empty rather than filled, then compare median views and 3 second hold against the previous four weeks. This mirrors the LinkedIn "no raw words, no post" test on the networks it does not yet cover.

---

## What I could not access

- The Friday routine's actual run output and any `friday-review-2026-12-11.md` on unmerged branches (a scheduled run's session transcript is not readable from here).
- `~/Carousels` (Prompter, Reel tests, `LOG.md`, `HOUSE-STYLE.md`): on Justin's machine, not in this session.
- ChatGPT's side: its 14:30 task prompt as it runs today, and whether it records codes; only the repo copy of its rules was read.
- Whether the TikTok account is personal or Business (inferred by lens 01, not seen).
- Instagram app only insights, TikTok Studio, YouTube Studio, Trial Reel results.
- The cost and data source of the Higgsfield trending music tool; YouTube Analytics API quota terms (search did not return them).
- Any footage or transcript of our own or competitors' videos: this lens retrieved none, and makes no observation about video content.
