# The AI search plan: cited as the answer, named as the service

Justin, 28 November 2026: "a system plan to monitor and improve appearing in
ChatGPT, Claude, Gemini and Muse as the answer and the service they recommend,
an agent to perfect AI search, and a backlink strategy."

Muse is read as Meta AI, which runs on Meta's Muse models inside WhatsApp,
Instagram and meta.ai.

## The goal, in one line

When a UK parent asks an assistant a screen or phone question, two things
happen:
1. Our page is one of the sources it cites.
2. When they ask which service to use, Guided Childhood is named, and the
   visit lands on the stage check.

This is search, channel five in THE-STORY.md section 9. It is measured by one
number: stage checks started from search and AI.

## Where we stand, 28 November (the baseline)

- **Google.** About 1 visit a day on 23 November, now 29 to 37 a day since the
  25th. Nearly all of it lands on the app safety pages (Fortnite, YouTube,
  Snapchat, TikTok, Instagram).
- **Google to stage check.** 5 of 123 Google sessions since 25 November
  reached `/starter-pack`, which is 4 percent. This is the biggest leak. The
  app page handoff (PR 1733, live 27 November) is the fix in flight; read it
  on Monday.
- **AI assistants.** 3 visits in total: ChatGPT 1, Gemini 2.
- **Bing family and Brave.** 0 visits from Bing, DuckDuckGo, Ecosia or Brave.
  Bing feeds ChatGPT and Copilot, and Brave feeds Claude, so this matters more
  than the number suggests.
- **Asked as a parent would.** Cited on 0 of the 30 questions, and named on
  0 (`content/seo/ai-visibility/2026-11-28.md`). A search for the brand found
  nothing at all.
  - The sources cited instead: Internet Matters, Common Sense Media, NSPCC,
    Parent Zone, Mumsnet articles, Qustodio, Bark.
  - Also cited: affiliate "best parental control app" roundups.
  - Named on the recommend questions: Young Minds and SafetyMode. SafetyMode
    was named for "what to say to a child about phones", which is our exact
    offer.
- **The pages are not the problem.** The app pages already answer in the
  first sentence (checked on the Fortnite at 10 page).

So Google is starting to find the pages, but the misses have three causes:
- Bing and Brave are not yet indexing us.
- Nobody trusted links to us.
- The engines cannot identify the brand.

Levers 1, 3 and 4 below fix those.

## How each engine chooses what to cite

| Engine | Where its sources come from | Our lever |
| --- | --- | --- |
| ChatGPT | Bing's index plus OpenAI's crawler | Bing Webmaster Tools, IndexNow (both set up 23 Nov) |
| Copilot | Bing's index | The same |
| Claude | Brave Search plus Anthropic's crawlers | Links from sites Brave already crawls; no console exists |
| Gemini and AI Overviews | Google's index | Search Console |
| Perplexity | Its own index plus others | Crawler welcomed in robots |
| Meta AI (Muse) | Search partners plus Meta's crawler | Crawler named in robots (28 Nov) |

Every engine leans on the same few things:
- pages that answer in the first sentence
- sources other trusted sites link to and mention
- a brand it can identify consistently across the web

## The system, every Monday

The Monday search session (plans/seo/README.md, 08:47 London) now runs the
AI scout beside the Google fixes:

1. **Ask.** Run `.claude/agents/ai-search-scout.md`. It asks the 30 questions
   in `content/seo/ai-prompts.json`:
   - 4 brand questions
   - 16 answer questions
   - 10 recommend questions

   It records cited, named, and who was cited instead. It also reads the AI
   and search visits, and how many reached the stage check.
2. **Log.** Save its report as `content/seo/ai-visibility/<date>.md`, so every
   week is compared with the last.
3. **Plan.** Its three fixes go into that week's `plans/seo/<monday>-plan.md`
   beside the Google ones, ranked together by stage checks they could bring.
   The first is built that session.
4. **Links.** Update `content/seo/link-targets.md`: what was sent, what
   landed, and the next three for Justin. Claude drafts each email (through
   founder-voice-review) and Justin sends it.
5. **Learn.** A fix that has not moved its question in four weeks is dropped,
   with the reason.

The review board's search lens (`review-search.md`, part 6, AI visibility)
reads the scout's log rather than guessing.

## The five levers, in order

### 1. Be findable where each engine looks

- **Bing.** Read the Bing Webmaster Tools indexed count, then fix anything not
  indexed. IndexNow already pings Bing on deploy.
- **Brave.** It finds pages through links and Brave browser visits, so the
  link work in lever 4 is also the Brave work.
- **Google.** Search Console coverage, read weekly once the connection
  reads data.

### 2. Answer first, on every page that could be cited

- The direct answer goes in the first 50 words, in plain words, with the age
  in it, and the same sentence goes in the FAQ data.
- Every fact is dated and sourced (`checked` in apps.ts).
- A named reviewer on the app and guide pages. Child safety pages are judged
  on who stands behind them, which is trust part 4, scored 4 today.

### 3. Be a brand the engines can identify

