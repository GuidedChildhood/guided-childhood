# The ban date launch, 8 December 2026

Justin, 8 December 2026: "now with the government announcement social media ban
May 2027, figure out story and keys, really launch off the back of it, as this
was the reason for GDC, gap will emerge from 4 to 16".

## What was announced (checked at the source, 8 December)

gov.uk, DCMS, 7 December 2026, "Childhood first: Government raises social
media age to 16 from May 2027" (Andy Burnham MP, Lisa Nandy MP):
https://www.gov.uk/government/news/childhood-first-government-raises-social-media-age-to-16-from-may-2027

- The minimum age "will rise to 16 years old from 26 May 2027, under landmark
  regulations laid in Parliament today (Tuesday 8th December)."
- In scope: platforms with an infinite feed, or persuasive features (likes,
  stories, recommender algorithms) plus the ability to interact. Expected to
  include YouTube, X, Facebook, Instagram, Snapchat, TikTok, Reddit, Threads,
  Twitch, and for the first time Discord and Pinterest. Ofcom publishes the
  list of large services by 7 May 2027.
- Out of scope: messaging, calls, online gaming, audio streaming, education and
  health services (Duolingo, Strava, Spotify, Lego Play are named).
- The duty is on platforms: highly effective age checks, fines up to £18
  million or 10 percent of qualifying worldwide revenue. **Nothing in the
  release falls on parents or children.**
- No later than May 2027, more regulations: limits on talking to strangers
  and livestreaming, and **overnight curfews and autoplay off by default for 16
  and 17 year olds**, "ensuring young people continue to benefit from
  age-appropriate protections when they turn 16."
- **The release says nothing about schools, RSHE, digital literacy or getting
  children ready.** Parents are pointed to a Kids Online Safety Hub.

Not checked: whether Parliament still has to approve the regulations (the
Commons Library page refused the fetch). Every line we publish says "from
26 May 2027, under regulations laid in Parliament on 8 December", never "law".
Secondary only (Euronews), so never used: 116,000 consultation responses, 91
percent support.

## The story

The law has settled when. Nobody has said how.

From 26 May 2027 the platforms have to keep under 16s off. That moves the cliff
edge from 13 to 16; it does not remove it. The day a child turns 16 the feed
switches on, and the government's own release concedes 16 is not a finish
line, because it is already planning curfews and autoplay limits for 16 and 17
year olds. The release puts the whole duty on the platforms and says nothing
about getting a child ready. That gap, the years from 4 to 16, is the reason
Guided Childhood exists: ten minutes a day, parent and child together, so 16
arrives as a step rather than a cliff edge.

Ban neutral, as THE-STORY.md commitment 3 has always said. We neither cheer nor
attack the ban. A deadline is not a plan; the product is the plan.

## The keys (every one has a proof path)

| Key | Proof in the product |
|---|---|
| 1. The law says when. It does not say how. | The release itself: no schools, no RSHE, no readiness. The pathway, from age 4, `/pathway` |
| 2. 16 is a birthday, not a skill. | The government's own 16 and 17 curfews. The Digital Passport, earned stage by stage, `/passport` |
| 3. The practice moves to group chats and games, which stay open. | Messaging and gaming are exempt. The class WhatsApp and group chat guides, the gaming scripts |
| 4. Nothing in the rules falls on you. What you do before 2027 is still yours. | The duty is on platforms. The scripts library, the stage check |
| 5. Start where your child is now. | The stage check: "What stage is your child? Three questions, no sign up." |

Never: "banned" as a headline word for a child, a workaround, a promise about
any child's outcome, "safe", "proven", "fix", the secondary statistics, or a
date stated as settled law.

## What ships

1. **DiGi knows the date tonight.** `shared/social-media-law.ts`: the
   partial_ban context and the expected platform list updated to the 7 December
   release. The flag stays `partial_ban` until 26 May 2027.
2. **A search guide**, `/guides/uk-social-media-ban-2027`: what the rules are,
   what they leave out, what to do between now and then. Built on the guides
   system with its own issue row and the social media scripts as proof.
3. **The posts**: a LinkedIn post in Justin's voice and a family account
   caption pair, through the founder voice review, in
   `content/campaigns/2026-12-08-ban-date/`. Justin posts.
4. **Next, on his yes**: a film in the shorts series (the date, the gap, the
   stage check), and an email to the list through Mailchimp as a draft.

## Stale lines found, to correct in a follow up

"Spring 2027" is still true (26 May is spring) so nothing is wrong, only less
exact: `/join`, `/pathway`, the home FAQ, `/ban-workarounds`, `/app-age-limits`,
the agreement clause, the passport 16 line and DiGi's horizons. Two unposted
pieces carry dates that are now wrong and must not go out as written:
`content/packs/2026-11-06-long-form-six/2-the-age-is-the-easy-part.md` ("March
2027") and anything that says the regulations "had not been laid".
