# The hero film advert as a post on each platform, 16 December 2026

Justin, 16 December 2026: "make advert a post across platforms". One film, five
posts. Each is also a Drive document for the booking loop
(`.claude/skills/content-engine/autonomous-loop.md`). Claude does not book or
post: ChatGPT books the family accounts from Drive, and the LinkedIn one waits
for Justin's yes like every post in his name.

The film: `films/hero-film-ad.mp4`, 44 seconds, 1080 by 1920, music, captions
baked in. Cover: `films/hero-film-ad-cover.jpg`. Link: `/v/film-ad`, which
counts the follow and keeps the `utm_source` so the platforms can be told apart.

The hands in the film are generated and show no face. Where a platform asks
whether a video contains generated content, the answer is yes.

Judged on stage checks begun from `film-ad`, never views (ad studio, Phase 5).
No money on it.

## Instagram Reel, family account

> Screens off. Same fight, every single day. We had it in our house too, so we built the thing we wished we had: a short check in, the words to say tonight, and lessons for every age up to 16. What stage is your child? Three questions, no sign up. The link is in our bio.

No hashtags. No link in the caption. Cover: the cover file.

## Facebook Reel, family page

> Screens off. Same fight, every single day.
> 
> We know that one. In our house the tone of the whole afternoon depended on how the handover went. So we built the thing we wished had existed, first for our own three.
> 
> This film is 44 seconds of the real app. A short check in that remembers what you tried last time. The words to say tonight. Jobs done in real life. Lessons by age and key stage. And a passport that fills up one stage at a time, all the way to 16.
> 
> What stage is your child? Three questions, no sign up.
> guidedchildhood.com/v/film-ad?utm_source=facebook

No hashtags. The second paragraph is from the founding story (the handover and
the mood of the afternoon, built first for our own family). Family screen
arguments are AMBER in `founder-context.md`, so Justin sees this line before it
is booked.

## TikTok

> Screens off. Same fight, every single day. This is the real app in 44 seconds: check in, fix it, learn, one stage at a time to 16. What stage is your child? Three questions, no sign up: guidedchildhood.com/v/film-ad
>
> #parentinguk #onlinesafety #screentime #guidedchildhood

## YouTube Short

Title, then description. Not made for children.

> The screens off fight, and what we built for it
> 
> Screens off. Same fight, every single day. This is the real Guided Childhood app in 44 seconds: a check in that remembers what you tried, the words to say tonight, jobs done in real life, lessons by age and key stage, and a passport that fills up one stage at a time to 16. What stage is your child? Three questions, no sign up: guidedchildhood.com/v/film-ad?utm_source=youtube

## LinkedIn, Justin's profile (GDC 111)

CTA type: `direct-link` (a product acquisition post, where the click is the
point). No first comment. Needs Justin's approval.

> Screens off. Same fight, every single day.
> 
> We built Guided Childhood for our own family first, because we wanted something that helped us manage the devices and did more than switch them off.
> 
> This is 44 seconds of the real app. A check in that remembers what you tried. The words to say tonight. Jobs done in real life. Lessons by age and key stage. A passport that fills up one stage at a time until 16, when social media opens to them.
> 
> If you have a child between 4 and 16, the stage check is three questions and no sign up.
> guidedchildhood.com/v/film-ad?utm_source=linkedin

## Proof paths

- A check in that remembers what you tried: the follow up check in, `/checkin`.
- The words to say tonight: the scripts. Jobs done in real life: quests.
- Lessons by age and key stage, up to 16: the lessons browser.
- The passport, one stage at a time to 16: the Passport page and the small
  passport on Home.
- Three questions, no sign up: the stage check at `/starter-pack`.
- Built first for our own family, the handover, our own three: `content/brand-story/founding-story.md`.
- No outcome is claimed for a child. "Social media opens at 16" is the law as
  background, as the film has it.

## Checks

- `npm run ai-tells`: PASS on all five. Dash search: zero.
- LinkedIn: `scripts/radar/openings.mjs` finds no matching opening, ending or
  house tic in the last ten; rhythm spread 78 percent against his 79.
- Founder voice review, family voice for four and Justin's for LinkedIn: ten
  checks pass, with check 2 not applying (no figure or citation in any of them).
  No scene invented.
- Not posted, not booked, not spent on.

## In Drive, 16 December (Justin: "Approved")

All five are in the booking folder, titled NOT POSTED YET and CLAUDE REVIEWED,
with the film and the cover linked in each. The Drive copy of the film is the
same cut at a lower bitrate (6.6 MB), because the connector takes about 7.5 MB
and the master here is 7.9 MB.

- Film: https://drive.google.com/file/d/13SZpNDj485S5I14udCakF2Dx6hi6cBiH/view
- Cover: https://drive.google.com/file/d/1qxnTyU8u19io3vcwCn6u165yqaJLQgAA/view
- Instagram: https://docs.google.com/document/d/19kfB6NaWwJ51LHgQCSHXHDK71hKQk7UWKXmiXsS7wBE/edit
- Facebook: https://docs.google.com/document/d/1sQ-L8FJdMKQO7WMPENVXu64hxzI7lt57biOIIFEKl08/edit
- TikTok: https://docs.google.com/document/d/1Ot7zxiw5ZxSu_zdebnXi9f9KmtUrVxhNaxaRu8AOdSg/edit
- YouTube: https://docs.google.com/document/d/1XGT5Y9MmsdBKpOvqzkXppm1tr5Zg0xF4LyaGKhgHNBk/edit
- LinkedIn: https://docs.google.com/document/d/1jwgCC5bb7OWB-VAtD5798CS_SokKGPHUz1kbuieFbA8/edit

**LinkedIn on hold, 17 December.** The LinkedIn recovery (PR 2048, merged the
same evening) settled that Justin's profile runs on his own words and that
Claude never marks a profile post it drafted as reviewed. The LinkedIn document
is retitled HOLD so it is not booked. The four family posts are unaffected. If
Justin wants the film on his profile, he writes the words and `own-words
--profile` checks them.
