# 04. Writing and authenticity

16 December 2026. Independent read for the LinkedIn recovery investigation
(`plans/2026-12-16-linkedin-recovery-plan.md`). Read only work: the repo, the
web, and one Drive search. No other analyst's file was used.

The question: does the writing now read as machine made or formulaic, and what
writing process would produce posts that sound like Justin?

## The answer in short

1. **Yes, the suspicion holds, with one correction.** The engine has not kept
   the old machine tells. It has removed them and settled on a new shape of its
   own, and that shape is now in most posts: a figure from a named body, a
   sourcing line, a block on what the figure cannot show, a turn back with
   "still" or "but", our product, a disclaimer about our product, a question.
   Every rule that built it was added for a good reason. Together they leave
   one post that passes, and the engine writes it again and again.
2. **Passing the guard has become the test.** The repo records it in its own
   words: a Mumsnet post that "passed the guard and the meter" and was called
   "ridiculously Chat GPTd"; December posts signed off with "rhythm meter
   adjusted (sentence spread now near his)"; a read aloud marked PASS by the
   model that wrote the post. The meter's "his" is not his writing at all.
3. **The fix is a change of author, not a better filter.** He supplies the
   words (a voice note or a typed rant), the engine supplies the facts and the
   checks, and a number (`npm run own-words`) says how much of the post is
   still his. The engine stops drafting in his name on LinkedIn, as it already
   has for Mumsnet.
4. **A caution I owe the other analysts.** The writing cannot be the whole
   story of the fall in reach. Posts from August that are full of the tells
   readers complain about reached 3,871 to 15,186, and the least edited post
   in the repo (GDC 046) is logged at 81 impressions. What the August posts
   had, and the December posts lack, is a position. Section 1.8 sets this out.

## 0. What the repo can and cannot show about "his real writing"

This matters before any comparison, because it changes what "sounds like him"
can be measured against.

- **The repo holds no LinkedIn post known to be written by him alone.** The
  Voice Bible says so itself: "ChatGPT conversations, voice transcripts, notes
  or posts he wrote alone | **not in the repo yet**"
  (`content/brand-story/voice-bible.md`, section 1). The plan of 26 November
  asked him for "three or four things he wrote alone" and that is still open
  (`plans/2026-11-26-authentic-writing-standard-plan.md`, Needs Justin 3).
- **`content/voice-samples/` contains one file**, `viral-posts.md`, and its
  header reads "Every future LinkedIn post is modelled on this anatomy." Its
  main post, the Wrong Villain, is labelled by the Voice Bible "MIXED:
  authorship not recorded".
