# 02. LinkedIn distribution research

Written 16 December 2026 for the LinkedIn recovery investigation
(plans/2026-12-16-linkedin-recovery-plan.md). Lane: the platform. What LinkedIn
itself says about how posts are distributed as of late 2026, what credible
independent studies add, and whether this account's publishing behaviour could be
limiting its reach. A shadow ban is treated as one hypothesis among several.

## 1. The short version

1. LinkedIn changed how posts reach strangers three times in 2026, and each change
   is on the record: the feed rebuild of 12 March, the low effort AI content
   classifiers announced 20 May and stepped up 30 July, and the Profile Relevance
   model described on 9 November. All three decide whether a post leaves the
   author's own network. This account drew 70 percent of its impressions from
   outside its network in the year to 20 October, so it was unusually exposed to
   exactly these changes.
2. LinkedIn says, in its own words, that content that "appears AI generated and
   lacks clear perspective" is "less likely to be widely distributed beyond a
   person's immediate network". The account's posts are drafted by AI to a house
   formula and published automatically. Whether LinkedIn's classifier marks them
   is unknown, but it is the best documented mechanism that fits the symptom, and
   it can be checked in the account's own analytics.
3. Platform wide reach is down, but nowhere near enough to explain this fall.
   The most pessimistic independent series puts the drift at roughly 20 percent
   in any six months. This account lost more than half in two months. On that
   arithmetic about a tenth of the recent fall is "everyone" and the rest is "us".
4. The scheduling tool is very unlikely to be the cause. Metricool is a listed
   LinkedIn Marketing Partner publishing through the official API, and neither
   LinkedIn nor any study with a method shows a penalty for that. The cost of the
   automation is indirect: nobody is present when the post goes live.
5. Video is the one format where LinkedIn's own statements, three independent
   datasets and this account's numbers all agree it now underperforms.
6. Nothing LinkedIn has published describes an account level, silent suppression
   of the kind people mean by "shadow ban". What it does describe is per post
   limiting, plus "degraded experience" for accounts using unauthorised automation.
   One repo record matters here: a browser AI agent was set up to read LinkedIn on
   6 September 2026 (section 9).

## 2. What the account actually does (checked in the repo)

The brief was checked against the files. Four details differ from it and matter.

| Brief | What the repo shows | Where |
|---|---|---|
| Posts roughly every other day | 25 posts in the 30 days to 15 December, 76 in the 90 days to 9 December, 37 in the 44 days to 14 December. That is five to six a week. One post a day, Monday to Saturday, was the stated experiment for the week of 14 December. Every other day is the plan from 27 December, not the record | content/analytics/linkedin-learning-log.md, visual-performance-2026-12-14.md, config/content-engine.json |
| 08:00 UK | Around 08:00 in November (07:45, 08:00, 08:06, 08:08, 08:45). 12:30 from the December rules. Two posts went out on 10 December, 08:30 and 12:30 | linkedin-post-register.json, metricool-linkedin-2026-12-02.md, learning log |
| 250 to 350 words | The formula in viral-post asks for 1,800 to 2,900 characters. From 2 and 9 December the standing rule is 120 to 220 words (700 to 1,400 characters) | viral-post/SKILL.md, config, chatgpt-engine-rules.md |
| Ends with a question, sometimes a repost ask | The original formula closes on a three part stack: comment keyword, "principled" repost ask, follow. The keyword and follow asks are now off; the repost ask and the question are "optional". The line "the sourced breakdown is in the comments" was dropped on 2 December | viral-post/SKILL.md, config, linkedin-cta-rules.md |

Confirmed as described: a personal profile with 10,734 followers (10 December);
drafts written by Claude and ChatGPT to a fixed template (hook on a named study
and number, setup, "honest pivot", contrast, meaning, series line, CTA, prepared
first comment); a deterministic "AI tells" guard (scripts/check-ai-tells.mjs);
links kept out of the body and placed in a first comment on the account's own
domain (guidedchildhood.com/v/li-...); publishing by ChatGPT through Metricool
with automatic publishing on and, since 14 December, Justin "out of the chain";
a LinkedIn newsletter published by hand; a move in subject from the evidence
argument towards product, schools, curriculum and policy.

One caution that belongs to the performance analyst but affects every baseline
here: the 365 day file says the year to 20 October was up 2,065 percent on the
year before, which puts the previous year at roughly 12,700 impressions in total.
The "thousands a post" period is therefore about April to September 2026, and one
post (75,842) was a quarter of the year.

## 3. How claims are graded

- **VERIFIED**: LinkedIn said it. "Primary" means I read LinkedIn's own page.
  "Via press" means a named LinkedIn employee quoted by a news outlet; the
  original LinkedIn post sits behind a login and was not read.
- **STUDY**: independent data with a stated sample. I say whether I could read
  the method. Every one of these is observational, most are published by tool
  vendors, and none is peer reviewed.
- **SPECULATION**: practitioner lore, or an inference that goes beyond what a
  source measured.

## 4. What LinkedIn itself has said

### 4a. How the feed now ranks and retrieves posts

