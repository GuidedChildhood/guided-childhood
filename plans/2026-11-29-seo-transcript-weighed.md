# A founder's SEO playbook, weighed against ours

Justin, 29 November 2026, shared a Starter Story interview with the founder of a
tracker app. It reached $14,000 a month with no paid ads, growing through Google:
590,000 clicks in 12 months, with Google bringing about 70 percent of revenue.
He asked to build every SEO idea from it into our engine.

It went through the feedback filter (.claude/skills/feedback-filter) first. The
founder's market is a 45 to 55 year old adult tracking peptides. Ours is UK
parents of 4 to 16 year olds. So each idea is tested against our goal (parents
to the stage check), our rules and what is already built.

| # | The idea, in his words | Verdict | What we do | Size |
|---|---|---|---|---|
| 1 | "The best time to plant your SEO seeds is yesterday", and "it didn't pay off for about six seven months" | Adopt (expectation) | Our 30, 60, 90 day targets stand, but a fair read of search is month 6, not week 2. The Monday engine keeps building and does not drop a page family for being quiet in its first month. | none |
| 2 | "Figuring out what were the questions that people were asking ... so that they could find me" | Already built, made weekly | The app, guide and age pages answer parent questions. New: a weekly question mining step that finds the questions parents repeat on Mumsnet and Reddit and logs them, each with the page that answers it or a gap with a proof path (.claude/agents/seo-question-miner.md, content/seo/question-bank.md). | small |
| 3 | "If you can build a tool into your article as well, do that ... it will help you create an account and save that data" | Adopt, the biggest one | App pages already have the readiness check. Guides and the age pages only had a link, and 4 percent of Google visitors reach the stage check. New: the first step of the stage check on the page itself (age chips on guides, worry chips on age pages), carrying the answer into the stage check. Nothing stored before sign up. Not built yet: first fix for the Monday 30 November search session (plans/seo/2026-11-23-plan.md). | medium |
| 4 | "Schema ... semantic tagging ... you don't have bad links ... content to load fast" | Already built, checked today | Structured data and canonicals are on every page (27 November crawl). A link check of all 602 pages on 29 November found 0 broken internal links. Four pages had no link pointing at them (the school parent pack, the evidence page, Five questions, the family week pack); they are now linked from the home footer. Field speed waits on Justin's Vercel Speed Insights figures. | small |
| 5 | "SEMrush and Ahrefs ... what are my competitors doing? What are they ranking for?" | Adapt | Paid tools are parked. Monthly instead, the question miner reads the public sitemaps of the sources AI and Google cite instead of us (Internet Matters, Parent Zone, NSPCC, Common Sense Media). It lists the topics they cover that we do not, keeping only those with a proof path in our product. | small |
| 6 | "Go to Reddit where people talk about the topic ... the questions that people are asking over and over" | Adopt | Part of the question miner. Mumsnet Talk and Reddit (r/UKParenting, r/Parenting) through WebSearch, because Reddit blocks direct reads from here. Read only: Justin writes any reply himself. | small |
| 7 | "Don't discount Bing ... submit your site map to Bing" | Already built | Bing Webmaster Tools and the sitemap were set up on 23 November, and IndexNow sends changed pages after every deploy. Still needed: the Bing indexed count, a screenshot from Justin. | none |
| 8 | "I looked at Google search trends and I saw the hockey stick" | Adapt | Google Trends has no API and scraping it is not allowed. Rising questions come from Search Console instead (queries growing week on week, once it reads into PostHog), from the research radar, and from the question miner's counts week on week. | small |
| 9 | "Think about where your audience is ... 45 to 55 ... not somebody that's just sitting in ChatGPT all day" | Adopt (as a check) | Our parents use Google first and AI second. The engine keeps Google as the main lever and AI as the second, and reads both, which is how it is already ranked. | none |
| 10 | "I've used AI absolutely for a good majority of them ... and I've also hired writers" | Already built / park writers | Pages are written with Claude against sourced facts and checked by our guards (ai-tells, citation checks, claim gates). Hired writers are parked until revenue pays for them. | none |
| 11 | "Look at the reviews that they have out there ... where can you separate yourself" | Already built | The competitor watch lens of the review board does this for the product. For search, the honest comparison page sits in the AI search plan, lever 5. | none |

## Built on 29 November

- The question miner agent and the question bank, added to the Monday routine.
- The four unlinked pages linked from the home footer.
- The tool on the page: handed to the Monday 30 November search session as fix one.
- This file and a decisions.md entry.

## Needs Justin

1. Nothing new to decide. Say "merge" for the two PRs.
2. Still open: resubmit sitemap.xml in Search Console (5 minutes), and send
   screenshots of the Bing indexed count and Vercel Speed Insights.