- **One description everywhere,** word for word as llms.txt says it: "helps UK
  parents get their children to sixteen ready for a phone and social media...
  not parental control software."
- **Profiles that agree.** LinkedIn company page, Instagram, Facebook,
  Substack and the founder's LinkedIn, all linked from the Organization
  structured data as `sameAs`. This waits on Justin's real profile links.
  None are guessed.
- **Free directory listings that engines read.** Crunchbase, Product Hunt, an
  edtech directory for the schools product, and AlternativeTo listed beside
  parental control apps as "the alternative that is not monitoring".
- **Wikidata only once independent coverage exists.** An entry without it
  gets deleted.

### 4. Be vouched for (the link strategy below)

### 5. Be the service recommended

Recommend questions are mostly won off our site. The engines name what
roundups, forums and reviews name. So:
- Get into the "best screen time / parental control apps UK" roundups as the
  conversation layer beside Family Link and Screen Time, not instead of them.
- An honest comparison page, "Guided Childhood and parental control apps:
  what each does". It is built only from what the product does: the scripts,
  the stage check, the star quest, the Passport. It never runs a competitor
  down.
- Real parents talking about it where engines read: Mumsnet, Reddit,
  Facebook groups. Only real parents, in their own words, and Justin's
  replies are his own.

## The backlink strategy

The rule: earned, relevant, UK. No bought links, no link swaps, no networks,
no fake reviews. One link from a school or a council outweighs a hundred
directory listings, and the wrong kind can get the site demoted.

In order of value for the least effort. The verified targets, with contacts
and status, are in `content/seo/link-targets.md`.

1. **Schools, through the free parent pack.**
   - `/schools/parent-pack` is made to be linked: a school puts it on its
     online safety page and sends it home.
   - Every school conversation ends with the ask: "could it go on your online
     safety page?" School sites are exactly the trusted, child focused domains
     the engines cite.
   - Start with the schools Justin already knows and the North Somerset and
     Bristol primaries.
2. **Online safety resource pages.** Councils, local safeguarding
   partnerships, libraries and school trusts keep "resources for parents"
   lists and take suggestions. Local first, because "a Winscombe dad built
   this" is a reason to say yes.
3. **Expert quotes in the press.**
   - Journalist request services (ResponseSource, Qwoted, #journorequest)
     ask for parent and screen time experts most weeks.
   - A quoted answer with a link is the strongest single link we can earn.
     Claude drafts the answer, and Justin checks and sends it.
4. **The founder story, locally.** Bristol and North Somerset papers and
   radio: a dad who built the thing he could not find. One story often gets
   picked up across a regional group's sites.
5. **The roundups.** Ask the editors of the "best apps" lists that update
   yearly to add us in the right category. The pitch is the honest one: not
   a blocker, the words and the plan beside your blocker.
6. **Podcasts and newsletters.** UK parenting and education shows. Each
   episode page links back and gets transcribed, and engines read
   transcripts.
7. **Directories and profiles.** Free, quick, and they build the entity
   (lever 3), even when the link itself carries little weight.
8. **Data stories, later.** Aggregate counts from the stage check, such as
   "the age UK parents first worry about TikTok". Only once there is enough
   volume to be honest, never anything that could identify a family.

**Cadence:** 30 minutes a week of Justin's time.
1. Monday: the scout lists three outreach actions in `link-targets.md`, each
   with a ready email.
2. Justin sends them.
3. The next Monday records what landed.

## What good looks like

| By | Google | Bing and Brave | AI assistants | Stage checks from search |
| --- | --- | --- | --- | --- |
| 30 days (end of December) | 50 a day | Indexed, first visits | Cited on 3 of the 16 answer questions; the brand question answered correctly | 10 percent of search sessions |
| 60 days | 100 a day | 10 a day | Cited on 6; named on 2 recommend questions | 15 percent |
| 90 days (end of February) | 200 a day | 25 a day | Cited on 10; named on 4; 5 school links, 3 press links | 20 percent, about 40 a day |

## Built today

- **Tracking and robots.** Meta AI visits are tagged in PostHog (`ai_source`
  `meta`), and Meta's two crawlers and DuckDuckGo's assistant are named and
  welcomed in robots.
- **The scout.** `.claude/agents/ai-search-scout.md`, plus the 30 questions in
  `content/seo/ai-prompts.json`. Each question maps to a live page, and all
  30 were checked against the sitemap.
- **The baseline log and targets.** `content/seo/ai-visibility/2026-11-28.md`
  and `content/seo/link-targets.md`.
- **The Monday routine** now runs the scout and the link step.

## Needs Justin

1. **Profile links (5 minutes).** Send the links to the LinkedIn company
   page, Instagram, Facebook, Substack and your LinkedIn, so they go into the
   site's structured data and the engines connect them as one brand.
2. **Engine keys (optional, 10 minutes).** API keys for OpenAI, Gemini and
   Perplexity, saved through the secure form, let the scout ask the real
   engines rather than a stand in. It costs pennies a week.
3. **The first three outreach emails each Monday, about 30 minutes.** Claude
   writes them and you send.
