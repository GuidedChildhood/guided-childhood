# Question bank, 7 December 2026

What UK parents ask over and over about screens, phones, games and apps. The
seo-question-miner agent replaces this file every Monday
(.claude/agents/seo-question-miner.md). Counts are distinct Mumsnet Talk threads
seen in search titles and snippets, so they are a floor, and a different query
set from last week can move a count by a few either way. Reddit returned nothing
to search from here again (the r/UKParenting search gave no Reddit results), so
every count is Mumsnet only. NEW means not in last week's bank, UP or DOWN
compares with the 30 November count.

## 1. Top questions this week

| # | Question as a parent types it | Threads | Example thread | Answered by |
|---|---|---|---|---|
| 1 | What age should my child get a phone? | 17 (UP, 14) | mumsnet.com/talk/am_i_being_unreasonable/5381911-what-age-for-a-mobile-phone | /should-my-child-have-a-phone, age pages, guide when-should-my-child-get-a-phone |
| 2 | What age for a games console, PS5 or Switch? | 11 (DOWN, 14) | mumsnet.com/talk/christmas/5221278-do-i-get-my-5-nearly-6-year-old-a-ps5 | Christmas console guide only. GAP (the age question, still planned) |
| 3 | My child is obsessed with Fortnite and has a meltdown when it ends, is it addiction? | 14 (UP, 9) | mumsnet.com/talk/am_i_being_unreasonable/5307945-behaviour-issues-fortnite | guides child-cannot-stop-gaming, meltdown-when-screen-time-ends |
| 4 | Is my 11 or 12 year old allowed Snapchat, TikTok or YouTube? | 12 (UP, 9) | mumsnet.com/talk/parenting/5421564-who-allows-their-child-to-use-tiktok | the app pages and age pages, /app-age-limits (new) |
| 5 | What do I set up on my child's first phone? | 11 (UP, 8) | mumsnet.com/talk/_chat/5479631-first-phone-for-dd-what-do-i-need-to-restrict | /parental-controls and the device guides (new), guide new-phone-for-christmas |
| 6 | Is Roblox safe? Should I delete it? | 10 (same) | mumsnet.com/talk/video_games_chat/5503173-roblox-chat-changes-and-in-game-text-signs-how-safe-is-it-it-seems-more-dangerous-now | /is-roblox-safe, guide roblox-robux-spending |
| 7 | How much screen time is normal? | 9 (same) | mumsnet.com/talk/am_i_being_unreasonable/5479682-to-think-current-concerns-over-screen-time-is-bordering-hysteria | /how-much-screen-time-should-a-child-have and the screen time age pages |
| 8 | What will the under 16 social media ban cover? | 8 (same) | mumsnet.com/talk/_chat/5542578-todays-social-media-ban-announcement-discussion | /ban-workarounds. Partial GAP |
| 9 | Which smartwatch for my 9 or 10 year old, and is tracking OK? | 17 (NEW) | mumsnet.com/talk/_chat/5524570-childrens-smart-watch | no proof path (section 3) |
| 10 | My child uses ChatGPT for all their homework | 5 (same) | mumsnet.com/talk/am_i_being_unreasonable/5481198-my-dc-goes-to-school-and-uses-chatgpt-for-everything | /is-chatgpt-safe, guide phone-and-homework. GAP (the cheating angle) |
| 11 | Basic phone or smartphone at Year 7? | 5 (same) | mumsnet.com/talk/parenting/5486940-smartphone-free-at-year-7 | phone hub FAQ |
| 12 | What do I do about the school phone ban? | 6 (same) | mumsnet.com/talk/parenting/5530499-secondary-school-mobilesmart-device-ban-how-are-you-handling-this-with-dc | no proof path |
| 13 | Is the new under 5s screen time advice realistic? | 3 (NEW) | mumsnet.com/talk/am_i_being_unreasonable/5508975-aibu-that-reducing-under-5s-screen-time-is-way-more-complicated-than-just-issuing-guidelines | screen time hub, partial. Under 5s sit below our 4 to 16 range |
| 14 | Where should the phone sleep at night? | 3 (same) | mumsnet.com/talk/teenagers/5134289-what-age-do-you-stop-no-phones-overnight | guide phone-in-bedroom-at-night |
| 15 | Year 6 WhatsApp group, too young? | 2 (same) | mumsnet.com/talk/primary/3130707-Social-Media-Yr6 | guide class-whatsapp-group |
| 16 | My 10 year old is sneaking tech | 1 (same) | mumsnet.com/talk/preteens/4572742-10-year-old-and-tech-sneaking | guide child-sneaking-phone |

