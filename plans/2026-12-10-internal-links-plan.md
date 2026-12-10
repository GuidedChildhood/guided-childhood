# Internal links to the app pages, 10 December 2026 (search plan step 4)

Justin, 10 December 2026: "yes go ahead with step 4". Allowed inside the
search freeze (until 7 January 2027): it improves pages we have and adds none.

## Why

On the live site the homepage linked to none of the 46 app safety pages, and
7 of the 24 guides linked to no app page. The app pages are the family that
held through the November fall, so they are where the homepage's trust should
flow while Google recrawls the 331 redirected age pages.

## What gets built

1. Homepage, inside "Safe settings that grow with them": a row of the 10 apps
   parents look up most, plus "Every app, by age". The ten are ranked by
   Search Console impressions over the last 42 days, hub and age pages summed
   (PostHog, 10 December): Pinterest, TikTok, Instagram, Roblox, YouTube,
   Spotify, Fortnite, Among Us, WhatsApp, Snapchat. Kept in
   lib/app-safety/home-apps.ts with the date, so the list is a reread, not
   a guess.
2. Every guide names the apps it comes up with, except "I shouted at my
   child", which is about the parent and no app (exempt with the reason).
3. A guard (lib/app-safety/home-apps.test.ts, in app-safety-test and the
   wiring trust line): the ten are real app slugs, there are exactly ten, and
   every guide outside the exemption names at least one real app.

## Not in this PR

- Each app page linking to its band pages: already true (chips and the
  covered ages section, PR 1955).
- Any new page.

## Read

24 December, with the redirect read: are the 10 hubs crawled more often.
20 January 2027: the step 7 yes or no.
