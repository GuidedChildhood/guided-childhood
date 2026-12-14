# Lead lists, saved searches, and Monday

Build these once in Sales Navigator, Lead search. Every filter name is
LinkedIn's own (sources.md). Save each search with its alert on: 5 of your 50
saved lead searches and 5 of the 15 alerts you can run at once. LinkedIn
documents only weekly alerts, and none comes when nobody new matches.

## The lead lists

Make these first. Up to 1,000 people each, 10,000 in all.

1. **SW Heads and deputies**
2. **SW DSLs**
3. **SW PSHE and Computing**
4. **Trust leaders**
5. **Do not contact** (anyone who says no, kept for good)

## Stages

LinkedIn moved tags into lists in 2020, so do not rely on them. Each lead's
name and stage live in Sales Navigator only: the list, plus a private note on
the lead (visible only to you). The tracker holds the dates, never a name.

**Saved, Invited, Connected, Thanked, Replied,** then one outcome:
**Checklist, Pilot, Call, Not now, No.** No reply after the thank you, or a
withdrawn invitation: **Closed.** The tracker dates each stage up to Replied
(Connected is accepted_date) and a withdrawal; the outcome has no date.

## Settings every search shares

* **Geography:** all five. Bristol, North Somerset, Bath and North East
  Somerset, Somerset, South Gloucestershire. Type each name and pick what
  LinkedIn suggests. If one is missing, add its main towns, or a postal code
  (no radius is documented). Geography is where the person is, not where
  their school is.
* **Industry:** Primary and Secondary Education, Education Administration
  Programs, and Education if LinkedIn offers it as a value. Industry is what
  the person chose on their own profile, so one value misses many heads.
  Education Administration Programs sits under Government Administration in
  LinkedIn's table, so expect some local authority people; skip them.
* **Lead lists:** Exclude all five, so you only see people not yet saved.
  Whether this filter shows Exclude: to confirm on the day. If not, skip
  anyone already saved.
* **Current job title:** the string for that search (below).
* **Leave off Function and Seniority level.** LinkedIn does not publish their
  full lists of values, and the title string does the job.
* **Warm start, first fortnight only:** run each search once with Posted on
  LinkedIn (last 30 days) added, to reach the active people first. Do not
  save that version.

## How Boolean works here

* AND, OR, NOT in capitals.
* Straight quotes only. Paste from this file, not from a notes app that curls
  them.
* No * wildcard.
* About 15 operators at most. Each string below gives its count.
* Results can include related variations. Skim each page before saving.
* **If Current job title will not take Boolean** (only a five year old page
  says it does): add each title as an Include chip, and that search's own
  NOT terms as Exclude chips, in that same filter.
  Never the search bar above the results: there, NOT executive drops anyone
  with the word anywhere on their profile.

## 1. SW Heads and deputies

The people who decide.

```
("headteacher" OR "head teacher" OR "headmaster" OR "headmistress" OR "head of school" OR "principal" OR "deputy head" OR "deputy headteacher" OR "assistant head" OR "assistant headteacher") NOT ("executive" OR "CEO" OR "of year" OR "of department" OR "psychologist")
```

14 operators. Vice principals come up under principal. Executive heads sit in
search 4. Saves into SW Heads and deputies.

## 2. SW DSLs

The safeguarding side.

```
("safeguarding lead" OR "DSL" OR "head of safeguarding" OR "safeguarding officer" OR "safeguarding manager" OR "online safety lead" OR "online safety coordinator")
```

6 operators. Saves into SW DSLs; a DSL for a whole trust goes in Trust
leaders. Many DSLs are the head or a deputy and come up in search 1; leave
them there.

## 3. SW PSHE and Computing

The people who lead or teach the subject.

```
("PSHE" OR "PSHCE" OR "RSHE" OR "RSE" OR "personal development" OR "computing" OR "computer science" OR "ICT" OR "digital literacy")
```

8 operators. Saves into SW PSHE and Computing. Expect classroom teachers; in a
primary the lead is often just "teacher", so the head is the better way in.

## 4. Trust leaders

One conversation that reaches several schools.

```
("CEO" OR "chief executive" OR "director of education" OR "director of school improvement" OR "director of safeguarding" OR "executive headteacher" OR "executive principal" OR "director of primary" OR "director of secondary")
```

8 operators. Saves into Trust leaders. Before saving, check the company is a
trust or a federation, not a supplier or a council.

## 5. SW New in post

A real reason to say hello: their new post.

**Recent updates:** Changed jobs (in the last 90 days).

```
("headteacher" OR "head teacher" OR "headmaster" OR "headmistress" OR "head of school" OR "principal" OR "deputy head" OR "assistant head" OR "safeguarding lead" OR "DSL" OR "PSHE" OR "computing") NOT ("of year" OR "of department" OR "psychologist")
```

14 operators. Saves into the list for their role, with "new in post" in the
private note.

## Trust first, local trusts only

* Read the school's trust from its /check page.
* A trust run from inside the five areas: invite its leader first, then the
  school's people from day three.
* A national trust, or no trust leader on LinkedIn: go straight to the school.
* A no from a trust leader pauses all that trust's schools.

## Each Monday, about 30 minutes

1. **Claude's Monday note.** Skip the staff of every school on its skip list
   (README, One channel at a time):
   * a prospects email, the invitation or its reminder, sent from 5 January
     on, in the last four weeks or due this week (`content/campaigns/school-prospects/log.csv` and
     that morning's batch)
   * a no in log.csv, or a Mailchimp unsubscribe
   * a reply or a no in the hello@ inbox that you have told Claude about
   * a NO row in the Google Sheet "Schools pilot email list, October 2026":
     you check it, as Claude cannot read it unless you share it
2. **Open each saved search itself,** the five lists excluded, and save from
   the top, search 1 first, down to the week's number (15 a week, 20 at most
   from week 3). The weekly alerts are a bonus, not the pipeline.
3. **Before saving each person:**
   * **In area:** type the school into /check. Go ahead only when the name, the
     area shown and the postcode district all match the school's own website.
     Generic names give false positives (St Marys brings up 19 schools across
     four areas). No match: skip.
   * **Still there:** the school website's staff page still lists them.
   * **Clear:** not on the skip list, Do not contact or the tracker.
   * **Trust:** noted from /check (trust first, above).
   * **Can connect:** if Connect asks for an email address, or only Follow
     shows, skip. Never look up or guess an address.
   * **Already a 1st degree connection:** no invitation. Their own first
     message (message-briefs.md).
4. **Tracker:** one row per saved lead, no name. Name and stage go in the
   private note on the lead. Route is invite, inmail or connected (a 1st
   degree connection already; their thanked_date holds the date of your first
   message); replied is yes or no; outcome is checklist,
   pilot, call, not now, no or closed; notes never hold a name or a personal
   detail. The URN comes from /check.
5. **Tell Claude the URN** of each school you will approach for the first
   time this week, never a name. Claude adds its log.csv row before Tuesday
   (README, One channel at a time).
