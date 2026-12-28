# The free pilot email campaign: Wessex Learning Trust and every school within 15 miles

Written 6 October 2026. Builds on the twenty school email in
`content/linkedin/schools-launch-pack.md` (23 September) and the pilot as it is
coded in `schools/lib/pilot.ts`: five places, one code per school, a free term
of twelve weeks, two lessons matched to the school's phase plus the whole Hub,
and the invoice form pre filled when the term ends. Every claim below is on a
page a head can open without signing up. No dashes anywhere. Nothing sends
itself.

The contact list is the Google Sheet "Schools pilot email list, October 2026"
in the Control Room (built from the trust and school websites and gov.uk Get
Information About Schools, only addresses those sites publish). Distances are straight line
from Star, by Winscombe, Justin's home (confirmed 6 October), so the first
line of every email is true as written.

---

## 1. The offer, in the words the pages use

- A free one term pilot, the first five schools, one code per school.
- The code opens two lessons matched to the phase the school teaches, plus the
  Hub: the DSL crosswalk, the RSHE mapping, the policy page, the year plan.
- Everything else stays visible on the map and locked on tap, so staff can see
  the whole scheme before anyone pays.
- When the term ends the school decides. Any primary pays £195 a year at the
  founding rate (the first 50 schools, held while they stay); secondary
  licences start at £1,495. All on invoice with 30 day terms; the invoice form
  arrives pre filled. No price goes in a first email (rule 9).
- Open without sign up today: the full curriculum catalogue with a free sample
  lesson, the mapping of the 57 online and digital requirements to the lesson
  that teaches each, and the safeguarding crosswalk.

Pages: schools.guidedchildhood.com/pilot, /curriculum, /hub/rshe-mapping,
/hub/dsl, /pricing.

---

## 2. The rules of the campaign

Amended 8 October 2026 after the research in
`plans/2026-10-08-school-email-research.md` (five lenses, the key sources
checked against the primary). The reason for each rule is there; the rule is
here. These rules are the standing instructions for the `school-email-drafts`
routine, which reads this file from origin/main before it drafts anything.

**The facts. Use only these, and check the two live numbers on the day.**

- 34 modules, Reception to Year 13. 17 are safeguarding flagged (the count is
  live on /hub/dsl; read it there before drafting).
- The revised RSHE statutory guidance has been in force since 1 September 2026.
  It has 57 digital and online requirements and the scheme teaches all 57
  (live on /hub/rshe-mapping).
- This September's Keeping Children Safe in Education names generative AI and
  AI generated images among its online risks (KCSIE 2026, paragraph 165).
- Every lesson opens on the board with the teacher's words on each slide; the
  printables, parent notes home, policy text and staff briefings are written.
- The pilot: five schools, one code each, twelve weeks from the day the school
  starts, two lessons matched to its key stages (all through schools get both
  pairs) plus the whole Hub. Nothing to install, nothing charged, nothing
  renews.
- Distance is from Star, Winscombe. Use the sheet's figure rounded to the
  nearest mile ("less than a mile" under one), unless Justin has given a road
  figure, which wins (Churchill Academy: about two miles).

**The rules.**

1. **One school, one person, one email.** When only the office address is
   published, the subject ends "(for the attention of [full name])".
2. **Four a day, from hello@guidedchildhood.com, Monday to Thursday.** Plain
   text, no tracking, no images, no attachment, no bulk tool. Steady, never in
   bursts.
3. **The trust first, then its schools from day three.** A head's email never
   goes before the trust's.
4. **The subject says plainly what it is.** "A free term of online safety
   lessons for [school name]". Never a fake "Re:" on a first email, never
   "Quick question", never the word "survey".
5. **First name greeting.** "Hello [first name]," and nothing else.
6. **Under about 200 words, five short paragraphs, in this order:** who you
   are, how far away, and why them; the duty (RSHE statutory since 1
   September, 57 requirements, all taught, and for a DSL the KCSIE line);
   nobody has to plan it; the offer with its conditions (twelve weeks, a
   couple of lesson slots and fifteen minutes at the end, nothing charged,
   nothing renews); one ask.
7. **One link, and Justin pastes it.** Every first email links to the proof
   (the mapping, the safeguarding crosswalk or the free lesson), never to a
   form: the proof is what earns the yes. But the Gmail connector that writes
   drafts rewrites every web address it saves into a google.com redirect, even
   a bare domain (tested 8 October), and those look like phishing to school
   filters. So a draft never contains a web address. Instead every email
   carries the same sentence, "I am happy to send you the link.", and before
   pressing send Justin swaps it for "Here it is:" with the link pasted on its
   own line underneath (the table below says which link). Typed in Gmail, the
   link stays clean. If he forgets, the sentence still reads properly.

   | Email | Paste this link |
   |---|---|
   | A, primary | https://schools.guidedchildhood.com/hub/rshe-mapping |
   | B, secondary | https://schools.guidedchildhood.com/curriculum |
   | C, DSL | https://schools.guidedchildhood.com/hub/dsl |
   | D, the trust | https://schools.guidedchildhood.com/hub/rshe-mapping |
   | E, first follow up | https://schools.guidedchildhood.com/pilot |
   | F, last note | https://schools.guidedchildhood.com/curriculum |