- **The rhythm meter's baseline is not his prose.** `scripts/rhythm.mjs` calls
  its baseline "Justin's own prose" and builds it from `founder-context.md` and
  `founding-story.md`. The first is a third person biography ("Justin Phillips
  was born and grew up in Bristol"). The second is the family account's canon
  in Natalia's voice, written 30 July 2026. The Voice Bible admits "Neither is
  fully AUTHENTIC". So every "his 12.8, 79" printed in a review is a comparison
  with a document about him.
- **What is certainly his:** the messages he types to his assistant, quoted
  with dates across `plans/decisions.md`, the archives and the Voice Bible. I
  pulled about 90 of them. Most are clipped in the log, so I describe them
  rather than measure them.

So I compare four things, and label each:

| Label | What it is | Posts used |
|---|---|---|
| RAW | His typed messages, unedited | about 90 quoted lines |
| HIS DRAFT | Posts the repo records as written by him, then edited | GDC 046 (`content/packs/2026-10-23-readiness-test/linkedin.md`, "three typos, one doubled space, and the closing line"), GDC 053 (`content/packs/2026-11-05-judging-the-evidence/linkedin.md`, "Justin wrote this one himself", scrutiny pass applied) |
| PUBLISHED EARLIER | Posts under his name that reached thousands | Wrong Villain (75,842, June, before the engine, authorship not recorded); the 2012 folk devil post and the Senate post (opening passages only, `content/voice-samples/viral-posts.md`); three engine posts of August (`content/packs/2026-08-13-louder-than-the-evidence/final-posts.md`: 0.4 percent, 5,258; Australia, 15,186; the new study, 3,871) |
| ENGINE NOW | Written by Claude or ChatGPT, 10 November to 15 December | 36 posts, listed in section 6, plus the fake on purpose post |

That is eight reference posts and 37 engine posts. Counts below are mine, by
script and then by eye. They are small samples and the patterns are regular
expressions, so read them as proportions, not precise rates.

## 1. The comparison

### 1.1 How he types

> "Of course we don't want loads of data centers but if it cures diseases etc
> we would jump at it, hard one to answer not sure we have much choice in it so
> we need to prepare"

One breath, 37 words. It holds a concession, a counter, a doubt and a decision,
in that order, joined by commas and "but" and "so". Other lines show the same
habits:

- He starts on the thing. "two versions, over complicated, needs to all be one
  that matches app appearance". "still too complicated and not easy to
  reorder... just type, add, delete, order, with status".
- His questions are real and short. "Why are we asking what child says? This
  could be seen as not trusting them." "Not sure mumsnet is giving us a good
  plan? Why change it?"
- His doubt is spoken doubt: "not sure", "hard one to answer", "now and again",
  "super easy", "loads of".
- He ends on what to do. "so we need to prepare".
- There are no staged reveals, no sentence that points at the next sentence,
  no tidy pairs, no closing aphorism.

One trace of this voice reached a post and was removed. GDC 046 arrived ending
"Super interested to find our If you had to judge...", and the note says it
"is now the question on its own. `viral-post` is explicit that the close is
one question with nothing after it"
(`content/packs/2026-10-23-readiness-test/linkedin.md`). The only words in that
post that sound like his typing were cut to satisfy a rule.

A fair limit: a message to an assistant is not a public post, and nobody
writes both the same way. But the gap here is wide. Nothing in the engine's
output has his run on, concede and decide in one breath construction.

### 1.2 The numbers

| | RAW | HIS DRAFT (046, 053) | Wrong Villain | August engine (3) | ENGINE NOW (36) | Fake on purpose |
|---|---|---|---|---|---|---|
| Words | n/a | 384, 412 | 326 | 331 to 438 | median 250, range 184 to 446 | 197 |
| Mean sentence length | long, comma joined | 12.8, 10.3 | 10.2 | 12.7 to 15.6 | median 14.3 | 7.9 |
| Sentences of 4 words or fewer | few | 13%, 20% | 19% | 3% to 8% | median 9.5% | 16% |
| Lines of 10 words or fewer | n/a | 8%, 24% | 31% | 0% to 10% | median 11.5% | 53% |
| Words spent on limits and hedges (rough) | n/a | 7%, 3% | about 1% | 0% to 6% | median 18%; 20% or more in 16 of 36; 30% or more in 7 | 0% |
| Ends on a question | n/a | 2 of 2 | no | 0 of 3 | 29 of 36 | yes |
| Our product in the body | n/a | 1 of 2 | no | 1 of 3 | 24 of 36 | yes, it is the subject |

Two things stand out.

**The fragments went down, not up.** The staccato line that most people call
the AI tell ("Four research groups. UC Irvine. Cambridge MRC. Oxford.") is
more common in the Wrong Villain and in his own drafts than in the engine's
recent posts. The guard and the 26 November standard did suppress it.

**The hedging went up, a lot.** In the recent research posts a fifth to two
fifths of the words say what the finding cannot show. In the posts that
reached thousands it was under 7 percent.

### 1.3 The skeleton

Here are three posts written on the same day, 14 December
(`content/packs/2026-12-14-linkedin-week/`):

| Move | 104 | 105 | 106 |
|---|---|---|---|
| Figure, sentence one | "Eight in ten UK children aged 8 to 17 have used an AI chatbot" | "more parents did not know their child was using social media than before they began" | "the youngest participant in any of them was 16" |
| Source line, paragraph two | "That's Ofcom, in a survey of about 2,000" | "eSafety, the regulator, is following 1,427 children" | "That's Lind, Schueller and Odgers, in Frontiers" |
| Concession | "Maybe they do." | "To be fair to the rules... They may be right." | "Some adult trials do find that... That part deserves to be taken seriously." |
| Limit | "Ofcom's figure is a feeling, though, and it can't tell us whether the feeling is right" | "no comparison group, so it proves nothing on its own" | "it's a result about grown ups" |
| Home image | "at the kitchen table" | "an account you don't mention at tea" | none |
| Product, then its disclaimer | "It's one of the scripts in what we've built" | (the talk at home) | "We build for the second... It's untested too. I'd rather say that than borrow a trial on students." |
| Question | "Do you know which chatbot your child last used" | "would they tell you?" | "What would you want a study of children to measure first?" |
| Sign off note | "Guard PASS... rhythm meter adjusted (sentence spread now near his)" | the same line | the same line |

Across the 36 engine posts, by my count:

| Move | Engine posts with it |
|---|---|
| Opens on a figure or a named body in sentence one | 31 of 36 |
| A "what this cannot show" block | 31 of 36 (26 of 26 research and news posts when read by eye) |
| Ends on a question | 29 of 36 |
| Our product in the body | 24 of 36 |
| An "X, not Y" verdict ("A case, not a rate." "That's a link, not proof the phone did it." "Those are reasons. They aren't results." "A date is useful. It still isn't a plan.") | 16 of 36 |
| A sentence that announces the next one ("The limits first." "Now the limits, because they matter more than the headline." "Here's the honest part." "Then comes the awkward part." "Two more things." "One detail parents can act on." "Here is what the number can't tell you.") | 13 of 36 |
| A disclaimer about our own product ("no promise about what happens next", "It's untested too", "I can't promise a lesson does what the ban didn't") | 10 of 36 |
| A "still" turn after the limits ("The gap still matters." "It does show a gap in the usual family conversation." "What I can tell you is") | 10 of 36 |
| Paragraph two opens "That's" or "That was" plus the source | 8 of 36, all written after 26 November |
| A pointing "matters" line ("That difference matters." "That distinction matters because") | 8 of 36 |

All four core moves (figure opening, limit block, product, question) are in 17
of 36 posts, and three or more are in 29 of 36.

### 1.4 Patterns in most engine posts and never in his typing

1. **Reveal, limit, product, question, in that order.** His typed thinking
   runs concession, counter, doubt, decision, inside one sentence.
2. **The limit as a set piece.** A paragraph that begins "That doesn't mean",
   "That isn't evidence that", "None of this means", "It's one snapshot".
   When he doubts, he says "not sure".
3. **Disclaiming our own product in the post.** "It is the reason the stage
   check we built asks three questions about one child... with no promise
   about what happens next" appears in five posts in a row (054 to 058,
   `content/research-register/packs/`).