| Claim | Source and date | Grade |
|---|---|---|
| Feed ranking was rebuilt on "larger sequence models" augmented with LLMs. It considers "how you engage with content over time" and profile signals "like your industry, skills, experience, and geography". "We want the Feed to be relevant to your interests, not a popularity contest." Posts can come "from your network or professionals you haven't met yet" | LinkedIn pressroom, "How LinkedIn Is Improving the Feed", 12 March 2026 | VERIFIED, primary |
| One LLM based retrieval system replaced several older ones. Posts and members are embedded from text and matched by similarity. The ranker "processes more than a thousand of your historical interactions". It predicts "passive tasks (click, skip, long-dwell) and active tasks (like, comment, share)" separately. New posts are embedded "in near-real time" | LinkedIn Engineering, Hristo Danchev, 12 March 2026 | VERIFIED, primary |
| Profile Relevance: a new source of posts from people the viewer does not follow. The viewer is represented by their public profile (headline, summary, skills, work and education history). The post is represented by its "text, titles, and transcripts, enhanced with author metadata such as location". A post "must have received a single viral action (like, comment, or share) from an unconnected member before being recommended". Results against the old method: hide rate down 18.8 percent, feed updates viewed up 0.54 percent | LinkedIn Engineering, Shiyong Lin and others, 9 November 2026 | VERIFIED, primary |
| Ranking signals named in plain words: "usefulness and uniqueness of the content", "timeliness of the topic", "a strong first sentence, a clear point of view". "People want to hear from other humans, and they want to hear real, lived experiences and insights" | Gyanda Sachdeva, VP Product, year end Q and A, reported 21 December 2025 | VERIFIED, via press |
| Posts shared on LinkedIn were up 15 percent and comments up 24 percent year on year, so more posts compete for the same attention | Same | VERIFIED, via press |
| "Overall reach and reach per post were growing"; changes to the recommendation system "can cause fluctuations in individual creators' reach" | Nick Ghotbi, AI feed relevance product lead, reported 8 December 2026 | VERIFIED, via press, single outlet |
| Dwell time has been a ranking input since 2020 and "long-dwell" is a predicted task in the 2026 ranker | LinkedIn Engineering 2020 and 12 March 2026 | VERIFIED, primary |
| A topic feed ("Explore Topics") is in test in the US and Canada only | Reported 8 December 2026 | VERIFIED, via press |

What LinkedIn has **not** said: that an author earns a "topic authority" score,
that the author's headline is matched against the post, or that a change of
subject is penalised. The November engineering post says the only author data
added to a post is location.

### 4b. What is reduced or demoted

| Claim | Source and date | Grade |
|---|---|---|
| "We're improving our systems to reduce repetitive, low-substance posts and engagement bait", including "comment to agree" prompts. "We're reducing recycled and click-driven posts." Posts "designed purely to game distribution" will appear less. "This isn't about limiting reach or discouraging participation" | Pressroom, 12 March 2026 | VERIFIED, primary |
| Engagement bait is defined as "content or actions that explicitly ask for likes, shares, comments, or follows", plus "tagging for attention" and "adding irrelevant hashtags". "Comments made just to promote unrelated products, services, or links are discouraged." Content shown beyond followers is held to a higher standard | LinkedIn blog, "content recommendations: what to avoid", undated, live December 2026 | VERIFIED, primary |
| Engagement pods are not allowed. LinkedIn is "flagging posts that look artificially boosted, and limiting their reach in the feed", and "reaching out to members whose actions showed signs of participation in engagement pods or use of automation tools". Automated comments are those posted "using a browser extension, script, or third party tool" | Pressroom, 13 March 2026 | VERIFIED, primary |
| "Hashtags do not impact distribution, so no need to include them" | Sachdeva, December 2025 | VERIFIED, via press |
| "We don't intentionally limit the reach of posts with links" (Rishi Jobanputra, senior director of product, 2025). I could only find this secondhand | Secondary sites | VERIFIED in substance, wording unconfirmed |
| Video: "It's not a shift in the algorithm, per se"; LinkedIn is matching video to narrower audiences and removed the video tab outside the US in March 2025. A spokesperson accepted that some creators' video numbers fell | Lakshman Somasundaram, senior director of product, Digiday, 23 September 2025 | VERIFIED, via press |

### 4c. AI written content

This is the largest change of the year and it post dates most of the advice the
engine was built on.

