# 7 December 2026: the Google Play app, consumption only

Justin: "do the play version next". This is the follow up named on 6 November
(`app-stores/play-billing.md`): the Play app must not lead anybody to a
payment, and it has to land before the first closed test upload.

## What is built

- `lib/play/app.ts`: the marker, the list of selling pages, the one line the
  app says about paying.
- `middleware.ts`: with the marker, `/dashboard/upgrade`, `/pricing` and
  `/join` go to the note, the two Stripe routes refuse, and the front door goes
  to the app.
- `/app-plan`: the note. No price, no link to a payment.
- `app/globals.css`: one rule hides every link to a selling page and anything
  marked `data-pay`, and shows anything marked `data-play-only`.
- The choose screen shows the free door alone. Settings swaps its billing
  sections for the one line. The home upsell card, the lesson price sentence
  and the price on the free door are marked `data-pay`.
- `scripts/check-play-consumption.mjs` in the wiring job.

## One thing that differs from the 6 November sketch

The marker is kept in the app's own tab (sessionStorage) and the cookie only
mirrors it. A Play app of this kind runs inside Chrome and shares its cookies,
so a plain cookie would have followed the parent into Chrome and closed the
payment pages on the real website.

## Not proven here

Nothing has run on a real Android phone. The first job with the closed test
build is to open the app, check no price or upgrade button shows, then open
the website in Chrome on the same phone and check it still sells.

## For Justin, after merge

`npm run android-build`, then upload the package to the closed test in the
Play Console and invite the testers (`app-stores/README.md`).
