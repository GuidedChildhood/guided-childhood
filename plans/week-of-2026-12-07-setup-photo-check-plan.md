# Set it up with me, checked by photo (route 1)

Week of 7 December 2026. Plan only, nothing built yet.

## Why

Justin, 6 December 2026: "Is it possible to get DiGi to actually change settings
on the phone? Could we say make the kid's phone safe by changing settings? If
not now, how do we get it to work?"

A web app cannot change a phone's settings. Apple and Google only allow that
from an app installed on the phone (route 3, at the foot of this plan). What we
can do now, with no approval from anyone, is the next best thing a parent can
feel: DiGi walks them through each setting and then checks a photo to confirm
it really is on.

## What already exists (do not rebuild)

- Set it up with me, DiGi feature D, 30 November 2026 (migration 413):
  `/dashboard/devices/setup/[platform]`, `components/devices/SetupWalk.tsx`,
  `lib/setup-with-me/` (verified steps with the maker's own on screen path,
  the source page and the date it was read), `/api/devices/walk`.
- Six verified walks: iPhone and iPad, Android and Family Link, Nintendo
  Switch, Xbox, PlayStation, home broadband filter.
- Each step is answered done, skip or undo by the parent's own word. A
  finished walk writes `device_setup_progress`, the passport counts it, and
  DiGi books a check back three weeks later.
- Photo reading with DIGI_MODEL is already in production for the fridge chart
  (`app/api/quests/after-school/photo/route.ts`): read, propose, parent
  confirms.

The gap: nothing checks that the setting was actually changed. "Done" is a
tap. A parent who took a wrong turn in Settings is told the phone is safe.

## What we build

One addition to the existing walk: **Check it with a photo**.

1. On a step, beside Done, a second button: Check with a photo. The parent
   takes a screenshot on the child's phone (or a photo of a console or TV
   screen) and picks it.
2. DiGi reads the picture against that one step: the path and the choice the
   step already carries (`path`, `detail`, `byBand`). It answers one of three
   ways, never more:
   - **Looks right.** The step ticks, marked as checked by photo.
   - **Not quite.** One plain sentence saying what it can see and the one
     thing to change, in the step's own words. The step stays open.
   - **Cannot tell.** Wrong screen or unreadable. It says which screen to
     photograph. The parent can still tick Done by their own word.
3. The finished walk says how many steps were checked by photo, on the walk's
   end card, the devices page and the passport line. "Checked" is a stronger
   word than "done" and we only use it where a photo backed it.
4. The three week check back offers the same photo check, so a setting a
   child has switched off since is found.

DiGi never ticks anything by itself and never says a phone "is safe". It says
what the photo shows. The parent's word still stands on its own, as now.

## Rules it must keep

- Never allow or deny (non negotiable 1). The check reports what is on the
  screen and what the agreement asked for. It does not judge the family.
- DIGI_MODEL from config, never hardcoded (non negotiable 2).
- A step can only be checked against its own verified path, so a photo can
  never tick a setting the walk did not show (the walk route's existing rule).
- Privacy. A screenshot of a child's phone can show names, messages and
  notifications. The picture is sent for the read and not stored: no bucket,
  no row, only the three way answer and the step id are kept. Said plainly
  beside the button. To confirm against docs/02 and the ICO Children's Code
  note before building.
- Evidence or silence. The marketing line is "DiGi checks each setting with
  you", never "DiGi makes the phone safe".

## Work, in order

1. `lib/setup-with-me/photo-check.ts`: the prompt for one step, the parser
   for the three way answer, pure and unit tested (the pattern of
   `parseChartRead`).
2. `POST /api/devices/walk/photo`: auth, the same step validation as the walk
   route, DiGi fair use limit, calls the model, returns the answer. Writes
   nothing but a `checked_by_photo` mark through the existing walk route.
3. Migration 430 (to be claimed in the draft PR at build time, after checking
   open PRs): one additive column for the per step photo mark on the walk
   state. Old rows read as not checked.
4. `SetupWalk.tsx`: the button, the three answers, the privacy line. Mobbin
   first for the capture and result pattern, then our tokens.
5. End card, devices page and passport line: "3 of 7 checked by photo".
6. A guard script in `checkin-guard`: a photo answer can never tick a step
   outside the platform's verified steps, and the picture is never persisted.
7. A dev fixture with made up screenshots for each of the three answers,
   phone and desktop checked.

## How we will know it works

- Real screenshots from Justin's own iPhone and Olga's Android for at least
  four steps each, right and deliberately wrong. The check must catch every
  wrong one. Any "looks right" on a wrong setting is a must fix.
- Consoles and TVs are photos of a screen, not screenshots. Tested separately;
  if the read is unreliable there, the button is hidden on those walks rather
  than shipped weak.

## Not in this plan

- Route 2, a web filter service DiGi can change from our side. Needs a
  provider and a cost per family. Parked until route 1 is used.
- Route 3, our own iPhone and Android app that can set limits on the phone.
  Notes below.

## Route 3, for the record: what an iPhone app would and would not give us

Researched 6 December 2026 from Apple's developer documentation and developer
forum threads. The forum threads are other developers' experience, not Apple
policy.

What it gives: Apple's Screen Time tools for developers (Family Controls,
Managed Settings, Device Activity) let an approved app, installed on the
child's iPhone and authorised by the parent through Family Sharing, put a
shield over chosen apps, app categories and websites, filter web content, run
schedules such as bedtime, and lock some account settings. That is real
control, set from our app, which a web app can never have.

What it does not give: it cannot change Apple's own Screen Time settings or
any other switch in Settings, it does not reach Android (a separate app and
Google's own rules), and it does not reach consoles or TVs. The parent still
chooses the apps in Apple's own picker; we never see the list of app names.

The process:
1. Apple Developer Program membership as an organisation (Justin says this is
   registered; to confirm it is the organisation account that will own the
   app, because the Screen Time permission is tied to the account).
2. Build a real native app. The Screen Time parts must be written in Swift
   with their own small extensions; our web app can sit inside it for
   everything else.
3. Development works straight away on our own phones.
4. To release, request the Family Controls distribution permission from Apple
   through their request form, for the app and each extension. Developers
   report waits from days to several weeks with little status, and that
   TestFlight builds do not block anything until it is granted.
5. App Review, with a privacy policy and a children's data position that
   stand up, then release.

Open questions before any of that: cost and who builds the Swift parts, the
Android equivalent, and whether parents will install an app on the child's
phone at all. Route 1 answers the last one cheaply: if parents use the photo
check, they want this.
