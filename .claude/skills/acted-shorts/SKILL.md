---
name: acted-shorts
description: Make a short story film where AI actors act out a real parent problem and the real Guided Childhood app answers it, from outlier research to a booked week. Use when Justin says acted short, story short, avatar film, AI actor film, UGC story, the acted trial, shorts like Duncan's, act out a Reddit or Mumsnet problem, or a week of story shorts. Finds outliers on named channels, copies their structure, writes and batches the stories, tells the cost first and stops at drafts.
---

# Acted shorts

A trial, started 26 December 2026 on Justin's ask. Everything it makes lives in
`videos/2026-12-26-acted-trial/`. It never changes the film engine in
`videos/2026-10-09-digi-shorts` or the other film skills, and the 22 December
rule (no generated people) still holds everywhere outside this skill.

The method is taken from a tutorial on making shorts with Claude and Higgsfield
that Justin shared, weighed through the feedback filter. We took the research,
the format sheet, the kit, the storyboard, the small tests and the weekly batch.
We left out choosing a niche by advert rates, a faceless channel, and anything
that is not about a parent's real problem.

Read `videos/2026-12-26-acted-trial/README.md` first. Its fences are fixed:

- An actor acts a scene. Never a parent who used the app, never a review.
- "Acted scene, made with AI" on screen for the whole acted part, and the platform AI label on.
- No generated child's face or voice. A caption, a hand or a back.
- No quote, username or detail lifted from a forum. The problem in our words.
- Every screen after the scene is the real app. Every claim has a proof path.
- "safe", "proven" and "fix" never appear. No outcome claimed for a child.
- Ends on: What stage is your child? Three questions, no sign up.
- Our own music only, and under 60 seconds. A claimed track got a Short blocked in December 2026.

## Step 1. Find the outliers on named channels

1. Open `watchlist.md` in the trial folder: the channels we watch in our niche. Add one only if it speaks to parents about children and screens.
2. For each, read the typical views of its short films (the middle figure of the first page) and list the films at five times that or more. Rule and table are in `.claude/skills/product-shorts/outlier-check.md`. Do not restate them here.
3. Mark each figure SEEN, with the page and date, or ESTIMATE. Never fill a gap with a guess.
4. Save as `outliers/<date>.md`. If nothing clears five, say so and stop.

## Step 2. Copy the structure and keep the kit

1. Watch the top three (the `watch` skill). Write one format sheet: the hook in the first two seconds, length, number of cuts, words on screen at a time, voice, music, the ending.
2. One line: what all three do that our last film did not.
3. **The hook bank.** Add each outlier's opening to `hooks.md` in the trial folder as a hook TYPE (what it does in the first two seconds, never its words), with the film it came from and its score. Justin, 26 December 2026: hooks come from research of expert hooks, not from our own guesses.
4. Check the kit in the trial folder, and make what is missing:
   - `kit/voice.md`: how the captions sound. Founder voice rules apply.
   - `kit/cast.md`: two recurring acted parents, each with one reference sheet on a plain grey ground, saved as a Higgsfield element so the face and clothes hold across clips. Generate every clip from the element, never from text alone (the first test gave three different women).
   - `kit/storylines.md`: five lines of ten episodes each. A line is one problem area from the parent worries report, and every episode needs a proof path before it is listed.
5. Structure only. Never their words, claims, footage, music or look.

## Step 3. Write the stories, test small, batch the week

1. **The problems.** Take them from the newest file in `content/seo/parent-worries/` and `problems/<date>.md` in the trial folder. Forums are read only: never post, reply or sign in.
2. **Three scripts** per episode, 30 to 45 seconds, hook first, each checked against the format sheet. Every hook names the hook type it uses from `hooks.md` and the outlier behind it. A hook with no outlier behind it is marked a guess and is not filmed until one is found. Shape: the worry acted (about 12 seconds), the answer on real screens (about 25), the stage check. Justin picks one.
3. **Storyboard**, panel by panel, then wait for his yes. No video before that.
4. **Tell the cost** in credits against the balance, then wait for his yes.
5. **Two five second tests**, then the full take. Check every frame for a logo, a child's face, a second person, lip movement that reads as speech, and a jumper that changes.
6. **Assemble** with ffmpeg: captions in Nunito, the label in IBM Plex Mono, the real half from captures of the real app, our own music at −16 LUFS.
7. **The week**: five episodes from one storyline, shown as one contact sheet. Each gets its own `/v/<code>` row in `video_links`.
8. **Book** through scheduling-approved-posts, only on his yes, with the AI label on for every network.
9. **Judge** each film on stage checks started per thousand views, against the filmed version of the same worry. Log it in `content/ads/results-log.md`. The winner picks next week's storyline.

## Stops

- Before any credits are spent.
- Before any film is booked or posted.
- If a film can only work by breaking a fence above, it is not made.
