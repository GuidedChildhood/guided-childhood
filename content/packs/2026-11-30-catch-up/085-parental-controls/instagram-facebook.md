# GDC 085 · Family account: set the family controls before it is unwrapped

**APPROVED by Justin, 1 December 2026** ("Complete all waiting", ticked "084 and 085").

Instagram and Facebook, the family account ("we", Justin and Natalia). Service Friday shape: the problem in a parent's words, what we made, the hinge, the soft ask. DRAFT, awaiting Justin's approval. Not booked anywhere.

**Suggested slot:** Service Friday, Fri 18 December, 10:00, if the family calendar has it free (the app safety posts took 30 November to 5 December). It should land before the LinkedIn post of Wed 23 December, while parents are still wrapping.

**Service:** the Christmas set up guides, `/guides/new-phone-for-christmas` and `/guides/new-tablet-or-console-for-christmas`. Not yet in `content/brand-story/service-post-map.md`; proposed entry below.

**Hidden thread:** a brick. It names the makers' settings plainly, casts no platform as a villain, turns to the conversation, and does not mention the ban.

## Instagram caption

The present is wrapped. The settings usually aren't.

Every phone and console comes with its maker's own family settings, run from your phone. They're far easier to sort the evening before than on Christmas morning with an excited child holding the box. These are the five we'd do first:

1. iPhone or iPad: add them as a child in Family Sharing and turn on Ask to Buy, so every download comes to you first.
2. Android: set their account up inside Google Family Link while you set up the phone. Google reckons about 15 minutes.
3. Xbox: the Xbox Family Settings app, for time, content, who they play with and purchases.
4. PlayStation: make a family, add your child, then use the PlayStation Family app. Spending starts at zero.
5. Nintendo Switch: the free Parental Controls app, with Suspend Software on so it sleeps when time is up.

Then the part no setting does. Agree the rules together, and tell them that telling you about something online will never cost them the console.

Both guides, one for a new phone and one for a new tablet or console, are on our Story today, free, with the steps in order.

Set the night before, it's the console that calls time on Boxing Day, not you.

What stage is your child? Three questions, no sign up, link in bio.

## Instagram Story, same day