| Claim | Source and date | Grade |
|---|---|---|
| LinkedIn built "technology systems built in partnership with our editorial team that have been trained to recognize signals of AI slop", defined as low effort content that "lacks any real unique perspective or substance". "In our initial testing, we're correctly identifying generic content 94% of the time." Such content is "less likely to be widely distributed beyond a person's immediate network". "It's ok to use AI to help you write, but your posts and comments need to represent your voice and your perspectives" | Laura Lorenzetti, executive editor, 20 May 2026; pressroom 4 June 2026 | VERIFIED, primary |
| Posts are not deleted; reach is depressed, often to first degree connections. The systems learn from human labelled examples and from "patterns in how members engage" | Entrepreneur interview with Lorenzetti, 19 May 2026 | VERIFIED, via press |
| 30 July 2026: a "Seems like AI slop" report option; "a series of new and improved classifiers that identify if a post is AI-slop or generally low-quality content", applied to suggested posts from outside the network; the "enhance your post" rewriting tool removed; a private flag in the author's analytics when members say a post reads as AI. "AI and slop are not the same thing." LinkedIn blocked "billions of other automation attempts (posting at scale, slop)" in two months | Hari Srinivasan, chief product officer, via TechCrunch 30 July, Fortune 31 July, GCN 11 August 2026 | VERIFIED, via press |
| Two weeks on: more than a million members had used the button, and content classified as slop was getting 40 percent fewer views than a few weeks earlier | Srinivasan via Fortune, 25 August 2026 | VERIFIED, via press. The figure describes posts already classified; it says nothing about error rates |
| AI text that is not edited or made personal is less likely to reach a wide audience. "What works is being human" | Dan Roth, editor in chief, CNN, 18 October 2026 | VERIFIED, via press |
| The author notice reportedly reads "Some members told us this post seems like AI" and appears in Post Analytics | TweakTown and IBTimes, August 2026 (search summaries; pages not readable) | Reported, wording unconfirmed |

LinkedIn has published no false positive rate. Press reports say the labelling
misses some AI text and marks some human text (Entrepreneur citing the Wall
Street Journal; The Next Web).

LinkedIn has **not** said that an author's later posts are penalised once one
post is classified. Every description is per post.

### 4d. Scheduling tools and the API

| Claim | Source and date | Grade |
|---|---|---|
| LinkedIn prohibits "unauthorized third-party software" that copies data or automates activity, naming crawlers, bots, browser plug ins and extensions, and AI agents. Approved software connected through "official APIs, approved partner workflows, and authorized paths" is permitted. Use of unauthorised tools "may result in a degraded user experience, restricted functionality, or account restriction" | LinkedIn Help, "Prohibited software and extensions", showing "updated 1 week ago" on 16 December 2026. A tracker reports the wording changed on 8 December 2026 | VERIFIED, primary |
| LinkedIn's own marketing site recommends partner scheduling tools by name (Buffer, Hootsuite, Sprout Social, Sprinklr) | business.linkedin.com partner resource, undated | VERIFIED, primary |
| Metricool is listed in LinkedIn's partner directory and joined the Marketing Partner Program in August 2026, publishing through the Community Management API | LinkedIn partner finder; Metricool press release, August 2026 | VERIFIED listing (search result; directory page not opened) |
| LinkedIn has made no statement that posts published through a partner tool are ranked differently from posts typed into the app | Absence across every source read | No evidence either way |

### 4e. Cadence and newsletters

| Claim | Source and date | Grade |
|---|---|---|
| Two to five posts a week is the suggestion. "Posting more than once a day won't hurt your total reach." "Consider spacing out posts to give each breathing room when on very similar topics" | Sachdeva, December 2025 | VERIFIED, via press |
| When a newsletter edition is published, "push, in-app, and email notifications are sent to all your subscribers" | LinkedIn Help, newsletters | VERIFIED (search result of the Help page) |

## 5. What independent studies say

### 5a. Is reach down for everyone, and by how much

| Finding | Source, sample, method | Grade |
|---|---|---|
| Reach down 60 percent for active creators over two years; engagement down 20 to 25 percent; people who post occasionally saw reach rise 10 to 15 percent. Posts from direct connections fell from 72 percent of the home feed in 2024 to 31 percent in 2026; ads are 29 percent of the mobile feed. A later summary of the same report: reach down "more than 70 percent" since February 2024, engagement up 18 percent on September 2025 | Richard van der Blom, Algorithm Insights 2026: 1.3 million posts, 50,000 profiles, 30,000 pages. Read through his 2 June 2026 interview and Forbes Argentina, 5 December 2026. The report is gated; method not read | STUDY, method not read |
| Average reach down 34 percent in 2025; median reach on personal profiles down 25 to 28 percent by format against 2023 to 2024 | AuthoredUp, about 1.3 million posts from 63,407 profiles and 16,725 pages. Page read; periods only partly stated | STUDY, partly read |
| Median impressions per post on personal profiles, September 2025 to February 2026: 679 at one post a week, 741 at two to three, 870 at four to five, 959 at six to seven, 586 at eight or more. Median engagement rate for profiles of 5,000 to 20,000 followers: 2.53 percent | AuthoredUp, 372,812 posts. Page read | STUDY, read |
| Likes down 13 percent, comments down 17 percent, shares down 10 percent, clicks up 5 percent, January and February 2026 against the same months of 2025. An aggregator reports impressions down about 10 percent from the same study; that figure is not in the release I read | Metricool, 673,658 posts from 63,108 accounts. Press release read; full report gated | STUDY, summary read |
| Average video views on company pages down 36 percent year on year | Socialinsider, 2.45 million posts from about 26,000 pages. Company pages only; its date ranges are inconsistent | STUDY, read |
| Views per post up 86 percent, January to June 2026 | Magnettu, 16,790 posts from 689 brands it manages itself | STUDY, read. Vendor's own clients; not comparable to a personal profile |

