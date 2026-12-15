# AI gaps, 15 December 2026: the posts

The Monday AI gaps loop (`.claude/skills/content-engine/autonomous-loop.md`).
Three questions from `content/seo/ai-visibility/2026-12-15-engines.md` where no
engine named or cited us. Each has one page PR and two posts pointing at it.
Nothing here is posted or scheduled. Every piece waits for its page to be live.

| Gap question | Page | PR |
|---|---|---|
| App where children earn screen time by doing jobs (r5, recommend) | /kids-app | 2023 |
| How do I get my child ready for their first phone? (r4) | /guides/new-phone-for-christmas | 2021 |
| Is there an app that tells parents what to say to their child about phones? (r2) | /scripts | 2022 |

Figures used: two, both read at the primary source by the page PR (2023).
No other figure appears in any post.

---

## A1. LinkedIn, Justin. Earning screen time

CTA type: direct-link (product acquisition). Register 108.

### Exact copy

Researchers looking at 10,048 American 12 and 13 year olds found that when parents used screens as a reward or a punishment, children's screen time was higher. (Nagata and colleagues, Pediatric Research, 2024.)

That one stopped me, because we built a system where children earn screen time by doing jobs.

So here is how it holds up. The study measured screens used to control behaviour: lose it for a bad mark, win it for a tidy room. Used like that, the screen becomes the most valuable thing in the house, and children chase it.

What we built does three different things. A small amount of time is theirs every day without earning anything. Extra time is earned through jobs, at a rate the parent sets, with a weekly cap taken from the guidance for their age, so a busy week cannot turn into hours more. And bedtime, meals and school hours cannot be bought at any price.

The study is cross sectional, so it shows a link, not a cause. And nobody has studied a capped earn system like ours. I would rather say that than pretend otherwise.

The full answer, including what makes it worse, is here: guidedchildhood.com/kids-app

If you use screens as a reward at home, what has the screen ended up being traded for?

### First comment

The study: Nagata JM and colleagues, Pediatric Research, 2024. https://doi.org/10.1038/s41390-024-03243-y

### Sources, exact wording

- Nagata 2024, abstract: "Parental use of screens to control behavior (e.g., as a reward or punishment) was associated with higher screen time". Sample: 10,048 US adolescents aged 12 to 13. Cross sectional.

### Proof path

`/kids-app` (PR 2023). Rate per star: `lib/quests/time-tiers.ts` (starMinutes), default 5 in `lib/quests/templates.ts`. Weekly cap from age guidance: `lib/quests/star-week.ts` (weeklyStarCap). Protected windows: `checkProtectedWindow` in `lib/quests/time-tiers.ts`. Free daily core: `coreMinutesDaily`, same file.

### Scheduling

Only after PR 2023 is merged and /kids-app shows the new answer. Needs Justin's approval in the register (Justin's LinkedIn). Keep a week clear of 104.

---

## A2. Facebook, family page. Earning screen time

### Exact copy

Can children earn screen time by doing jobs, without the screen becoming the prize for everything?

We think so, if three things are in place.

Some time that's simply theirs each day, no jobs needed.
Extra time earned through jobs, at a rate you set, with a weekly cap so it never runs away.
And bedtime, meals and school hours that no stars can buy.

That's how the star quest works in our app. Your child sees their jobs, their stars and the minutes those stars are worth, on their own home screen, with no login. No device of their own? The same chart works on paper.

The full answer, including what makes it go wrong: https://guidedchildhood.com/kids-app

What does screen time get traded for in your house?

### First comment

No first comment.

### Proof path

As A1, plus no login for the child: `app/k/[token]/page.tsx`; paper chart: `components/printables/StarChartSheet.tsx`.

### Scheduling

Only after PR 2023 is merged. Text only, or slide one of a Sunday batch card if one is made.

---

## B1. LinkedIn, Justin. Getting ready for a first phone

CTA type: none in the body, guide link in the first comment as a useful resource (practical parenting). Register 109.

### Exact copy

A lot of first phones arrive at Christmas. The most useful ten minutes happen before the paper comes off.

Not the settings, though they matter. The conversation.

