# The ban date launch, 8 December 2026

Plan and verified facts: `plans/2026-12-08-ban-date-launch-plan.md`.
Every figure here is from the gov.uk release of 7 December 2026, read at the source.

| Piece | File | Where it goes | Status |
|---|---|---|---|
| The guide | `/guides/uk-social-media-ban-2027` | search, and the link in every post | built, PR 1944 |
| LinkedIn post | `linkedin.md` plus `linkedin-first-comment.md` | Justin's LinkedIn, the link in the first comment | draft, Justin posts |
| Family captions | `family-social.md` | Instagram (link in bio) and Facebook | draft, Justin posts |
| Short link | `/v/ban` | Facebook, Instagram bio | not yet in `video_links`; unknown codes still land on the stage check, uncounted |

```
VOICE REVIEW, 8 December 2026, Claude
Voice: Justin (linkedin.md), family (family-social.md)
Guard: PASS (npm run ai-tells), both files
Meter: LinkedIn mean 14.0 words, spread 79 percent (his 12.8, 79); openings check: no match with the last ten, no house tics
Changed: LinkedIn, four short "What to..." fragments merged into one long sentence to bring the spread up to his.
  Family Facebook, "because 16 is still young" became "so the protections carry on past 16" (the release says protections continue, not why).
Scenes: none
Ten checks: 1 to 10 PASS. 2: every figure from gov.uk; the consultation figures (secondary only) are left out.
  9: the sceptic's objection ("you are selling off a government announcement") is answered by staying ban neutral and pointing at what the release itself leaves out.
Read aloud: PASS
Verdict: CHANGES MADE
```

## TikTok film (10 December 2026)

`videos/2026-10-09-digi-shorts/cuts/ban-date-tt.json`, 36.1s, real app screens:
the parent's question, "A date is set. A plan isn't.", DiGi's illustrative
answer (scene `ban-chat`, inside the live rails), the new guide's "Use the time
for practice" step, script 9600 in the deck (checked word for word against the
live table, 9 December), the passport's "The pathway to 16", and the stage
check end card with `/v/ban-tt` (live in video_links, channel tiktok).
Draft in Metricool for Saturday 12 December, 19:30, not set to publish itself.

## 30 second advert cut (10 December 2026)

`videos/2026-10-09-digi-shorts/cuts/ban-ad-30.json`, 30.1s, cut from the full
52s film (`ban-muse.json`, PR 1957). The question is fully on screen from the
first frame, the title lands by 2.7s, then the advice, tonight's step, the check
in, a lesson clip, "did it work", the platform guides and the stage check. End
card link `/v/ban-ad` (live in video_links, channel facebook) so paid visits
read apart from TikTok's `/v/ban-tt`. Test rule (ad-studio): the organic
TikTok film runs first; money goes on this cut only on Justin's yes, logged in
`content/ads/results-log.md`. Nothing is loaded into Ads Manager.