**Where they disagree.** LinkedIn says overall reach and reach per post are
growing. Van der Blom and AuthoredUp say individual creators' reach is sharply
down. Both can be true: the feed moved from followers to interest matching,
there are more posts and more adverts, and reach was redistributed away from
frequent posters towards occasional ones and towards posts matched to strangers.
No source gives a benchmark specifically for personal profiles of about ten
thousand followers.

### 5b. Formats

| Finding | Source | Grade |
|---|---|---|
| Reach against each profile's own median, personal profiles, March 2025 to February 2026: poll 1.78, document 1.39, image 1.20, text 1.07, video 0.86, article 0.69, reshare 0.29. Median video reach down 36 percent in a year | AuthoredUp, 3 million posts. Read | STUDY, read |
| Documents 39 percent more reach; video reach down 22.5 percent in a year | Van der Blom 2026 via Forbes Argentina | STUDY, method not read |
| On personal profiles video is the most used format and trails carousels, images and multi image posts | Metricool 2026 release | STUDY, summary read |
| Standalone articles do about 0.4 of normal reach; newsletter editions outperform articles on reach and conversion | Van der Blom interview, June 2026 | STUDY, method not read |

The independent sources agree on video (down) and on documents (up). This
account's own numbers agree on video (every video under 300) and disagree on
documents (77 to 467 against text posts of up to 5,607). So documents not working
here is specific to this account's documents, not a platform rule.

### 5c. Links

| Finding | Source | Grade |
|---|---|---|
| One external link in the body: median reach down 18.8 percent (896 against 728 views) | Van der Blom 2026, 1.3 million posts | STUDY, method not read |
| On personal profiles, posts with links: impressions down 27 percent, interactions down 20 percent. On company pages the opposite (up 51 percent) | Metricool 2026 newsletter, 20 April 2026 | STUDY, summary read |
| Median views 369 without a link, 157 with | Magnettu, brands | STUDY, read; the authors call it correlation |
| A comment carrying an external link can lose up to 80 percent of its visibility and converts 3.4 times less than a link in the post | Van der Blom 2026 via Forbes Argentina | STUDY, method not read |

LinkedIn says it does not intentionally limit posts with links. Three
independent datasets find link posts on personal profiles reach fewer people.
Those are compatible if readers simply engage less with link posts. No study I
could read tests whether a link in the author's first comment lowers the reach of
the post itself. That claim is lore.

### 5d. Length, cadence, timing, replies

| Finding | Source | Grade |
|---|---|---|
| Text posts of 1,000 characters or more: 1.18 times reach. Under 300 characters: 0.88. Fewer than five sentences: 0.64. Twenty or more sentences: 1.14 | AuthoredUp, 2025 to 2026. Read | STUDY, read |
| Against the same account's one post weeks: two to five posts a week adds about 1,182 impressions per post, six to ten adds about 5,001. "LinkedIn does not cap reach or penalise frequent posting" | Buffer, 2 million posts, 94,000 accounts, fixed effects regression, published 28 August 2025. Read; time window not stated | STUDY, read |
| The best cadence has fallen from five or six posts a week to two to four | Van der Blom interview, June 2026 | STUDY, method not read |
| Posts where the author replied to comments had about 30 percent higher engagement than that account's baseline | Buffer, 72,000 posts, 25,000 accounts, fixed effects, October 2025. Only about 5,600 posts had replies | STUDY, summary read |
| Half of a post's impressions arrive in the first 48 hours; about 40 percent of interactions on personal profiles come on day one | Metricool 2026 | STUDY, summary read |
| Weekday afternoons, 3pm to 8pm local, now beat mornings; the size of the gap is not given | Buffer, 4.8 million posts, 9 September 2026. Read | STUDY, read |
| Posts containing a question get 77 percent more comments | Metricool 2026 | STUDY, summary read; correlation |

Buffer and AuthoredUp find more posts a week goes with more reach per post up to
about seven a week. Van der Blom says the optimum has fallen to two to four.
LinkedIn suggests two to five and says more than one a day does no harm to total
reach. None of them supports the idea that five or six posts a week, on its own,
would cut reach per post by anything like what this account has seen.

### 5e. Scheduling tools against native posting

I found no independent study with a stated sample and method that compares the
reach of posts published through a third party tool with posts published in the
app, in 2025 or 2026. Metricool's own article (15 July 2026) offers a statement
from Instagram and an uncontrolled TikTok example, and concedes that worries
about LinkedIn are "anecdotes rather than anything official". Buffer says
scheduling is not penalised and gives no data. The belief that scheduled posts
are throttled is SPECULATION. So is the belief that they are not.

## 6. AI written text and templated posts: the independent evidence

| Finding | Source | Grade |
|---|---|---|
| Fully AI written posts lose 30 to 40 percent of reach; AI assisted posts with the author's own experience added lose about 10 percent | Van der Blom 2026 via Forbes Argentina. How "AI written" was determined is not explained | STUDY, method not read. Treat as an estimate |
| 41 percent of long LinkedIn posts read as fully AI generated, April to June 2026; LinkedIn was the most AI saturated of five platforms | Pangram, over a million posts seen through its browser extension. Pangram sells a detector | STUDY, via press |
| 53.7 percent of 3,368 long posts from 99 prominent profiles were likely AI; human written posts had higher engagement overall, with exceptions by topic | Originality.ai, 2025 data. Also a detector vendor | STUDY, via press |

