# Data story 1: one app, three ages

Drafted 10 December 2026, the first of the monthly data stories Justin agreed
on 10 December (plans/2026-12-10-age-page-consolidation-plan.md, step 6). The
aim is links from sites parents and schools trust, earned by giving them
something new and checkable. Never bought, never swapped.

STATUS: DRAFT. Justin checks the wording and the quote, then sends it himself.
Nothing here has been sent anywhere.

Why this data and not the stage check: the stage check holds 59 answers since
July, some of them our own tests. That is too few for a journalist to trust,
so it is not used. This story rests on the dataset behind the app safety
pages: 46 apps, each fact read at the company's own terms, the App Store and
Google Play UK listings and pegi.info, on 22 and 28 November 2026, every one
linked. The public proof is www.guidedchildhood.com/app-age-limits, one table
of every app's own minimum age with its source.

What it does not say, on purpose: that any app is unsafe, that a store rating
is wrong, or that a child of any age should or should not use an app. It says
the numbers parents are shown do not agree, and where to find the one that
decides whether a child can sign up.

---

**Headline:** One app, three ages: why the age on the app store is not the age that counts

**Standfirst:** A check of 46 apps popular with UK children found the age
shown in the App Store, the label on Google Play and the app's own rules often
disagree. For more than half, Google Play shows no age at all.

Ask a parent how old you have to be to use Telegram and the answer depends on
where they look. Telegram's own terms say users in the UK must be at least 18.
The App Store lists it as 13+. Google Play shows "Parental guidance", with no
age.

It is not alone. Guided Childhood checked 46 apps and games children ask for,
from TikTok and Roblox to ChatGPT and Fortnite, against the companies' own
terms and the UK store listings in November 2026.

- For 24 of the 46, Google Play shows "Parental guidance" rather than an age.
- For 7, the App Store age differs from the app's own minimum age. Netflix
  needs an adult of 18 to open the account and is listed at 13+. Reddit's
  terms allow 13, and the App Store lists it at 18+. Roblox allows accounts
  from 5, set up by a parent, and is listed at 13+.
- Meta AI's terms say no one under 13 may use it. Google Play rates the app
  PEGI 3.
- 17 of the 46, mostly games, set no single minimum age of their own, so the
  only number a parent sees is a content rating.
- Only 8 of the 46 offer anything for a child under their minimum age, such as
  a supervised account.

The reason is that the numbers measure different things. A store rating
describes the content a child might see. The app's own minimum age is the age
it lets someone sign up, and it is the one that decides which protections
switch on. Teen accounts on Instagram and TikTok, for example, depend on the
date of birth entered being real.

> "I have three children, and I thought I knew how old you had to be for
> these apps. Then I looked it up properly. The store says one thing, the app
> says another, and Google Play often says nothing. Parents are being asked to
> decide with three different numbers in front of them. The one that matters
> is in the app's own terms, so we put every one of them in a single table,
> with the link, free."
> Justin Phillips, founder of Guided Childhood

**QUOTE TO APPROVE.** The quote is drafted from Justin's own homepage words and
the dataset. He changes or approves it before anything is sent.

The full table, with the source for every app, is free at
www.guidedchildhood.com/app-age-limits.

**About Guided Childhood:** a UK app that gives families a clear digital
pathway from first screen to 16: age by age lessons, scripts and habits, and
the same lessons for schools.

---

## The short pitch (for an email, Justin sends)

Subject: One app, three ages: 46 apps checked

Hi [name],

We checked 46 apps children ask for against their own terms and the UK store
listings. The ages rarely agree. Telegram's terms say 18 in the UK, the App
Store says 13+, and Google Play gives no age at all. For 24 of the 46, Google
Play shows "Parental guidance" instead of an age.

The full table, with a link to the source for every app, is free at
www.guidedchildhood.com/app-age-limits. Happy to send the data or answer any
questions.

Justin Phillips
Founder, Guided Childhood

## Who it suits

Parenting and family desks, school and PTA newsletters, local news, and the
online safety newsletters schools already read. One personal email each, never
a mail merge, never a paid placement. Log who it went to and any link it earns
in content/seo/links-log.md (to be started with the first send).

## Sources (each read 22 or 28 November 2026, every one in lib/app-safety/apps.ts)

- Telegram terms: https://telegram.org/tos. App Store: https://apps.apple.com/gb/app/telegram-messenger/id686449807. Google Play: https://play.google.com/store/apps/details?id=org.telegram.messenger&hl=en_GB&gl=GB
- Netflix terms: https://help.netflix.com/legal/termsofuse?locale=en-GB. App Store: https://apps.apple.com/gb/app/netflix/id363590051
- Reddit user agreement: https://redditinc.com/policies/user-agreement. App Store: https://apps.apple.com/gb/app/reddit/id1064216828
- Roblox terms: https://en.help.roblox.com/hc/en-us/articles/115004647846-Roblox-Terms-of-Use. App Store: https://apps.apple.com/gb/app/roblox/id431946152
- Meta AI: Google Play https://play.google.com/store/apps/details?id=com.facebook.stella&hl=en_GB&gl=GB, Meta's AI terms as linked in apps.ts.
- The counts (24, 7, 17, 8) are computed from lib/app-safety/apps.ts as it stood on 10 December 2026: Google Play value starting "Parental guidance" and checked; App Store age differing from a checked minimum age; minAge.value null; underAge.text present.

## Before sending

1. Justin approves or rewrites the quote.
2. Recheck the five named apps at their store pages the day it goes out. Store
   ratings change, and a stale number is the one thing that would sink it.
3. Run it through founder-voice-review.