8. **One ask, and it is interest.** "Would a free term be useful for [school]?
   A yes is enough and I will send the code. If someone else leads on this,
   tell me who and I will write to them instead." The "five minutes on where
   it falls short" ask lives in the last follow up only. A reply is the yes,
   because it is less work than a form and it starts a conversation. The
   request form at /pilot comes after the yes (reply G), and is the link in
   the first follow up (E), once the school has had the proof.
9. **No price in a first email.** If asked: any primary £195 a year at the
   founding rate, the first 50 schools, held while they stay
   (schools.guidedchildhood.com/pricing).
10. **The opt out and the footer on every first email,** exactly as in the
    templates below. Honour a no the same day: mark NO in the sheet and keep
    the row so the school is never emailed again. Never delete the row.
11. **Two follow ups, reworded, about a week apart, then stop.** School days
    only. None in half term or the last week of term.
12. **No claims about other schemes.** If a school says it uses Project Evolve
    or another scheme, the reply is that this sits beside it (the teacher's
    words on every slide, parent notes home, the mapping), never that the
    other one is worse. Expect Common Sense most often: since 9 October 2026
    its free lessons sit inside Canva Education, and its UK lessons were
    already free. When a school names it, the reply is this, and only this:

    ```
    Common Sense is good, and it is free, so you do not need to drop it. What this adds is the UK statutory layer: the 57 digital and online requirements in the RSHE guidance, each mapped to the lesson that teaches it, a safeguarding crosswalk for your DSL, and lessons written for UK law, with the teacher's words on every slide so nobody has to plan or map anything. The free term would show you whether that layer is worth having alongside what you already use.
    ```

    For Project Evolve or any other scheme, the same reply with its name in
    place of Common Sense.
13. **Peer proof only when it is real.** Once a pilot school says yes and agrees
    to be named, the first line may say "[School] in [village] is running it
    this term". Never before, never without their permission.
14. **Nothing about outcomes for children.** The scheme teaches; it does not
    promise a result.
15. **Measure replies, never opens or clicks** (school link scanners and Apple
    Mail fire both). Log every send and reply in the sheet. Do not change the
    email after a quiet week: forty sends cannot tell two versions apart.
    Change one thing per ten schools, and only when the same question or
    objection comes back twice.

---

## 3. The emails

Replace the square brackets. Everything else is final. Plain text only.

The footer, at the end of every first email after the signature:

```
Guided Digital Childhood Ltd, company number 17299814, Apple Acre, Star, Winscombe BS25 1QF. I took your name and the school address from the school website and use them only to write about this offer. If you reply no, I keep only a note not to write again. My privacy notice is on the Guided Childhood Schools website, and I will send it on request.
```

The signature, always:

```
Best wishes,
Justin Phillips
Guided Childhood Schools
```

### Email A, to a primary head or PSHE lead

**Subject:** A free term of online safety lessons for [school name]

```
Hello [first name],

I am a parent in Winscombe, about [distance] miles from you, and I have built a digital literacy and online safety scheme for UK schools. I am looking for five schools to run it free for a term, and I would like [school name] to be one of them.

Since 1 September the revised RSHE guidance has been statutory, and it has 57 digital and online requirements. The scheme teaches all 57, and a page on our schools website shows which lesson covers each, ready for an inspection file, with no sign up. I am happy to send you the link.

Nobody has to plan it. Every lesson opens on the board with the teacher's words on each slide, and the printables, parent notes home, policy text and staff briefings are already written.

The free term: two lessons matched to your key stages plus the whole Hub, for twelve weeks from the day you start. It needs a couple of lesson slots and fifteen minutes at the end to tell me what worked. Nothing to install, nothing charged, nothing renews.

Would a free term be useful for [school name]? A yes is enough and I will send the code. If someone else leads PSHE, tell me who and I will write to them instead.

If this is not for your school, reply with no and I will not write again.
```

### Email B, to a secondary PSHE, RSHE or computing lead

**Subject:** A free term of PSHE online safety lessons for [school name]