Three points for this account.

First, LinkedIn's classifier is described as trained by editors on substance and
perspective, and on how members respond, not on punctuation or stock phrases.
The repo's guard removes surface tells (dashes, stock openers). Passing that
guard is no evidence about LinkedIn's classifier, in either direction.

Second, LinkedIn's phrase is "repetitive, low-substance". The house formula
produces the same skeleton on every post, the engine reuses figures and stories
across posts (the register notes several: 087 the same story as a newsletter,
099 reusing earlier copy, the Australia figure posted repeatedly), and it has
been producing five or six posts a week. Whether LinkedIn's systems read that as
repetitive is unknown. That it is the pattern the 12 March statement describes is
plain.

Third, LinkedIn's stated test is whether the post carries "your voice and your
perspectives" and "lived experiences". A post that accurately summarises a named
study, with no first hand element, is closer to the "generic" side of that line
than a post about something Justin did, saw or decided. That is an inference from
LinkedIn's wording, not a measured effect.

## 7. Each behaviour against the evidence

| Behaviour | Verdict | Evidence grade | Why |
|---|---|---|---|
| Drafts written by AI to a formula | **Likely harmful**, size unknown | Mechanism VERIFIED (LinkedIn, May to October 2026). Size: one STUDY, method not read (30 to 40 percent). Whether it applies to this account: unknown, testable | The only documented mechanism that confines a post to the author's own network. Fits an account that used to get 70 percent of its reach from strangers |
| Same template every post, reused figures and stories | **Likely harmful** at the margin | Direction VERIFIED ("repetitive, low-substance", "recycled"). No size | LinkedIn names the pattern; nobody has measured it |
| Publishing through Metricool (the tool itself) | **Likely neutral** | Permission VERIFIED (partner, official API). Reach effect: no evidence either way | No LinkedIn statement and no study shows a penalty |
| Publishing with nobody present ("out of the chain") | **Likely harmful**, indirectly | STUDY (Buffer replies, correlational) plus VERIFIED mechanism (one engagement from an unconnected member is needed before Profile Relevance will recommend a post) | Early replies and conversation are how a post earns its first outside engagement. This is an inference from two sources, not a measured effect of automation |
| Five to six posts a week | **Likely neutral** for reach per post | STUDIES disagree (Buffer, AuthoredUp: fine up to seven; van der Blom: two to four). LinkedIn: two to five, more does no harm | Not a plausible cause of a fall this size. Volume does multiply exposure to any quality classifier (speculation) |
| Every other day from 27 December | **Neutral** | Inside every source's range | No reason from the platform side to change it |
| Two posts in one day, similar subjects close together | **Mildly harmful** | VERIFIED, via press (Sachdeva: space out similar topics) | Small |
| 08:00 or 12:30 UK | **Unknown**, probably small | One STUDY favours afternoons, no effect size | Not worth a rule |
| 250 to 350 words | **Likely helpful** | STUDY, read (AuthoredUp: 1,000 characters and over, 1.18) | |
| The new 120 to 220 word rule | **Neutral, with a risk at the short end** | STUDY, read (under five sentences 0.64) | Nothing shows shorter helps. The account's own short winner of 8 November was an article share, a different format |
| Opening on a named study and number | **Helpful for the hook, unknown for the classifier** | VERIFIED, via press ("a strong first sentence, a clear point of view"); own account data | LinkedIn also says people want lived experience. A study summary with no first hand element may read as generic (inference) |
| No external link in the body | **Likely helpful** | Three STUDIES agree for personal profiles; LinkedIn says no intentional penalty | Keep |
| Link in the first comment, on the account's own tracked domain | **Neutral for reach, poor for clicks** | One STUDY, method not read (comment links lose visibility); own data (13 link clicks in a year). Reach penalty on the post: SPECULATION | LinkedIn "discourages" comments made only to promote links. A source link is not promotion |
| "The source is in the comments" pointer (ended 2 December) | **Unknown** | SPECULATION only | No evidence found either way |
| Closing on a real question | **Neutral to mildly helpful** | STUDY, correlational (Metricool) | Not named by LinkedIn as bait. A reflex question on every post is a template tell |
| Repost ask ("if this landed, repost it") | **Likely harmful** | VERIFIED, primary: LinkedIn's definition of engagement bait is content that "explicitly asks for likes, shares, comments, or follows" | "Principled" wording does not change what it is. No size known |
| Comment keyword mechanic (already off) | **Harmful**; keep it off | VERIFIED, primary | |
| Hashtags | **Neutral** | VERIFIED, via press | |
| Image research cards | **Likely helpful** | STUDY, read (image 1.20) | |
| PDF documents | **Studies say helpful; this account's do not perform** | STUDIES agree (1.39, plus 39 percent); own data disagree | The format is not the cause. The documents themselves, or their captions, are |
| Motion video | **Likely harmful** to average reach | VERIFIED, via press (LinkedIn narrowed video distribution) plus three STUDIES plus own data | The strongest agreement in this report |
| Move from evidence argument to product, schools, curriculum, policy | **Likely harmful** | Mechanism VERIFIED (posts are matched to viewers by text, interests and profile; strangers are reached only after outside engagement). Size on this account: inference, supported by own small sample | Followers who came for the evidence argument are matched less well to school compliance posts. "Click-driven" posts are named for reduction. An author level "topic authority" penalty is SPECULATION |
| LinkedIn newsletter | **Likely helpful** | VERIFIED (subscribers are notified by push, in app and email); STUDY, method not read (newsletters outperform) | Distribution that does not depend on feed ranking. Sharing an article into the feed is a weaker format on average (0.69) |

