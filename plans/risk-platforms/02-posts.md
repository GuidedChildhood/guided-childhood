# Five apps, one setting each: the post series pack

Written 17 December 2026 from `01-evidence.md`. Branch
`claude/risk-platforms-1797524369`, PR 2061.

## How to read this pack

**What the series is.** Five short films, one for each app with the strongest
UK evidence of risk to children (01, section 2): Snapchat, Instagram, Roblox,
TikTok, WhatsApp. Each film does three things in under 30 seconds: names the
one risk the evidence shows, shows the one setting a parent can change today,
and gives the words to say to the child. It ends on the stage check.

**What it is not.** It is not a ranking on screen. "The five most dangerous
apps" is a claim no UK source supports (01, section 6), and the police and
Ofcom figures that put these five at the top could not be read at source today
(01, "Read this first"). So the films carry no police or Ofcom number at all.
They stand on what was read at source today: the makers' own terms and help
pages, the government's 2027 release, the Children's Commissioner and the CPS.
When Justin ticks the UNVERIFIED rows in 01, a sixth piece (a carousel naming
the ranking, with the base caveat on its own slide) can follow. It is not in
this pack.

**Series name on screen:** "Five apps, one setting each". Each film's part
number is the posting order, not a rank.

**Rules this pack was written to** (config/content-engine.json `shortForm.rules`,
plans/short-form-recovery/18-next-30-concepts.md, house rules 1 to 15):
- The one concrete thing on screen and spoken from frame one. No logo intro, no fear opening.
- Stage check line over the last live frame for about 1.5 seconds, still tail 2 seconds or less.
- Real screens only: the maker's own settings screen on Justin's device (any child's name hidden), or our own `/is-<app>-safe` page at phone width. Never an invented screen.
- Reading rule: a hold is 0.8 seconds plus words divided by 2.5, never under 1.8 seconds. Text inside x 90 to 990, y 285 to 1550.
- Facebook native with its own caption. YouTube copy only if it wins. One a day per network.
- Never allow or deny. Never "ban it", "delete it", "never let them". The pathway: where you are, the next step, the words.
- No outcome claims. A setting "turns off", "limits", "hides". It never "keeps them safe".

**Stage check line (identical on every film):** "What stage is your child?
Three questions, no sign up." Link: `/starter-pack`, through the film's own
`/v/<code>`.

**Experiment arm:** shakedown (18 December to 4 January). Logged in the short
form register, not counted in the test. Shape `walkthrough`.

**AI voice:** no. Justin's own voice, or the silent fallback. If a cloned
voice is used instead, the platform AI label goes on and the "AI voice" field
below changes to yes.

**Who is needed:** about two minutes of Justin's voice per film over a cut, in
his own words from the step list, plus a screen recording on his own phone
where he has the app. Fallback with no Justin time at all: a 15 second silent
cut of our own `/is-<app>-safe` page at phone width (silent only when very
short, silent-ugc rule).

**Slots** (free days in the shakedown, checked against every booking in
Metricool on 17 December; 23, 28 and 29 December left for carousels B, C, D):

| Part | App | Date | Time | IG Reel | TikTok | FB Reel | Pinterest |
|---|---|---|---|---|---|---|---|
| 1 | WhatsApp | Thu 24 Dec | 19:30 | yes | yes | yes | yes |
| 2 | Roblox | Fri 25 Dec | 19:30 | yes | yes | yes | yes |
| 3 | Snapchat | Thu 31 Dec | 19:30 | yes | yes | yes | yes |
| 4 | Instagram | Fri 1 Jan | 19:30 | yes | yes | yes | yes |
| 5 | TikTok | Mon 4 Jan | 19:30 | yes | yes | yes | yes |

Rechecked in Metricool (read only) at about 17:00 on 17 December. 3 January
is now taken by the timer Reel drafts (IG, FB and TikTok at 19:30), so it is
not used. LinkedIn bookings on 24 and 26 December are a different network and
do not clash.

Why this order: WhatsApp on Christmas Eve, before the group adds start on
the new phones. Roblox on Christmas Day, when the consoles and tablets come
out of the box. Instagram on 1 January, a week after the 24 December LinkedIn
post on Meta's friend list change, so the two do not sit together. TikTok
last, two days after the 2 January TikTok age post.

**Scheduling restrictions for ChatGPT.** Book only into the empty slots above.
Never move, replace or edit an existing booking. If any slot has been filled
since 17 December, skip that part and note it in the METRICOOL LOG; do not
look for another day. No film is booked without its finished media link and
its own `/v/` code. If the main test has started (5 January) and a part has
not gone out, it does not go out during the test (no unplanned fills).

---

## Part 1. WhatsApp: who can add them to a group

* **Platform:** IG Reel, TikTok, FB Reel native, Pinterest pin. YT copy only if it wins.
* **Shape tag:** walkthrough, opening type setting, face none, voice Justin, look real screen, length 20 to 30.
* **Arm:** shakedown. **AI voice:** no.
* **Video link code:** make on Admin, Film links, before booking: `/v/<code>` for `risk5-whatsapp`.
* **First frame text:** "WhatsApp. Who can add your child to a group?"
* **Proof path:** `/is-whatsapp-safe`, age pages `/is-whatsapp-safe-for-12-year-old` and `/is-whatsapp-safe-for-13-year-old`, guide `/guides/class-whatsapp-group`, scripts "Added to a group by someone they do not know" and "The class group at eleven at night" (migration 180).

**Beats**
1. 0 to 4s. First frame: WhatsApp Settings open. On screen and spoken: "WhatsApp. Who can add your child to a group?"
2. 4 to 10s. Step overlay: "Settings, Privacy, Groups". Spoken: the path, in his words.
3. 10 to 16s. Highlight on My contacts. Overlay: "Choose My contacts". Spoken: now only people saved in their phone can add them. **The answer is complete here.**
4. 16 to 23s. Overlay, the words: "If a group you don't know adds you, tell me. You won't lose the phone for telling me."
5. 23 to 25s. Overlay: "Messaging stays open to under 16s after the 2027 rules."
6. 25 to 27s. Last live frame. Stage check line 1.5s. Tail 2s or less.

**Instagram caption**
> Who can add my child to a WhatsApp group?
>
> By default, anyone with their number. One setting changes that: Settings, Privacy, Groups, My contacts.
>
> Then the sentence that matters more than the setting: "If a group you don't know adds you, tell me. You won't lose the phone for telling me."
>
> Messaging is outside the under 16 rules coming in 2027, so the group chat is where a lot of their social life will stay.
>
> What stage is your child? Three questions, no sign up. Link in bio.

**TikTok caption**
> Parents: who can add your child to a WhatsApp group? Settings, Privacy, Groups, My contacts. Then tell them they won't lose the phone for telling you. #parenting #whatsapp #parentalcontrols

**Facebook caption** (native upload, link in the post text)
> New phone this Christmas? One WhatsApp setting before the group invites start.
>
> Settings, Privacy, Groups, choose My contacts. Now only people saved in their phone can add them to a group.
>
> The setting helps. What helps more is them knowing this: "If a group you don't know adds you, tell me. You won't lose the phone for telling me."
>
> What stage is your child? Three questions, no sign up: guidedchildhood.com/v/<code>

**Pinterest pin**
- Image: our `/is-whatsapp-safe` page settings section at 1000 by 1500.
- Title: "WhatsApp Group Settings for Kids: Stop Strangers Adding Your Child"
- Description: "One WhatsApp setting for a child's first phone: Settings, Privacy, Groups, My contacts. The words to say, and what the 2027 under 16 rules mean for messaging. What stage is your child? Three questions, no sign up."
- Link: `https://www.guidedchildhood.com/is-whatsapp-safe?utm_source=pinterest&utm_medium=social&utm_campaign=risk5-whatsapp&utm_content=p01`

**First comment (IG and FB), with sources**
> The setting, from WhatsApp's own help page: faq.whatsapp.com/1131457590844955. WhatsApp's UK terms set the minimum age at 13. The government's 2027 release says messaging is exempt from the under 16 rules, subject to Parliament: gov.uk, "Childhood first: government raises social media age to 16 from May 2027".

**Checks before use:** open the WhatsApp help page on the day of the cut (menu names move). The "anyone can add them by default" line rests on the repo's 22 November read; reopen before the caption goes out. Settle the ban date discrepancy in 01 section 3 before any date is added.

---

## Part 2. Roblox: who can chat to them

* **Platform:** IG Reel, TikTok, FB Reel native, Pinterest pin. YT copy only if it wins.
* **Shape tag:** walkthrough, opening type setting, face none, voice Justin, look real screen, length 20 to 30.
* **Arm:** shakedown. **AI voice:** no.
* **Video link code:** `/v/<code>` for `risk5-roblox`.
* **First frame text:** "Roblox. Who can chat to your child?"
* **Proof path:** `/is-roblox-safe`, age pages `/is-roblox-safe-for-7-year-old`, `/is-roblox-safe-for-9-year-old`, `/is-roblox-safe-for-13-year-old`; guide `/guides/stranger-messaged-my-child`; console setup at `/parental-controls/xbox`, `/parental-controls/playstation`, `/parental-controls/nintendo-switch`. **Gap:** no Roblox script in the scripts table (01, section 4). The words below come from the guide, not a script.

**Beats**
1. 0 to 4s. First frame: Roblox Parental Controls screen. On screen and spoken: "Roblox. Who can chat to your child?"
2. 4 to 10s. Overlay: "Link your parent account". Spoken: child's account, Settings, Parental controls, Add parent.
3. 10 to 17s. Overlay: "Chat: Trusted friends or No one". Spoken: leave experience chat and direct chat off. **The answer is complete here.**
4. 17 to 22s. Overlay: "Half of 13 to 17s who game have had a message from someone they didn't know." Small line under it: "Any game, not only Roblox. Children's Commissioner, 2026."
5. 22 to 26s. Overlay, the words: "If someone in a game asks you to move to another app, come and get me first."
6. 26 to 28s. Last live frame. Stage check line 1.5s. Tail 2s or less.

Reading rule check, beat 4: 15 words, hold 6.8s needed. Beat 4 runs 5s, so either hold it to 7s and stretch the film to 30s, or cut the line to "Half of teens who game have been messaged by a stranger" plus the source line. **Use the first, longer hold.** The shorter wording loses "13 to 17" and drifts from the source.

**Instagram caption**
> Who can chat to my child on Roblox?
>
> Link your parent account first: their account, Settings, Parental controls, Add parent. Then set chat to Trusted friends or No one.
>
> The Children's Commissioner found 51 percent of 13 to 17 year olds who play video games had been sent a message by someone they didn't know. That is any game, not Roblox alone, and it doesn't say who sent them or what they said.
>
> Worth saying out loud before the holidays end: "If someone in a game asks you to move to another app, come and get me first."
>
> Online gaming sits outside the 2027 under 16 rules, so the settings are yours to set.
>
> What stage is your child? Three questions, no sign up. Link in bio.

**TikTok caption**
> Parents: Roblox chat settings. Link your parent account, then chat to Trusted friends or No one. And one sentence for your child. #parenting #roblox #parentalcontrols

**Facebook caption**
> A new console or tablet this Christmas means Roblox for a lot of families. One setting before the holidays end.
>
> Link your parent account (their account, Settings, Parental controls, Add parent), then set chat to Trusted friends or No one.
>
> One sentence for your child: "If someone in a game asks you to move to another app, come and get me first."
>
> What stage is your child? Three questions, no sign up: guidedchildhood.com/v/<code>

**Pinterest pin**
- Image: our `/is-roblox-safe` settings section at 1000 by 1500.
- Title: "Roblox Parental Controls: Chat Settings for Kids, Step by Step"
- Description: "Link a parent account and set Roblox chat to Trusted friends or No one. The sentence to say about moving chats to other apps. What stage is your child? Three questions, no sign up."
- Link: `https://www.guidedchildhood.com/is-roblox-safe?utm_source=pinterest&utm_medium=social&utm_campaign=risk5-roblox&utm_content=p01`

**First comment, with sources**
> The 51 percent: Children's Commissioner for England, "Growing up in the online world", May 2026, page 19 (13 to 17 year olds who play video games, any game). Settings: Roblox Parental Controls Overview on Roblox's help centre. Gaming is exempt from the 2027 under 16 rules, subject to Parliament: gov.uk.

**Checks before use:** the Roblox help page returned 403 today, so the menu path rests on the repo's 22 November read. Open it on the day of the cut. Never write "51 percent of children on Roblox".

---

## Part 3. Snapchat: who can see where they are

* **Platform:** IG Reel, TikTok, FB Reel native, Pinterest pin. YT copy only if it wins.
* **Shape tag:** walkthrough, opening type setting, face none, voice Justin, look real screen, length 20 to 30.
* **Arm:** shakedown. **AI voice:** no.
* **Video link code:** `/v/<code>` for `risk5-snapchat`.
* **First frame text:** "Snapchat. Who can see where your child is?"
* **Proof path:** `/is-snapchat-safe`, age pages `/is-snapchat-safe-for-10-year-old`, `/is-snapchat-safe-for-13-year-old`; scripts "Snap Map is showing where they are" and "It disappears, so nothing counts" (migration 180). The free script "Everyone is on Snapchat and they are not" is **not** quoted (01, section 6: founder voice review first).

**Beats**
1. 0 to 4s. First frame: Snap Map open. On screen and spoken: "Snapchat. Who can see where your child is?"
2. 4 to 10s. Overlay: "Map, gear icon". Spoken: open the Map, tap the gear in the corner.
3. 10 to 16s. Highlight on Ghost Mode. Overlay: "Ghost Mode on, Until Turned Off". **The answer is complete here.**
4. 16 to 21s. Overlay: "Then Family Centre: see who they talk to, not what they say."
5. 21 to 26s. Overlay, the words: "A snap that disappears for you doesn't disappear for everyone. Screenshots last."
6. 26 to 28s. Last live frame. Stage check line 1.5s. Tail 2s or less.

**Instagram caption**
> Who can see where my child is on Snapchat?
>
> Snap Map is off by default, but worth checking: open the Map, tap the gear, turn on Ghost Mode, choose Until Turned Off.
>
> Then Family Centre, which shows a parent who their teen is talking to, not the messages.
>
> And the words for the disappearing part: "A snap that disappears for you doesn't disappear for everyone. Screenshots last."
>
> Snapchat's own terms say it is for 13 and over.
>
> What stage is your child? Three questions, no sign up. Link in bio.

**TikTok caption**
> Parents: check Snap Map. Map, gear icon, Ghost Mode, Until Turned Off. #parenting #snapchat #parentalcontrols

**Facebook caption**
> One Snapchat setting worth checking tonight: Snap Map.
>
> Open the Map, tap the gear, turn on Ghost Mode, choose Until Turned Off.
>
> Then the conversation: "A snap that disappears for you doesn't disappear for everyone. Screenshots last."
>
> What stage is your child? Three questions, no sign up: guidedchildhood.com/v/<code>

**Pinterest pin**
- Image: our `/is-snapchat-safe` settings section at 1000 by 1500.
- Title: "Snapchat Ghost Mode: How to Hide Your Child's Location on Snap Map"
- Description: "Turn on Ghost Mode in Snap Map, step by step, plus Family Centre and the words to say about disappearing messages. What stage is your child? Three questions, no sign up."
- Link: `https://www.guidedchildhood.com/is-snapchat-safe?utm_source=pinterest&utm_medium=social&utm_campaign=risk5-snapchat&utm_content=p01`

**First comment, with sources**
> Ghost Mode steps from Snapchat's own help page, "How do I turn on Ghost Mode". Minimum age from Snap's Terms of Service, section 1. Family Centre: parents.snapchat.com.

**Checks before use:** "who they talk to, not what they say" is drawn from Snapchat's parents site; reopen the Family Centre page on the day. Do not mention Snap's UK commitment to block adult strangers by default: it is a commitment, not confirmed live.

---

## Part 4. Instagram: who can message them

* **Platform:** IG Reel, TikTok, FB Reel native, Pinterest pin. YT copy only if it wins.
* **Shape tag:** walkthrough, opening type setting, face none, voice Justin, look real screen, length 20 to 30.
* **Arm:** shakedown. **AI voice:** no.
* **Video link code:** `/v/<code>` for `risk5-instagram`.
* **First frame text:** "Instagram. Is their birthday real?"
* **Proof path:** `/is-instagram-safe`, age pages `/is-instagram-safe-for-11-year-old`, `/is-instagram-safe-for-13-year-old`; scripts "Asking for Instagram, and what a Teen Account actually does" and "A message from someone they do not know" (migration 180).

**Beats**
1. 0 to 4s. First frame: the account's date of birth screen. On screen and spoken: "Instagram. Is their birthday real?"
2. 4 to 9s. Overlay: "Teen Account settings follow the date of birth." Spoken: if the birthday is wrong, the teen settings never switch on.
3. 9 to 16s. Overlay: "Your profile, Menu, Supervision". Spoken: send your teen the invitation. **The answer is complete here.**
4. 16 to 21s. Overlay: "You see time spent and their contacts. Not the messages."
5. 21 to 26s. Overlay, the words: "If someone you don't know messages you, show me. You're not in trouble."
6. 26 to 28s. Last live frame. Stage check line 1.5s. Tail 2s or less.

**Instagram caption**
> How do I see who's messaging my child on Instagram?
>
> First check the birthday on their account is real. The teen settings follow it.
>
> Then supervision: your profile, Menu, Supervision, and send them the invitation. Meta's Family Centre says parents see time spent and contact lists, not message content.
>
> Say this once, calmly, and mean it: "If someone you don't know messages you, show me. You're not in trouble."
>
> What stage is your child? Three questions, no sign up. Link in bio.

**TikTok caption**
> Parents: Instagram teen settings only work if the birthday is real. Check it, then set up supervision. #parenting #instagram #parentalcontrols

**Facebook caption**
> Instagram's teen settings depend on one thing most parents never check: the date of birth on the account.
>
> Check it's real. Then set up supervision from your own profile (Menu, Supervision) and send your teen the invitation.
>
> What to tell them: "If someone you don't know messages you, show me. You're not in trouble."
>
> What stage is your child? Three questions, no sign up: guidedchildhood.com/v/<code>

**Pinterest pin**
- Image: our `/is-instagram-safe` settings section at 1000 by 1500.
- Title: "Instagram Supervision for Parents: Set Up Teen Account Controls"
- Description: "Check the date of birth, then set up Instagram supervision step by step. What parents can and can't see. What stage is your child? Three questions, no sign up."
- Link: `https://www.guidedchildhood.com/is-instagram-safe?utm_source=pinterest&utm_medium=social&utm_campaign=risk5-instagram&utm_content=p01`

**First comment, with sources**
> Supervision flow and what parents can see: Meta Family Centre UK, familycenter.meta.com/uk/supervision. Instagram help centre, "Set up supervision on Instagram".

**Checks before use:** the Instagram help page did not render today; the menu path rests on the repo's 22 November read. Open it on the day of the cut. Do not mention Meta's friend list change of 7 December as live: it rolls out in stages to February 2027.

---

## Part 5. TikTok: what the feed shows them

* **Platform:** IG Reel, TikTok, FB Reel native, Pinterest pin. YT copy only if it wins.
* **Shape tag:** walkthrough, opening type setting, face none, voice Justin, look real screen, length 20 to 30.
* **Arm:** shakedown. **AI voice:** no.
* **Video link code:** `/v/<code>` for `risk5-tiktok`.
* **First frame text:** "TikTok. Link your account to theirs."
* **Proof path:** `/is-tiktok-safe`, age pages `/is-tiktok-safe-for-12-year-old`, `/is-tiktok-safe-for-14-year-old`; guides `/guides/child-saw-something-upsetting-online`, `/guides/stop-autoplay-video-after-video`; script "The feed got dark and they did not choose it" (migration 180).

**Beats**
1. 0 to 4s. First frame: TikTok Family Pairing screen. On screen and spoken: "TikTok. Link your account to theirs."
2. 4 to 10s. Overlay: "Settings and privacy, Family Pairing". Spoken: from your own TikTok, choose Parent.
3. 10 to 16s. Overlay: "Restricted Mode on. Add keyword filters." **The answer is complete here.**
4. 16 to 20s. Overlay: "TikTok's own terms: direct messages from 16."
5. 20 to 26s. Overlay, the words: "If the feed shows you something you didn't want, tell me. We'll reset it together."
6. 26 to 28s. Last live frame. Stage check line 1.5s. Tail 2s or less.

**Instagram caption**
> How do I control what TikTok shows my child?
>
> Family Pairing links your account to theirs: Settings and privacy, Family Pairing, Parent. From there, Restricted Mode and keyword filters.
>
> TikTok's own UK terms say 13 and over, and direct messages from 16.
>
> For the day it shows them something anyway: "If the feed shows you something you didn't want, tell me. We'll reset it together."
>
> What stage is your child? Three questions, no sign up. Link in bio.

**TikTok caption**
> Parents: Family Pairing, then Restricted Mode and keyword filters. And one sentence for when the feed shows them something. #parenting #familypairing #parentalcontrols

**Facebook caption**
> The TikTok feed is chosen for them, not by them. Family Pairing lets a parent shape it.
>
> From your own TikTok: Settings and privacy, Family Pairing, Parent. Then Restricted Mode and keyword filters.
>
> Tell them before it happens: "If the feed shows you something you didn't want, tell me. We'll reset it together."
>
> What stage is your child? Three questions, no sign up: guidedchildhood.com/v/<code>

**Pinterest pin**
- Image: our `/is-tiktok-safe` settings section at 1000 by 1500.
- Title: "TikTok Family Pairing: Parental Controls Step by Step"
- Description: "Set up TikTok Family Pairing, Restricted Mode and keyword filters, plus the words for when the feed shows something upsetting. What stage is your child? Three questions, no sign up."
- Link: `https://www.guidedchildhood.com/is-tiktok-safe?utm_source=pinterest&utm_medium=social&utm_campaign=risk5-tiktok&utm_content=p01`

**First comment, with sources**
> Age and messaging limits: TikTok Terms of Service (EEA and UK), section 4.3. Family Pairing: TikTok support, "Family Pairing".

**Checks before use:** TikTok's terms change on 14 January 2027; this posts on 4 January, so the July 2026 terms still apply, but recheck if it slips. The Family Pairing page rendered empty today; open it on the day of the cut. "We'll reset it together" assumes the For You refresh option exists in the UK app; confirm on the device or drop "reset" for "sort it".

---

## Machine checks and voice review

```
VOICE REVIEW, 17 December 2026, Claude
Voice: family
Guard: PASS (npm run ai-tells)
Meter: mean 11.0 words, spread 90 percent, triads low (his 12.8, 79, 1.6). Pack labels account for the repeated openers.
Changed: seven quote intros varied ("And the words:" was on every post, flagged by queue-repeats); Roblox caption "It is still worth the setting." cut, the 51 percent line now says "who sent them or what they said"; Instagram overlay "who they follow and message" became "time spent and their contacts", to match what Meta's page says.
Scenes: none
Ten checks: 1 to 10 PASS. Check 2 holds because no UNVERIFIED figure is used; the only number is the Children's Commissioner 51 percent, read at source. Check 9: a sceptical parent says "a setting won't stop a determined adult". The captions never claim it will; each pairs the setting with the sentence that makes the child come to them.
Read aloud: PASS
Verdict: CHANGES MADE
```

queue-repeats: the stage check line repeats on every post by design (THE-STORY: "used everywhere, identical"). The other repeats are pack labels, not copy.

## Not in this pack, waiting on Justin

1. Ticking the UNVERIFIED rows in `01-evidence.md` (about ten minutes in a normal browser). That unlocks a sixth piece: the ranking carousel, with the base caveat on its own slide.
2. A Roblox script for the scripts table, so Part 2 has a script as its proof path, not only a guide.
3. Founder voice review of the free Snapchat script line "the answer for now is no" before anything quotes it.
