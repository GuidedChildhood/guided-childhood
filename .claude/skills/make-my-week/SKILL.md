---
name: make-my-week
description: Turn one recording into the week's content and stop at the review queue. Use when Justin says "make my week", "here's this week's recording", "turn this recording into the week", or drops one video or voice note and wants posts, a carousel and clips from it. Transcribes it locally, finds the best moments, drafts every piece through the existing content skills, runs the voice and ai-tells checks, puts everything on the one review page, and stops. Never posts, never schedules, never writes for forums or groups.
---

# Make my week

One recording in, one sitting of approvals out. This skill owns no writing
rules of its own: it chains the skills that already do each job, in order,
and stops at the review queue. Built 15 December 2026 (plans/2026-12-14-growth-system-plan.md, item 3).

**Reusable for another client.** Everything about the brand lives in two files
beside this one: `brand.md` (who it is for, the product, the proof paths, the
visual rules, where the review queue is) and `voice.md` (whose voice, where
their corrections live). For a new client, copy the folder and rewrite those
two. Nothing below names Guided Childhood.

## The rules that do not bend

- Never posts and never schedules. The last step is the review queue.
- Real footage and real screens only. Never a synthetic person shown as a real
  parent, never an invented screen, never a generated version of a real person.
- Forum, group and comment replies are never drafted here; the person writes
  those (voice.md says who).
- Every claim has a proof path in the product (brand.md lists them). A moment
  with no proof path is dropped, however good it sounds.
- No data on private individuals, and the privacy levels in voice.md decide
  what of the person's own life can be used.
- Free by default. Transcription is local. Anything paid (a generated cutaway,
  an upscale) is named with its cost and waits for a yes.

## The steps

**0. Take the recording.** Save it to `content/recordings/<date>/raw.<ext>`
(video or audio). Read `brand.md` and `voice.md` first.

**1. Transcribe, free and local.**
`npx hyperframes transcribe content/recordings/<date>/raw.<ext> --json`
(the same tool talking-head-video uses). Keep the word level JSON beside it.

**2. Find the best moments.** Read the whole transcript, then list three to
five moments in `content/recordings/<date>/moments.md`, each with start and end
time, the one idea, the opening line, which surface it suits, and its proof
path. A good moment: one idea, opens strong in its first sentence, true and in
the person's own words, and lands on something the product does. Rank them;
the top one leads the week.

**3. Draft each surface through its own skill.** One moment can feed several.

| Surface | Skill that drafts it |
|---|---|
| Founder posts (LinkedIn) and newsletter section | `content-engine`, with `linkedin-week` for slots and the formula |
| Brand account carousel and single cards | `family-social` voice, built with `sb-carousel` or `social-week` cards |
| Talking head clips from the footage | `talking-head-video` (short lane); `silent-ugc` rules win on vertical |
| Research led angle, if the moment cites a study | `evidence-reveal` |

Covers and thumbnails: a real frame from the recording plus approved brand
assets only, following the visual system named in `brand.md`.

**4. Check every piece.** `founder-voice-review` on every text (it runs
`npm run ai-tells -- <file>` itself), the proof path check from step 2 again,
and the privacy levels in voice.md. A piece that fails is fixed or dropped,
never passed through with a note.

**5. Put it in the review queue, then stop.** Write the pack to
`content/packs/<date>-make-my-week/` with one `posts.md` (every text, each
marked `READY FOR REVIEW`, never `APPROVED`) and the media paths. Refresh the
review page named in `brand.md`. Tell the person, in three lines: what is on
the page, which moment leads and why, what needs them.

**6. After their review.** Their approvals are written into the pack as
`APPROVED by <name>, <date>`; scheduling is theirs. For each correction they
make, ask once: **one off, or forever?** A forever correction goes into the
file that owns it the same day (voice.md's corrections file for wording, the
owning skill or a guard for anything else), so the next week starts from it.

## Cost

Steps 1 to 5 cost nothing beyond the session. Paid tools only on a named yes.