## 8. The baseline: how much is "everyone" and how much is "us"

**The platform drift.** Taking the most pessimistic independent series (van der
Blom: down 60 percent in two years, or down 70 percent in about 33 months), the
steady rate is about 3.6 percent a month: roughly 20 percent in six months and 37
percent in a year. AuthoredUp's 34 percent for 2025 agrees. Metricool's milder
figures and LinkedIn's own claim that reach per post is growing sit below that.

**The account.** In the 90 days to 9 December, impressions fell 54.4 percent
between the first and the last 30 day period, about two months apart. Platform
drift over two months would be about 7 percent. In log terms the platform
accounts for roughly a tenth of that fall. Using mean impressions overstates the
earlier level because two posts (6,042 and 5,603) carry it, so the performance
analyst's medians should replace this figure; the conclusion survives any
reasonable correction because the gap is so wide.

**An absolute check.** AuthoredUp's median personal profile post earned 679 to
959 impressions (September 2025 to February 2026), across profiles of all sizes,
most of them far smaller than this one. This account's median is 205 on 10,734
followers, which is 1.9 percent of its follower count and under a third of that
median. AuthoredUp's users are people who pay for a LinkedIn tool, so their
median is probably higher than the true platform median. Even so, an account of
this size sitting well below it is not what the platform trend predicts.

**The qualification.** The drift is not smooth. The March, July and November
changes will have hit some kinds of account suddenly. So "us" has two parts that
the numbers above cannot separate: things this account changed (subject, format,
template, automation), and platform changes that select against accounts that
publish the way this one does. Both are fixable only from our side.

## 9. The shadow ban hypothesis

**What LinkedIn documents.** Three reach limiting mechanisms exist on the record:
posts classified as low effort AI content stay inside the author's network;
posts that "look artificially boosted" are flagged and limited; and accounts
using unauthorised automation may get "a degraded user experience, restricted
functionality, or account restriction". The first two are per post. LinkedIn
says it contacts members who show signs of pods or automation tools.

**For an account level suppression.** The fall is large and sustained across
formats. The Help page does leave room for a "degraded experience" for accounts
using unauthorised software. And one repo record is relevant:
plans/2026-09-06-claude-in-chrome-linkedin-plan.md set up a browser AI agent
(Claude in Chrome) to read LinkedIn comment threads and profiles from 6 September
2026, under a "reads and drafts, Justin sends" rule. LinkedIn's current Help
wording names browser extensions and AI agents that copy data, not only ones
that act. I could not establish from the repo whether it was used, how often, or
on which pages. Only Justin can say.

**Against.** A post published on 8 November reached about 5,600 people, far
beyond the network, weeks into the decline. A suppressed account does not do
that. LinkedIn has never described a silent account level penalty for content
quality. The pattern in the repo's own small samples (evidence posts in the
hundreds to thousands, product posts and videos under 300) looks like post by
post matching, not a blanket cap.

**Verdict.** An account level shadow ban is not supported by anything LinkedIn
has published and is contradicted by the 8 November post. Per post limiting by
the quality and AI classifiers and by weaker interest matching is documented,
fits the symptoms, and is the working explanation from the platform side. The
browser agent is a loose end to close, not a finding.

## 10. Checks that would settle the open questions

All free, all read only, none touches a Metricool booking.

1. **Post Analytics, each of the last 25 posts.** Look for a notice that members
   said the post seems like AI. Its presence settles one question. Its absence
   settles nothing, because the notice comes from member reports and the
   classifier is separate.
2. **In network against out of network, per post.** LinkedIn added this split to
   post analytics in 2026 (Discovery, under Impressions). Compare ten recent
   posts with ten from June to September. If the out of network share has gone
   from about 70 percent to near nothing while in network impressions held, the
   posts are not being recommended to strangers (classifier or matching). If in
   network impressions have also collapsed, the followers themselves are not
   being shown or are not stopping (subject or fatigue).
3. **Account status.** Any warning, restriction notice or message from LinkedIn
   about automation since September. Settings, Data privacy, permitted services:
   what is connected. Whether the browser agent was ever used on linkedin.com.
4. **A fair comparison for the experiment.** Posts written by Justin himself, on
   the subject that built the audience, published by hand with him present for
   the first hour, against engine posts, measured at the same fixed age. This is
   the only way to separate "AI written" from "subject" from "automation", since
   all three changed together.

## 11. Still only speculation

- That LinkedIn's classifier has marked this account's posts. Plausible, unproven.
- That one classified post lowers the reach of the author's later posts.
- An author "topic authority" score or "topic fingerprint", and any penalty for
  changing subject as such. LinkedIn describes matching the post to the viewer,
  not scoring the author.
