# Real app footage: show the setting being changed

Justin, 7 December 2026: "can we show footage of actual app interface we are
talking about so can show them video of actually doing it", then "build a plan
and we can do it, although surely we can log in in browser and record screens".

## Why

The app pages and the walk tell a parent which menu to open. A ten second clip
of the real menu being opened is faster to follow than any sentence, and it is
the thing a free chatbot cannot show. The walk clip (PR 1930) shows our app.
This shows theirs.

## Rules

- Real screens only. Never a mocked or generated copy of another app's screen.
- A test account every time. Never a real child's account, never a real
  child's name, face or friends list.
- Nothing personal on film: no ID, card, email, phone number or home location.
  Claude blurs usernames, avatars, QR codes and maps before anything is placed.
- Each clip carries the date it was filmed and sits beside the step it shows.
  When a step's checked date moves, the clip is filmed again or taken down.
- Justin sees a draft before anything goes live.
- Open question for Justin's adviser: these are the makers' own screens, shown
  to teach parents how to use them, as other parent guides do. Worth one view
  before the first clip is published.

## What is already on the web (checked 7 December)

Justin: "can you research if this footage is anywhere on the web", and "let's
have it working for now without the actual footage".

- Roblox: its own YouTube channel has a film per control. Four match our
  steps (link the parent account, content maturity, chat, spending limits).
- Snapchat: six short films of Family Centre in use on its own parents' page.
  They show what a parent sees, not our setup steps one by one.
- TikTok: the Guardian's Guide has general film only. No step by step film of
  Family Pairing was found.
- Internet Matters has screenshot guides for all three. Its pages would not
  open for a direct read, so not checked.

So, live now without any filming: a "Watch Roblox's own video" link under each
matching Roblox step, and one line under the Snapchat steps pointing at
Snapchat's films (`lib/app-safety/maker-videos.ts`). Links out only. We never
copy a maker's film onto our site, and nothing loads from YouTube on our page.

What that changes: Justin's own footage is needed first for TikTok, where no
maker film exists. Roblox and Snapchat can wait and be judged on whether the
links get tapped.

Later choice for Justin: playing the Roblox films on our page (YouTube's own
player, loaded on tap) instead of opening YouTube. It keeps the parent beside
the DiGi button, and needs a line in the privacy policy first.

## Who films, and where

Claude cannot film these. It works on a cloud machine with no accounts, does
not type passwords or make accounts, and the sites block automated sign in.
So Justin films and Claude does everything after.

Browser or phone, by app (my understanding, confirmed as each is filmed):

| App | Where the controls live | Film on |
| --- | --- | --- |
| Roblox | roblox.com and the app | Either. Phone preferred, it matches what a parent holds |
| TikTok | Family Pairing, in the app | Phone |
| Snapchat | Family Centre, in the app | Phone |
| YouTube | Family Link and YouTube settings, web and app | Either |
| Instagram | Supervision, in the app and Meta's Family Centre site | Phone |
| iPhone | Screen Time, on the phone | Phone |
| Xbox, PlayStation, broadband | The maker's account site | Browser |

A phone recording is preferred wherever both exist: the page is read on a
phone, and the clip should look like the screen in the parent's hand.

## Order

1. TikTok (the test: one app end to end, on a draft, before filming more)
2. Roblox
3. Snapchat
4. YouTube
5. Instagram
6. iPhone Screen Time

## What Claude builds once the first clips arrive

- `scripts/app-footage.mjs`: trim, crop to the phone screen, blur the marked
  areas, compress (target under 400 KB a clip), make the still.
- Clips in `public/app-footage/<app>/<step id>.mp4`, keyed to the walk's step
  ids, with a list the pages read so a step with no clip shows none.
- On the app page: the clip beside its numbered setup step, tap to play.
- In the walk: the clip on the matching step (the DiGi session's lane, so
  agreed with that session first).