One frame, cream, Bloop small (gaming and routines are Bloop's topics). Eyebrow INSIDE GUIDED CHILDHOOD. Headline "Set the controls before it's unwrapped." Two link stickers:
- "New phone": https://www.guidedchildhood.com/guides/new-phone-for-christmas?utm_source=instagram&utm_medium=social&utm_campaign=gdc-085&utm_content=ig-phone
- "New console or tablet": https://www.guidedchildhood.com/guides/new-tablet-or-console-for-christmas?utm_source=instagram&utm_medium=social&utm_campaign=gdc-085&utm_content=ig-console

## Facebook post

The present is wrapped. The settings usually aren't.

Every phone and console comes with its maker's own family settings, and nearly all of them run from your phone rather than the child's. They're far easier to sort the evening before than on Christmas morning with an excited child holding the box. These are the five we'd do first:

1. iPhone or iPad: add them as a child in Family Sharing and turn on Ask to Buy, so every download comes to you for a yes first. Age ratings for apps and films are under Content and Privacy Restrictions.
2. Android: set their account up inside Google Family Link while you set up the phone, rather than adding it afterwards. Google reckons about 15 minutes for the account and the phone.
3. Xbox: the Xbox Family Settings app on your phone sets screen time, content limits, who they can play with online, and purchase approval.
4. PlayStation: make a family, add your child, then use the PlayStation Family app. Sony starts a child's monthly spending at zero, so you choose whether to change it.
5. Nintendo Switch: the Parental Controls app is free. Set a daily limit and turn on Suspend Software, so the console goes to sleep when time is up instead of just showing a message.

Then the part no setting does. Controls are a seatbelt, and a seatbelt has never taught anyone to drive. Agree the rules together while you choose the settings, and tell them that telling you about something online will never cost them the console.

We've put it all in order, free and with no sign up, in two guides.

A new phone: https://www.guidedchildhood.com/guides/new-phone-for-christmas?utm_source=facebook&utm_medium=social&utm_campaign=gdc-085&utm_content=fb-phone

A new tablet or console: https://www.guidedchildhood.com/guides/new-tablet-or-console-for-christmas?utm_source=facebook&utm_medium=social&utm_campaign=gdc-085&utm_content=fb-console

Set the night before, it's the console that calls time on Boxing Day, not you.

## Visual brief

Read `brand/GDC_SOCIAL_VISUAL_SYSTEM.md` first. Cream ground, Nunito, one gold pathway detail per card, approved cutouts only. Never a regenerated character. Never a drawn or invented app or console screen: the makers' screens are not ours to redraw, so the device cards are type only.

**Instagram carousel, seven cards, 1080 by 1350, built with `tools/social-cards`:**

| Card | Format | Text on the card | Art |
|---|---|---|---|
| 1 | Big stat or hook | Eyebrow BEFORE CHRISTMAS MORNING. "The present is wrapped. The settings usually aren't." | Bloop cutout `public/digi-squad/friends/bloop.png`, one gold underline |
| 2 | Hook, tension | "Every phone and console has its maker's family settings. They run from your phone." | none |
| 3 | Useful action | Eyebrow IPHONE AND IPAD. "A child in Family Sharing. Ask to Buy on." | device icon `public/devices/iphone.png` |
| 4 | Useful action | Eyebrow ANDROID. "Their account inside Google Family Link, while you set up the phone. About 15 minutes." | `public/devices/android.png` |
| 5 | Useful action | Eyebrow CONSOLES. "Xbox: Family Settings app. PlayStation: a family, then the PlayStation Family app. Spending starts at zero. Switch: Parental Controls app, Suspend Software on." | `public/devices/xbox.png`, `playstation.png`, `switch.png` small in a row |
| 6 | The turn | "Controls are a seatbelt. Agree the rules together. Say: telling me is always safe." | Bloop, wave mood still from the CDN list in `shared/schools-curriculum.ts` |
| 7 | Product screen, the close | Eyebrow INSIDE GUIDED CHILDHOOD. A real Playwright capture at 390 wide of `/guides/new-tablet-or-console-for-christmas`, scrolled to "What should I set up before Christmas Day?". Line under it: "Save this for Christmas Eve." | the real page screenshot only |

Check the `public/devices/*.png` icons render cleanly on cream before use; if any look off brand, drop them and keep the cards type only.

**Facebook, one tall image, 1080 by 1350:** card 1 alone, or a single card carrying the whole idea: eyebrow BEFORE CHRISTMAS MORNING, headline "Set the controls before it's unwrapped", the five device names as a short stacked list, Bloop bottom right. Never the carousel on Facebook.

**LinkedIn carousel already rendered** (Justin's post, not the family account): `content/motion/GDC-085/carousel/`.

## Proof paths

| Claim | Proof |
|---|---|
| Two free guides, steps in order, no sign up | `lib/content/guides.ts` slugs `new-phone-for-christmas` and `new-tablet-or-console-for-christmas` (updated 2026-11-28), public route `app/(marketing)/guides/[slug]/page.tsx`; both live, HTTP 200, 30 November 2026 |
| The console guide names each family app and covers chat and spending | `lib/content/guides.ts`, the `new-tablet-or-console-for-christmas` steps |
| The phone guide covers Family Sharing, Family Link, Ask to Buy and things agreed before the box is opened | `lib/content/guides.ts`, the `new-phone-for-christmas` steps |
| Stage check, three questions, no sign up | `/starter-pack` (the bio link), as in the approved app safety week posts |
| Maker facts (Ask to Buy, Family Link 15 minutes, Xbox app, PlayStation spending at zero, Switch app free and Suspend Software) | the sources table in `linkedin.md` here, each read at source 30 November 2026 |
| Not claimed: DiGi walking a parent through setting controls step by step | open PR 1769, not merged |

**Proposed service map entry:** "Christmas set up guides", routes `/guides/new-phone-for-christmas` and `/guides/new-tablet-or-console-for-christmas`, data `lib/content/guides.ts`, page `app/(marketing)/guides/[slug]/page.tsx`.

## Checks

- `npm run ai-tells` on the Instagram caption (`ig.txt`): PASS. Facebook (`fb.txt`): PASS. This file: PASS.
- `npm run rhythm`: Instagram mean 11.6, spread 65 percent; Facebook mean 11.8, spread 65 percent. The numbered list is the Service Friday format, not a forum post.
- No dashes in any caption or card line. Ages not used.
- Instagram caption has no link. Facebook carries the links in the body.

## Voice review

```
VOICE REVIEW, 30 November 2026, Claude Code
Voice: family
Guard: PASS (npm run ai-tells, Instagram and Facebook)
Meter: Instagram mean 11.6 words, spread 65 percent; Facebook mean 11.8, spread 65 percent; 0 comma series outside the numbered list (his 12.8, 79, 1.6)
Changed: "It's one of the few defaults" style generalisation kept out of the family version; "Google says about 15 minutes" to "Google reckons about 15 minutes" (said, not quoted)
Scenes: none
Ten checks: 1 to 10 PASS
  1 argument: sort the maker's settings the night before, then agree the rules, because a setting is a seatbelt
  2 the only figures are 15 minutes and zero, both read at source today
  9 sceptical parent: "I can't find that menu" (the guides link to the steps, and the makers' pages move, which the LinkedIn first comment says)
  10 five settings and one sentence to say
Read aloud: PASS, in Natalia's ear at the school gate
Verdict: CHANGES MADE
```