Three things, agreed together while the box is still shut.
What the phone is for.
Where it charges at night, grown ups' phones included.
And a promise from you, said out loud: telling me about something bad online will never cost you the phone.

That last one does the most work. A child who thinks owning up means losing the phone learns to keep quiet, and quiet is where the risk sits.

Then set it up as a child's phone linked to yours, with only the essentials on day one, and open it up a step at a time as trust grows. Opening up lands far better than taking things away in January.

Send this to a parent with a phone hidden in the wardrobe right now.

### First comment

The settings for iPhone and Android, and the exact words for that first conversation, are in one guide: https://guidedchildhood.com/guides/new-phone-for-christmas

### Sources

No figures. Settings wording comes from the guide, checked against Apple's and Google's help pages (`lib/setup-with-me/verified.ts`).

### Proof path

`/guides/new-phone-for-christmas` (PR 2021). The script shown in full there: "The Year 6 phone plan, before the box is opened" (public.scripts `7c9229cc-875c-46a1-b3cf-596828ae85fb`).

### Scheduling

Time sensitive. Between PR 2021 merging and 23 December. If 2021 is not merged by 22 December, mark OLD.

---

## B2. Facebook, family page. Getting ready for a first phone

### Exact copy

Is there a phone wrapped up for Christmas in your house this year?

Before the box is opened, agree three things together.
What the phone is for.
Where it charges at night (ours too).
And one promise from you: telling me about something bad online will never cost you the phone.

Then set it up as a child's phone, linked to yours, with only the essentials on the first day. It's much easier to open a phone up as trust grows than to close it down in January.

The full guide, with the iPhone and Android settings and the words for that first conversation: https://guidedchildhood.com/guides/new-phone-for-christmas

Send this to a parent with a phone hidden in the wardrobe.

### First comment

No first comment.

### Proof path and scheduling

As B1. Between PR 2021 merging and 23 December.

---

## C1. LinkedIn, Justin. The words to say

CTA type: none in the body, scripts link in the first comment. Register 110.

### Exact copy

We asked ChatGPT, Gemini and Perplexity a question a parent might type late at night: is there an app that tells parents what to say to their child about phones?

None of them named us. Fair enough, because our own page never answered the question plainly. It does now.

The words are the hard part. Most of us know what we want: the phone out of the bedroom at night, the game ended without a row. What we have not got is the sentence that gets there without starting a war.

Here is one, for where the phone sleeps.

"I want to sort out where our phones sleep, and I want to decide it with you. My idea is they all charge somewhere outside our bedrooms overnight, like the kitchen or the landing. Mine too. You choose the spot and the time, we try it for two weeks, then we look at it together. What would make that work for you?"

And what not to say: "Phones out of bedrooms, that is the rule."

The difference is who gets a say.

What is the conversation you most wish you had the words for?

### First comment

Five of the scripts are free to read, one for each stage from 4 to 16: https://guidedchildhood.com/scripts

### Sources

The engines check: `content/seo/ai-visibility/2026-12-15-engines.md` (0 of 20 named by ChatGPT and Gemini; Perplexity named us once, not on this question). The script: public.scripts `4d537f39-c9b2-4730-ab60-06fbfcd3d0c6`, "Where the phone sleeps tonight", quoted with its one placeholder sentence left out.

### Proof path

`/scripts` (PR 2022) shows this script in full, read from the scripts table.

### Scheduling

Only after PR 2022 is merged, since the post says the page answers now.

---

## C2. Facebook, family page. The words to say

### Exact copy

What do you actually say when you want the phone out of the bedroom at night?

Here are the words we'd use.

"I want to sort out where our phones sleep, and I want to decide it with you. My idea is they all charge somewhere outside our bedrooms overnight, like the kitchen or the landing. Mine too. You choose the spot and the time, we try it for two weeks, then we look at it together. What would make that work for you?"

And what we'd try not to say: "Phones out of bedrooms, that is the rule."

The difference is who gets a say.

There are hundreds more like this in our app, matched to your child's stage from 4 to 16. Five are free to read here: https://guidedchildhood.com/scripts

### First comment

No first comment.

### Proof path and scheduling

343 scripts in public.scripts (counted read only, 15 December). Only after PR 2022 is merged.