- A test: every clip names a step that exists, and both files are on disk.
- Same loading rule as the walk clips: a still until it is on screen, and a
  still with controls for reduced motion.

## Before filming: two test accounts

- Two phones, or a phone and a tablet. One plays the parent, one the teen.
- Two spare email addresses, one per account. Not a child's, not the family's.
- Parent account: made fresh for this, a plain made up username, no photo, no
  contacts synced, no friends added.
- Teen account: a made up name and a birthday that makes them 14. No photo.
- Say no to "sync contacts" and "find friends" on both, so no real person
  ever shows on screen.

## How to record the screen

- iPhone: Settings, Control Centre, add Screen Recording. Then swipe down from
  the top right corner and tap the round record button. A red mark shows it is
  recording. Tap it to stop. The clip lands in Photos.
- Android: swipe down twice from the top, tap Screen record (Screen recorder
  on Samsung). Choose no sound. Stop from the notification.
- Browser (Roblox, Xbox, PlayStation, broadband): on a Mac press Shift,
  Command and 5, choose Record Selected Portion and draw round the page. On
  Windows press the Windows key, Shift and R.

## Sending the clips

Name them by app and step (tiktok 1, tiktok 2) and drop them in the chat, or
put them in a Drive folder and say its name. Leave them uncut: Claude trims.

## How to film (every app)

- Do Not Disturb on. Record upright. No voice.
- Tap slowly, pause a second on each screen.
- One clip per step, so a mistake costs one clip.
- If a menu is named differently from the step, film what is there and say
  so: the step gets corrected too.
- Send the clips in the chat, numbered.

## Shot lists

### TikTok (two phones: a parent account, a test teen account aged 13 to 15)

1. Pair your account with theirs. Parent phone: Profile, Menu, Settings and
   privacy, Family Pairing, Continue, Parent, Next. Stop at the QR code, scan
   it off camera, then film the linked screen.
2. Set the daily screen time. Family Pairing, the teen's account, Daily screen
   time. Show one hour, pick a time, save.
3. Schedule time away. Family Pairing, Schedule time away. Add an overnight
   block and save.
4. Turn on Restricted Mode. Family Pairing, Restricted Mode, on. Add one plain
   filter keyword if it offers them.
5. Keep the account private. Family Pairing, Discoverability. Private on,
   Suggest account to others off.

### Roblox (a parent account, a test child account aged about 9)

1. Link your account to theirs. Child's account: Settings, Parental controls,
   Add parent. Stop before the age check. Do the ID or card step off camera.
   Film the linked screen.
2. Set the content maturity. Parent account: Settings, Parental controls, the
   child's account, Content restrictions, Content maturity. Move the slider
   slowly, leave it on Minimal or Mild.
3. Choose who can chat. Communication. Experience chat and Direct chat off,
   Friends chat to Trusted friends or No one.
4. Set a monthly spending limit. Spending restrictions, Monthly spending
   limit, 0, then All transactions for notifications.
5. Approve every Robux transfer. Robux, Approvals, Always ask.
6. Set a daily time limit. Screen time, Manage, pick a limit, save.

### Snapchat (two phones: a parent account, a test teen account aged 13 to 17)

1. Add each other as friends. Parent phone: search the teen's username, Add.
   Teen phone: accept. Signing up is not filmed.
2. Invite them to Family Centre. Parent phone: Profile, Settings, Family
   Centre, invite the teen. Teen phone: tap Accept. Then film the parent's
   Family Centre screen once linked.
3. Hide sensitive content. Parent phone: Family Centre, Settings, Hide
   Sensitive Content, on.
4. Turn on Ghost Mode together. Teen phone: Snap Map, the gear icon, Ghost
   Mode, Until turned off. The map shows where the phone is, so film it away
   from home; Claude blurs the map either way.

## Read back

After TikTok is live for two weeks: taps on the clip and taps on "Ask DiGi to
walk you through it" on the TikTok pages against the two weeks before.
