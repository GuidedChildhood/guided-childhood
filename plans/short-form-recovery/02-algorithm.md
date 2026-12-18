# SHORT FORM RECOVERY: Lens 02, Algorithm

17 December 2026. One of eleven independent lenses. Scope: what Instagram, TikTok,
Facebook Reels and YouTube Shorts officially say they rank on, what independent
work supports, and what is folklore, read against the Metricool baseline
(16 November to 15 December 2026) for Guided Childhood.

Read before writing: `THE-STORY.md`, `plans/linkedin-recovery/10-root-cause.md`,
`plans/linkedin-recovery/14-engine-changes.md`. Nothing in Metricool was opened,
moved, edited or scheduled by this lens. No money spent. No video footage or
transcript was retrieved by this lens; every observation about our own posts is
from the **baseline numbers only** (titles and durations as given), and every
platform claim is from **page text** of the source cited.

## Five line summary

1. Every platform now ranks short video mainly on predicted watch behaviour (skip in the first seconds, watch time relative to length, completion) and on predicted shares and sends to other people; Meta publishes this per surface in its system cards, updated as recently as 16 December 2026 for Facebook Reels.
2. Shares are the signal Guided Childhood is missing everywhere: TikTok recorded zero shares on 42 posts, and Instagram recorded zero saves and follows, which are exactly the predictions Meta lists for reaching non followers (reshare, share off Instagram, save, follow).
3. Our best TikToks are the 12 to 16 second lessons (599 to 803 views) and the weakest are 34 to 54 seconds (34 to 285); that pattern fits the official "watch time relative to length" logic, but topic is confounded with length, so it is a hypothesis to test, not a finding.
4. Instagram in that read was 15 carousels and 2 statics with no Reels; carousels without music cannot appear in the Reels tab, so most of the Instagram output was competing for follower feeds only, on a newly renamed small account.
5. Posting time, hashtag counts, "the first hour" and "renaming kills reach" are folklore or weak; originality, no other app's watermark, Trial Reels and a shareable reason to send are official and cost nothing to apply.

---

## 1. How to read the tags

- **Official**: the platform's own ranking documentation, system card, help centre, creator blog or a named executive on the record.
- **Evidenced**: independent work with a stated method (academic audit, large corpus analysis with a disclosed sample).
- **Folklore**: repeated in creator and marketing blogs with no primary source, or contradicted by one.

Evidence strength on each finding: **strong** (official and consistent across sources, or official plus independent support), **moderate** (official but vague, or one solid independent study), **weak** (single secondary source or small sample), **folklore**.

---

## 2. Findings by platform

### 2.1 Instagram (Reels, Explore, Feed)

**F1. Instagram ranks Reels on nine published predictions, led by short skips, watch time relative to length, reshares, off platform shares and follows.** Strength: **strong** (official).
Meta's Instagram "Reels Chaining" system card, updated 11 November 2025, lists predictions including "How likely you are to watch less than three seconds of a reel", "How likely you are to watch more of a reel than 95% of users who watched reels of the same length", "How likely you are to reshare a reel", "How likely you are to share a reel off of Instagram", "How likely you are to follow the author of a reel", "How likely you are to comment on a reel", and audio reuse. Source: https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/ (page text, fetched 17 December 2026).
Note the 95 percent prediction is **normalised by length**: a 15 second reel is compared with other 15 second reels. Length itself is not penalised under three minutes; holding people relative to length is what counts.

**F2. Explore predicts saves, reshares, follows, five second dwell and full watch.** Strength: **strong** (official).
Explore system card, updated 22 June 2026, lists "How likely you are to save a post", "reshare a post", "follow the author", "spend more than five seconds viewing a post", "watch more than 95% of a video", "watch less than three seconds of a reel". https://transparency.meta.com/features/explaining-ranking/ig-explore/
Relevance: our recorded zero saves and zero new follows (if the Metricool read is complete) means our carousels gave Explore nothing to predict on.

