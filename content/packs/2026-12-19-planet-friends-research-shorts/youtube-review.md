# YouTube review: all eleven Planet Friends films

22 December 2026. Justin: "Check they are not duplicated and you have made
original and best non AI human look and writing and hooks and everything matches
the best YouTube to attract views from the right ideal client."

**Verdict: the eleven are not ready.** No two are the same file, but they are
one film made eleven times, and five of them repeat a subject the channel
already has.

## What is wrong

- **One layout.** All eleven: typed question, friend introduces itself, "Then
  DiGi gives you the plan", app steps, same end card. The same track starts at
  the same second in every one. Bloop says the same introduction in six, and
  the switch off and YouTube alone films use the identical Bloop clip.
- **YouTube names this.** Its spam policy covers every channel and lists
  "Channels that use the exact same background music and repetitive AI-generated
  imagery across many videos" (support.google.com/youtube/answer/2801973, read
  22 December). The stated penalty runs up to losing the channel. The films may
  well be judged fine; there is no reason to go near it.
- **The answer comes too late.** First piece of advice at 24 to 30 seconds. Our
  parent Shorts since October held people for 0 to 6 seconds on average, apart
  from two with a single view (Metricool, 22 December).
- **Nine of the eleven open on an empty frame**, which our own opening rule bans.
- **The friend talks about lessons**, not the parent's problem, and looks AI
  made because it is.

## Already on the channel

| New film | Already posted | Views |
|---|---|---|
| Roblox strangers | Who is your child playing with online? (10 Dec) | 20 |
| Switch off | The screens off fight, and what we built for it (20 Dec) | too new |
| First phone | What to do when your Year 6 child says everyone else has a phone (9 Dec) | 19 |
| Chatbot friend | Your teenager talks to an AI chatbot like a friend (26 Nov) | 13 |
| Second account | what to say when you find the second ACCOUNT (6 Nov) | 1 |

New to the channel: Robux, group chat, bedroom phone, YouTube alone, AI
homework, social media at 16.

## Three made again

`cuts/make-answer.py`. No credits, no AI character, no AI voice. Real app
screens only. The words to say, or the deal, by 6 seconds, on a full first
frame. About 24 seconds instead of 54 to 56. Each opens and runs differently, and uses
a different passage of our one licensed track.

| Film | Opens on | Length |
|---|---|---|
| Group chat | The app's own "Not this" card: "Just leave the group" | 24.6s |
| Bedroom phone | "You don't trust me." | 23.8s |
| Robux | "Robux. Every single day." and the parent's own line | 25.2s |

Right viewer gate, by eye: each names a child's age, school year or game,
gives the words or the deal inside the film, and could be sent to the other
parent. Robux names no age in the film, so it passes 4 of 5; the other two 5.

**What this does not fix.** They are still screens and captions. The parent
videos that do best in our niche are a person's face and a real phone, one
setting at a time (`content/youtube/outlier-reference-guide.md`: 11,918 to
21,979 views on channels that usually get 243 and 767). The human look has to
be Justin. The script is written: `content/youtube/01-first-iphone/script.md`.

`config/content-engine.json` also lists original YouTube Shorts under
"stopped". These three are a small exception for Justin to allow or refuse.

## Words for the three

### yt-robux-v2 (Thu 31 Dec, draft)

**Title:** My child asks for Robux every day. Make this deal once

**Description:**

If she asks every day, she doesn't know the answer yet. So give her one she helped make.

One gift card, one amount, on the first of the month. She spends it how she likes, and when it's gone it's gone until the next one. Tonight, just tell her you'll sort it together at the weekend and ask what she'd buy first.

The full answer: https://www.guidedchildhood.com/guides/roblox-robux-spending

What stage is your child? Three questions, no sign up: https://www.guidedchildhood.com/v/yt-robux

Real app screens. The family and the replies are an example.

#Roblox #ParentingUK #PocketMoney

### yt-group-chat-v2 (Sat 2 Jan, draft)

**Title:** Child removed from the Year 6 group chat? Don't say "just leave"

**Description:**

"Just leave the group, then they can't do it to you." Most of us would say it, and to a ten year old who has just been left out it sounds like a shrug.

So don't. Tell him it was meant to hurt and that it did, then ask who did it and whether they're doing it to anyone else. Screenshot it with the date, in case you need a word with school. Mute the group tonight and decide the rest tomorrow.

The full answer: https://www.guidedchildhood.com/guides/group-chat-turned-nasty

What stage is your child? Three questions, no sign up: https://www.guidedchildhood.com/v/yt-group-chat

Real app screens. The family and the replies are an example.

#GroupChat #ParentingUK #Year6

### yt-bedroom-phone-v2 (Sun 3 Jan, draft)

**Title:** She's 14 and wants her phone in her room at night. What to say

**Description:**

She's 14, she wants her phone in her room at night, and now it's about trust.

Tell her the reason is sleep, yours included. Pick a charging spot just outside her room, try it for two weeks and put a date in to look at it again. Then the hard bit. Your phone goes there too.

The full answer: https://www.guidedchildhood.com/guides/phone-in-bedroom-at-night

What stage is your child? Three questions, no sign up: https://www.guidedchildhood.com/v/yt-bedroom-phone

Real app screens. The family and the replies are an example.

#Teenagers #ParentingUK #Sleep

```
VOICE REVIEW, 22 December 2026, Claude
Voice: family
Guard: PASS (npm run ai-tells)
Meter: mean 10 to 12 words (his 12.8); spread still below his 79 percent
Changed: three titles and descriptions rewritten; the stock line "two plain steps and the exact words, then checks back" is gone
Scenes: none
Ten checks: 1 to 10 PASS (2: no figure used; every step is on the app screen shown)
Read aloud: PASS
Verdict: CHANGES MADE. The other eight films: BACK TO WRITER
Not checked: nobody has listened to the sound yet
```

## Second pass, 22 December: colour, cost and benefit

Justin on the first remake: "the colouring looks really AI, should we show the
cost of getting this wrong and what the fix actually benefits". Right on both.

- **Colour.** The cream glow, soft shadows and pale blue boxes are gone. Flat
  butter, espresso, cream and ink, type set left (`"look": "flat"` in the cut).
- **Five beats now:** the moment, the cost, what to say, what to do, what you get.
- **Screens.** The script cards are the app's new ones, so the films go out
  only after the app change in PR 2104 is live.

| Film | The cost | What you get | Where the line comes from |
|---|---|---|---|
| Group chat | It lands as his fault, and next time he may not tell you | He has heard you are on his side, and school gets dates | The guide's "avoid" and "why" sections, script 9611 |
| Bedroom phone | A phone at bedtime is linked to about double the odds of too little sleep | No phone by the bed at 1am, hers or yours | Carter and others 2016, 20 studies, 125,198 children; script 417 |
| Robux | If the answer changes with your mood, asking again is always worth a try | She asks, and you both already know the answer | The guide's "avoid" section, script 9651 |

A cost is said plainly, never as a scare, and a benefit is what the parent has
done, never a promise about the child. Nobody has listened to the sound yet.
