# Emails, alerts and winning parents back: reviewed 22 December 2026

Justin asked for the current emails and phone app to be reviewed by the expert
agents, something to bring back sign ups over a week old, and a weekly email
with services, the founder journey and the latest research. Three agents
(marketing, UX, keeps coming back) read the code and the rendered emails. The
points below were checked in the code before anything changed.

## The size of it

7 real families signed up over a week ago. All 7 were emailed a free week back
and none took it. Opens and clicks are not recorded, so we cannot tell a no
from a never seen. 4 of the 7 never gave a first score.

## Fixed (same pull request)

| What was wrong | Now |
| --- | --- |
| The last trial alert and win back 3 promised the founder rate to parents the upgrade page refuses | One rule, `founderStillOffered` in lib/access.ts, read by the page and every message |
| "Ends tomorrow" on the day it ended | Said by the UK date (`trialEndsWord`) |
| Win back 2 praised check ins and stamps a parent may not have, and said "still free" | Says only what is true for a parent who did nothing |
| Lapsed parents got late onboarding ("three days in") and a weekly count of nothing | Both stop at the lapse; win backs and the weekly tease carry on |
| Daily alerts to families whose app is shut | Stopped, school families kept; the occasional comeback alert stays, with honest words |
| Someone opening Home every day was told "long time no see" | Opening Home counts |
| The free week landed a parent who never started on a full Home | Lands on tonight's words and one tap |
| The free week said "opens everything" and offered four days at the plan choice | Says what opens, and seven days is seven days, at Stripe too |
| Nobody was asked for alerts in the first minutes | One question after the plan choice, "Shall I ask how tonight went?" |

## Waiting on Justin

1. **May lapsed parents have the founder rate?** 14 August says no, 28 November is titled a second chance at it. One line to change.
2. **The founding parents test.** 7 families and 2 leads: a personal note, then 14 days with no limits, a 20 minute call and the £7.99 rate, for three check ins, the call and a real yes or no on day 14. Needs a way to lift the limits per family.
3. **The weekly email.** One a week, never two. Trial and paying parents keep the digest; lapsed parents and leads get the news. 180 words, one button: words for tonight, one finding with a proof path, two true lines from Justin, one service, one question to reply to. First three written by hand, then automated if people reply.
4. **Mailchimp stays for schools.** Parents on two systems means two unsubscribe lists and no one a week limit.
5. **Click tracking in Resend**, a setting only he can switch on. It changes what we collect, so the privacy page is checked first.

## How we know it works

Within seven days of each send, at least one family replies or signs in. Two
misses in a row and we change it.
