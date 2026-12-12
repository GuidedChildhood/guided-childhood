# School leaders on LinkedIn: the Sales Navigator campaign

For Justin. Written 12 December 2026. You run it by hand. Claude never opens
LinkedIn.

* `searches.md`: the lead lists, the five saved searches, the Monday routine
* `message-briefs.md`: the prompts for each message, and how Claude checks your words
* `tracker.csv`: the blank tracker (no names, ever)
* `sources.md`: where every fact comes from, and what LinkedIn does not say
* `evidence/`: the three briefs of 12 December this pack rests on
* `drafts/`: your drafts while Claude checks them, placeholders only

## How it works

* **Your profile does the selling.** The free checklist sits in your Featured
  section before the first invitation goes.
* **Touch 1, the invitation note.** One true reason it is them. No pitch, no
  product, no link.
* **Touch 2, after they accept.** A real thank you and one real question about
  them or their school's priorities. No link, no product, no offer. A
  conversation, not marketing.
* **The reply path.** Only when they reply or ask: the checklist link. Only on
  clear interest: the pilot. Every message there gives them an easy way out.
* **Nothing else by default.** An unasked follow up and a cold InMail are
  briefed apart, for use only if you decide to (the legal note).

## The legal note

* The ICO says direct messages on social media count as electronic mail under
  PECR. Unsolicited marketing by electronic mail to an individual needs their
  consent. The soft opt in does not fit, and a head's LinkedIn account is
  their own, not the school's.
  * https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/
  * https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-direct-marketing-using-electronic-mail/key-concepts-for-direct-marketing-using-electronic-mail/
* This is not legal advice.
* The default is built to stay on the right side of it: the invitation and
  the thank you carry no marketing, and the checklist and the pilot go only to
  someone who has replied or asked.
* The optional touches are your decision. The schools privacy notice
  (`schools/lib/legal/privacy.ts`) does not mention LinkedIn outreach yet, so
  it needs a line before any optional touch is used.

## Start date

**Tuesday 5 January 2027** for the first invitation. Set up any time before.

* No invitations in half term or the last week of a term.
* Check each local authority's term dates page. Academies set their own, so
  check the school's website too.
* The first days back are often INSET days, so a slow first week means little.

## Who, in this order

1. **Heads and deputies.** They decide.
2. **DSLs.** KCSIE 2026 lines: the DSL role, training, sharing nudes,
   generative AI use. Deepfakes and misinformation are RSHE lines on secondary
   checklists only.
3. **PSHE leads.** 57 of the 195 RSHE 2026 items, the online ones. Inside
   PSHE, never instead of it.
4. **Computing leads.** The online safety and AI lessons only. Never the
   computing curriculum.
5. **Trust leaders.** One conversation, several schools. A trust pilot covers
   two schools (/trusts).

## Where: the five South West areas first

Bristol, North Somerset, Bath and North East Somerset, Somerset, South
Gloucestershire.

* The checklist covers the 697 open state funded schools in these five, and
  nowhere else yet. Outside them a school joins a waitlist and you add its
  area by hand, every time.
* Two of the five pilot places are kept for these areas.
* The in area check is done once, on Monday (searches.md).

## What we offer (facts, not wording)

Write your own words from these. Never lift them.

* **Checklist, /check:** free; no sign up or login; the school's own phase
  lines only; per line a date, what to have ready, what Ofsted looks at, the
  official source; ticks and printing; a list of requirements, never a
  verdict on the school.
* **Pilot, /pilot:** free; one term, 12 weeks from the code; two lessons for
  the phase, four for an all through school; one code for the whole staff
  room; every printable, 17 staff briefings, the parent pack; no card, no
  contract, no pupil data; at the end, a licence or stop.
* **Price, only if asked:** any primary £195 a year at the founding rate,
  first 50 schools, held while they stay; secondaries on /pricing, no founding
  rate; trusts on application, priced per school.

## The time it takes

School weeks only. Send days are Tuesday to Thursday, 9.30 to 11am or after
3.30pm.

**Monday, about 30 minutes, no sends**
* Claude's skip list, then the saved searches and the checks (searches.md).
* If the pilot may come up this week, read /pilot and note the places left.

**Tuesday to Thursday, about 15 to 20 minutes**
* Replies first (the reply path).
* New accepts: the thank you (touch 2).
* Then the day's invitations (touch 1).
* A tracker row as you go.

**Friday**
* The weekly review.
* Withdraw any invitation pending after three weeks. Outcome Closed; never
  invite them again.

## How many invitations

* **Weeks 1 and 2: 5 a day, Tuesday to Thursday. 15 a week.**
* **From week 3: up to 20 a week, never more.** Only if at least 1 in 4 accept
  and nothing has gone wrong.
* Every invitation from your account counts, parents and peers too. Any
  optional InMail counts inside the same number.

