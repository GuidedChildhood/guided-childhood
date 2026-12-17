# SHORT FORM RECOVERY: 07 Search lens

17 December 2026. Read only. Nothing in Metricool was touched, nothing was posted, no money was spent. No video footage or transcript was retrieved for this lens: it is about what parents type, not what was posted.

**Sources used, and how to read them**

| Code | Source | What it is | What it is not |
|---|---|---|---|
| G | Google autocomplete, `hl=en-GB&gl=gb`, pulled 17 Dec 2026 | Predictions Google builds from real searches (Google's own description of autocomplete) | Not a volume. Order is a loose popularity signal only |
| Y | YouTube autocomplete (same endpoint, `ds=yt`, UK settings), 17 Dec | Same, for YouTube search | Not a volume |
| T | TikTok search suggestions (`/api/search/general/sug`, logged out), 17 Dec | What TikTok's search box offers | Region **not confirmed**: some suggestions read American ("7th graders", "t mobile"), so treat T as English language, not UK |
| GSC | Google Search Console for guidedchildhood.com, through the PostHog warehouse (`googlesearchconsole.search_analytics_by_query`), 23 Nov to 14 Dec 2026 | Real queries our pages appeared for, with impressions | Only queries where **we** showed; all countries; anonymised queries left out, so every sum is a floor |
| MN | `content/seo/question-bank.md` (14 Dec, Mumsnet thread counts) and `content/parent-problem-log.md` (14 Nov sweep) | Count of distinct Mumsnet threads | Mumsnet only; a thread count is not a statistic |
| BL | The ChatGPT Metricool baseline in the brief and `01-analytics.md` | Our own post results | Caption only and page metadata; never footage |

Raw pulls (124 seeds across three platforms) are in the scratchpad, not the repo; every suggestion quoted below is copied from them.

---

## Five line summary

1. UK parents search short form the way they search Google: **"is [app] safe for my [age] year old"** and **"what age for [app or phone]"** dominate every source we could read, and our own Search Console shows 1,899 impressions on Roblox safety queries alone in three weeks.
2. The second big family is **the nightly fight** ("screen time tantrum", "child addicted to Fortnite", "child angry after screen time"), which is also Mumsnet's number one problem and the subject of our third best Instagram feed post (141).
3. A new, dated question family has appeared: **"will [Snapchat, Roblox, WhatsApp, TikTok, YouTube, CapCut] be banned for under 16 in the UK"**, live in Google autocomplete for six apps and already in our Search Console; it will peak again around 7 May 2027 (Ofcom's list) and 26 May 2027 (start).
4. **Earn screen time with chores / screen time reward chart** shows on Google, YouTube and TikTok, and it is the one high intent question only the star quest answers; we have posted almost nothing aimed at it.
5. Our phone and screen time pages are close to invisible in Google (9 impressions on phone or screen time queries in three weeks against 1,899 for Roblox), Google Trends refused every request (HTTP 429), and Instagram search and Creator Search Insights could not be read logged out.

---

## Findings

### F1. App safety by age is the biggest searchable parent intent, on every platform we could read. **Strong**

- G returns the full age ladder for Roblox ("is roblox safe for 5 / 7 / 8 / 9 / 10 / 11 / 12 year olds"), TikTok, Snapchat, Instagram, YouTube, Discord, Fortnite, Minecraft and Among Us.
- Y returns the same ladder for Roblox, TikTok, Snapchat, Discord and Instagram, plus "is roblox safe in 2026".
- T returns "is roblox safe for kids now 2026", "is minecraft safer than roblox", "is fortnite safe for kids", "is among us safe for my kid".
- GSC, 23 Nov to 14 Dec (floors): Roblox safety 1,899 impressions, Instagram age 1,620, TikTok age 1,477, Fortnite age 1,347, Among Us 1,021, YouTube 991, Snapchat 958, WhatsApp 645, CapCut 466, Discord 308, Minecraft 293. The single top query is "is roblox safe for 7 year olds" (325).
- Every one of these has a built proof path: the app safety page `/is-<app>-safe` and the kept age pages `/is-<app>-safe-for-<age>-year-old` (`lib/app-safety/content.ts`, `lib/app-safety/age-keepers.ts`), 47 apps in `lib/app-safety/apps.ts`.

What it means for short form: the question is the hook, and it is already typed in the parent's own words. One app, one age, one answer, ending at the stage check.

### F2. The nightly fight is searched as a symptom, not as "screen time advice". **Strong**

- G: "screen time tantrums", "does screen time cause tantrums", "does screen time make tantrums worse", "child addicted to fortnite", "my son addicted to fortnite", "child angry after screen time".
- Y: "screen time tantrums", "roblox addiction kids", "boy addicted to fortnite".
- T: "screen time tantrum turn it off", "child addicted to roblox", "kid obsessed with fortnite", "how to get child unaddicted to screen time", "child angry after screen time".
- MN: coming off the screen is rank 1 in the problem log (12 threads read); Fortnite meltdown is 14 threads in the question bank.
- BL: "ending screen time without a row" is the third best Instagram feed post in the baseline (141 views).
- Note: T also offers a lot of products here ("screen time device", "toys to reduce screen time"). Parents searching this on TikTok are being sold gadgets; a plan is a different answer.

### F3. The under 16 rules have created a new "will [app] be banned" question family. **Strong for existence, moderate for size**

- G now completes, for UK and under 16: "will snapchat be banned in uk for under 16", "will roblox be banned in the uk for under 16", "is whatsapp being banned for under 16s in the uk", "will tiktok be banned for under 16 in uk", "will youtube be banned in uk for under 16", plus "social media ban uk which apps", "social media ban uk when does it start", "social media ban uk how will it work".
- Y: "which apps are getting banned in the uk", "is the social media ban getting delayed", "how does the social media ban work".
- T: "social media ban uk 2027", "social media ban uk apps", "are people under 16 getting banned if social media".
- GSC: 55 impressions on ban queries, mostly CapCut ("is capcut getting banned in the uk for under 16s").
- The dates are official: regulations laid 8 December 2026, under 16s off restricted services from 26 May 2027, Ofcom's list of services by 7 May 2027 ([gov.uk](https://gov.uk/government/news/childhood-first-government-raises-social-media-age-to-16-from-may-2027), [Ofcom](https://www.ofcom.org.uk/online-safety/protecting-children/government-announces-regulations-to-raise-the-age-for-social-media-accounts-to-16); the 29 April self referral date is from [techUK](https://www.techuk.org/insights/policy-views/under-16-social-media-regulations-what-members-need-to-know), secondary). MPs and peers still have to approve the regulations, so every answer says "expected".
- Proof path: the ban answer on every app page (`lib/app-safety/ban-2027.ts`, which already handles messaging, games and audio streaming separately), guide `uk-social-media-ban-2027`, `/ban-workarounds`, the `social_media_law` flag.
- Mumsnet shows parents confused about WhatsApp and YouTube scope ([thread](https://www.mumsnet.com/talk/_chat/5542578-todays-social-media-ban-announcement-discussion?page=13)); forum posts are speculation, not policy.

### F4. "Earn screen time" is a searched, high intent question that only the star quest answers. **Strong demand, strong proof path**

- G: "earn screen time chart", "earn screen time with chores", "chores for screen time", "chores for screen time chart", "screen time reward chart printable", "screen time reward system".
- Y: "earn screen time app", "earn your screen time".
- T: "chores for screen time app", "earn screen time chart", "earn screen time ideas", "screen time reward system".
- Caveat: "screen time rewards tiktok" on G, Y and T refers to TikTok's own creator reward programme, not to parents. Do not read it as parent demand.
- Proof path: the child app (`app/k/[token]`): jobs earn stars, stars become minutes at the child's rate, protected time cannot be bought, the paper star chart printable, `/kids-app`. This is the mechanic THE-STORY.md says nobody else has.

### F5. Christmas is now: the devices are under the tree and the setup questions start on the day. **Moderate**

- T: "christmas phone for kids", "kids unboxing phone for christmas", "kids getting phone for christmas gifts", "kids tablet christmas gift", "kids tablets christmas 2026", "ipad for kids christmas", "nintendo switch for christmas", "robux gift card christmas box".
- G: "kids tablet for christmas", "nintendo switch for kids", "what age is ps5 suitable for", "setting up child's first iphone", "set up child iphone with apple family sharing", "setting up child's iphone stuck on restrictions".
- MN: console age 11 threads (two new in December), first phone setup 11 threads.
- Independent survey, verified at source: 44 percent of parents said they do not understand how to add parental controls to new devices bought for their children (Strand Partners for Virgin Media O2 and Internet Matters, 262 parents, fieldwork 28 to 29 November 2024, [source](https://news.virginmediao2.co.uk/brits-bamboozled-over-how-to-set-up-their-kids-tech-presents-this-christmas/)). Two years old; say so if used.
- Ofcom and Childnet both publish "set it up before the day" advice each December ([Ofcom](https://www.ofcom.org.uk/online-safety/protecting-children/new-tech-no-problem-help-to-keep-your-kids-safe-online-at-christmas), [Childnet](https://childnet.com/blog/new-devices-for-christmas)). No source found for a Christmas Day search or download spike figure; do not claim one.
- Proof path: guides `new-phone-for-christmas`, `new-tablet-or-console-for-christmas`, `christmas-screen-time-rules`; `/parental-controls` (phones, consoles, whole house); `dashboard/phone-setup`.

### F6. YouTube suggests how to, not worry. **Moderate**

Y returned nothing for "should my child have a phone", "what age should my child get a phone", "child angry after screen time", "gentle parenting screen time" and "stranger messaged my child". It returned rich lists for "roblox parental controls 2026", "roblox parental controls not working", "setting up child's iphone", "how much screen time should a 12 year old have", "is roblox safe for 10 year olds", "how to stop autoplay in youtube". So a YouTube Short that answers a setup or settings question in its title fits how YouTube is searched; a feelings led Short leans on the feed, not search.

### F7. TikTok search is shared with the children we are writing about. **Moderate**

T offers "how to take parental controls off roblox", "family link bypass", "how to take away screen time without code", "roblox parental controls how to turn off", "kids sneaking their phone to school". Children and teens search TikTok for the way round the rule. Two consequences: a parent video titled "Roblox parental controls" sits next to bypass tutorials, so the parent framing must be in the first words of the on screen text and caption; and "my child got round the controls" is a real parent question (G: "child keeps bypassing screen time", "why can my child bypass screen time") with a proof path (guide `child-got-round-parental-controls`).

### F8. Brick phones and "no social media" phones are a UK specific search. **Moderate**

G: "brick phone for kids uk", "brick phone for kids with whatsapp", "brick phone for kids argos", "phone for 11 year old no social media", "phone for 11 year old mumsnet", "phone for 10 year old uk". Y and T echo it. MN: basic or smartphone at Year 7, 5 threads. We do not recommend handsets (no proof path for a product list), but "what to do before the box is opened" is ours (script "The Year 6 phone plan, before the box is opened", migration 261; `dashboard/phone-setup`).

### F9. Our own phone and screen time pages barely appear in Google. **Strong as a fact, cause not checked**

Phone or screen time queries earned 9 impressions in three weeks in GSC, while app safety queries earned over 14,000. Separately, total site impressions by week fell from 33,797 (w/c 23 Nov) to 19,413, then 2,613 (w/c 7 Dec) in `search_analytics_by_date`. That drop came around the same time as the 10 December age page keeper decision (`content/seo/age-page-impressions-2026-12-10.json`), but this lens did not check the cause. It belongs to the seo-gum skill. For short form it means search led videos cannot rely on the website ranking for the phone and screen time questions. The video has to answer the question in full.

### F10. Instagram search runs on keywords in captions, by Instagram's own word. **Moderate (official, but 2021)**

Instagram's own explainer says search matches what people type against usernames, names, bios, captions, hashtags and places, and tells creators to put keywords and hashtags in the caption, not the comments ([Instagram](https://about.instagram.com/blog/announcements/break-down-how-instagram-search-works/)). Later claims (a five hashtag cap from December 2025, search that reads the video itself) came only from secondary blogs and were not confirmed. **Folklore until checked.** Instagram search suggestions could not be read logged out.

### F11. TikTok Creator Search Insights exists, but we could not see it. **Weak for us**

TikTok announced it in March 2024 ([TikTok newsroom](https://newsroom.tiktok.com/creator-search-insights)), with a "content gap" filter for topics searched often with few videos. It is reached inside the app (search "Creator Search Insights"), shows relative popularity only, and access varies by country and account. `01-analytics.md` suggests the account may be personal, not Business. Whether the UK account sees it is something Justin can check in a minute.

### F12. The baseline lines up with search demand where it worked. **Weak (few posts, caption only)**

- TikTok's best post, "Snapchat exclusion" (803), sits on the Snapchat family: G "my 12 year old daughter wants snapchat", T "should i let my daughter have snapchat", MN "Everyone is on Snapchat" threads.
- "AI chatbot friendship" (285) sits on a family that is thin in search (GSC AI cluster 76 impressions; MN 2 threads). The problem log already says this is a topic we lead on, not one parents are asking about yet.
- "Smart glasses pupil vote" (34): I did not seed smart glasses, so this lens says nothing about its demand.

### F13. Folklore to avoid repeating

- "TikTok is Gen Z's Google, so it is parents' Google too." Nothing read here measures parents' search share on TikTok. **Folklore.**
- "Autocomplete order equals search volume." Google describes predictions as reflecting real searches, not as a ranking by volume. **Folklore** to read order as volume.
- "Hashtags drive search on Instagram more than captions." Instagram's guidance puts captions and hashtags side by side. **Folklore.**

---

## The ranked list: 48 searchable parent questions

**How it is ranked.** Judgement, not a formula: number of independent sources showing it (G, Y, T, GSC, MN), then GSC impressions where we have them, then how strong the proof path is. No figure below is a search volume. "Season" names when the question is expected to rise, from the platform evidence and the official dates, not from Trends (unavailable).

Proof path strength: **Strong** = a live page or guide plus a script or product mechanic. **Medium** = a page or guide only. **Gap** = no proof path, so it never becomes content.

| # | The question as a parent types it | Demand evidence | Season | Proof path (existing surface) | Strength |
|---|---|---|---|---|---|
| 1 | Is Roblox safe for my 7 (8, 9, 10) year old? | G age ladder 5 to 12; Y age ladder plus "in 2026"; T "safe for kids now 2026"; GSC 1,899; MN 10 | Christmas (Robux gift cards), all year | `/is-roblox-safe` and age pages; Roblox settings guide (migrations 093, 385); guide `roblox-robux-spending` | Strong |
| 2 | What age should my child get a phone? | G many forms incl "uk"; T 10 forms; Y "what age should a kid have a phone"; MN 17 (top) | Christmas, end of Year 6 summer, back to school | `/should-my-child-have-a-phone`, `/should-my-<8 to 14>-year-old-have-a-phone`; guide `when-should-my-child-get-a-phone`; `dashboard/phone-setup` | Strong |
| 3 | How much screen time for my 8 (10, 12) year old? | G "by age", "for 8 year old"; Y "should a 12 year old have"; T "should kids have", "is normal"; MN 9 | Christmas holidays, January reset | `/how-much-screen-time-should-a-child-have`, `/how-much-screen-time-for-a-<4 to 15>-year-old`; three kinds of time in the child app | Strong |
| 4 | My child has a meltdown when screen time ends | G "screen time tantrums", "does screen time make tantrums worse"; Y; T "screen time tantrum turn it off"; MN rank 1; BL 141 | School holidays, dark evenings | Guides `meltdown-when-screen-time-ends`, `screen-time-arguments`; scripts migrations 261, 363; the star timer | Strong |
| 5 | Is TikTok safe for my 11 (12) year old? Can my 11 year old have TikTok? | G age ladder; Y age ladder; T; GSC 1,477; MN 12 (shared) | Ban milestones May 2027 | `/is-tiktok-safe` and age pages; module `ks2-26-why-thirteen` | Strong |
| 6 | How old do you have to be for Instagram? | G; Y "is instagram safe for 13 year olds"; T "is instagram safe for a 12"; GSC 1,620 | Ban milestones | `/is-instagram-safe` and age pages; `/app-age-limits` | Strong |
| 7 | Can my child earn screen time by doing chores? | G "earn screen time with chores", "chores for screen time chart"; Y "earn screen time app"; T "chores for screen time app" | January reset, summer holidays | The child app: jobs, stars, minutes, protected time; star chart printable; `/kids-app` | Strong (unique) |
| 8 | Will Snapchat (Roblox, TikTok, WhatsApp, YouTube) be banned for under 16s in the UK? | G for six apps; Y "which apps are getting banned in the uk"; T "social media ban uk 2027"; GSC 55 | Peaks expected around 7 May and 26 May 2027 | Ban answer on every app page (`lib/app-safety/ban-2027.ts`); guide `uk-social-media-ban-2027`; `/ban-workarounds` | Strong |
| 9 | My daughter wants Snapchat. Is Snapchat safe for a 12 year old? | G "my 12 year old daughter wants snapchat", age ladder; Y; T "should i let my daughter have snapchat"; GSC 958; MN 5 plus 2; BL best TikTok 803 | Year 6 to Year 7, birthdays, ban dates | Four Snapchat scripts (migration 180); `/is-snapchat-safe`; Snapchat settings guide | Strong |
| 10 | My child is addicted to Fortnite (Roblox) | G "my child is addicted to fortnite"; Y "roblox addiction kids"; T "child addicted to roblox"; MN 14 | Christmas holidays, half terms | Guide `child-cannot-stop-gaming`; issue `gaming_stop` | Strong |
| 11 | Is Fortnite OK for my 10 year old? | G age ladder, "is fortnite safer than roblox"; GSC 1,347 | Christmas | `/is-fortnite-safe` and age pages | Medium (no Fortnite script) |
| 12 | What do I set up on my child's new iPhone? | G "setting up child's first iphone", "stuck on restrictions"; Y; T "setting up an iphone for a child"; MN 11; 44 percent survey | Christmas Day to New Year | Guide `new-phone-for-christmas`; `dashboard/phone-setup`; `/parental-controls` | Strong |
| 13 | When does the social media ban start, and how will it work? | G "when does the social media ban start uk", "how will it work"; Y "when is the social media ban happening"; MN 8 | Now, then April to May 2027 | Guide `uk-social-media-ban-2027`; `social_media_law` flag | Strong |
| 14 | They got a tablet or Switch for Christmas: what do I set up? | T "kids tablet christmas gift", "nintendo switch for christmas"; G "kids tablet for christmas", "nintendo switch for kids" | Christmas Day to New Year | Guide `new-tablet-or-console-for-christmas`; `/parental-controls` consoles section | Medium |
| 15 | Roblox parental controls: how to set them, and why are they not working? | G "not working", "time limit"; Y "2026", "add a parent"; T "tutorial", "update" | Christmas, after Roblox changes | Roblox settings guide (migrations 093, 385); `/parental-controls` | Medium |
| 16 | My child keeps getting round Screen Time or Family Link | G "child keeps bypassing screen time"; T "family link bypass", "how to take away screen time without code" | After Christmas setup | Guide `child-got-round-parental-controls`; issue `controls_bypassed` | Strong |
| 17 | Screen time rules or a contract for my child | G "screen time rules printable", "screen time contract for kids template"; Y "family screen time rules"; T "screen time rules by age" | January reset | `/agreement` (choose the deal, pick rules, sign together); guide `christmas-screen-time-rules` | Strong |
| 18 | Should the phone be in their bedroom at night? | G "phone in bedroom at night", "no phone in bedroom rule"; T "phone in bedroom sleep"; MN 7 (log), 3 (bank) | Back to school, new phone owners in January | Guide `phone-in-bedroom-at-night`; scripts migrations 186, 254; protected windows | Strong |
| 19 | Is YouTube safe for my 9 year old? What age is YouTube for? | G age ladder; T "youtube kids bad for kids"; GSC 991; MN 5 | All year | `/is-youtube-safe`, `/is-youtube-kids-safe`; guide `stop-autoplay-video-after-video` | Medium (guides, no script) |
| 20 | Is WhatsApp safe for my child, and is WhatsApp being banned? | G "whatsapp age limit uk", "is whatsapp being banned for under 16s in the uk"; GSC 645 | Year 6 to 7, ban dates | `/is-whatsapp-safe`; five WhatsApp scripts (migration 180); guide `class-whatsapp-group` | Strong |
| 21 | Will YouTube be banned for under 16s? | G "will youtube be banned in uk for under 16"; Y "will youtube be banned in uk"; MN shows confusion | Ban milestones | Ban answer on `/is-youtube-safe`; quote official scope only | Medium |
| 22 | The class WhatsApp group turned nasty | G "whatsapp group chat bullying"; Y "group chat bullying"; MN 5 plus 3 (new) | September to October, Year 7 | Guides `group-chat-turned-nasty`, `class-whatsapp-group`; issue `group_chat_nasty` | Strong |
| 23 | Is Discord safe for my 12 year old? | G age ladder; Y age ladder incl "is discord ok for 12 year olds"; GSC 308 | Ban dates | `/is-discord-safe` | Medium |
| 24 | Is Among Us safe for my 7 year old? | G age ladder; T "is among us safe for my kid"; GSC 1,021 | Christmas | `/is-among-us-safe` | Medium |
| 25 | Is Minecraft safer than Roblox? | G and Y "is minecraft safer than roblox"; T same; GSC 293 | Christmas | `/is-minecraft-safe`, `/is-roblox-safe` | Medium (console guide only) |
| 26 | Is CapCut safe for my 11 year old, and will it be banned? | GSC 466 incl "is capcut getting banned in the uk for under 16s" | Ban milestones | `/is-capcut-safe` with ban answer | Medium |
| 27 | Is Character AI safe? My 10 year old has an account | G "is character ai safe for 13 year olds"; T "kids getting caught talking to ai chatbot"; GSC 76 (AI cluster) incl "ten year old son has character ai account what to do"; MN 2; BL 285 | Rising, not seasonal | Guide `child-talks-to-ai-chatbot-like-a-friend`; `/is-character-ai-safe`; issues `ai_friend`, `ai_companion` | Strong |
| 28 | My child uses ChatGPT for all their homework | G "chatgpt for kids homework"; Y "is chatgpt safe for kids"; MN 5 | Term time, exam season | `/is-chatgpt-safe`; homework hint card (three hints, no answer); script "Ask the AI together, hints not answers" (261) | Strong |
| 29 | Brick phone or smartphone for Year 7? | G "brick phone for kids uk", "with whatsapp", "phone for 11 year old no social media", "phone for 11 year old mumsnet"; T "good phones for year 7"; MN 5 | Summer before Year 7, Christmas | Phone hub FAQ; `dashboard/secondary` (Year 6 to 7 bridge); script "The Year 6 phone plan" (261). No handset picks | Medium |
| 30 | My child spent money on a game or Robux | G "kid spent money on game"; T "kids spending parents money on games", "robux gift card christmas box"; MN 3 | Christmas, Boxing Day gift cards | Guide `roblox-robux-spending`; scripts "The first gift card" (261), "They have spent real money" (186); module `ks2-05-gaming-time-spend` | Strong |
| 31 | A stranger messaged my child | T exact phrase; MN 3 (new); G and Y empty | New devices after Christmas | Guide `stranger-messaged-my-child`; `dashboard/tell-a-parent` | Strong |
| 32 | My child saw something upsetting online: what do I say? | G "what to do if your child sees something inappropriate"; MN 2 (under reported) | New devices | Guide `child-saw-something-upsetting-online`; script "The no confiscation promise" (261) | Strong |
| 33 | My child sneaks the phone at night | G "kid sneaking phone at night"; T "child sneaking phone" | After Christmas | Guide `child-sneaking-phone`; issue `sneaking` | Strong |
| 34 | Teenager phone rules: when do I let go? | G "teenager phone rules", "teenager phone contract with parents"; Y "teen phone addiction signs"; T "teenager phone limits"; MN letting go theme | Birthdays, GCSE years | Guide `teenager-screen-time-battle`; `/agreement`; the Passport | Medium |
| 35 | How do I reduce my child's screen time without a war? | G "how to reduce screen time for kids"; Y same; T "gentle parenting screen time", "how to reduce screen time adhd" | January | Star timer; three kinds of time; `/starter-pack` | Strong |
| 36 | Screen time and autism or ADHD | G "screen time for kids with autism"; T "how to reduce screen time adhd"; MN 4 of 12 meltdown threads name it | All year | Meltdown guides, but not written for these households yet | Medium, partial |
| 37 | Is Pinterest safe, and what age is it for? | GSC 2,103 (largest single cluster); G | All year | `/is-pinterest-safe` | Medium. Many look like young people searching for themselves; low parent fit |
| 38 | What age is Spotify for? | GSC 1,353 | Christmas (accounts set up) | `/is-spotify-safe` | Medium. Same caveat as 37 |
| 39 | Should I check my child's phone? | T "should you check your childs phone", "moms checking their kids phone"; G "how to monitor my child's phone" | New phone owners | Trust framework (`digi/07-trust-framework.md`); scripts library. Honest answer: modelling over monitoring | Medium |
| 40 | What age for a PS5 or Switch? | G "what age is ps5 suitable for", "nintendo switch for 5 year old"; MN 11 | Christmas | Guide `new-tablet-or-console-for-christmas` (no dedicated console age guide; held by the guide freeze to 7 January) | Medium |
| 41 | How do I stop autoplay on YouTube? | G, Y, T all return it | All year | Guide `stop-autoplay-video-after-video`; issue `autoplay` | Medium (mostly adult intent) |
| 42 | Is the Smartphone Free Childhood pact right for us? | G "smartphone free childhood uk", "alternatives"; Y; T "smartphone free childhood pact" | Year 5 to 6, September | Positive pathway framing; ban neutral; `/should-my-child-have-a-phone`. No proof path for the pact itself | Medium |
| 43 | Screen time before bed | G "screen time for kids before bed" | Dark months | Protected windows (`lib/quests/time-tiers.ts`); guide `phone-in-bedroom-at-night` | Strong |
| 44 | How do I take screen time away (as a consequence)? | G "how to take away screen time for kids"; T "how to take away screen time for kids" | All year | Scripts on repair over punishment; guide `screen-time-arguments`; never allow or deny framing | Medium |
| 45 | Christmas screen time rules for the holidays | T "screen time after christmas", "christmas gifts to reduce screen time"; G nothing | 20 Dec to 4 Jan | Guide `christmas-screen-time-rules` | Medium |
| 46 | Year 7 phone ban at school: what do I do? | G "year 7 phone ban", "secondary school phone pouches"; T "phone ban at school 2026"; MN 6 | Back to school | **Gap** (question bank: no proof path) | Gap. Do not build |
| 47 | Which smartwatch for my 9 or 10 year old, and is tracking OK? | G, Y, T all strong ("smartwatch for kids with gps and calling"); MN 17 | Christmas | **Gap** (no proof path) | Gap. Do not build |
| 48 | Phones at the dinner table | Not seeded in this pull; MN not counted | All year | Guide `phones-at-the-dinner-table` | Unmeasured; listed so it is not lost |

Questions that looked like demand and are not ours: "class whatsapp group" on G and Y is dominated by teacher and coaching group intent outside the UK; "what to say when your child" completes to Santa, lying and divorce, not screens; "screen time rewards tiktok" is TikTok's own programme.

### Seasonality calendar from this evidence

| Window | Questions that rise | Evidence basis |
|---|---|---|
| Now to 4 January | 1, 3, 12, 14, 15, 16, 24, 30, 31, 33, 40, 45 | T Christmas device suggestions; MN December console threads; 44 percent setup survey |
| January reset | 3, 7, 17, 35 | Folklore until a Trends read confirms it; reasonable but unmeasured |
| Ofcom list, by 7 May 2027 | 8, 13, 20, 21, 26 | Official date; G already completes "will [app] be banned" |
| Start, 26 May 2027 | 5, 6, 8, 9, 13, 23 | Official date |
| Summer before Year 7, back to school | 2, 9, 18, 22, 29, 46 | MN Year 6 and Year 7 threads; G "back to school phone deals" (retail intent) |

---

## What Guided Childhood should test

All tests are free, use real screens or Justin to camera, and end at the stage check (*What stage is your child? Three questions, no sign up.*). No synthetic parents, no children used for attention, nothing scheduled by Claude.

1. **A search titled series, one question per video, words exactly as typed.** Six videos over two weeks taken from rows 1, 2, 4, 7, 9 and 12. On screen text and caption open with the question as the parent types it, for example "Is Roblox safe for a 7 year old?" or "My daughter wants Snapchat". Measure against the current median: TikTok views from search (once the account shows traffic source), Instagram Reel saves and shares, stage checks tagged by source (PR 1323).
2. **The Christmas setup window, 25 December to 4 January.** Three short answers on rows 12, 14 and 30, each showing the real guide or settings screen. Suggested on screen hooks without dashes: "New iPhone under the tree? Do these three things first." "Got a Switch today? Set this before the first game." "Robux gift card? Have this chat before the first spend."
3. **The "will it be banned" explainer, held until the official list.** Draft now, film once Ofcom publishes by 7 May 2027, one app per video, quoting only official scope. Hook pattern: "Will Snapchat be banned for under 16s? Here is what the rules say."
4. **The star quest answer to "earn screen time".** One real screen recording of a child's jobs turning into minutes on the parent side (no child shown, no child's name), titled "Can kids earn screen time with chores?" This is the only row where no competitor has the same proof.
5. **Keyword in caption, Instagram.** For four weeks put the typed question in the first caption line and the Reel cover on every Reel; compare reach from non followers against the prior four weeks. This is Instagram's own guidance, so the test is whether it moves our numbers, not whether it is true.
6. **Two checks only Justin can do in a minute:** open Creator Search Insights in the TikTok app and screenshot the "content gap" list for "screen time", "Roblox", "Snapchat" and "first phone"; and confirm whether the TikTok account is personal or Business (it decides whether traffic source and search views exist at all).
7. **Do not test:** smartwatches, school phone bans, handset recommendations. Real demand, no proof path.

---

## What I could not access

- **Google Trends**: every request returned HTTP 429 (too many requests), including a cookie based retry. No 12 month UK curve was read, so all seasonality here is from autocomplete, Mumsnet dates and official dates, not Trends.
- **TikTok Creator Search Insights**: in app only; needs the account owner. TikTok suggestions were read logged out, region not confirmed as UK.
- **Instagram search suggestions**: the logged out endpoint returned "Page not found". Only Instagram's published guidance was used.
- **Reddit** (HTTP 403), **Mumsnet direct reads** (HTTP 403; only search result titles and snippets were seen, plus the existing repo sweeps), **Netmums, The Student Room, BabyCentre, Facebook groups**: blocked or private, as the 14 December question bank also found.
- **Search volumes of any kind**: no keyword planner or paid tool was used (no spend). Autocomplete shows presence, not size.
- **Search Console by country**: the warehouse table holds no country column, so GSC queries include non UK searches (Dutch, Spanish and Finnish queries appear).
- **Why site impressions fell in December**: noted in F9, not investigated.
- **Facebook Reels search**: no public search suggestion source was found or tested.