- That scheduled or API published posts are ranked lower, or the same, as native
  ones. No data either way.
- That a link in the author's first comment reduces the post's reach, or that
  pointing at the comments does.
- The "first 60 minutes" rule, "a save is worth five likes" or "14 to 16 likes",
  "profile data is 50.1 percent of impressions", exact weights for comment
  length. These come from vendor and consultant analyses whose methods I could
  not read.
- Any specific posting time for a UK audience of parents and teachers.
- "360Brew" as the name of the live ranking model, and the "150 billion
  parameters" figure. LinkedIn's 2026 posts do not use them.

## 12. Limits of this research

- LinkedIn posts by its own staff sit behind a login. Statements by Sachdeva,
  Srinivasan, Ghotbi, Roth and Somasundaram were read through named press
  reports, not at source.
- Van der Blom's 2026 report is gated. Its figures come from his recorded
  interview and one press summary, and two summaries of his sample size
  disagreed (1.3 million is the consistent figure).
- Forbes (US), Fast Company, Inc. and TweakTown blocked reading. Nothing in this
  report rests on them alone, except the reported wording of the author notice.
- Every independent study is observational and most come from companies that
  sell LinkedIn tools. Their users are not typical members.
- No benchmark exists for UK personal profiles of about ten thousand followers.

## 13. Sources

### LinkedIn, primary

- LinkedIn pressroom, "How LinkedIn Is Improving the Feed to Show More Relevant, Authentic Professional Content", 12 March 2026. https://news.linkedin.com/2026/ImprovingTheFeed
- LinkedIn Engineering, Hristo Danchev, "Engineering the next generation of LinkedIn's Feed", 12 March 2026. https://www.linkedin.com/blog/engineering/feed/engineering-the-next-generation-of-linkedins-feed
- LinkedIn pressroom, "What We're Doing to Support Authentic Content and Conversations on LinkedIn", 13 March 2026. https://news.linkedin.com/2026/authentic-content-and-conversations
- LinkedIn pressroom, "Meet the humans that help shape LinkedIn's feed everyday", 6 March 2026. https://news.linkedin.com/2026/HumansHelpingShapeLinkedInsFeed
- LinkedIn pressroom, "Keeping conversations real on LinkedIn", 4 June 2026 (first published by Laura Lorenzetti, 20 May 2026). https://news.linkedin.com/2026/keeping-conversations-real-on-linkedin
- LinkedIn Engineering, Shiyong Lin and others, "Profile Relevance: Boosting Feed Relevance with LLMs at LinkedIn", 9 November 2026. https://www.linkedin.com/blog/engineering/feed/profile-relevance-boosting-feed-relevance-with-llms-at-linkedin
- LinkedIn Help, "Prohibited software and extensions", read 16 December 2026. https://www.linkedin.com/help/linkedin/answer/a1341387
- LinkedIn blog, content recommendations to avoid, undated, read 16 December 2026. https://www.linkedin.com/blog/content-recommendations-avoid
- LinkedIn Marketing Solutions, "Schedule posts on LinkedIn" (partner tools), undated. https://business.linkedin.com/advertise/partners/resources/schedule-posts-on-linkedin
- LinkedIn partner directory, Metricool (seen in search results, page not opened). https://business.linkedin.com/advertise/partners/find-a-partner/metricool
- LinkedIn Help, "LinkedIn Newsletters" (seen in search results). https://www.linkedin.com/help/linkedin/answer/111414
- LinkedIn Help, "Combined post analytics" (in network and out of network; seen in search results). https://www.linkedin.com/help/linkedin/answer/a701208

### LinkedIn staff, via press

- Social Media Today, Gyanda Sachdeva's year end feed answers, 21 December 2025. https://www.socialmediatoday.com/news/linkedin-shares-tips-on-how-to-boost-your-in-app-performance-in-2026/808448/
- Digiday, "LinkedIn algorithm tweaks lead to creators' video views slump", 23 September 2025. https://digiday.com/media/linkedin-algorithm-tweaks-lead-to-creators-video-views-slump/
- Entrepreneur, "LinkedIn Is Fighting Back Against AI Slop and AI Comments", 19 May 2026. https://www.entrepreneur.com/business-news/linkedin-is-fighting-back-against-ai-slop-and-ai-comments
- TechCrunch, "LinkedIn adds a button to report AI generated slop", 30 July 2026. https://techcrunch.com/2026/07/30/linkedin-adds-a-button-to-report-ai-generated-slop/
- Fortune, 31 July 2026. https://fortune.com/2026/07/31/linkedin-seems-like-ai-slop-button-billions-automated-comments-attempts/
- GCN, 11 August 2026. https://www.gcn.com/ai-slop-linkedin-adds-seems-like/20665/
- Fortune, "1 million people clicked LinkedIn's AI slop button", 25 August 2026. https://fortune.com/2026/08/25/1-million-people-clicked-linkedin-ai-slop/
- CNN via KEYT, "Even LinkedIn is getting tired of your AI written posts", 18 October 2026. https://keyt.com/news/money-and-business/cnn-business-consumer/2026/10/18/even-linkedin-is-getting-tired-of-your-ai-written-posts/
- Social Media Today, "LinkedIn explains its improved content recommendation system", 9 November 2026. https://www.socialmediatoday.com/news/linkedin-explains-its-improved-content-recommendation-system/874206/
- The Daily Influence, "LinkedIn rolls out Explore Topics in US, Canada", 8 December 2026. https://thedailyinfluence.co/posts/linkedin-rolls-out-explore-topics-in-us-canada-in-latest-feed-overhaul-
- Buffer, "How LinkedIn's Algorithm Works, According to the LinkedIn Team" (Lorenzetti, Xiong), 19 December 2025. https://buffer.com/resources/linkedin-algorithm/

