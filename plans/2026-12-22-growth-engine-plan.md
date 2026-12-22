# The plan to get families in, and give them something AI cannot

22 December 2026. Asked for by Justin: make it AI proof, review how it helps
parents, streamline and automate the marketing with Mailchimp and Resend, take
out the AI look, and leave an easy step by step.

## Where we really are

- 38 accounts ever. 30 are tests. About six are real families. Nobody pays yet.
- Last 30 days: about 260 visits from Google, only 57 of them in the UK. Mumsnet
  sent about 95, and 28 of those reached a result.
- Since the save fix on 19 December: 17 started the stage check, 5 saw a result,
  1 opened the account step, 0 joined.
- Almost no real family came back on day one.
- 343 scripts have had 21 verdicts from parents. We do not need more content. We
  need families, and to hear what happened.

## What a chatbot cannot copy

Software can be copied in a weekend, so it is not the moat. These cannot:

1. **What happened next.** Real families scoring the same worry over time. Every
   score makes the next answer better, and nobody else holds it.
2. **Schools that send families.** A school trusts a person and a curriculum.
3. **Justin.** A parent who writes and hears back by name tells another parent.

So the product now asks one question the morning after, and saves the answer
with one tap. Numbers about other families stay hidden until at least five real
ones stand behind them, plain counts until twenty, percentages after that.

## Built in this change

| What | Why |
|---|---|
| The result gives the words for the worry they ticked | Every parent of a ten year old was getting the bedroom phone script |
| A worry tapped on an app page is not asked again | About 18 of 28 stopped at the question they had already answered |
| "Email me my plan" sends the words at once | Before, nothing came for a day |
| "How was last night?" the next morning, one tap, no sign in | A second score is the proof, and few came back to give it |
| A check in counts as the day | No day had been recorded since 28 September |
| About fifty emails cut to the few that matter | `lib/email/lean.ts`, one switch to turn back on |
| Marketing email only to people who ticked yes | A blank box had counted as yes |
| Mailchimp and Resend agree on who is ours and who said stop | Off until the Mailchimp key is in Vercel |
| Quotes taken down on the home page and /join | They were friends who tried it briefly, shown as parents using it for weeks |
| "What worked for other families" taken out | There were not enough families for it to be true |

## The one engine

A parent space or a school, then the stage check, the words by email, "how was
last night?", the end of the free days, the weekly digest, then they pass it on
from the result page. Nothing else is marketing until this works.

**The number to watch each Friday: UK strangers who reached a result.** Accounts
sit beside it.

### Who sends what

| Person | Sender | What they get |
|---|---|---|
| Did the stage check, no account | Resend | The words now. One follow up and a short question, only if they ticked yes |
| In the free days | Resend | Welcome, how was last night, their child's app, their stage, the ending |
| Free days over | Resend | Three notes with a free week back, then nothing but the digest |
| Paying | Resend | Billing, the paid notes, the digest |
| Old parent list (135) | Mailchimp | Three plain emails in January, then anyone who did nothing comes off |
| Schools | Mailchimp | One question about Safer Internet Day, then replies by hand |

## Step by step for Justin

**Before Christmas Day, 5 minutes.** In Mailchimp open Automations and pause the
journey "758". On 25 December it sends an advert to 374 people. Pause 764, 749,
760 and 766 too. Do not restart 762. It cannot be done from here.

**This week, 15 minutes.**
1. Read the three drafts in Mailchimp: "GC parents 1 of 3", "2 of 3", "3 of 3".
   Change anything that is not you.
2. In Vercel, check `MAILCHIMP_API_KEY` and `MAILCHIMP_SCHOOLS_AUDIENCE_ID` are
   set, so the nightly join works.
3. Check the Anthropic usage limit is lifted. DiGi hit it on 20 December.
4. Read the local list: `content/campaigns/parent-groups/2026-12-22-local-list.md`.

**From 4 January, two hours a week.**
- Monday, 20 minutes: message one group admin, in your words, with that group's
  own link (`content/campaigns/parent-groups/2026-11-16-facebook-groups.md`).
- Tuesday, 5 minutes: press send on the week's parent email (5, 12, 19 January).
- Wednesday, 45 minutes: write back to every real family by name.
- Thursday, 30 minutes: email or ring two schools about one free lesson.
- Friday, 15 minutes: read the number.

**What runs by itself:** the words, the morning question, the free days, the win
backs, the digest, the Mailchimp join, the Monday search report.

## Pause until families arrive

**LinkedIn stays as it is** (Justin, 22 December: it is starting to pick up).
Nothing below is paused until he says so.

The daily content fills outside LinkedIn, Social Billboard growth, weekly
films. The content desk goes to weekly and the research radar to monthly. Keep the school drafts, the Monday
search report, the first paying parent check and the Friday review. LinkedIn
had 275,018 impressions in the year and 178 clicks, so the thing to improve is
the link in the first comment, not the number of posts. No paid ads until 40 people have finished the check from one test.

## Twelve weeks, and when to change course

Guesses, not promises. Added up from 4 January.

| Week of | UK results | Accounts |
|---|---|---|
| 4 Jan | 10 to 20 | 0 to 2 |
| 18 Jan | 30 to 50 | 1 to 6 |
| 1 Feb | 50 to 90 | 3 to 11 |
| 15 Feb (half term) | 75 to 145 | 4 to 18 |
| 1 Mar | 115 to 225 | 6 to 29 |
| 22 Mar | 160 to 330 | 8 to 43 |

On 31 January:
- Under 40 UK results: we are in the wrong places. Change the places.
- 40 or more, and 0 or 1 accounts: the result page is wrong. Fix that.
- 5 or more accounts, none back in week two: the product is wrong. Ring them.
- 4 or more accounts, and 2 come back: it works. Do more of the same.

Dates to use: Safer Internet Day 9 February, secondary places 1 March, primary
places 16 April, the under 16 rules 26 May 2027.

## Next builds, in order

1. A test account flag, and real family counts by script and age.
2. One school taken all the way through its own link.
3. Done 22 December: /join now opens the home page's price section.
4. One real photo of a real home on the home page. Never a made up one.
5. A starting group with a monthly live hour, once ten families are in.

Not now: more scripts, printables, games, lessons or research posts.
