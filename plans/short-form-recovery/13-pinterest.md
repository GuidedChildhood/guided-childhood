# SHORT FORM RECOVERY: 13 Pinterest lens

17 December 2026. Read only. Nothing was scheduled, moved or edited in Metricool or on Pinterest, and no money was spent. Every pin I describe as seen, I opened as an image. Everything else is metadata from Pinterest's public search and profile endpoints, read logged out.

## Five line summary

1. **guidedchildhood on Pinterest is not a new account.** It is the old Inspired by Alma profile, renamed: 6,241 followers, 5,526 pins, 64 boards dating back to 2011 (party decorations, cake toppers, group boards such as "POST YOUR BLOG!" at 1,805,068 pins), domain verified for guidedchildhood.com, and something outside Metricool already posts about four Etsy pins a day plus untitled Instagram reels.
2. **Not one of the 49 newest pins links to guidedchildhood.com.** 31 go to guidedchildhood.etsy.com and 18 to instagram.com, so Pinterest traffic never reaches the stage check or PostHog. The cheapest win is changing where pins point. More pins come second.
3. **Pinterest search demand sits right where our printables already are.** I found 34 terms parents can actually type, with live UK suggestions behind them: "screen time rules printable", "earn screen time chart", "rules for kids first phone", "phone contract for kids free printable", "family charging station", "chore chart for kids by age", "calm down corner free printables". Every one maps to a live /free, /guides, /is‑app‑safe or /parental‑controls page.
4. **Official guidance is thin and plain.** Use 2:3 images (1000 x 1500) or 9:16 video, put keywords in pin and board titles and descriptions, keep boards niche at 20 to 100 pins, add fresh content weekly, and plan 45 to 60 days ahead. No official pins per day figure exists. "Fresh pin" rules and "5 to 25 a day" are third party claims (Tailwind), not Pinterest's.
5. **For the 30 days:** 10 fresh site pins a week, built from pages and images we already have, each with a `utm_source=pinterest` link. Read Metricool impressions, saves and outbound clicks per pin, plus PostHog visits and stage checks by source, at days 7, 14 and 30 (24 and 72 hour reads tell us little on Pinterest). The Etsy pins already running are the control.

---

## 0. What the account actually is (seen 17 December 2026)

| Fact | Value | Source |
|---|---|---|
| Metricool | Brand 8056608 lists `pinterestData: guidedchildhood` | `getBrandSettings` |
| Metricool history | One row (16 Dec), every Pinterest metric 0.0. The connection is too new to have history | `getAnalyticsDataByMetrics` PIEV01 to PIEV09, 17 Nov to 16 Dec |
| Metricool bookings | **No Pinterest posts are scheduled** for 17 to 24 December. The pins going out now come from another tool, so whoever runs it should be named | `getScheduledPosts` |
| Public profile | "Guided Childhood", 6,241 followers, 5,526 pins, website www.guidedchildhood.com, `domain_verified: true`, bio says "Instant downloads in our Etsy shop" | Pinterest UserResource, logged out |
| Boards | 64. Eleven were made on 11 November 2026 and fit our topic: Screen Time Charts for Kids (32), First Phone Rules and Contracts (21), Chore and Routine Charts for Kids (20), Christmas Printables for Families (24), Family Games and Conversation Cards (28), Calm Down Corner and Feelings (12), Social (60), Classroom Printables (4), plus three that are empty (Screen time printables, Getting ready for a first phone, Parenting without the fight). **The other 53 are Inspired by Alma party and blogger boards, several of them group boards with tens or hundreds of thousands of pins** | BoardsResource |
| Last 49 pins created (5 to 17 Dec) | 31 Etsy listing pins, all 1000 x 1500, keyword titles ("Kids Phone Contract Printable \| Promises on Both Sides"), links `guidedchildhood.etsy.com/listing/…?utm_source=pinterest&utm_content=pin4`. 18 Instagram reel and post pins: **untitled**, linking to instagram.com, saved to "Social", 640 x 1136 or 1080 x 1920 video | UserActivityPinsResource |

What follows from it:
- Pinterest says boards should be "niche, specific" (official, below). A profile where 53 of 64 boards are about party decorations reads as mixed to a person and plausibly to the system. Deciding whether to archive or make those boards secret is Justin's call. The Etsy history may be earning sales, and archiving cannot be undone at scale with one click.
- An untitled reel pin has no keywords, and Pinterest says keywords in the title and description are how a pin is found in search (official). Those 18 pins are close to invisible in search.
- The Etsy pins already follow the best practice shape (2:3, keyword title, long description). What they lack is a destination we can measure. Etsy is a fine destination for the shop. It is not the funnel in THE-STORY.md section 9.

