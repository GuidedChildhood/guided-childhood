# Question bank, 30 November 2026

What UK parents ask over and over about screens, phones, games and apps. The
seo-question-miner agent replaces this file every Monday
(.claude/agents/seo-question-miner.md). Counts are distinct Mumsnet Talk threads
seen in search titles and snippets, so they are a floor. Reddit returned no
threads to search from here this week. First run, so every row is new and there
is no movement yet.

## 1. Top questions this week

| # | Question as a parent types it | Threads | Example thread | Answered by |
|---|---|---|---|---|
| 1 | What age should my child get a phone? Is Year 7 too early? | 14 | mumsnet.com/talk/parenting/5589199-what-age-to-give-child-a-phone | /should-my-child-have-a-phone, the age pages, guide when-should-my-child-get-a-phone |
| 2 | What age for a games console, PS5 or Switch? | 14 | mumsnet.com/talk/am_i_being_unreasonable/5466277-to-think-8-is-too-young-for-a-ps5 | Christmas console guide only. GAP (the age question) |
| 3 | Is Roblox safe? Should I delete it? | 10 | mumsnet.com/talk/video_games_chat/5503173-roblox-chat-changes-and-in-game-text-signs-how-safe-is-it-it-seems-more-dangerous-now | /is-roblox-safe, guide roblox-robux-spending |
| 4 | Is my 11 or 12 year old allowed Snapchat, TikTok or YouTube? | 9 | mumsnet.com/talk/am_i_being_unreasonable/5166976-aibu-to-not-allow-snapchat-for-a-12-year-old | the Snapchat, TikTok and YouTube age pages |
| 5 | My child has a meltdown when the game ends, is it addiction? | 9 | mumsnet.com/talk/parenting/5554605-fortnight-addiction | guides child-cannot-stop-gaming, meltdown-when-screen-time-ends |
| 6 | How much screen time is normal? | 9 | mumsnet.com/talk/am_i_being_unreasonable/5479682-to-think-current-concerns-over-screen-time-is-bordering-hysteria | the screen time age pages and hub |
| 7 | What do I set up on my child's first phone? | 8 | mumsnet.com/talk/_chat/5479631-first-phone-for-dd-what-do-i-need-to-restrict | guide new-phone-for-christmas |
| 8 | What will the under 16 social media ban cover? | 8 | mumsnet.com/talk/_chat/5542578-todays-social-media-ban-announcement-discussion | /ban-workarounds. Partial GAP |
| 9 | Basic phone or smartphone at Year 7? | 5 | mumsnet.com/talk/parenting/5486940-smartphone-free-at-year-7 | phone hub FAQ |
| 10 | My child uses ChatGPT for all their homework | 5 | mumsnet.com/talk/am_i_being_unreasonable/5481198-my-dc-goes-to-school-and-uses-chatgpt-for-everything | /is-chatgpt-safe. GAP (the homework angle) |
| 11 | What do I do about the school phone ban? | 6 | mumsnet.com/talk/parenting/5530499-secondary-school-mobilesmart-device-ban-how-are-you-handling-this-with-dc | no proof path |
| 12 | Where should the phone sleep at night? | 3 | mumsnet.com/talk/teenagers/5134289-what-age-do-you-stop-no-phones-overnight | guide phone-in-bedroom-at-night |
| 13 | Year 6 WhatsApp group, too young? | 2 | mumsnet.com/talk/primary/3130707-Social-Media-Yr6 | guide class-whatsapp-group |
| 14 | My 10 year old is sneaking tech | 1 | mumsnet.com/talk/preteens/4572742-10-year-old-and-tech-sneaking | guide child-sneaking-phone |

## 2. Gaps worth a page

1. **What age for a games console** (14 threads). Guide. Proof path: the
   Christmas console guide, the console meltdown response in
   lib/content/device-issues.ts, the PEGI and age fields on the app pages, the
   stage check. Title: "What age is right for a games console?" A pathway, no
   outcome for a child.
2. **The under 16 ban, what it means for your family** (8 threads). Guide,
   linked from /ban-workarounds. Proof path: the social_media_law flag (docs/11)
   and the /ban-workarounds steps. Cite only the official scope, checked on the
   day.
3. **My child uses ChatGPT for all their homework** (5 threads). Guide. Proof
   path: the homework hint card (app/api/kid/homework-help: three hints, no
   answer), guide phone-and-homework, /is-chatgpt-safe. Open on cheating, which
   is what parents ask.

## 3. Gaps without a proof path (do not build)

- School phone bans: the school's rule, no surface of ours reads it.
- Smartwatches and location tracking: no guide, script or device guide.
- Whether screen time is really harmful: not a product surface.
- Rival kid phones: we do not compare hardware.

## 4. Competitor topics we lack (monthly)

Parent Zone and NSPCC sitemaps read; Internet Matters returned 403; Common Sense
Media child sitemaps not fetched. Topics only, never their wording.

- With a proof path, needing Justin's review first: sextortion and nudes; online
  porn; screen time for a child with ADHD or autism (device-issues.ts notes the
  screen as a regulation tool). Deepfakes held until more than one surface backs
  it.
- Already covered: app guides, AI chatbots, loot boxes and spending, the ban and
  VPNs, game chat and strangers, the phone conversation, screen time rules.
- No proof path: smart toys, VR headsets, money muling, reporting routes,
  school rumours, footprint worksheets, Online Safety Act explainers.

## Next Monday

- Check impressions for 1, 2 and 6 once Search Console reads in PostHog.
- Re-count 2 and 8 first: the likeliest to move with Christmas and the ban.
