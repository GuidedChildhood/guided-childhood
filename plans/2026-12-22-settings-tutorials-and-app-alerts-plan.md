# Settings tutorials for 30 apps and devices, then the app alert

Justin, 22 December 2026: "we can start doing walkthrough videos of how to set
settings in top 30 apps that we know provide risk and devices, showing step by
step how to set it, so the video can be saved and used as tutorial." Then: "we
can then develop a system in the app that somehow works out what app they might
be using and alerts them to correct age related settings."

## Part 1. The tutorials

**What we have.** 51 walks in `lib/setup-with-me`: 45 apps and 6 devices or
networks, every step read on the maker's own help page. A film can be made from
any of them.

**What is built.** `npm run setup-tutorials -- roblox iphone` makes one silent
vertical film per walk from the live steps. Roblox is 6 steps, 1 min 52.
iPhone is 13 steps, 3 min 53. The film shows the menu names as our own cards
and the day they were read. It does not draw the other app's screen, so the
rule in the 7 December footage plan holds (real screens or none). When Justin
films a real screen, that clip goes in beside the matching step.

**The 30.** The first ten apps are the ones parents look up most on our own
site (`lib/app-safety/home-apps.ts`). The rest is judgement, not a ranking of
harm, and is never described as one.

| Batch | Walks |
| --- | --- |
| 1 | iphone, android, roblox, whatsapp, snapchat, instagram |
| 2 | tiktok, youtube, switch, xbox, playstation, fortnite |
| 3 | minecraft, discord, spotify, pinterest, among-us, home broadband |
| 4 | chatgpt, character-ai, twitch, netflix, call-of-duty, ea-sports-fc |
| 5 | gta, telegram, messenger, facebook, bereal, threads |

Home broadband needs one film per provider, so the maker refuses it until that
is added.

**Before each film goes out**
1. Open the maker's help page the same day and read every step again. TikTok
   changed "Parent" to "Continue as guardian" within a month of our last read.
2. Watch the film once at phone size.
3. A post claims only what the setting does. No outcome for the child.

**Where they go.** The app or device page and the walk first, so a parent can
save it from our own site. Then YouTube, where long tutorials are searched for.
On Instagram and TikTok, one setting per film, 20 to 40 seconds, cut from the
same steps. The 5 January to 3 February test takes no extra posts, so the short
cuts wait until 4 February unless Justin says otherwise.

## Part 2. The app alert

**What a phone allows.** On iPhone, Apple's Screen Time tools give an app a
private token for each chosen app and not its name (developer reports on
Apple's forum; read Apple's own documentation before any native work). On
Android, Google Play limits seeing every installed app to approved uses and
treats the list as sensitive. We also cannot change a setting inside another
company's app. So we ask, we never watch, and we never say "we detected".

**Step A. Ask, from what the parent already told us.**
- Signals we hold: an app named to DiGi (`child_app_checks`, 415), the devices
  in the home (`family_devices`), the child's age band, walks already done.
- One card: "Does Ella use Roblox?" Yes, Not yet, Not sure. Yes opens the walk
  at the settings for that age. Not yet is remembered and not asked again until
  the next age band.
- Needs one small table: child, app, answer, date.

**Step B. A screenshot the parent chooses to send.** Screen Time and Family
Link both show a list of apps used. The parent sends a picture, DiGi reads the
app names, the parent ticks which are right. The walk already checks a settings
photo (`lib/setup-with-me/photo-check.ts`). The picture is not kept, and
anything else on it is ignored. Needs a line in the privacy policy first.

**Step C. The alert.** It goes through the morning look that exists
(`/api/cron/digi-step-in`), so its weekly cap holds. It fires when:
- an app is a yes and its walk is not finished,
- the child moves up an age band, or reaches the app's own minimum age,
- a maker moves a menu and our step changes.

It says what to look at and why now. It never says allow or do not allow.

**Parked.** Reading installed apps from the child's phone. It needs a native
app, Google's approval, and a decision about watching children that goes against
how we work.

## Order

1. Batch 1 films, after Justin has seen the Roblox one.
2. Step A and Step C together. Step B once the privacy line is agreed.
3. Batches 2 to 5.

## Built on 22 December 2026 (part 2, step A)

- `/dashboard/apps`: tap the apps they use, then a list with where each one's
  settings are. Reached from the devices page and the safety plan.
- Two answers, Yes and Not yet. Not sure was dropped: skipping does the same.
- The alert goes through DiGi's morning look (`lib/digi/moment.ts`), so the cap
  of two a week holds. Fixed words, no model call. Each app and reason once.
- It speaks when: an app was ticked three days ago with no settings, a walk
  stopped half way, their age changed what fits, they reached the maker's
  minimum age (only with a birthday), a big update, or an app asked about a
  week ago with no answer.
- Not built: the screenshot (step B), and any message to every family asking
  which apps they use. Both are Justin's to decide.