4. **The question as the last line.** He asks questions when he wants to know
   something. The engine asks one because the post is ending.
5. **Sentences about the post instead of the subject.** "The why is the part
   worth reading." "I would still read it twice." "So here's the argument I'd
   like to have."
6. **Both sides, every time.** "Low certainty is not proof of harm. Nor is it
   proof of safety." "So whichever result you prefer". "I'm not going to argue
   for or against the ban." The August posts took a side: "Odgers puts it
   harder than I would dare", "I am not letting the platforms off".

A further point for Justin, not a count. Several recent posts still carry first
person reactions I cannot trace to anything he said: "That one stopped me"
(`content/packs/2026-12-15-ai-gaps/posts.md`), "I recognise that reasoning"
(057), "I would have told you I had a fair idea what my own children do online"
(056), "Setting up the controls on our own children's apps was harder than I
expected" (081, short versions). Check 6 of the standard bans invented
reflections. They may be true. Only he can say, and the same model that wrote
them is the one ticking check 6.

### 1.5 Are the five flagged lines a real pattern?

Two of the five are in the repo: "Same worry. Two very different answers."
(`content/packs/2026-11-23-linkedin-week/linkedin.md`, GDC 060) and "Good news.
Half of it." (`content/publication/metricool-handoff-GDC-061.json`). The other
three ("The interesting question is why." "But the evidence tells a more
interesting story." "The most important finding is that there isn't one yet.")
are not in any pack I could search, so they are probably from text written or
edited in Drive or Metricool. I could not find the Scottish review post at all:
the 23 November pack notes that "ChatGPT holds an unnumbered draft of it in
Metricool".

They are a real pattern and all five are one move: a short sentence whose only
job is to promise that something interesting is coming. The engine named this
itself on 26 November
(`content/packs/2026-11-26-backlog-authenticity-review/README.md`,
"Signposting and staccato") and rewrote those posts. The move then came back
in different words in posts written afterwards: "Here's the honest part" (074,
30 November), "Now the limits, because they matter more than the headline"
(076), "The last one is the one I'd watch" (101, 9 December).

### 1.6 What the 26 November standard changed, measured

Posts drafted before the standard (15) against posts drafted after (21):

| | Before | After |
|---|---|---|
| Repost ask | 7 of 15 | 3 of 21 |
| Our product in the body | 14 of 15 | 10 of 21 |
| Ends on a question | 12 of 15 (80%) | 17 of 21 (81%) |
| "X, not Y" verdict | 6 of 15 (40%) | 10 of 21 (48%) |
| Announcing sentence | 6 of 15 | 7 of 21 |
| Limit block | 15 of 15 | 16 of 21 |

The standard worked where it removed a requirement (the repost ask, the product
line). It did nothing where it only made a habit "optional" (the closing
question), and the banned contrast came back mirrored.

The cleanest single example is GDC 059. Version 1: "The headline version would
be that parents do not trust AI with children. The study does not say that."
Version 2, after the authenticity review: "That isn't evidence that parents
distrust AI with children in general."
(`content/publication/metricool-handoff-GDC-059.json` and
`content/packs/2026-11-26-backlog-authenticity-review/GDC-059-v2.md`). The
fingerprint was filed off. The move is the same move in the same place.

### 1.7 The best recent post against the weak ones

"We made a fake on purpose, so children could catch it."
(`content/packs/2026-12-01-digital-curriculum/pack.md`; 827 impressions and six
comments by the brief I was given.)

| | Fake on purpose | UK ban date (099), AI therapy (059), Ofsted (076) |
|---|---|---|
| Subject | A thing we made, described so you can see it: "The bottle label is nonsense letters. The name badge is squiggles. The bowl has a handle that goes nowhere." | A document somebody else published |
| First person | "We made" | "The government has set the date." "A survey in JAMA Pediatrics asked" "Ofsted's first year of report cards found" |
| Limits | None, because it claims nothing it has to take back | 059: five sentences of limits before any point. 076: "Now the limits, because they matter more than the headline", then four paragraphs of them |
| Position | Children are meeting fakes now, so we built the lesson now | 099: "I'm not going to argue for or against the ban." 076: "What I take from it is proportion, with a limit." |
| Product | It is the story | Added at the end, or absent |
| Mean sentence | 7.9 words | 12.9, 15.9, 16.4 |

It is not free of engine habits (a list of three questions, "That's the real
lesson.", a closing question). It still did four times the median. The
difference is the material, not the polish. It reports something we did and
shows it. The weak posts report what a body published and then spend their
length making that report safe.

### 1.8 What this evidence does not show

- **Machine tells alone did not stop reach in August.** "Now the honest pivot,
  because I will not do to you what the panic does." "Not a wall, a pathway."
  "You have not removed the risk. You have removed your view of it." Those are
  from engine posts that reached 5,258, 3,871 and 15,186.
- **His own register did not guarantee reach in November.** GDC 046, "left
  unedited on purpose, his own register", is logged at 81 impressions on
  9 November, the day after a post that reached 4,545
  (`content/analytics/linkedin-post-register.json`). GDC 053, his draft, did
  910. One post each, daily posting around them, so not proof either way.
- **Even the earliest openings on the account are polished.** "Everyone thinks
  it's the smartphone. It isn't." (seven months old in October). "The world
  isn't aligned on kids, AI, and social media. Not even close." (seven months).
  The repo does not record how those were written.

So my claim is narrower than "it sounds like AI, therefore reach fell". It is
this: the recent posts are one shape, that shape has no position in it, and a
reader who has seen two has seen them all. Whether that explains the numbers is
for the experiment, and for the critic to weigh against the other six files.

## 2. What readers outside say gives writing away

Read on 16 December 2026 through an automated fetch that summarises pages, so
any quotation below should be checked on the live page before it is reused in
public. Reddit refused the reader again (as it did on 26 November), and
Bloomberg and Fast Company returned 403.

**Wikipedia, Signs of AI writing** (WikiProject AI Cleanup). The structural
signs it names, beyond vocabulary:

- Regression to the mean: a specific fact replaced by a generic statement.
- Negative parallelism in three forms: "Not just X, but also Y", "Not X, but
  Y", and the reversed "Y rather than X", which the page calls "particularly
  common in recent LLM output".
- The rule of three, which it says is used to make "superficial analyses" look
  complete.
- Paragraphs that end by "summarizing and restating" their own idea.
- **Hedging disclaimers.** The page says that from mid 2026 a new form became
  common: text that warns something "should be treated as" one thing "rather
  than" another, or that information "does not establish" a conclusion, and
  that this was "extremely uncommon" before mid 2026.
- Its cautions: the list is "descriptive, not prescriptive"; "Please do not
  merely treat these signs as the problems to be fixed; that could just make
  detection harder"; humans tell machine text from human text at about chance;
  "Detecting LLM texts on the basis of style alone is not as easy as it
  seems".

The hedging disclaimer is the one to notice. It is the engine's limit block,
almost word for word: "treat them as what Meta discussed rather than what Meta
did" (053 first comment), "A starting point rather than a measurement" (046),
"That's a link, not proof", "does not prove that changing one will reduce
screen time" (107). Our most careful habit is the newest listed sign.

**Mumsnet.** "AI speak driving me mad!" (Am I Being Unreasonable, 27 May 2026):
the opening post names "let that sink in", "here's the thing" and "and that
matters"; another poster names "This is not (insert subject); it's this"; a
third says of the tone and sentence structure that they "just stop reading at
that point"; the output is called "homogenous drivel". "To think it's very
easy to spot AI writing" (6 October 2025): "sentences tend to flow too
smoothly, transitions feel rehearsed", "it's pretty formulaic once you've been
shown", and strong pushback that people get it wrong, with second language
and autistic writers falsely accused. The repo's own thread
(`plans/2026-11-24-mumsnet-replies-weighed.md`) said the same three things in
its own words: it reads as ChatGPT, tell us "what that need was, how you
spotted it", and "you get to the point at the end".

"And that matters" is in our posts under the guard's nose: "That difference
matters." (089), "That distinction matters because" (107), "The gap still
matters." (062).

**Editorial pieces, 2025 and 2026.**

- Colin Gorrie, a linguist, "Why ChatGPT writes like that" (9 July 2025): the
  devices are classical (antithesis, the three part list). The tell is that
  they are used with robotic consistency, so the result is "monotonous". "What
  the LLM lacks is not technical ability, but taste."
- Sam Kriss, "Why Does A.I. Write Like... That?", New York Times Magazine
  (3 December 2025). I could only read write ups of it. They describe the same
  formal habits and the word "quiet" used ten times in 759 words.
- Tech.co (Nicole Mousicos, 16 July 2026): the familiar tics are "it's not X,
  it's Y", runs of dashes and three beat rhythms; cites Pangram Labs finding
  over 40 percent of long LinkedIn posts fully machine generated.
- Fortune (commentary by Jasper Pye, who runs an AI copy company, 6 October
  2026): signs are "rhetorical question openers", "short, declarative closing
  sentences", "endless lists of three". He reports a "seems like AI slop"
  button on LinkedIn from 30 July 2026 and that generic posts see about 40
  percent fewer views. I could not confirm either with LinkedIn, and he sells
  a product in this field.
- HackerNoon (Pratik Thakker, 11 November 2026): "the author must supply the
  point". "Use AI to sharpen the expression. Do not ask it to manufacture the
  reason someone should listen." He includes closing questions among the
  engagement habits readers discount.
- MagicPost (a LinkedIn tool vendor) puts the cost of the "not X, it's Y"
  formula at about minus 4.9 percent reach in 2026 and none a year earlier. A
  DEV Community analysis of 500 posts says the control posts by people with
  distinctive voices varied their structure from post to post and their
  paragraph length within a post. Both authors sell tools. Direction only.

**What readers name, in one list.** Outside vocabulary, they point to: the
same structure every time; every sentence working to land; contrast as a
reflex; sentences that announce importance ("and that matters"); a question at
the end that the writer does not need answered; nothing only this person could
have written; the point arriving at the end; polish too even for the place.
Nearly all of these are about sameness and the missing person. None is fixed
by removing a phrase.

## 3. The engine, judged

### 3.1 Why there is one shape

Each rule is sensible. The shape is what is left when all of them apply at
once.

| Move in the post | Rule that produces it | Where |
|---|---|---|
| Figure from a named body, sentence one | "opening": "the named study or body and its finding, in one complete sentence" | `config/content-engine.json` `linkedin`; Voice Bible 11 November row; `viral-post` Part 2 ("Never a question, never scene setting") |
| Reveal, then what it does and does not mean, then a question | "DISRUPT... REVEAL... REFRAME: what it does and does not mean, with the limit... INVITE: the question or the practical step", "the default creative framework for every research led social post" | `.claude/skills/evidence-reveal/SKILL.md` |
| The limit block | "The honest pivot, one line, mandatory... If the post does not have this line, it is not finished"; "If a piece has no concession, it is not his yet"; check 9 (sceptical parent, teacher and researcher); who disputes this number | `viral-post` Parts 1, 2 and 6; Voice Bible section 3; `founder-voice-review`; `content-engine` hard rules |
| Our product in the body | "a finding with no proof path never becomes content" | `CLAUDE.md` routing for `research-radar`; `drive-post-review.md` section 4 |
| The disclaimer about our product | "Never claim outcomes for children"; evidence or silence | `content-engine` hard rules; `THE-STORY.md` section 3 |
| The closing question | "End on a real question that a stranger can answer from their own life. Every post."; "Does it end on a real question, with nothing after it?"; "If a post misses any of 1 to 4 or 7, it will underperform" | `linkedin-engagement.md` (line 25 and checklist item 3); `drive-post-review.md` section 5; `viral-post` Part 6. The config says "optional" since 26 November. These three files still say every post |
| Everything in 120 to 220 words | QA fails a post outside the band | `scripts/radar/qa.mjs` `LIMITS`; `chatgpt-engine-rules.md` section 1 |
| "X, not Y" in place of "not X, it is Y" | The guard fails "not just X", "not about X, about Y" and "not X, it is Y" | `scripts/check-ai-tells.mjs` `SHAPES` and `SITE_SHAPES` |

Put a named figure, its source, its limits, a product, a disclaimer and a
question into 200 words and there is no room left for an opinion. That is the
finding in one sentence.

### 3.2 Rules that improve the writing. Keep them.

- **Every figure verified at source**, who disputes this number, relative risk
  with its absolute numbers, the baseline year. These caught real errors and
  each was written after a named researcher caught one in public.
- **Privacy levels** (GREEN, AMBER, RED) and **never invent** an anecdote,
  reflection, quotation or experience.
- **AUTHENTIC, MIXED, GENERATED** labels on voice samples. The right idea,
  and so far it has no AUTHENTIC posts to point at.
- **"Justin writes, Claude checks"** with `npm run own-words` at 90 percent
  for other people's spaces. The best rule in the engine. It only applies to
  forums.
- **Check 1 of the ten**: "Write it in one sentence before reading the draft.
  If it is 'a study came out', there is no post yet." Correct, and not
  enforced: 089 opens "Child Development has published a meta analysis of 82
  studies" and 107 opens "Frontiers in Public Health has published a study of
  11,691 US children".
- **No dashes.** His rule from the start, and harmless.
- **No link in the body, no pointer to the comments, no keyword bait.**
  Platform hygiene. Not voice.
- **`scripts/radar/openings.mjs`**, as a detector of repeated phrases. It
  found the house tics on 26 November. It reads words, not shape, so it
  reported "none like the last posts, no house tics" on 074, which ends
  exactly as its neighbours do.
- **A hook stands alone**, and no "tomorrow" in a post written the day before.

### 3.3 Rules that produce sameness. Cut or change them.

1. **The required opening type** (`config` `linkedin.opening`; `viral-post`
   Part 2 and Part 6 item 1). Make the named finding one opening among
   several. It was drawn from six posts, which the 23 November pass itself
   called "a hypothesis and not a rule".
2. **The mandatory honest pivot** (`viral-post` Parts 1, 2, 6; `content-engine`
   structure item 4; Voice Bible section 3 item 3). Replace with: make the
   claim narrow enough to be true as stated, at most one limit in the post,
   the rest in the first comment and on the card.
3. **Disrupt, Reveal, Reframe, Invite as the default for the written post**
   (`evidence-reveal`). Keep it for the card and the film, where a fixed
   storyboard helps. A written post in his name does not get a storyboard.
4. **Every remaining "end on a question"** (`linkedin-engagement.md`,
   `drive-post-review.md` section 5, `viral-post` Part 6 item 7). Three files
   contradict the config, and the output follows the three files.
5. **The length band as a QA failure** (`scripts/radar/qa.mjs`). Keep a hard
   maximum. Drop the minimum. A post is as long as what he said. The older
   "fill the limit" lines in `content-engine` and `viral-post` contradict it
   and should go too.
6. **The rhythm meter as a target**, and the "Meter:" line in the VOICE REVIEW
   verdict. 074 was signed off at "mean 12.8 words, spread 80 percent (his
   12.8, 79)", matched to the decimal against a biography. Switch the
   comparison off until the baseline is rebuilt from his own transcripts.
7. **"Read aloud: PASS" written by the model.** The 23 November pack says it
   plainly: "The writer and the reviewer are the same, so whether it sounds
   like you is yours to judge." Replace with his recorded read (section 4).
8. **A product line in every research post.** Keep the proof path as an
   internal check that any product claim is true. Stop requiring the post body
   to turn to the product. The standard already halved it. One post in three
   is enough.
9. **The growing phrase list.** Freeze it. Keep the dash rule and the artefact
   checks (leftover placeholders, citation debris) and keep the guard for the
   site, the app and emails, where the engine is the author. Every phrase
   added so far has been replaced within a week by its nearest neighbour, and
   059 shows how.
10. **The council that drafts five posts in his name**
    (`content-engine` Phase 1), with a "Voice Keeper... trained on Justin's
    published posts". Those posts are MIXED or GENERATED by the Voice Bible's
    own labels. Machine output is being tuned to earlier machine output.
11. **`content/voice-samples/viral-posts.md` as the voice reference.** Rename
    it for what it is, a structure note on posts of mixed authorship. The
    folder should hold his raw words.

### 3.4 Has passing the guard become a substitute for sounding like a person?

Yes. The repo's own record:

- Voice Bible corrections log, 24 to 26 November: the Mumsnet post "passed the
  guard and the meter" and a reader found it "painful to read".
- `content/packs/2026-12-14-linkedin-week/`: all three posts carry the same
  sign off, "Guard PASS (`npm run ai-tells`), unicode dash regex 0, rhythm
  meter adjusted (sentence spread now near his)". The sentence lengths were
  adjusted until a number matched.
- `content/packs/2026-11-30-linkedin-week/linkedin.md`: "Ten checks: 1 to 10
  PASS... Read aloud: PASS" on a post containing "Here's the honest part."
- The 5 November scrutiny pass raised the contraction rate and added short
  paragraphs to nine posts (`content/gdc-post-register.md`) so that they would
  "read as him rather than as a machine". That is styling machine text to
  look written, which is the thing the ai-tells file says it is not doing.

He asked for a post that would "look human but also be bullet proof,
especially for the doubters" (his note on GDC 053, spelling tidied). The
engine can measure bullet proof, so it optimised that. "Human" it could only
approximate with meters, and the meters were pointed at the wrong text.

## 4. The process

The principle: on his own profile the engine is the research desk, the fact
checker and the sub editor. It is not the writer. The rule that already holds
for Mumsnet moves to LinkedIn.

### 4.1 The steps

1. **The engine sends a fact sheet, never a draft.** For a research led post:
   the finding in one flat line, the cleared figures in their exact wording,
   who was studied, the two limits that matter most, who disputes it, and the
   proof path if there is one. No hook, no adjectives, no suggested sentences.
   For other posts the sheet is one line: what we shipped, or the comment he
   is answering.
2. **He answers three questions out loud**, as a voice note on his phone or a
   typed rant, about two minutes: What did you think when you read this? What
   would you say to a parent or a teacher about it? What are you not sure of?
   The questions are prompts only. He is never offered sentences to choose
   from, because choosing between the engine's sentences is the engine
   writing.
3. **The raw words are saved first**, verbatim, as `raw.md` in the pack and in
   `content/voice-samples/`, labelled AUTHENTIC with the date. This also fills
   the gap in section 0: after a month the repo holds his voice for the first
   time, and the meter can be rebuilt on it.
4. **A light edit, with a fixed list of what is allowed.** Allowed: cut;
   fix spelling and slips; add punctuation; replace an approximate figure with
   the cleared one and name its source where he referred to it; remove
   anything AMBER or RED; move one block if he doubled back. Not allowed: a
   new sentence, a new opening or ending, a new comparison, a feeling, a
   question he did not ask, a product line he did not say. Every added word is
   shown to him in brackets in the review copy.

   The level of edit, shown on his own message with nothing added: "Of course
   we don't want loads of data centres, but if it cures diseases we would
   jump at it. Hard one to answer, not sure we have much choice in it, so we
   need to prepare." Punctuation and one spelling. That is the ceiling for a
   sentence that needs no fact.
5. **Three measured gates.**
   - `npm run own-words -- raw.md final.md` at 85 percent or more for his
     profile (90 stays for forums). The script already counts the share of the
     final's words that appear in order in his draft, so cutting costs nothing
     and rewriting costs a lot. One small change is worth making: let it
     ignore the cleared figures and source names, so a research post is not
     penalised for accuracy.
   - The first sentence and the last sentence are his, word for word after
     spelling. The formula lives at the two ends of a post, so they are his.
   - Engine written sentences: none.
6. **Facts and privacy, unchanged.** The citation verifier, the who disputes
   check, the absolute numbers, GREEN, AMBER and RED all still run. When he
   has a fact wrong, the engine does not rewrite the sentence. It tells him
   what the source says and he says it again.
7. **He reads it aloud, once, and that is the approval** (section 4.4).
8. **No raw words, no post.** An empty slot on his profile is reported, not
   filled. ChatGPT's standing rules already say this for scheduling ("an empty
   day is reported, not filled"); it now applies to writing.

### 4.2 What changes for research led posts

- The engine does more on the facts and nothing on the prose.
- **A study is not a post until he has a view on it.** That is check 1 of the
  ten, finally enforced, by a person. Findings he has nothing to say about go
  to the newsletter or to a card on the Guided Childhood page, where the
  engine is openly the author.
- **Narrow the claim, do not hedge it.** One limit in the post at most, in his
  words if he gave one. The rest of the limits go where a hostile expert will
  look: the first comment, as a plain source list with the exact wording of
  each figure, and the LIMITATION line on the card. The post stays defensible
  and stops spending a third of itself on defence.
- The card, the carousel and the film can keep Disrupt, Reveal, Reframe,
  Invite. They are designed objects, not his voice.
- ChatGPT's research packs for his profile become fact sheets. It still
  schedules approved words exactly as written.

### 4.3 Varying shape on purpose

A rotation of templates would only be a slower formula. Instead the shape
comes from the kind of material, and a ledger stops repeats.

- **Six kinds of material**, mixed across a month: something we made or
  shipped, shown (the fake on purpose post); a finding he has a view on; a
  reply to a real comment from a parent or teacher; something from home
  (GREEN only, in his telling); a disagreement with a named position; a thing
  he does not know.
- **A shape ledger**, one row per post, added to the fields already in
  `content/analytics/linkedin-post-tags.json`: kind of opening, whether a
  limit is in the body, whether the product is named, kind of ending
  (statement, instruction, ask, question, nothing), word count.
- **Rules on repetition, not on form.** No two posts running with the same
  kind of opening. No kind of ending in more than one post in three (questions
  are at four in five today). The product in at most one post in three. No
  length band: 60 words is a post if that is what he said.
- `scripts/radar/openings.mjs` reads the ledger as well as the words, so it
  can see a repeated shape and not only a repeated phrase.

### 4.4 The human read aloud test

- He reads the final post out loud, once, into his phone, at normal speed.
- Wherever he stumbles, swaps a word as he speaks, or would not say it to a
  head teacher on the phone, the spoken version replaces the written one.
- Three or more changes and it goes back to the raw words, not forward to
  another edit.
- Now and again a second ear: Natalia or a friend hears it once and answers
  one question, "which line is not him?"
- The recording is kept. It is the approval, it is another AUTHENTIC sample,
  and it is footage if he wants it.
- "Read aloud: PASS" from a model is removed from the verdict block.

### 4.5 What it costs him

About ten minutes a post: two to talk, two to read aloud, the rest to look.
At two or three posts a week that is half an hour.

One thing has to be said plainly. On 14 December he asked to be taken "out of
the chain" (`content/analytics/chatgpt-engine-rules.md`, section 5). This puts
him back in at one point: the words. He stays out of scheduling, booking,
checking and filing. He cannot be out of the voice and also be the voice.
That is the trade, and it is his to make.

## 5. How to tell after 30 days whether it worked

Fixed in advance, so the answer cannot be argued into shape afterwards.

**The design.** Posts already approved and queued (engine written) alternate
with own words posts on the every other day rhythm, same 12:30 slot, same
format where possible. That gives about seven of each. It is too few for
statistics. It is a direction read.

**Did we actually do it (process).**

- Every own words post has a `raw.md`. Own words share per post, median 85
  percent or more. First and last sentence his in every post. No engine
  written sentences.
- The ledger shows no ending kind above one in three and no two matching
  openings in a row.
- By day 30 `content/voice-samples/` holds eight or more AUTHENTIC
  transcripts, and the rhythm baseline is rebuilt from them.

**Did readers notice (outcome), per post at a fixed 72 hours.**

- Impressions, against the current median of 205 and against the engine posts
  in the same month.
- Comments of substance (15 words or more, not from us), and how many answer
  a specific line of the post.
- Saves and sends per thousand impressions, and profile visits.
- Any remark that a post sounds machine written. The target is none.

**The blind ear test, at day 30.** Ten posts, five of each kind, dates and
numbers stripped, given to three people who know him. One question: which of
these did Justin say? If they cannot pick his at better than a coin toss, the
edit is still too heavy.

**The decision rule.**

- Own words posts at or above the engine posts on both impressions and
  comments of substance: adopt for good, and retire the drafting rules in 3.3.
- Comments up, reach level: the writing was not the cause of the fall in
  reach. Keep the process anyway for trust (Mumsnet is the reason), and look
  to the other analysts' causes for reach.
- Both lower: stop, and treat that as evidence against this file.

## 6. What I could not do, and what I used

- I could not read the as posted text of every December post. The Scottish
  review post is not in the repo, and three of the five flagged lines are not
  in any pack. A Metricool or LinkedIn export of the last 25 posts as
  published would let these counts be redone on what readers actually saw.
- Reddit refuses automated reading. Bloomberg ("On LinkedIn, Everyone's an AI
  Detective Now", 30 January 2026) and Fast Company returned 403.
- The hedge share in 1.2 comes from a pattern match, checked by eye on about
  a dozen posts. Treat it as rough.
- The engine corpus (36): GDC 054 to 059, 061 to 063, 089 and 107
  (`content/research-register/packs/`); 060 and 067
  (`content/packs/2026-11-23-linkedin-week/`); 074 and 075
  (`content/packs/2026-11-30-linkedin-week/`); 076 to 080
  (`content/packs/2026-11-30-schools-ofsted-series/linkedin-posts.md`); the
  short versions of 061, 062, 063, 067 and 081 to 086
  (`content/packs/2026-11-30-catch-up/chatgpt-handoff-short-versions-2026-12-03.txt`);
  099 to 101 (`content/packs/2026-12-09-news-catch-up/`); 104 to 106
  (`content/packs/2026-12-14-linkedin-week/`). Four posts appear in both a
  long and a short version. Also read, not counted: `2026-12-15-ai-gaps`,
  `2026-12-14-phone-is-not-the-worry`.

## Sources outside the repo

- Wikipedia, Signs of AI writing: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
- Mumsnet, AI speak driving me mad (27 May 2026): https://www.mumsnet.com/talk/am_i_being_unreasonable/5534931-ai-speak-driving-me-mad
- Mumsnet, To think it's very easy to spot AI writing (6 October 2025): https://www.mumsnet.com/talk/am_i_being_unreasonable/5422991-to-think-its-very-easy-to-spot-ai-writing
- Colin Gorrie, Why ChatGPT writes like that (9 July 2025): https://www.deadlanguagesociety.com/p/rhetorical-analysis-ai
- Longreads on Sam Kriss, Why Does A.I. Write Like... That? (New York Times Magazine, 3 December 2025): https://longreads.com/2025/12/04/why-does-a-i-write-like-that
- Tech.co, Should You Use AI To Write LinkedIn Posts? (16 July 2026): https://tech.co/news/linkedin-posts-ai-generated
- Fortune, commentary by Jasper Pye (6 October 2026): https://fortune.com/2026/10/06/ai-slop-marketing-ghostwriter-copy/
- HackerNoon, Your AI written LinkedIn posts need a point, not polish (11 November 2026): https://hackernoon.com/your-ai-written-linkedin-posts-need-a-point-not-polish
- MagicPost, "It's Not X, It's Y" (vendor): https://magicpost.in/blog/its-not-x-its-y-linkedin
- DEV Community, I analyzed 500 AI generated LinkedIn posts (author sells a tool): https://dev.to/adrianvegaresearch/i-analyzed-500-ai-generated-linkedin-posts-heres-what-they-all-have-in-common-2h36
- Not readable: Bloomberg, On LinkedIn, Everyone's an AI Detective Now: https://www.bloomberg.com/news/articles/2026-01-30/chatgpt-written-linkedin-posts-have-users-analyzing-emojis-other-ai-signs