Search Console, minimum age wording ("spotify age rating", "how old do you have
to be to have instagram", "pinterest age limit", "whatsapp age limit"): the
biggest cluster seen but not clicked. /app-age-limits is the answer and was
built since last week. Watch its impressions and clicks before building more.
Guides still have almost no impressions.

## 2. Gaps worth a page

1. **What age for a games console** (11 threads, 14 last week). Guide, already
   planned. Proof path: guide new-tablet-or-console-for-christmas, the console
   meltdown response in lib/content/device-issues.ts, the age fields on the app
   pages and /app-age-limits, the console setup guide under /parental-controls,
   the stage check. Title: "What age is right for a games console?" (46). A
   pathway, no outcome for a child. Christmas timing: build before 15 December.
2. **The under 16 ban, what it means for your family** (8 threads). Guide,
   linked from /ban-workarounds. Proof path: the social_media_law flag (docs/11)
   and the /ban-workarounds steps. Cite only the official scope, checked on the
   day. Title: "The under 16 social media ban: what changes at home" (52).
3. **My child uses ChatGPT for all their homework** (5 threads). Guide. Proof
   path: the homework hint card (app/api/kid/homework-help: three hints, no
   answer), guide phone-and-homework, /is-chatgpt-safe. Open on cheating, which
   is what parents ask. Title: "My child uses ChatGPT for homework. What now?" (45).

## 3. Gaps without a proof path (do not build)

- Smartwatches and location tracking (17 threads, the biggest unanswered
  cluster): no guide, script or device guide covers a watch, and we do not
  compare hardware.
- School phone bans: the school's rule, no surface of ours reads it.
- Whether screen time is really harmful: not a product surface.
- Rival kid phones and basic phone brands: we do not compare hardware.
- Under 5s screen time: below our 4 to 16 range, no stage check for it.

## 4. Competitor topics we lack (monthly, read 7 December)

Sitemaps read: Parent Zone (full), NSPCC (online safety section, truncated at
the last 4,000 characters), Common Sense Media (index only: articles, lists,
research and video files, no page list). Internet Matters returned 403 again.
Topics only, never their wording.

- With a proof path, needing Justin's review first: sextortion and nudes
  (scripts, stranger messaged my child guide); online porn and distressing
  content (guide child-saw-something-upsetting-online); compulsive device use
  with SEND or ADHD (device-issues.ts, meltdown guides); VPNs (the
  /ban-workarounds page already covers them, so a plain "what is a VPN" page is
  thin). Deepfakes and nudification apps held until a second surface backs them.
- Already covered: app guides, AI chatbots and talking to them like a friend,
  loot boxes and spending, game chat and strangers, setting up devices and
  controls (/parental-controls), screen time rules, the phone conversation,
  the ban.
- No proof path: smart toys and AI toys, smartwatches, VR headsets, money
  muling, scams, reporting routes, media literacy and fact checking, digital
  footprint worksheets, Online Safety Act and Children's Code explainers,
  podcasts, livestreaming and esports.

## Next Monday

- Check /app-age-limits impressions and clicks in Search Console, and whether
  any guide has begun to show.
- Re-count 2 (console) and 8 (ban) first, then 3 (rising, the Christmas
  holidays are the usual peak for gaming rows).
- Ask Justin whether the console guide ships before Christmas week.
