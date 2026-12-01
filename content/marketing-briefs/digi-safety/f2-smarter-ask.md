# "Tell me what is happening" (feature G, the smarter ask, safer version)

**Status:** PR 1786 (migration 414). Not live until the PR is merged, the migration has run, `KID_ASK_BOX=on` is set in Vercel, and a parent turns it on for their child. Off by default at both ends.

## What it does, in a parent's words

"If my child cannot find their worry in the six tiles, they can type it in their own words. The app works out which of the six it is and shows them the same checked answer they would have got by tapping it. It never writes anything back to them itself. Nothing they type is saved, and I never see it. If they tap Show my grown up, my phone tells me what kind of worry it is, and DiGi opens ready for me to check the screen with them."

## The one problem it solves

A child in a panic does not always map "the man in my Roblox game keeps asking for my Snap and says do not tell" onto a tile called "A stranger messaged me". The box closes that gap without opening a chat: the model's only job is to pick the tile.

## What makes it safe enough for a child (the proof path for every claim)

| Claim we can make | Where it is true in the product |
| --- | --- |
| The AI never talks to your child. It only picks which checked answer fits. | `lib/kid/ask-box.ts` `parseClassifierOutput`: anything but one of six keys or "none" becomes "none". Tested in `lib/kid/ask-box.test.ts`. |
| What they type is not saved, logged or read by anyone. | No column or table for it (migration 414, tested). The route never logs (`app/api/kid/ask-box/route.ts`, tested). The box empties as soon as the answer comes back. |
| You see which worry it was, never their words. | `ask_before_tap_alerts` holds the key, the time and `via`. The test sends the words in extra fields and checks none arrive. |
| Off unless you turn it on. | Settings, per child switch, default off, plus the `KID_ASK_BOX` flag. |
| No photos or files. | No file input anywhere in G, checked by test. |
| The photo rule still holds: you are not in trouble, stop replying, do not send anything, keep it, tell a grown up now. | F's rail runs on every matched answer; tested across all fifteen photo, stranger and mean rows. |
| Your child is told, in their own words, what their grown up can see. | The line under the box, and "What my grown up can see" on their home. |

Do not claim: that it understands everything a child writes, that it detects grooming, or that it keeps a child safe. It picks a reviewed answer, and when unsure it shows the six tiles.

## The real screens

Recorded from the dev fixture with a made up child (Jonny), no database. Folder: `content/marketing-briefs/digi-safety/shots/`.

| Screen | Shot | Fixture |
| --- | --- | --- |
| The box under the six worries, Builder (8 to 10, Bloop) | `g-box-builder-mobile.png` | `/dev/ask-before-tap?box=1` |
| A worry typed in a child's words | `g-box-typed-builder-mobile.png` | same, typed |
| The checked answer the box found, with Show my grown up, Explorer (Orbit) | `g-matched-photo-explorer-mobile.png` | `?box=1&stage=explorer&open=photo&from=box` |
| After Show my grown up | `g-matched-told-explorer-mobile.png` | add `&told=1` |
| When it cannot tell: the six tiles, kindly | `g-none-builder-mobile.png` | `?box=1&none=1` |
| Foundation (4 to 7, Pebble) | `g-box-foundation-mobile.png` | `?box=1&stage=foundation` |
| Tablet, desktop, larger text | `g-box-builder-tablet.png`, `g-box-shaper-desktop.png`, `g-box-builder-largetext-mobile.png` | |
| Switched off: exactly F as today | `g-off-builder-mobile.png` | `/dev/ask-before-tap` |

## The one line

"Your child can say it in their own words. The app only ever answers with words we checked first."

## The stage check hook

Ends where every safety piece ends: what stage is your child at, and which of these worries is coming next? Take the stage check.

## Before anything is posted

Founder voice review on any caption. Never film or stage a child typing a real worry; use the fixture with Jonny. The marketing claims above are true only once the flag is on in production.