**F3. Mosseri's three: watch time, likes per reach, sends per reach; likes weigh a little more with followers, sends a little more with non followers.** Strength: **strong** for the three signals (official, on the record), **weak** for any multiplier.
Quoted 22 January 2025: "The top three signals that matter most for ranking are watch time, likes and sends." https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/
Claims that a send is worth "3 to 5 times a like" have no primary source: **folklore** (e.g. https://www.dataslayer.ai/blog/instagram-algorithm-2025-complete-guide-for-marketers, unverified). Buffer also warns against precise multipliers: https://buffer.com/resources/instagram-algorithms/

**F4. Originality is a hard eligibility gate for recommendations, and since 30 April 2026 it covers photos and carousels, judged over 30 days.** Strength: **strong** (official 2024 post; 2026 extension reported consistently by several outlets quoting Instagram, primary post not retrieved).
30 April 2024: "when we find two or more identical pieces of content on Instagram, we will only recommend the original one"; aggregators made "ineligible for recommendations"; eligible content has "no visible watermarks". https://creators.instagram.com/blog/recommendations-and-originality
30 April 2026: accounts that "primarily post unoriginal content in photos or carousel posts, in addition to reels" are removed from recommendation surfaces; eligibility returns when most recent posts are original "in a 30-day period". Reported by Tubefilter https://tubefilter.com/2026/04/30/instagram-removes-algorithm-recommendations-repost-content-aggregator , Social Media Today https://www.socialmediatoday.com/news/instagram-updates-algorithm-to-benefit-original-creators/819016/ , Engadget https://engadget.com/2160560/instagrams-recommendation-algorithm-will-penalize-unoriginal-photo-and-carousel-posts . Adding a border, watermark or caption credit does not make something original: https://creators.instagram.com/blog/rewarding-original-creators-on-instagram
Own logo is fine; another app's logo is not (Mosseri, reported https://www.socialmediatoday.com/news/instagram-clarifies-including-your-own-logo-on-a-reel-is-ok/730852/).
Relevance: a TikTok download carrying the TikTok watermark, cross posted to Instagram or Facebook, is ineligible for recommendation. Our cards are our own, so originality is not our problem unless we reuse other people's clips or screenshots.

**F5. Trial Reels show a reel to non followers first; metrics after about 24 hours; optional auto share to followers based on views in the first 72 hours.** Strength: **strong** (official, 10 December 2024).
https://creators.instagram.com/blog/instagram-trial-reels and https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers/ . Eligibility is "eligible creators" (professional accounts); the exact threshold is in the Help Centre, not retrieved. Our `reel-engine` already plans three openings as Trial Reels at the same hour (`.claude/skills/reel-engine/SKILL.md` line 105), which is the right use.

**F6. Reels up to three minutes are eligible for non follower recommendation (January 2025); over three minutes are not.** Strength: **strong** (official) plus **moderate** independent support.
Instagram creators blog, 21 January 2025: https://creators.instagram.com/blog/the-latest-with-instagram . Buffer's account normalised study of 2,730,166 reels (1 January to 15 August 2026, published 12 November 2026): under 90 seconds every bucket sat within about 3 percent of the account's own baseline reach; 90 to 179 seconds +7.4 percent; 180 seconds or more reached 49.3 percent fewer people. https://buffer.com/resources/instagram-reels-length . Association, not cause; Buffer users skew to brands.
Takeaway: under 90 seconds, length barely matters for reach on Instagram; holding attention does.

**F7. Music on a carousel makes it eligible for the Reels tab.** Strength: **moderate** (Mosseri, reported by several outlets; no Help Centre page retrieved).
https://www.socialmediatoday.com/news/ig-chief-recommends-posting-carousels-improve-reach/730232/ ; https://uppbeat.io/blog/creator-news/whats-working-on-instagram-right-now-carousels-and-sends-says-adam-mosseri . Mosseri also said carousels beat single images because each slide is another chance to interact. Relevance: our 15 carousels; whether they carried audio is unknown to this lens.

**F8. Hashtags are capped at five per post or reel (rolled out from December 2025) and are not a main reach driver.** Strength: **moderate** (cap widely reported quoting Instagram; no Help Centre text retrieved). "Hashtags do nothing at all" is **folklore** in the other direction.
https://www.businesstoday.in/technology/news/story/no-more-hashtag-stuffing-instagram-limits-hashtag-usage-to-just-5-per-reel-and-post-507444-2025-12-19 ; https://www.socialmediatoday.com/news/instagrams-implementing-new-limits-on-hashtag-use/808309/ . Meta's system cards do not list hashtags as a prediction; topic understanding is driven by the content itself (F17).

**F9. "Your Algorithm" lets viewers pick topics they want more or less of; launched for Reels 10 December 2025, later extended across Feed and Explore.** Strength: **strong** for launch (official), **moderate** for the 2026 extension.
https://about.instagram.com/blog/announcements/reels-algorithm-control ; https://techcrunch.com/2025/12/10/instagrams-new-your-algorithm-tool-gives-you-more-control-over-the-reels-you-see ; https://searchengineland.com/instagram-your-algorithm-expands-main-feed-479922 . Relevance: a topic a parent actively chooses ("parenting", "screen time") is an explicit interest signal; clear, single topic posts help the classifier put us there. Inference, not stated by Instagram.

**F10. Adult run accounts that primarily feature children get restricted recommendations to "potentially suspicious adults", hidden comments from them and strict messaging (July 2025).** Strength: **strong** (official).
https://about.fb.com/news/2025/07/expanding-teen-account-protections-child-safety-features/ . This is a safety measure, not a general reach penalty, and it sits with our own rule: never use children for attention. A family account that leans on children's faces is both against our rules and inside this policy.

**F11. Instagram's 2023 ranking explainer says Explore leans on how quickly others like, comment, share and save a post.** Strength: **moderate** (official but 2023, partly superseded by the system cards).
https://about.instagram.com/blog/announcements/instagram-ranking-explained (Mosseri update 31 May 2023). This is the only official basis for "early velocity" on Instagram, and it is about rate of engagement among people shown the post, not a clock on the first hour.

### 2.2 TikTok

**F12. TikTok's For You ranks on predicted like, share, comment, skip, finish, favourite, follow, watch time, sound tap and "Not interested"; no weights are published.** Strength: **strong** (official).
https://www.tiktok.com/transparency/en/recommendation-system/ (page text; footer 2025, no publication date). Video factors include "time posted", length and hashtags as inputs. The 2020 newsroom explainer says user interactions generally weigh more than video information and device settings: https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you/
Diversity: similar consecutive videos (for example the same sound) may be swapped out, so a run of near identical lessons competes with itself.

**F13. Independent audits find watch time is the strongest single lever on a viewer's feed, but audit results age fast.** Strength: **moderate** (evidenced).
Boeker and Urman (2022), over 100 sock puppet accounts: watch time and follows had the greatest influence on recommendations (summarised in Vombatkere et al., WWW 2024, https://arxiv.org/pdf/2403.12410.pdf ; original https://arxiv.org/pdf/2201.12271.pdf). A 2025 replication found "poor reproducibility and short-term validity" of earlier TikTok audit findings: https://arxiv.org/html/2504.18140v1 . So: watch time matters, any specific threshold ("70 percent completion") is folklore.

**F14. Unoriginal or reproduced content with no new creative change is ineligible for For You; repeat breaches can make a whole account ineligible.** Strength: **strong** (official, Community Guidelines effective 17 May 2024). https://www.tiktok.com/community-guidelines/en/integrity-authenticity/
Also official: content created by an account aged under 16 is not eligible for the For You feed (recommendation system page). Not a problem for us; relevant only if a child ever ran the account.

**F15. Creator Search Insights shows what people search for, including a "content gap" filter for topics searched often with few videos.** Strength: **strong** (official, 13 March 2024; "select regions" at launch, UK availability not confirmed by this lens).
https://newsroom.tiktok.com/creator-search-insights . Search is a second door that does not depend on the For You test. "Search value" feeds the Creator Rewards formula, which needs videos over one minute and a qualifying account: https://newsroom.tiktok.com/introducing-the-new-creator-rewards-program . Rewards are irrelevant to us; the search angle is not.

**F16. TikTok US joint venture (January 2026) retrains the US recommendation model on US data.** Strength: **strong** that it happened (official), **unmeasured** for any effect.
https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc?lang=en . The UK feed is not the US model. Any blog claiming a 2026 "TikTok algorithm change" that cut UK reach without a TikTok source is folklore.

### 2.3 Facebook Reels

**F17. Facebook Reels predictions include watch time, completion, skip, full screen click, continuing the session, shares to WhatsApp and Messenger and how many people a reel is sent to; inputs include reel length and "whether it's original content".** Strength: **strong** (official; system card updated 16 December 2026).
https://transparency.meta.com/features/explaining-ranking/fb-reels/ . "How many people you're likely to share a reel with on Messenger" is the clearest official statement anywhere that private sends are a ranking target.

**F18. Facebook rewards fresh reels: "surfacing 50% more reels from creators published that day" (7 October 2025).** Strength: **strong** (official). https://about.fb.com/news/2025/10/finding-sharing-reels-facebook-just-got-easier-more-fun/
Relevance: reposting old cards as reels is weaker than posting new ones.

**F19. All Facebook videos are Reels since the June 2025 rollout; Meta said recommendations would not change because of it.** Strength: **strong** (official, 17 June 2025). https://about.fb.com/news/2025/06/making-it-easier-create-videos-facebook/

**F20. Unoriginal reposting brings reduced distribution "on everything they share" (14 July 2025).** Strength: **strong** (official). https://creators.facebook.com/blog/combating-unoriginal-content . Allowed: approved material made "your own through creative editing, voiceover or commentary"; "simply stitching together clips or adding your watermark does not qualify".

### 2.4 YouTube Shorts

**F21. Shorts views now count every start or replay (from 31 March 2025); the old meaningful watch count lives on as "engaged views".** Strength: **strong** (official, reported widely). https://techcrunch.com/2025/03/26/youtube-is-changing-how-youtube-shorts-views-are-counted ; https://support.google.com/youtube/answer/2991785?hl=en . Do not compare Shorts views with TikTok or Instagram views; compare engaged views.

**F22. Shorts finds a seed audience and widens or tapers on response; posting time is not a factor outside news; deleting and reposting can look like spam; "viewed versus swiped away" is the key diagnostic.** Strength: **strong** (official, Todd Sherman, Shorts product lead, Creator Insider, August 2023). https://techcrunch.com/2023/08/25/youtube-demystifies-the-shorts-algorithm-views-and-answers-other-creator-questions/ . YouTube has not said viewed versus swiped is itself the ranking signal (https://buffer.com/resources/youtube-shorts-algorithm/). The current help page adds that the Shorts feed "may tune up on the recency of content" and that time of day and device are viewer side inputs: https://support.google.com/youtube/answer/16559651?hl=en

**F23. Shorts can run to three minutes (from 15 October 2024); "there's no universal ideal length".** Strength: **strong** (official). https://blog.youtube/news-and-events/tall-updates-coming-to-shorts/ ; https://support.google.com/youtube/answer/15424877

**F24. Mass produced or repetitive content is ineligible for monetisation, at channel level ("inauthentic content", July 2025, sharpened July 2026).** Strength: **strong** (official). https://support.google.com/youtube/answer/1311392 ; https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/ . A monetisation rule, not a stated ranking rule, but it signals what YouTube treats as low value: template films with only superficial differences.

---

## 3. Signal ledger

| Claimed signal | Instagram | TikTok | Facebook Reels | YouTube Shorts | Verdict |
|---|---|---|---|---|---|
| Watch time | Official (Mosseri Jan 2025; system cards) | Official (transparency page) | Official (system card) | Official in spirit (response once recommended) | **Strong** |
| Completion / watch relative to length | Official (95% vs same length; full length) | Official ("finish") | Official ("to completion") | Implied by retention guidance | **Strong**. Any fixed percent target is folklore |
| Early skip (first 2 to 3 seconds) | Official (under 3 s prediction; skipped within 2 s) | Official ("skip") | Official ("skip past") | Official diagnostic (viewed vs swiped) | **Strong**. The hook is ranking, not style |
| Shares / sends | Official (reshare, share off Instagram; sends per reach) | Official ("share") | Official (WhatsApp, Messenger, how many people) | Not specified | **Strong** on Meta, moderate elsewhere |
| Saves | Official (Explore) | Official ("favorite") | Mentioned for personalisation | Not specified | **Moderate** |
| Follows from the post | Official | Official | Not listed | Not specified | **Moderate** |
| Rewatches / loops | Not a named prediction (watch time absorbs it) | Not named | Not named | Replays now count as views | **Weak**; "loops are a secret signal" is folklore |
| Early velocity, "first hour" | 2023 explainer: how quickly others engage, for Explore | Not stated | Freshness boost for same day reels | Seed audience then widen | **Moderate** that early response matters, **folklore** for any fixed window |
| Original content | Official gate, now including carousels (Apr 2026) | Official FYF eligibility | Official input and penalty | Official monetisation gate | **Strong** |
| Trial Reels | Official tool | n/a | n/a | n/a | **Strong** as a test method |
| Captions, on screen text | Not a named prediction; topic understanding | "Captions" listed as video info | Topic match is an input | Not specified | **Moderate**: helps classification and silent viewing, not a boost by itself |
| Posting time | Mosseri: small effect at most (secondhand) | "Time posted" is an input, unweighted | Same day freshness | Not a factor outside news (official) | **Weak**. Corpus "best times" disagree (Buffer 7.1M posts says Sunday 9am; Sprout says Tue to Thu): https://buffer.com/resources/best-time-to-post-on-tiktok |
| Hashtags | Cap of five; not a main driver | Input, unweighted | Not listed | Not specified | **Weak** as a lever, folklore at both extremes |
| Length | Under 3 min eligible; little effect under 90 s (Buffer 2.7M) | Input, unweighted; rewards need over 1 min | Input | Up to 3 min; no ideal | **Moderate**: length matters only through holding attention |
| Account rename resets or harms reach | No source | No source | No source | No source | **Folklore** |
| "Shadow ban" for links or bios | Mosseri has denied shadow banning as usually described; recommendation ineligibility is real and visible in Account Status | Ineligible label visible in the app | Post level insights explain non distribution (Jul 2025) | n/a | Use the official status tools, not guesses |

---

## 4. Reading our baseline through the official signals

All of this is inference from titles, view counts and durations only. Nothing was watched.

1. **TikTok length versus views.** The five 12 to 16 second lessons sit at 599 to 803 views; the 34 to 54 second posts at 34 to 285, with the founder bedtime story (36 s, 597) the exception. Official logic (watch time relative to length, early skip) would predict this if the longer posts lose people early. But the short ones are also the single lesson format and the long ones are mixed topics, so length and topic are confounded. Moderate hypothesis, testable (T2).
2. **Zero shares on 42 TikToks.** Shares are a named prediction on every Meta surface and on TikTok. A lesson people watch but never send is ranked as personally interesting, not as worth passing on, which caps reach at roughly the level we see. Whether Metricool's zero is real or a data gap is not known (other lenses should confirm in TikTok Studio).
3. **Instagram: carousels with zero saves and zero follows.** Explore predicts saves, reshares and follows. If those truly are zero, the carousels gave Explore no signal and stayed inside a small follower base. The strongest post was a personal story (331), which fits Mosseri's likes for followers pattern rather than a non follower push.
4. **No Reels in the read.** The Reels surfaces are where non follower reach is designed to happen. Until Reel analytics are pulled separately, "Instagram is not working" cannot be concluded.
5. **Cross posting risk.** If any TikTok was downloaded with its watermark and posted to Instagram or Facebook, it is ineligible for recommendation there (F4, F20). Check, don't assume.
6. **The rename.** No platform documents a reach penalty for a name change. A changed name may change what the account appears to be about to viewers; that is a branding question, not an algorithm one.

---

## 5. What changed in 2025 and 2026 (dated, official unless marked)

| Date | Platform | Change |
|---|---|---|
| 21 Jan 2025 | Instagram | Reels to 3 minutes; up to 3 minutes recommendable to non followers |
| 22 Jan 2025 | Instagram | Mosseri names watch time, likes, sends as top three |
| 31 Mar 2025 | YouTube | Shorts views count every start; engaged views keeps the old count |
| 17 Jun 2025 | Facebook | All videos become Reels; recommendations said to be unchanged |
| Jul 2025 | YouTube | "Repetitious" renamed "inauthentic content" for monetisation |
| 14 Jul 2025 | Facebook | Unoriginal reposting brings reduced distribution account wide |
| Jul 2025 | Meta | Adult run accounts featuring children kept from suspicious adults |
| 7 Oct 2025 | Facebook | 50 percent more same day reels surfaced; fresher content |
| 11 Nov 2025 | Instagram | Reels system card updated (current version) |
| 10 Dec 2025 | Instagram | "Your Algorithm" topic controls for Reels |
| Dec 2025 | Instagram | Hashtags capped at five (reported) |
| Jan 2026 | TikTok | US joint venture retrains the US model (UK not directly) |
| 30 Apr 2026 | Instagram | Originality rule extended to photos and carousels, 30 day window (reported) |
| 22 Jun 2026 | Instagram | Explore system card updated |
| Jul 2026 | YouTube | Inauthentic content split into three categories (reported) |
| 16 Dec 2026 | Facebook | Reels system card updated |

No primary source was found for any 2026 change to the Instagram Reels ranking model itself; marketing blogs claiming one (for example SocialPilot's monthly pages) do not cite Instagram.

---

## 6. What Guided Childhood should test

All free, all within current rules, all ending at the stage check. Claude drafts and checks; Justin posts. No dashes in any copy below.

**T1. Build every short for a send, and say who to send it to.** The single most consistent official signal we are missing. Each film or card ends on a reason to pass it on to one named person (a partner, the other parent at pickup, a teacher). Example end card lines, for the founder voice review to judge:
"Send this to whoever does bedtime with you."
"Show this to the parent you swap school runs with."
Measure: shares and sends per reach, not views. Target: any non zero share rate on TikTok within two weeks.

**T2. Length test on TikTok with topic held constant.** Cut the same lesson twice, about 15 seconds and about 35 seconds, posted a few days apart. If the short cut wins on several lessons, length is real; if not, topic was driving it. Read average watch time and percent watched full video in TikTok Studio, not views.

**T3. Hook test via Instagram Trial Reels.** Same body, three different first two seconds, as Trial Reels (the `reel-engine` plan already does this). The prediction "watch less than three seconds" is a published ranking input, so the opening is the cheapest lever we have. Promote only the winner to followers.

**T4. Put Reels back on Instagram and audio on carousels.** Carousels stay for followers and saves; anything meant to reach strangers goes as a Reel, or as a carousel with music so it is Reels tab eligible. Pull Reel analytics separately before judging Instagram.

**T5. Give a reason to save.** One carousel a week built as something a parent keeps (the words for one argument, step by step). Measure saves per reach. Explore predicts saves; we have recorded none.

**T6. Originality and watermark audit.** Confirm no post on Instagram or Facebook carries a TikTok watermark, and nothing reuses other creators' clips without our own commentary. This is a gate, not a boost: failing it removes recommendation entirely.

**T7. One search led film a week on TikTok.** Use Creator Search Insights (if available in the UK) to pick a parent question with a content gap, answer it in under 30 seconds, and say the question aloud and on screen so it can be found by search.

**T8. Stop optimising what is folklore.** No fixed posting hour experiments, no hashtag sets beyond three to five relevant tags, no delete and repost, no "first hour" rule for the family account. Keep a steady cadence and spend the effort on the first two seconds and the send line.

**T9. Read the right numbers.** Weekly per platform: three second hold or viewed versus swiped, average watch time as a share of length, shares and sends per reach, saves per reach, follows per post, stage checks by source. Views alone are now inflated on Shorts (F21) and not comparable across platforms.

**Do not test:** anything with a synthetic parent, any child shown for attention, any paid boost before a free winner exists.

---

## 7. What I could not access

- Footage or transcripts of any Guided Childhood post; all post level remarks are from baseline titles, counts and durations only.
- Instagram Reel analytics, TikTok watch time, completion, traffic source and share data; Metricool was not opened by this lens.
- Instagram Help Centre pages on recommendation guidelines, Trial Reel eligibility and the hashtag cap (only creator blog and press text retrieved).
- The primary Instagram post for the 30 April 2026 originality extension (PetaPixel returned 403; other outlets quoting it were used).
- TikTok Creator Academy pages and TikTok's own UK availability for Creator Search Insights.
- The original Creator Insider videos (relied on TechCrunch's report of the August 2023 interview); no newer Creator Insider statement on Shorts ranking was verified.
- Any primary source for a 2026 change to the Instagram Reels ranking model, or for Facebook's reported January 2026 survey signal.
- Any study isolating the effect of an account rename on reach.
