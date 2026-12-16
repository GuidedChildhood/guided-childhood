# Guides as full answers: five a week (14 December 2026)

Justin, 14 December 2026: "yes" to rewriting the 19 short guides as full
answers, five a week, each showing one script in full.

## Why

The search audit (research_notes/Search review December 2026/audit.md) found
the guides are 400 to 600 words, of which about 250 are their own, and that
each one names its scripts and locks them. Search Console confirmed it the same
day for `/guides/screen-time-arguments`: "Discovered, currently not indexed",
found through the sitemap and linked from the home page. Google knows the page
is there and has not thought it worth fetching. That is a judgement on the page,
since nothing technical is in the way (Crawl stats, 14 December: 98.7 percent of
requests answered OK, no host problems).

No new pages. The pause on new search pages until 7 January 2027 stands; this
is edits to pages that already exist.

## What a full answer has

1. The answer in the first paragraph, with one sourced figure.
2. What works (the existing device issue answer, rewritten for this question).
3. Five steps to try tonight.
4. How it changes by age (three bands, the ages the page is for).
5. What makes it worse (three things, each with the reason).
6. One script shown in full: the moment, say this, not this. Read from the
   scripts table at build time (non negotiable 6), never written into the page.
   It is what `/say/<id>` already shows anyone with the link, so the line
   between free and paid has not moved. The comeback, the step before, why it
   works and the check back stay in the app.
7. Why it keeps happening.
8. How to get ahead of it with a younger child.
9. Sources, the founder card, then the age picker into the stage check.

Around 650 words of our own per guide, up from about 250. Every heading is the
question a parent types. The questions also go in the FAQ schema.

## Rules the copy keeps

- Never allow or deny: every answer is a pathway (non negotiable 1).
- Every figure from a source already in the repo, checked again against the
  primary source by the citation verifier before it ships.
- No invented scene or parent. No product names in the answer.
- Justin's voice; `npm run ai-tells` and `npm run rhythm` on the copy.
- The wording is Justin's to change. He sees the five before the next five.

## Week 1 (this PR)

| Guide | Script shown |
| --- | --- |
| screen-time-arguments | The Just Five More Minutes Loop |
| meltdown-when-screen-time-ends | The two minute warning is making it worse |
| phone-in-bedroom-at-night | The phone is in their room all night |
| when-should-my-child-get-a-phone | The Year 6 phone plan, before the box is opened |
| what-age-social-media | Too young for a first social media account |

Chosen because they are the five highest volume questions and each has a
script that answers its heading exactly.

## Week 2 (15 December 2026)

Justin pressed Request indexing on the first five on 15 December and asked for
the next five the same day. Search Console gives no order yet, since no guide
has been shown at all (data to 12 December), so these are chosen the way week 1
was: the questions parents type most, each with a script that answers the
heading.

| Guide | Script shown |
| --- | --- |
| roblox-robux-spending | The first gift card, before the first spend |
| child-cannot-stop-gaming | They cannot stop in the middle of a match |
| stranger-messaged-my-child | A message from someone they do not know |
| child-saw-something-upsetting-online | When They See Something Violent or Disturbing Online |
| child-got-round-parental-controls | Talking about parental controls |

## Week 3 (15 December 2026)

Justin pressed Request indexing on the second five the day they went live and
asked for the next five. Search Console still shows no guide at all (data to
12 December), so there is no order to follow. Chosen as before: the questions
parents type most, each with a script that answers its heading.

| Guide | Script shown |
| --- | --- |
| angry-after-screen-time | Aggressive behaviour after gaming |
| stop-autoplay-video-after-video | Asking for more screen time |
| class-whatsapp-group | The class group at eleven at night |
| child-sneaking-phone | Sneaking screen time |
| teenager-screen-time-battle | Negotiating screen time limits |

## Week 4 (16 December 2026)

The last four: group-chat-turned-nasty, phone-and-homework,
phones-at-the-dinner-table, child-talks-to-ai-chatbot-like-a-friend. The five
dated guides (Christmas, the ban, shouted) are already long and are left alone.

Same shape as weeks 1 to 3. Every script id is read from the scripts table by
query and the local fixture is built from that query, never typed by eye.

| Guide | Script shown in full |
| --- | --- |
| group-chat-turned-nasty | Taken out of the group on purpose |
| phone-and-homework | Phone during homework |
| phones-at-the-dinner-table | Phone constantly out at meals |
| child-talks-to-ai-chatbot-like-a-friend | An AI chatbot as a friend |

With these, all 19 short guides are full answers.

## How we will know

- Justin presses "Request indexing" on the five once they are live.
- 24 December: URL Inspection on the same five. Indexed is the pass.
- 20 January 2027: impressions on the five against the fourteen not yet done.
  If the rewritten ones are indexed and the short ones are not, carry on. If
  neither, the problem is the site's standing and more words will not fix it.