```
Hello [first name],

I am a parent in Winscombe, about [distance] miles from you, and I have built a digital literacy and online safety scheme for UK schools, Reception to Year 13. I am looking for five schools to run it free for a term, and I would like [school name] to be one of them.

Since 1 September the revised RSHE guidance has been statutory. It has 57 digital and online requirements, and the scheme teaches all 57, with a mapping that shows which lesson covers each.

Nobody has to plan it. Every lesson opens on the board with the teacher's words on each slide, and the printables, parent notes home and staff briefings are already written. One whole lesson, on misinformation and deepfakes, is open on our schools website with no sign up, so you can judge the standard for yourself. I am happy to send you the link.

The free term: two lessons matched to your key stages plus the whole Hub, for twelve weeks from the day you start. It needs a couple of lesson slots and fifteen minutes at the end to tell me what worked. Nothing to install, nothing charged, nothing renews.

Would a free term be useful for [school name]? A yes is enough and I will send the code. If a yes needs someone else, tell me who and I will write to them instead.

If this is not for your school, reply with no and I will not write again.
```

### Email C, to a Designated Safeguarding Lead

**Subject:** A free term of online safety lessons for [school name]

Write "I am writing to you because so much of it is safeguarding" when the
sheet does not confirm the person is the DSL (Churchill names two people), and
"I am writing to you as DSL" only when it does.

```
Hello [first name],

I am a parent in Winscombe, about [distance] miles from you, and I have built a digital literacy and online safety scheme for UK schools. I am writing to you as DSL because so much of it is safeguarding: seventeen of its thirty four modules are flagged, and the crosswalk gives the statutory ground and the teacher's note for each. It is open to read with no sign up on our schools website. I am happy to send you the link.

Since 1 September the revised RSHE guidance has been statutory, and this September's Keeping Children Safe in Education names generative AI and AI generated images among its online risks. The guidance has 57 digital and online requirements, and the scheme teaches all 57.

Nobody has to plan it. Every lesson opens on the board with the teacher's words on each slide, and the printables, parent notes home, policy text and staff briefings are already written.

The free term is for five schools: two lessons matched to your key stages plus the whole Hub, for twelve weeks from the day you start. It needs a couple of lesson slots and fifteen minutes at the end to tell me what worked. Nothing to install, nothing charged, nothing renews.

Would a free term be useful for [school name]? A yes is enough and I will send the code. If someone else leads on this, tell me who and I will write to them instead.

If this is not for your school, reply with no and I will not write again.
```

### Email D, to the Wessex Learning Trust (CEO or director of education)

**Subject:** A free term of digital literacy for one Wessex school of your choosing

```
Hello [first name],

I am a parent in Winscombe, so your schools are the ones my own children walk into, and I have built a digital literacy and online safety scheme for UK schools, Reception to Year 13.

I am running a free one term pilot with five schools before it goes wider, and I would like one of the five to be a Wessex Learning Trust school of your choosing, with the trust able to see everything the school sees.

Since 1 September the revised RSHE guidance has been statutory. It has 57 digital and online requirements, and the scheme teaches all 57. Nobody has to plan it: every lesson opens on the board with the teacher's words on each slide, and the printables, parent notes home, policy text and staff briefings are already written.

Your phone policy says the schools share the job of educating young people about safe use of smart technology, and your safeguarding policy names deepfakes and AI generated images. The phone is out of the classroom now; this is the lessons half of that sentence. The mapping on our schools website shows which lesson covers which line, open with no sign up. I am happy to send you the link.

The pilot is a code that opens two lessons matched to the school's phase plus the whole Hub, for twelve weeks from the day the school starts. Nothing to install, nothing charged, nothing renews, and no school is asked to decide anything until the term ends.

I will write to your heads directly in a few days with the same offer, so that nothing waits on a central decision; this note is so you hear it from me first. If the trust would rather I did not, tell me and I will not.
```

The trust footer says "the trust address from the trust website".

### The Wessex line, added to emails A, B, C and D for any Wessex Learning Trust school

The trust published a phone free school day policy in July 2026. Its own
introduction says schools and parents share responsibility to educate young
people about safe use of smart technology and social media, and its September
2026 safeguarding policy commits every school to teaching about AI generated
content, deepfakes and misinformation. That is the lessons half of a sentence
the trust has already written. Add this paragraph after the "Nobody has to plan it" paragraph:

```
Your trust's phone policy says schools share the job of teaching safe use of smart technology; this is the lessons half of that.
```

Three things worth knowing before you send. The trust's CEO is Jayne Keller
(the governance page still shows Gavin Ball, so never quote him by name).
Nobody at trust or school level publishes a personal email, so every Wessex
email goes to the office address "for the attention of" the named person. And
five of the 23 schools share a head with another, so one email covers two
schools; the sheet marks which.

The trust runs a three tier system: first schools (2 to 9), middle schools
(9 to 13) and the Kings of Wessex (13 to 18). First schools get email A as
primary. The two middle schools span Key Stages 2 and 3, so their pilot code
is the all through set (primary plus secondary lessons); say so if asked.