### Independent studies

- Richard van der Blom, Algorithm Insights 2026, via Creator Science episode 307, 2 June 2026. https://creatorscience.com/podcast/richard-van-der-blom-2/
- Forbes Argentina, summary of the same report, 5 December 2026. https://www.forbesargentina.com/liderazgo/los-siete-secretos-algoritmo-linkedin-revelo-analisis-13-millones-publicaciones-n104031
- AuthoredUp, "Best performing content on LinkedIn", updated 5 November 2026. https://authoredup.com/blog/best-performing-content-on-linkedin
- AuthoredUp, "LinkedIn algorithm", September 2025, metadata updated 25 November 2026. https://authoredup.com/blog/linkedin-algorithm
- Metricool, 2026 LinkedIn Study press release, 14 April 2026. https://metricool.com/press-release-linkedin-study-2026/
- Metricool newsletter, "5 LinkedIn stats in 2026", 20 April 2026. https://newsletter.metricool.com/p/5-linkedin-stats-in-2026-you-probably-didn-t-see-coming
- Buffer, "How Often Should You Post on LinkedIn", 28 August 2025. https://buffer.com/resources/how-often-to-post-on-linkedin/
- Buffer, "The Best Time to Post on LinkedIn", 9 September 2026. https://buffer.com/resources/best-time-to-post-on-linkedin/
- Buffer, "Replying to Your Comments on LinkedIn Boosts Engagement by 30%", October to December 2025. https://buffer.com/resources/linkedin-engagement-data/
- Socialinsider, "2026 LinkedIn Benchmarks", 16 March 2026, modified 6 November 2026. https://www.socialinsider.io/blog/linkedin-industry-benchmarks/
- Magnettu, "What works on LinkedIn in 2026", 10 July 2026. https://www.magnettu.com/en/blog/what-works-on-linkedin-in-2026
- Pangram study, reported by Fortune (above) and The Decoder, July 2026. https://the-decoder.com/linkedin-is-the-undisputed-king-of-long-form-ai-slop-according-to-a-study-spanning-five-platforms/
- Originality.ai, LinkedIn AI engagement study. https://originality.ai/blog/linkedin-ai-study-engagement

### Secondary and practitioner sources (used to trace claims, graded as speculation unless stated)

- Metricool, "Does Scheduling Social Media Posts Affect Engagement?", 15 July 2026. https://metricool.com/does-scheduling-social-media-posts-affect-reach/
- Metricool, "LinkedIn's Latest Algorithm Changes: 9 Key Takeaways", 16 November 2026. https://metricool.com/linkedin-algorithm-changes/
- Metricool press release on joining the LinkedIn Marketing Partner Program, August 2026. https://metricool.com/press-release-metricool-joins-linkedin-marketing-partner-program/
- TutKit, summary of the Profile Relevance post, November 2026. https://www.tutkit.com/en/news/1023-linkedin-matches-your-professional-profile-with-posts-from-strangers
- Melanie Goodman, "LinkedIn algorithm 2026", 7 May 2026 (source of several unsourced figures now in circulation). https://melaniegoodmanlinkedinconsultant.substack.com/p/linkedin-algorithm-2026-reach-topic-authority
- Agility PR, "The LinkedIn link tax", 26 August 2026. https://www.agilitypr.com/pr-news/social-media-influencer-marketing/the-linkedin-link-tax-why-sharing-your-blog-is-costing-you-60-percent-of-your-audience/
- MarTech, "LinkedIn's AI is changing how content gets distributed", 24 April 2026. https://martech.org/linkedins-ai-is-changing-how-content-gets-distributed/
- Entrepreneur, "Organic Reach On LinkedIn Is Cratering", 8 October 2025. https://www.entrepreneur.com/growing-a-business/organic-reach-on-linkedin-is-cratering-heres-how-to/497713
- JustPollen, "LinkedIn Engagement in 2026" (aggregator), 1 July 2026. https://www.justpollen.com/blog/linkedin-engagement-study-2026
- AuditSocials, tracker report on the Help page wording change of 8 December 2026. https://www.auditsocials.com/news/linkedin-prohibited-software-ai-agents-copy-data

### Could not be read (blocked), not relied on

- Forbes, Jodie Cook, 6 May and 26 November 2026. Fast Company, "LinkedIn declares war on AI slop". Inc., "The LinkedIn Advice You've Been Hearing Might Be Wrong". TweakTown, August 2026.