---

## 1. Official guidance versus evidence versus folklore

Labels: **Official** means Pinterest's own page. **Evidenced** means a third party test with published method. **Folklore** means repeated by practitioners with no data shown.

| # | Claim | Label | Source and date |
|---|---|---|---|
| 1 | Image pins at a 2:3 ratio, for example 1000 x 1500. Anything taller than 2:3 "might get cut off" in feeds | Official | [Pinterest fundamentals](https://create.pinterest.com/en-gb/fundamentals/) (undated, read 17 Dec 2026); [Product specs](https://help.pinterest.com/business/article/pinterest-product-specs) |
| 2 | Video 720p or above, 9:16 (1080 x 1920) recommended, 4 seconds to 5 minutes; 1:2, 2:3, 3:4, 4:5 and 1:1 also accepted | Official | [Review pin specs](https://help.pinterest.com/en/article/review-pin-specs) (undated) |
| 3 | Title up to 100 characters, description up to 800 | Official | Same page |
| 4 | Put relevant keywords in the pin title and description, and in board titles and descriptions. Boards are searchable too | Official | Fundamentals; [How to build your audience on Pinterest in 2025](https://business.pinterest.com/en-gb/blog/how-to-build-audience-pinterest/) (31 July 2025) |
| 5 | Keep boards niche: 20 to 100 pins per board or section, with the five to ten most representative pins in the first two rows | Official | Fundamentals |
| 6 | "Create fresh content weekly." "Rather than anchoring to a specific number of Pins per week, focus on the content itself." | Official | Audience blog, 31 July 2025 |
| 7 | Keep "a consistent posting cadence" (no number given) | Official | Fundamentals |
| 8 | Text overlay: "Not all Pins need text", but use it "thoughtfully… as headlines or hooks", inside safe zones | Official | Fundamentals |
| 9 | Mix image pins, video pins and collages. Video suits "tutorials, step by steps, demos". **No claim that video outranks static** | Official | Fundamentals |
| 10 | Plan the calendar 45 to 60 days ahead and check Pinterest Trends | Official | Fundamentals |
| 11 | Audit pins and boards regularly, then improve or replace low performers | Official | Fundamentals |
| 12 | Idea Pins were merged into standard Pins and **links are allowed on every pin**, video included (announced 11 May 2023, rolled out to creators through late 2023). Editing a pin's link afterwards loses its earlier engagement | Official | [Pinterest newsroom](https://newsroom.pinterest.com/news/introducing-an-easier-way-to-create-and-inspire-on-pinterest/); [create.pinterest.com new pin format](https://create.pinterest.com/en-gb/blog/new-pin-format-update); [Creator roundup June 2023](https://community.pinterest.biz/t/product-release-roundup-for-creators-june-2023/1931) |
| 13 | A "fresh pin" is an image Pinterest has not seen before. A new image on an old URL counts as fresh; the same image with new text is weaker; distribution decays as one URL is pinned again and again | Evidenced (Tailwind's own benchmark, a scheduler with a stake in the answer) | [Tailwind, fresh pin definition 2025](https://www.tailwindapp.com/blog/fresh-pin-definition-2025); [Tailwind 2025 benchmark part 3](https://tailwindapp.com/pinterest-marketing/research/2025-benchmark-study-part-three). I found no Pinterest definition |
| 14 | "Pinterest recommends 5 to 25 fresh pins a day" | Folklore. I could not find it on any Pinterest page, and the July 2025 blog says the opposite (row 6) | Tailwind articles |
| 15 | Save a new pin to its most relevant board first | Folklore (plausible, no data shown) | Tailwind SEO 2025 |
| 16 | Pins take weeks to months to reach full distribution, so read late | Folklore, though widely repeated. It is why section 5 reads at 7, 14 and 30 days rather than 24 hours | Practitioner consensus, no Pinterest source |
| 17 | Hashtags matter | Folklore and dated. No current Pinterest page recommends them | none |

**Pinterest's own parenting data.** The [Pinterest Parenting Trend Report 2026](https://newsroom.pinterest.com/en-gb/news/parenting-trend-report-2026/) was published 24 February 2026, on the en‑gb newsroom, with no countries, date ranges or base given. Year on year search rises it lists include "screen free activities" +200%, "no phone summer" +340%, "daily routine chart for kids" +575%, "free road trip printables" +220%, "positive discipline" +295%, "life skills activities for kids" +100%. Treat these as Pinterest's claim with no stated method, never as a UK statistic. It is still the strongest public sign that the platform's own parents are searching our topics. I did not find a separate Pinterest Predicts 2027 parenting trend on screens.

---

## 2. What parents type into Pinterest

**Method.** Pinterest's search box suggestions (`AdvancedTypeaheadResource`) were pulled logged out from uk.pinterest.com with an en‑GB header, 17 December 2026, for 70 seed phrases. A suggestion means Pinterest saw people type it. **It is not a volume, and the region is not confirmed**: "cell phone" wordings suggest American searches are mixed in. Pinterest Trends (trends.pinterest.com) redirects logged out visitors to a sign in (`showUnauthModal=true`), so **I have no volume or trend line for any term**. Raw pulls are in my scratchpad, not the repo.

Demand evidence key: **S** = shown as a suggestion (position in brackets, 0 = first). **R** = Pinterest Parenting Trend Report 2026 rise. **N** = I typed the seed and got no suggestion (not zero searches, just not enough to suggest).

| # | Term | Evidence I could see |
|---|---|---|
| 1 | screen time rules printable | S (0) under "screen time rules"; also "screen time rules printable free" (3) |
| 2 | screen time rules for kids | S (1); plus "…at home", "…free printable" |
| 3 | screen time chart for kids | S (1) under "screen time chart"; "screen time chart free printable" (0) |
| 4 | screen time chart by age / screen time for kids by age | S (4) and S (0) |
| 5 | earn screen time chart | S (0) under "earn screen time"; also "earn screen time chores", "ideas for kids to earn screen time" |
| 6 | screen time tokens free printable | S (0) |
| 7 | holiday screen time rules | S (0), the only suggestion for "holiday screen time" |
| 8 | rules for kids first phone | S, shows under three seeds ("first phone for kids", "first phone rules", "phone rules for kids") |
| 9 | phone contract for kids free printable | S (0); twelve contract variants in all |
| 10 | phone agreement for kids | S (0); "family cell phone agreement" also |
| 11 | mobile phone rules for children | S (0). The UK wording exists but is thin next to "cell phone" |
| 12 | technology contract for kids / family technology contract | S (0) and S (5) |
| 13 | tablet rules for kids (free printable) | S (0) and (1) |
| 14 | family charging station / family device charging station | S, twelve variants under "charging station family" |
| 15 | chore chart for kids by age | S (1); "chores for kids by age printable free" also |
| 16 | pocket money chart | S, ten variants including "pocket money chore chart" (UK wording) |
| 17 | star chart for kids / sticker chart printable free | S (0) and S (9) |
| 18 | reward chart for kids | S (2) |
| 19 | bedtime routine chart for kids | S (0) |
| 20 | daily routine chart for kids | S; R +575% |
| 21 | calm down corner free printables | S (2) |
| 22 | feelings cards for kids free printables | S (1) |
| 23 | conversation cards for kids printable / table talk questions for kids | S (0) and S (9) |
| 24 | screen free activities for kids | S (0); R "screen free activities" +200% |
| 25 | screen free christmas activities for kids | S (3) and (10) |
| 26 | advent calendar activities for families | S (3) |
| 27 | road trip printables for kids | S (0); R "free road trip printables" +220% |
| 28 | grandparents house rules printable | S (4) |
| 29 | family rules printable | S (2) |
| 30 | online safety for kids / internet safety rules for kids | S under both seeds; "internet safety for kids activities eyfs" is a UK school term |
| 31 | is roblox safe for kids | S (0); most other Roblox suggestions are avatars and games |
| 32 | parental controls for iphone | S (7); the rest of "parental controls" is app icons and memes |
| 33 | positive discipline for kids | S (0); R "positive discipline" +295% |
| 34 | digital wellbeing and parental control | S (8) |

**Seeds with no parent intent, or no suggestions at all (N):** "family media agreement", "family media plan", "family tech rules", "smartphone free childhood", "phone free childhood", "when should my child get a phone", "gentle parenting screen time", "social media rules for kids", "digital detox kids". "christmas tablet" and "new phone for christmas" return only wallpapers and table decor. **So on Pinterest, a parent asks for the object (a chart, a contract, a sign), not the question.** Question wordings belong to Google (07-search.md). Pin titles should name the printable thing, and the pin description can carry the question.

**What ranks for these searches (239 pins across ten queries, metadata only):**
- 108 of 239 images were 2:3. 79 were a little squarer (1.25 to 1.45, the A4 shape), 45 taller.
- 102 of 239 (43%) had **no link** ("Uploaded by user"), and many of those look like generated printables from new accounts (ScreenFreeLife27: 87 pins, 18 followers, 11 of the 239 results). Search results are full of pins that lead nowhere. A pin that opens a real, usable page is the gap.
- Destinations that did link: payhip.com (10), teacherspayteachers.com (7), small parenting blogs, one UK site (intheplayroom.co.uk).
- Only 5 of 239 were true video pins. Static printables dominate printable searches.
- Pinterest did not return save counts logged out. I have no engagement figure for any pin.

---

## 3. Accounts that win these searches (public pins only)

"Seen" means I opened the pin image. Follower, pin and monthly view counts are as Pinterest's public profile reported them on 17 December 2026. Monthly views is Pinterest's own figure, not verified.

| Account | Profile (public) | What I saw | Format, overlay, destination |
|---|---|---|---|
| **In The Playroom** (intheplayroom, UK) | 372,795 followers, 81,524 pins, "10m+" monthly views | **Seen**: "Our Family Screen Time Rules" | 1414 x 2000 (A4 portrait). Whole printable as the image, loud multicolour heading, checklist and "free printable PDF" badge. Links to its own blog post (intheplayroom.co.uk/printable-screen-time-rules/). A UK site ranking first for "screen time rules printable" |
| **Big Life Journal / GrowthMinded** (biglifejournal) | 194,391 followers, 5,683 pins, 2.35m monthly views | **Seen**: "Phone + Tablet Parking Station" | 736 x 1104 (2:3). The printable itself, a hand drawn child illustration, one line of instruction across the top. Links to a resource page on its own site |
| **iMOM** (imom) | 79,784 followers, 7,455 pins | Metadata only: "Teen Cell Phone Contract" | 1978 x 2560. Links to imom.com/printable/cell‑phone‑contract |
| **We Are Teachers** (weareteachers) | 628,918 followers, 84,242 pins, 4.65m monthly views | Metadata only: "Free Printable Cell Phone Contracts for Teens" | Small legacy image, links to an article |
| **Mylemarks** (mylemarks) | 45,871 followers, 10,760 pins | Metadata only: "Screens and Online Safety worksheets" | Links to its store category |
| **Katie Peterson, LCSW** (katiepetersonlcsw) | 516 followers, 5,957 pins | **Seen**: "First Phone Rules for Kids. A family promise, not a contract" | 1000 x 1500. Big two line headline, an italic reframe line, a tilted mock up of the real page, a mascot, a footer naming the credential and domain. Links to a landing page (katiepeterson.com/the‑phone‑talks). The closest to our philosophy ("promise, not a contract"; "I will stay calm when you tell me something hard") |
| **Idlewild** (getidlewild) | 1 follower, 160 pins, 21,566 monthly views | **Seen**: "Screen time rules for our house. Print it. Tape it to the fridge." | 1000 x 1500. Numbered rules in plain type, cream ground, logo and domain in the footer. **Link carries a per pin tag** (`?from=pin-p22`). Ranks with almost no followers, which is a sign that search, not followers, drives distribution here (one observation, not proof) |
| **ocrotio** | not fetched | **Seen**: "Our family phone agreement" | 1000 x 1500. "Free printable · for kids & teens" pill, checklist, signature lines, domain footer. Links to the home page, not the printable (a weak destination) |
| **Smart Parenting Nest** | 1 follower, 102 pins | **Seen**: "Screen Time Rules (that reduce daily battles)" | 1023 x 1537. Icon list, soft palette, links to a Payhip storefront |

**What the winners share (technique, never their artwork or words):**
1. The image **is** the printable, or a clear mock up of it. A parent can see what they will get before clicking.
2. The headline names the object in the searched words ("screen time rules", "first phone rules", "phone agreement").
3. A second line gives the angle: "Print it. Tape it to the fridge." or "A family promise, not a contract."
4. A footer carries the domain and a name, which helps against the many anonymous generated pins.
5. 2:3, or A4 portrait for a page that is itself A4.
6. The link opens the page that holds the printable, not a home page or a shop front.

Our own approved assets already fit this: `public/printables/<slug>.png` page previews, the taster previews on /free/<slug>, and the `size-pin` 1000 x 1500 card in `tools/social-cards/template.html` (deck `tools/social-cards/decks/pinterest-01.json` exists, with butter, ink and Nunito, the real printable image and a "Free" tag).

---

## 4. Term to page map, with tracked links

Every link uses `?utm_source=pinterest&utm_medium=social&utm_campaign=<topic>` (slug rule in `shared/utm.ts`: lower case, hyphens, at most 60 characters). Add `&utm_content=p01`… per fresh image so each pin earns its own number, the same idea Idlewild uses. The stage check counts by source already (migrations 379 and 388), so a pinterest visit that goes on to the stage check is attributable.

Honesty notes on destination type:
- **/free/<slug>** shows the pages ungated, but **the download asks for an email** (MagnetGate). A pin may say "free to print". It must never say "no sign up". Only the stage check is no sign up.
- Where `inApp` is false in `content/printables/free-tasters.json`, never say the full pack is in the app.

| Term(s) | Page that answers it | Proof path | Tracked link |
|---|---|---|---|
| 1, 2 screen time rules printable / for kids | /free/family-tech-rules | Six fridge rules, keep, cross out or write your own (live taster) | `https://www.guidedchildhood.com/free/family-tech-rules?utm_source=pinterest&utm_medium=social&utm_campaign=screen-time-rules` |
| 3, 4 screen time chart / by age | /how-much-screen-time-should-a-child-have | Screen time hub, age by age | `…/how-much-screen-time-should-a-child-have?utm_source=pinterest&utm_medium=social&utm_campaign=screen-time-by-age` |
| 5 earn screen time chart | /free/earn-your-screen-time | Star quest on paper (S2), full pack in app | `…/free/earn-your-screen-time?utm_source=pinterest&utm_medium=social&utm_campaign=earn-screen-time` |
| 6 screen time tokens | /free/screen-time-tokens | 5, 15, 30 minute tokens matched to the timer | `…/free/screen-time-tokens?utm_source=pinterest&utm_medium=social&utm_campaign=screen-time-tokens` |
| 7 holiday screen time rules | /free/holiday-screen-deal, or /guides/christmas-screen-time-rules until 1 January | The holiday deal; guide with "a date it goes back to normal" | `…/guides/christmas-screen-time-rules?utm_source=pinterest&utm_medium=social&utm_campaign=holiday-screen-rules` |
| 8 rules for kids first phone | /free/first-phone-kit | Readiness check plus phone plan (S, inApp) | `…/free/first-phone-kit?utm_source=pinterest&utm_medium=social&utm_campaign=first-phone-rules` |
| 9, 10, 11 phone contract / agreement / mobile phone rules | /free/family-phone-agreement, and the builder at /agreement | Five stage agreements, pick your rules, sign together | `…/agreement?utm_source=pinterest&utm_medium=social&utm_campaign=phone-agreement` |
| 12 technology contract for kids | /agreement | Same builder, covers tablets and consoles | `…/agreement?utm_source=pinterest&utm_medium=social&utm_campaign=tech-contract` |
| 13 tablet rules for kids | /guides/new-tablet-or-console-for-christmas | Child account, limits, chat, no saved card, game rules agreed | `…/guides/new-tablet-or-console-for-christmas?utm_source=pinterest&utm_medium=social&utm_campaign=tablet-rules` |
| 14 family charging station | /free/devices-sleep-here-sign or /free/where-phones-sleep | Station sign, "yours goes first" | `…/free/where-phones-sleep?utm_source=pinterest&utm_medium=social&utm_campaign=charging-station` |
| 15 chore chart for kids by age | /free/earn-your-screen-time (5 to 11), /free/jobs-board (11 to 15) | Family jobs outside the economy, earning jobs in stars | `…/free/jobs-board?utm_source=pinterest&utm_medium=social&utm_campaign=chore-chart-by-age` |
| 16 pocket money chart | /free/earn-your-screen-time **with care** | Our stars buy minutes, not money. Do not title a pin "pocket money chart" | `…?utm_campaign=chores-earn-screen-time` |
| 17, 18 star / sticker / reward chart | /free/star-chart | Reward chart made with the child (taster; not in app, so never say so) | `…/free/star-chart?utm_source=pinterest&utm_medium=social&utm_campaign=star-chart` |
| 19, 20 bedtime / daily routine chart | /free/weekly-routine-chart, /free/routine-picture-cards | Morning, after school, bedtime on one page | `…/free/weekly-routine-chart?utm_source=pinterest&utm_medium=social&utm_campaign=routine-chart` |
| 21 calm down corner printables | /free/calm-down-kit, /free/star-breathing-poster | Corner sign plus breathing poster | `…/free/calm-down-kit?utm_source=pinterest&utm_medium=social&utm_campaign=calm-down-corner` |
| 22 feelings cards | /free/feelings-cards | Eight feelings to point to | `…/free/feelings-cards?utm_source=pinterest&utm_medium=social&utm_campaign=feelings-cards` |
| 23 conversation cards / table talk | /free/table-talk-cards | What Would You Do cards, 8 to 14 | `…/free/table-talk-cards?utm_source=pinterest&utm_medium=social&utm_campaign=table-talk` |
| 24 screen free activities for kids | /free/planet-day-flip-chart, /free/car-bingo, /free (index) | Real activities, not a list of tips | `…/free?utm_source=pinterest&utm_medium=social&utm_campaign=screen-free-activities` |
| 25, 26 screen free christmas / advent activities | /free/christmas-countdown | 24 doors, one Planet Friend a day. **Seasonal**: plan for late October 2027 (45 to 60 days ahead, official) | `…/free/christmas-countdown?utm_source=pinterest&utm_medium=social&utm_campaign=christmas-countdown` |
| 27 road trip printables | /free/are-we-nearly-there, /free/car-bingo | Journey games, "play first, tablet after" | `…/free/are-we-nearly-there?utm_source=pinterest&utm_medium=social&utm_campaign=road-trip` |
| 28 grandparents house rules | /free/screens-at-grannys | The rules travel with the child | `…/free/screens-at-grannys?utm_source=pinterest&utm_medium=social&utm_campaign=grandparents-rules` |
| 29 family rules printable | /free/family-tech-rules | As row 1 | `…?utm_campaign=family-rules` |
| 30 online safety for kids | /app-safety-guide, /guides/stranger-messaged-my-child | Per app guide, plus the words for the hard moment | `…/app-safety-guide?utm_source=pinterest&utm_medium=social&utm_campaign=online-safety` |
| 31 is roblox safe for kids | /is-roblox-safe | Built app safety page (top Search Console query family, 07-search.md) | `…/is-roblox-safe?utm_source=pinterest&utm_medium=social&utm_campaign=roblox-safe` |
| 32 parental controls for iphone | /parental-controls/iphone | Per device setup walk | `…/parental-controls/iphone?utm_source=pinterest&utm_medium=social&utm_campaign=iphone-controls` |
| 33 positive discipline | /guides/screen-time-arguments, /guides/i-shouted-at-my-child | Scripts and repair, never a ban | `…/guides/screen-time-arguments?utm_source=pinterest&utm_medium=social&utm_campaign=positive-discipline` |
| 34 digital wellbeing and parental control | /parental-controls | Hub for phones, tablets, consoles | `…/parental-controls?utm_source=pinterest&utm_medium=social&utm_campaign=parental-controls` |
| any | /starter-pack | The stage check, where every freebie already ends | the pin description's last line, never the pin link itself |

---

## 5. How pins fit the 30 day experiment

**The one variable.** Destination: guidedchildhood.com page versus the Etsy listing. The Etsy pins already going out (about four a day) are the control and nobody touches them. The test arm is new site pins only.

**Volume.** 10 fresh site pins a week: two a weekday, 40 in the 30 days. Each is a new image (a different page preview or headline card) to one of the pages in section 4. Rotate across about 15 pages so no URL is pinned more than three times (Tailwind's decay finding, evidenced, not official). The official guidance only asks for fresh content weekly, so 10 a week is well inside it and within what one review pass can check.

**Shape of every site pin (from section 3 and the official specs).**
- 1000 x 1500. The real printable page or the `size-pin` card with the real page image on it. Never a regenerated character, never an invented screen (`brand/GDC_SOCIAL_VISUAL_SYSTEM.md`).
- Title of 100 characters or fewer that names the object in searched words, for example "Screen Time Rules Printable for Kids | Six Fridge Rules". Description of 800 characters or fewer: what is on the page, the age band, an honest "free to print, the download asks for an email", then "What stage is your child? Three questions, no sign up, at guidedchildhood.com/starter-pack".
- Saved first to the matching topic board (Screen Time Charts for Kids, First Phone Rules and Contracts, and so on), never to "Social" or a group board.
- No dashes anywhere in the title, description or image text. Run every one through founder-voice-review (family voice) and drive-post-review before booking.

**What to measure.**
| Metric | Where | When |
|---|---|---|
| Impressions, saves, pin clicks, outbound clicks per pin | Metricool PIPO08 to PIPO11 (per pin), PIEV01, PIEV05 to PIEV07 (account) | Day 7, 14, 30 |
| Visits with `utm_source=pinterest`, by `utm_campaign` and `utm_content` | PostHog | Day 7, 14, 30 |
| Stage checks by source = pinterest | the source counts (migrations 379, 388) | Day 14, 30 |
| Taster email signups from pinterest | MagnetGate slug `taster-<slug>` with the UTM | Day 30 |
| Etsy control | Etsy stats for the pinned listings (Justin) | Day 30 |

Success for the 30 days, so we do not move the goalposts afterwards: at least one site pin with outbound clicks above the median Etsy pin, **and** at least one stage check whose source is pinterest. With 40 pins, a zero on both is an answer too. Pinterest gets parked, not grown.

**What could be automated from things we already have (no new workflow):**
1. **Pin images.** `tools/social-cards` already renders `size-pin` decks, and `decks/pinterest-01.json` is the template. A deck per week can be written from `content/printables/free-tasters.json` (slug, title, ages, blurb, url, status; skip `hold`) and `lib/content/guides.ts` (title, slug), with the image from `public/printables/<slug>.png` or the taster preview.
2. **Titles, descriptions and links.** The same two files hold the words. A small script could print title, description and the tracked link per pin into the week's Drive document. The text still goes through review.
3. **Booking.** Metricool already lists Pinterest as a network on the brand. Per the short form plan, ChatGPT books a pin only from a finished Drive document naming "Pinterest guidedchildhood". Claude never books.
4. **Reading.** The Friday review can pull PIPO metrics from Metricool and the pinterest UTM rows from PostHog with the queries it already runs for other platforms.

**What must never happen.**
- No stock or generated photo of a child presented as ours, and no synthetic parent, on any pin.
- No pin that promises what the page does not do: no "no sign up" on a taster, no "in the app" where `inApp` is false, no "pocket money" chart.
- No dashes in any pin copy or image text.
- No spend: no promoted pins, no Pinterest ads, no paid scheduler.
- No pins to group boards or the old party boards, and no bulk repinning of one image.
- No editing the link on a pin already published (it resets its engagement, official). Make a new pin instead.
- Claude does not schedule, move or delete any pin or board. Board clean up is Justin's call.

**Decisions only Justin can make (named, not done):**
1. What tool is posting the Etsy and Instagram pins now, and should the untitled reel pins stop or get titles?
2. Should the 53 Inspired by Alma boards be archived or made secret? It may help topic focus (official guidance favours niche boards) but may cost old Etsy traffic. Irreversible in practice.
3. Should the profile bio change from "Instant downloads in our Etsy shop" to lead with the free guides and the stage check?

---

## What I could not access

- **Pinterest Trends** (trends.pinterest.com): sign in required. **No search volume or trend line for any term.** Demand evidence is suggestions only, plus the Trend Report's unsourced percentages.
- **Region of the suggestions**: pulled from uk.pinterest.com with an en‑GB header, logged out, but "cell phone" wordings show American searches are mixed in. UK share unknown.
- **Pin engagement for other accounts**: Pinterest returns no save counts logged out. No metric for any competitor pin is claimed here; follower and monthly view figures are Pinterest's own profile numbers.
- **Our own Pinterest analytics**: Metricool has one day of zeros since the connection. Pinterest's native analytics for the old account (which would show what the Etsy pins earn) needs Justin's login.
- **Who posts the current pins**: not Metricool (nothing scheduled there). Not found in the repo.
- **Pinterest Predicts 2027**: I found the Parenting Trend Report (February 2026), not a 2027 Predicts entry on screens or phones.
- **A Pinterest definition of "fresh pin" or a daily pin number**: none exists on Pinterest's pages that I could find.
- **Video pin performance versus static**: no official or credible public comparison found; only 5 of 239 ranking pins were video.
