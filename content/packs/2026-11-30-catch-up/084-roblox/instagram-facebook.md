# Roblox at Christmas, family account versions

**APPROVED by Justin, 1 December 2026** ("Complete all waiting", ticked "084 and 085").

STATUS: DRAFT FOR JUSTIN. Family voice (we, Justin and Natalia). Written from
`linkedin.md` in this folder; no figure here that is not in its sources table.
Day: a Research Wednesday shape, for the week of 21 December. This one is a
brick, not the one in ten.

No family scene is used. Nothing in `founding-story.md` covers Roblox in our
house, so the captions go without one rather than invent it.

## Instagram (caption, no link)

Send this to the parent with a console wrapped and hidden in the wardrobe.

Most of the time, Roblox is a game children play with people they know. Ofcom found 96 percent of children who game online play at least sometimes with friends and family.

The worry you've heard is strangers. The Children's Commissioner's April poll found 51 percent of 13 to 17 year olds who play video games had been sent a message by someone they didn't know. That's any game, and it doesn't say who sent it or what it said.

Roblox now needs a face scan before chat, and sorts players into age bands. In Ofcom's Children's Media Lives this year, one 9 year old's account still had him down as 16 to 17, after a friend got round the check.

Before the box is opened, we'd link a parent account, do the age check with them, and set a spending limit.

And say one sentence out loud: if anyone asks you to move to another app, tell us, and you won't lose the game.

Our free Roblox guide is in the bio.

## Facebook (one tall image, link in the body)

Send this to the parent with a console wrapped and hidden in the wardrobe.

Most of the time, Roblox is a game children play with people they know. Ofcom found 96 percent of children who game online play at least sometimes with friends and family.

The worry most of us have heard is strangers, and it's not made up. In April the Children's Commissioner for England polled children, and 51 percent of the 13 to 17 year olds who play video games said someone they didn't know had sent them a message while playing. That covers any game, and the result doesn't say who sent it or what it said. Nobody publishes how often a child on Roblox comes to harm.

Roblox has changed a lot this year. Chat now needs a face scan, players are sorted into age bands and can only chat with similar ages, and chat inside games stays off for under 9s unless a parent agrees. But in Ofcom's Children's Media Lives study, one 9 year old's account had him down as 16 to 17, after a friend apparently used AI to get past it. That's one child in a group of 17, so a story rather than a rate.

So before the box is opened, here is what we'd do.

1. Link a parent account through Roblox's Parental Controls, so you can see their friends and games and manage their direct chat.
2. Do the age check with them, on their own face.
3. Set a spending limit before the first Robux request.
4. Agree one sentence out loud: if anyone asks you to move to another app, you tell us, and you won't lose the game for telling us.

The fourth one matters most to us. In a Sheffield case the Crown Prosecution Service described in June, the first contact was on Roblox and the chat then moved to Discord.

Our free UK guide to Roblox, with the settings to switch on first:
https://www.guidedchildhood.com/is-roblox-safe

Sources: Children's Commissioner, May 2026 report, page 19. Ofcom figures as quoted in the government's June 2026 progress statement. Roblox newsroom, 19 November 2025. Ofcom Children's Media Lives 2026, page 9. Crown Prosecution Service, 18 June 2026.

## Visual brief

Read with `brand/GDC_SOCIAL_VISUAL_SYSTEM.md`.

**Instagram:** the five page evidence carousel in `content/motion/GDC-084/`
(PNG stills, 4:5). No Roblox logo, no game screenshots, no generated children.

**Facebook:** one tall image, never a carousel. Use page 3 of the carousel on
its own (the risk honestly sized: 51 percent, any game, no harm rate) at
1080 x 1350, or a single card in the same look: cream `#F9F8F6` ground, ink
`#1A1A2E` Nunito 900 headline "Over half of teen gamers have had a message
from a stranger.", gold `#EDC35F` highlight under "a stranger", one IBM Plex
Mono source line at the foot: "Children's Commissioner for England, April 2026
poll. UK, ages 13 to 17." Alt text: "A cream card. Over half of teen gamers
have had a message from a stranger. Source, Children's Commissioner for
England, April 2026."

## Proof path

`/is-roblox-safe` renders from `app/(marketing)/[slug]/page.tsx` with the
Roblox entry in `lib/app-safety/apps.ts` (settings from Roblox's help pages,
`checked: true`). The guide's three question check needs no sign up
(`content/packs/2026-11-24-app-safety-week/posts.md`, P1).

## VOICE REVIEW

```
VOICE REVIEW, 30 November 2026, Claude Code
Voice: family
Guard: PASS (npm run ai-tells)
Meter: see run notes in the report; family captions run shorter than the LinkedIn post
Changed: "a friend used AI" softened to "got round the check" on Instagram, where there is no room for "apparently"
Scenes: none (no Roblox scene exists in founding-story.md)
Ten checks: 1 to 10 PASS
Read aloud: PASS as Natalia
Verdict: PASS (awaiting Justin)
```
