# The phone plan Reel

| | |
|---|---|
| Problem | Asking for a phone (the stage check's own worry tile) |
| Film | 35 seconds, 1080 by 1920, silent with captions and a quiet music bed |
| Cut | `videos/2026-10-09-digi-shorts/cuts/phone-plan.json` |
| Screens | The live stage check and the live plan, recorded by `tools/capture-phone-plan.mjs` |
| Music | Our own, `music-ren-style-66`. Not the claimed Pixabay track |
| Outlier check | None found with view counts we could read, so this film is a guess and is judged as one |
| Free step | The stage check |
| Status | Approved by Justin, 2 January 2027. ChatGPT books it, not before 4 February |
| Post as | Instagram Trial Reel, automatic sharing off |

## On screen

| Time | Words | Screen |
|---|---|---|
| 0.0 | The problem. "Everyone in my class has a phone." | None |
| 3.0 | Before you say yes, agree the plan. | None |
| 6.0 | 1. How old are they? | Question one, 11 tapped |
| 9.4 | 2. What would help? | Question two, Asking for a phone tapped |
| 13.4 | 3. How many nights? | Question three, 3 tapped |
| 16.8 | A plan you both sign | The plan, page one |
| 19.6 | What you both agree | Page one, close up |
| 24.4 | The words for tonight. "At night, phones charge in the kitchen. Mine too." | The plan, page two |
| 29.6 | One plan for screens, phones and AI. What stage is your child? | End card |

## Caption, Instagram

Send this to the parent who is about to say yes to a phone.

"Everyone in my class has a phone" is hard to answer at the school gate.

So agree the plan before you agree the phone.

1. Where it sleeps at night. Yours too.
2. Who says yes to a new app.
3. What happens when something goes wrong online. They tell you straight away and nobody is in trouble.

We put it on one page you both sign, with the words to say on the back. It is free.

Send us the word PLAN in a message and we will send you the link.

What stage is your child? Three questions, no sign up. The link is in our bio.

Which one would be hardest in your house?

## Caption, Facebook

Everyone in my class has a phone.

Most of us have heard that one, or are about to. It is a hard thing to answer on the spot, so here is something to do before you answer it.

Sit down together and agree three things. Where the phone sleeps at night, and yours sleeps there too. Who says yes to a new app. And what happens when something goes wrong online, which is that they tell you straight away and nobody is in trouble.

We made it into one page you both sign, with the words to say on the back. Answer three questions and it comes out for your child's age. It is free and you do not have to sign up.

guidedchildhood.com/v/phone-plan-fb

Which of the three would be hardest in your house?

## Before it goes out

- The plan went live on 2 January 2027 (pull request 2201).
- Make two film links in Admin: `phone-plan` and `phone-plan-fb`. Until then the link still opens the stage check, but nobody is counted.
- Justin answers PLAN himself, by hand. The reply to paste:

> Here you go: guidedchildhood.com/free/phone-plan
>
> Pick your child's age and it makes your two pages. Fill it in together before the phone arrives if you can. If you get stuck on any of it, message me back.
>
> Justin
- The 30 day test runs 5 January to 3 February and takes no extra pieces, and 4 January already has two Instagram posts. So this goes out from 4 February.

## Log it

One row in `content/analytics/short-form-register.json`, with `trial` true. Share to followers only if average watch time and sends per reach both beat the median of our last ten Reels of a similar length.

If it loses, trial one of these first lines on the same film:

- "They want a phone for secondary school. You have not decided."
- "Where will their phone sleep tonight?"

## Proof

- Stage check: `app/(marketing)/starter-pack`. Three questions, no email needed to see the result.
- The plan: `lib/phone-plan`, downloaded on the result screen with no email.
- Each of the three agreements is on page one of the plan for ages 11 to 12. The line about the kitchen is on page two, word for word.
