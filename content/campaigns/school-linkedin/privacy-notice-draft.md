# Schools privacy notice: draft changes for Justin to approve

Draft, 15 December 2026. Nothing here is live. The notice is
`schools/lib/legal/privacy.ts` (version 1.0, 13 September 2026) and it changes
only once Justin approves the words below. Needed before the LinkedIn work
starts on Tuesday 5 January 2027.

## Why three changes, not one

Writing the LinkedIn line showed two older gaps. The notice was written for
schools that come to us, and three things no longer match what we do:

1. **LinkedIn.** From 5 January you invite school leaders to connect and write
   to them there. The notice says nothing about it. (This is the line you
   asked for.)
2. **Emails we send first.** Every Monday up to 30 schools are added to
   Mailchimp from the government's register and the office address on each
   school's own website (`content/campaigns/school-prospects/README.md`), and
   the journeys write to the wider schools list. The notice only covers people
   who asked us for something, and says Mailchimp is "for a school that asked
   for a pilot".
3. **Open and click tracking.** Section 3 says "We do not track whether you
   open our emails or which links you follow." All 24 school journey emails
   that are sending (S01 to S31) have open and click tracking switched on in
   Mailchimp (checked 15 December 2026). The weekly invitations and reminders
   have it off. This one needs a decision from you, below.

## Change 1 and 2: a new paragraph in section 2, after the pilot mailing list

> Sometimes we write first. Each week we email a small number of schools at
> the office or enquiries address published on the school's own website,
> alongside the school's details from the government's register of schools.
> From 5 January 2027 our founder may also invite school leaders to connect on
> LinkedIn and write to them there, using the name, role and school shown on
> their LinkedIn profile. We use these details only to tell someone whose job
> covers online safety, RSHE or computing about Guided Childhood Schools, and
> our basis is our legitimate interest in introducing a service built for that
> teaching. We never buy a list, never guess a personal address and never copy
> anyone's details out of LinkedIn. Every email has a link that takes you off
> our list in one click, and on LinkedIn a reply saying no is enough. Either
> way, we will not write again.

## Section 4, the providers list

Mailchimp's bullet loses its last words, so it reads:

> Mailchimp, which holds our schools mailing list and sends its emails.

And a new line after the list, because LinkedIn is not our provider but holds
the messages:

> If our founder writes to you on LinkedIn, the messages are held by LinkedIn
> under its own privacy policy.

## Section 5, how long we keep it

A new line after the first one:

> If we wrote to you first and it led nowhere, our note of it is deleted
> twelve months after our last contact. If you ask us to stop, we keep only a
> note that you said no, so that we never write again.

## Change 3: tracking, your decision

**Option A, switch tracking off (recommended).** Section 3 stays exactly as
it is, and Claude turns off open and click tracking on the schools emails in
Mailchimp. Our own reading on 12 December found school mail filters open
every email and click every link within seconds, so opens tell us nothing
and clicks are mostly machines (5 to 10 likely people on the best email). The
promise in section 3 is worth more to a DSL than that number. What we lose:
the only count of who clicked. Replies and pilot requests still show what is
working.

**Option B, keep tracking.** Section 3's line is replaced with:

> Our schools mailing list emails record whether an email was opened and
> which links were followed. We use it to see which emails are useful, and we
> never use it to profile anyone.

## Also needed when it goes live

- The version and date at the top move to 1.1 and the go live date.
- `scripts/check-schools-legal.mjs` holds the provider list in this file and
  the DPA to the same names, so the Mailchimp bullet edit is checked there
  too. LinkedIn is not added as a provider.
- Section 9 says significant changes are emailed to every licensed school.
  These changes are about schools that are not licensed, so no email is
  needed, but Justin decides.