**Why so few.** LinkedIn gives no weekly number. Restrictions follow many
invitations in a short time, and invitations ignored, left pending or marked
as spam. After a repeat restriction, LinkedIn may want the person's email
address for every invitation from then on, which would end this campaign.
LinkedIn's own advice is to invite people you know; these are strangers, so
the accept rate stop rule is the guard. (sources.md, invitations)

## Stop rules

* **Any warning or restriction from LinkedIn:** no invitations for a week
  (LinkedIn says most lift within a week), then restart at 5 a day.
* **Fewer than 1 in 4 accepting over two weeks:** pause the invitations and go
  through the searches and the note with Claude.
* **A no, on any channel:** the same day, outcome No and the Do not contact
  list. Tell Claude the school, never the person: Claude adds its URN (read
  from /check, never from LinkedIn) to
  `content/campaigns/school-prospects/log.csv` with status "skip: said no on
  LinkedIn". Nobody there is contacted again, on any channel.
* **A no from a trust leader:** that trust's schools pause too.
* **Two unanswered approaches per school, in total, LinkedIn and email
  together.** An approach is any school email, invitation or message; a reply
  or an accepted invitation answers it. Then that school rests.

## The weekly review (Friday)

From the tracker and the pilot requests, to Claude or at the foot of your
private sheet:

1. Invitations sent.
2. Accept rate: accepted out of invited, invitations at least a week old.
3. **Reply rate: replies out of thank yous sent. The real measure.**
4. Conversations that reached the checklist or the pilot (tracker outcome).
5. Pilot requests whose notes mention LinkedIn.

The links carry no tag, so 4 and 5 undercount: a head who visits on their own
shows up nowhere.

**One change rule.** Change one thing, and only when the same objection comes
back twice. A quiet week is no reason to change the note. First proper look:
Friday 29 January.

**The Featured test.** From 5 January your Featured checklist clicks will
include Sales Navigator leads. That muddies the CTA test in
`.claude/skills/content-engine/linkedin-cta-rules.md`, which runs to 15
January. Allow for it when that test is read.

## The rules

* **Never automation, never a browser extension, never scraping.** LinkedIn
  bans bots, scrapers, plug ins and AI agents that copy data or act for you,
  and can restrict accounts that use them. Any extension touching LinkedIn
  goes off before you start.
* **Never export LinkedIn contacts** to Mailchimp, any email list or any sheet.
  School email addresses come only from the government register and the
  school's own website. A LinkedIn contact who wants email signs up on /check
  or /pilot themselves.
* **No names in any sheet.** Names and stages live in Sales Navigator lead
  lists and private notes only.
* **You write every message.** Claude gives bare prompts and checks your
  draft. Message Assist stays unused.
* **Plain links only, and only on the reply path.** Never a tracking tag. One
  link per message.
* No price first, no deadline, no places left unless you read /pilot that
  morning, no claims about other schemes, no outcomes, never another school's
  name.
* In other people's posts and groups: a real comment, never the link. In a
  group, ask an admin before sharing anything.
* Advice from a school goes through feedback filter before anything is built.

## Before you start

* [ ] **Sales Navigator Core.** It has every filter this plan uses. £94.99 a
  month or £959.88 a year before VAT. If 20 percent VAT applies and cannot be
  reclaimed (we are not VAT registered), about £113.99 a month or £1,151.86 a
  year. Check at checkout. Monthly for the first four weeks, then decide.
* [ ] **Free trial?** Open to members not currently on any paid LinkedIn
  subscription who have not used a LinkedIn free trial in the past 365 days.
  A trial may be more limited; its length shows at sign up.
* [ ] **The ban line.** The checklist's ban line still says expected spring
  2027; it needs updating to 26 May 2027 (gov.uk, 7 December 2026;
  regulations laid 8 December) before 5 January.
* [ ] **Headline.** The 7 November draft
  (`content/linkedin/profile-landing-page.md`) is parents only, and whether it
  went live is unknown. Add schools in your own words: founder, the schools
  scheme, Reception to Year 13. Claude checks it.
* [ ] **Featured.** Open your profile on your phone. The checklist should be
  one of the first two you see without scrolling. The CTA rules say added 11
  December; nobody has looked from outside yet.
* [ ] **Banner.** Optional. None is built. The schools Featured image is in
  `content/linkedin/featured-banner/`.
* [ ] **Five lead lists and five saved searches** (searches.md).
* [ ] **Your core messages written and checked** (message-briefs.md).
* [ ] **A private copy of tracker.csv** (a Google Sheet). The file here stays a
  header row.

## What Claude does and does not do

Does: the Monday skip list, the log.csv line on a LinkedIn no, bare prompts,
the check on your drafts, the Friday numbers from your tracker and the pilot
requests.

Never: opens LinkedIn, writes your messages, adds a person to any list, or
suggests a tool that would.
