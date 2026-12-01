# Outreach email to a head or DSL: the Requirement checker

DRAFT. Send only after the checker is live. Replaces section 8 of the schools
campaign plan, whose version promised things the checker does not do (North
Somerset term dates, "worth checking" items, five minutes).

**How to send:** one to one, from your own work address, to a named head or DSL
where the school publishes one, otherwise to the office marked for their
attention. Tuesday to Thursday, 9.30 to 11am or after 3.30pm. Never in the last
week of term. One follow up only. Keep a do not contact list and honour it.

**Link to /check only, never to a school's own page.** School pages stay out of
emails and marketing (spec 2.3), even though they are open.

**Before the pilot line goes out:** the live pilot page still says five places,
four left. You decided two local schools this spring. Make the page match first,
or take the pilot line out of the email.

---

**Subject:** Free online safety checklist for [school name]

Hi [first name],

I am Justin Phillips. I live in North Somerset and run Guided Childhood, which makes online safety lessons for schools and a linked app for parents.

I have built a free checklist of what a school needs in place for online safety: safeguarding, RSHE, phones, filtering and monitoring, and what Ofsted looks at. [School name] is already on it. Search for it and you get only the lines that apply to a [primary / secondary] school, each with its date and a link to the official source.

schools.guidedchildhood.com/check

There is nothing to sign up for. You can tick off what you already have, print it for governors, or have it emailed as a PDF.

I also have two free pilot places this spring for local schools, if the lessons would help with the RSHE lines.

Would either be useful? If not, no need to reply.

Best wishes,
Justin Phillips
Guided Childhood | guidedchildhood.com

If you would rather I did not email again, just say and I will not.

---

**Follow up, once, five working days later**

**Subject:** Re: Free online safety checklist for [school name]

Hi [first name], just checking this reached you. The checklist is here if it helps: schools.guidedchildhood.com/check

Thanks,
Justin

---

## The emails the checker sends by itself (already built, for reference)

These are in `lib/checker/letters.ts` and go out automatically. Read them
before launch; any wording change is a code change.

1. **The checklist** (to anyone who asks): "Your requirement checklist for [school]", with the PDF attached, the link to the live page, and one line about the pilot.
2. **The confirm** (only if they ticked the box): one link to confirm rule change emails. Nothing else is sent until they click.
3. **Your daily note** (07:00): who asked, their role, PDF only or ticked updates, and anyone outside the five areas waiting for a reply from you.

The campaign plan's four email sequence (section 7) is not built and should not
be: it would email people who only ticked "tell me when a rule changes" about
lessons and pilots, which is more than they agreed to.

## Voice review

```
VOICE REVIEW, 1 December 2026, Claude (requirement checker session)
Voice: Justin, schools register
Guard: PASS (npm run ai-tells)
Meter: short email, five very short sentences by design; one comma series, the real list of topics
Changed: the campaign plan's version rewritten to say only what the checker does (no term dates, no "worth checking", no five minutes); "checker" became "checklist", the word a head uses
Scenes: none
Ten checks: 1 to 10 PASS
Read aloud: PASS
Verdict: CHANGES MADE. Justin fills the two brackets per school and reads it aloud once
```