### Email E, the first follow up, about a week later (any phase)

Sent as a reply in the same thread, reworded rather than repeated.

**Subject:** Re: [original subject]

```
Hello [first name],

A shorter version, in case the first note sank. Five schools get a free term of online safety lessons: two lessons for your key stages plus the Hub, twelve weeks, nothing charged. [Number] of the five places are still open.

Would it be useful for [school name]? A reply is enough, or there is a two minute request form on our schools website that holds a place and tells me where to send the code. I am happy to send you the link.

If a yes needs someone else, tell me who and I will write to them instead. Reply no and I will stop.

Best wishes,
Justin
```

### Email F, the last note, a week after E (any phase)

**Subject:** Re: [original subject]

```
Hello [first name],

Last note from me this term. If the pilot is not right for [school name] now, I would still value five minutes of your view on the free lesson on our schools website: what would stop you teaching it on a Tuesday? I am happy to send you the link.

Either way, thank you for reading, and I will not write again this term.

Best wishes,
Justin
```

### Reply G, when a school says yes

Justin types this one in Gmail himself, so the link goes in as it is. Reply in
the same thread the same day. The form records the school, emails Justin the
lead and sends the school its own confirmation; the code follows within two
working days, usually the same day.

**Subject:** Re: [original subject]

```
Hello [first name],

Thank you, that is brilliant. Your place is held. The quickest way to set it up is the short form on our pilot page. It takes two minutes and tells me where to send the code:
https://schools.guidedchildhood.com/pilot

If a form is a nuisance, reply with the email the code should go to and I will set it up by hand.

Best wishes,
Justin
```

Mark the row YES in the sheet. When the fifth place is taken, stop the first
emails (section 4).

---

## 4. The sending order

| Day | Who | Which email |
|---|---|---|
| Day 1 (the day the trust email goes) | Wessex Learning Trust central office | D |
| Day 1 | The four nearest secondaries with a named lead | B, or C if only the DSL is named |
| Day 2 | Four more secondaries | B or C |
| Day 3 | The four Wessex Learning Trust primaries nearest you | A |
| Day 4 | Four more Wessex primaries, or the nearest non trust primaries | A |
| A week after each first email | The first follow up | E |
| A week after E | The last note | F |
| Every sending day | Four new first emails, follow ups on top | A, B, C |

Stop the first emails the day the fifth place is taken. Keep the follow ups.
A school that never replied goes on the November self check list. A school
that said no is never emailed again (rule 10).

---

## 5. What I need from you

1. Confirmed 6 October: home is Star by Winscombe and the pilot has five
   places. Email E carries "five" until one is taken.
2. Twenty minutes on Wednesday morning to send the first five by hand. I will
   have the sheet sorted so the top five rows are the ones to send.

---

## 6. The list, on file

The two lists are no longer in this repo (26 December 2026). They hold named
school staff, and the repo is public. They are in Justin's Google Drive, in
the private folder "Guided Childhood private contact lists (moved out of
GitHub 26 Dec 2026)", under the same file names:

- `schools-send-list.csv` is the sheet as uploaded to the Control Room on
  6 October 2026: 109 rows, the Wessex Learning Trust first, then 36
  secondaries, all through and studio schools by distance, then the nearest 40
  primaries and the special and alternative provision schools. Every row has a
  verified source (the school's own site or its gov.uk register entry) and
  only addresses those publish.
- `schools-reserve-primaries.csv` holds the other 157 primaries within 15
  miles from the register, websites not yet opened, for when the places are
  still open after the first list.

A list of people does not go back into the repo. Keep it in Drive and point to
it from here.

Distances are straight line from Star by Winscombe, marked EST. Named people are
reproduced as the schools publish them. Nothing was sent.

---

## 7. The drafting routine (added 6 October, afternoon)

Justin connected the hello@guidedchildhood.com mailbox. The five day 1 emails
(the trust, Churchill Academy, Winscombe Primary, the Kings of Wessex and
Fairlands) were written into its Drafts by hand on 6 October. From Wednesday
the local scheduled task `school-email-drafts` runs Monday to Thursday at
07:00, reads the Control Room sheet, and writes that day's four emails into
Drafts, addressed and filled in, with duplicate checks against Drafts and
Sent. It never sends. Justin reads each draft, presses send, and types SENT
and the date in the sheet. Follow ups E and F are drafted the same way, a week
apart.

**8 October update.** Nothing had been sent by 8 October. The five day 1 drafts
were rewritten in place to the amended rules and templates above (they carried
Gmail redirect links, "eighteen" for seventeen, "for the first time", and three
asks where one wins), then again with no links once it was clear the
connector wraps every address (rule 7). The routine reads sections 2 and 3 of this file from
origin/main before every run, so the templates here are the only copy; change
them here, not in the routine.
