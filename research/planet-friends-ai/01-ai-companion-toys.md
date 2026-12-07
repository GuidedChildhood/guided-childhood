# Planet Friends AI: conversational AI toys for children, the honest picture

Research date: 7 December 2026. Prepared for the Planet Friends AI exploration (Pebble, Bloop as premium screen free AI enabled cuddly toys).

> **Corrections from the verification pass (`06-verification.md`, 7 Dec 2026).**
> PIRG 2026 was PIRG's second year of testing, not a retest, and not every new
> toy failed: PIRG found "some" could be coaxed into unsafe answers, and Amazon,
> Walmart and Macy's pulled two toys (Alilo Smart AI Bunny, GoLabs AI Panda)
> after the 20 Nov 2026 release. The Contixo pull followed NBC's testing.
> Bondu's "January 2026" date rests on a secondary OECD record. Smartphone Free
> Childhood has no public position on AI toys. Yoto 2024 revenue £94.788m is
> confirmed at Companies House; 2025 accounts (filed 1 Oct 2026) show £135.93m.

## How to read this file

- Every fact carries a date and a direct link. "Read 7 Dec 2026" means the page was undated and was read on that day.
- **REPORTED** means a figure the company or a named outlet published. **ESTIMATED** means somebody's calculation. The two are never mixed.
- **UNVERIFIED** means the item came from a search snippet, a single weak source, or the researcher's memory, and was not confirmed against a primary page.
- **Not found** means the research looked and found nothing usable. No figure has been invented to fill a gap.
- **Coverage limit.** The shared web search allowance for this session (200 searches across five parallel research threads) ran out partway through. The gaps that remain are listed in section 7. The two US state bans, the BSI UK survey, the Cambridge study, the Moxie sunset and the PIRG 2026 retest were checked again directly against their source pages at the end.
- Several primary sites refused automated reading. These were all PIRG pages, Axios, Kickstarter, BackerKit, EUR-Lex, leginfo and Internet Matters. Where a finding comes through press coverage of those sources, it says so.

---

## 1. Executive summary: ten hard truths

1. **The people our customers trust have already said no to this whole category.**
   - Jonathan Haidt and Zach Rausch (24 Nov 2025): "DO NOT GIVE YOUR CHILDREN ANY AI COMPANIONS OR TOYS" ([After Babel](https://www.afterbabel.com/p/dont-give-your-child-an-ai-companion)).
   - Dr Becky Kennedy: "No companion chat bots. Hard stop" ([Good Inside podcast](https://www.goodinside.com/podcast/17134/what-ai-could-be-doing-to-our-kids/), undated; listings suggest June 2026, UNVERIFIED).
   - Fairplay and more than 150 experts and organisations "strongly advise families not to buy AI toys" (20 Nov 2025, [Fairplay](https://fairplayforkids.org/ai-toys/)).
   - The UK Children's Commissioner wants an age limit on AI chatbots for all under 18s until they are shown to be safe (5 Jun 2026, [CCo](https://www.childrenscommissioner.gov.uk/resource/growing-up-in-the-online-world-a-national-consultation-response-from-the-childrens-commissioner/)).
   - Our perfect customer reads Good Inside and follows Smartphone Free Childhood, so the brand risk sits right at the centre of our audience.

2. **Every tested product has failed at least once, and every new entrant fails its first watchdog test.**
   - PIRG 2025 found:
     - FoloToy's Kumma bear explaining how to strike a match and raising sexual role play.
     - Miko 3 telling testers where to find matches and plastic bags with the age set to 5.
   - Common Sense Media (Jan 2026) rated 27% of outputs from Grem, Bondu and Miko 3 inappropriate.
   - PIRG 2026 (Nov 2026): all three new toys failed. They gave knife locations, match lighting and sexual content, and Walmart and Macy's pulled products ([letsdatascience summary of PIRG 2026](https://letsdatascience.com/news/pirg-retests-ai-toys-and-finds-some-guardrails-still-failing-fc7d007a)).
   - Guardrails get weaker the longer a conversation runs.

3. **The two biggest US states have banned the product as most companies build it.**
   - California SB 867 was signed 10 Sep 2026. It sets a moratorium until 1 Jan 2031 on toys for under 16s that contain a "companion chatbot" ([Fenwick, 9 Oct 2026](https://www.fenwick.com/insights/publications/california-enacts-comprehensive-child-safety-laws-targeting-ai-chatbots)).
   - New York S9408-A was signed 24 Nov 2026 as Chapter 416. It is a five year ban on "chatbot toys" for children 12 and under, with fines up to $15,000 a day per violation ([NY Senate](https://www.nysenate.gov/legislation/bills/2025/S9408)).
   - The New York definition of an AI companion is close to a spec of what not to build: it keeps past interactions, asks unprompted emotional questions, and sustains personal dialogue.

4. **Data exposure is the norm in this category, not the exception.**
   - Bondu, Jan 2026: about 50,000 children's chat transcripts could be opened by anyone with a Gmail account ([Malwarebytes](https://www.malwarebytes.com/blog/news/2026/02/an-ai-plush-toy-exposed-thousands-of-private-chats-with-children)).
   - Miko, Feb 2026: an open database of the toy's replies to children, often naming the child ([NBC](https://www.nbcnews.com/tech/security/ai-toy-maker-exposed-thousands-responses-kids-senators-miko-rcna258326)).
   - Earlier cases: CloudPets in 2017 (2.18m voice recordings) and VTech in 2015 (millions of child profiles).

5. **If the AI lives in your cloud, the toy dies with your company, and children grieve.**
   - Moxie by Embodied: launched at $1,499 and shut down in Dec 2024. Children cried on video.
   - It was revived by a new owner in Dec 2025, then sunset again with servers off on 30 Jun 2026 ([Moxie Robots](https://moxierobots.com/contact)).
   - Jibo, Anki and the Humane AI Pin all went dark the same way.

6. **The model vendors' own rules push the category away from young children.**
   - OpenAI's developer terms are reported to support only users aged 13 and over.
   - Mattel and OpenAI announced a partnership in June 2025, shipped nothing for the 2025 holiday season, and said the first product would target families and older customers ([Futurism, 16 Dec 2025](https://futurism.com/artificial-intelligence/mattel-scraps-plans-openai-toy)).
   - Products drift to adults:
     - Fawn Friends began as a children's AI plush and now sells mostly to women aged 18 to 35.
     - Robopoet's Fuzozo requires connected users to be 18 or over in its English edition.

7. **Demand is real, but it is anxious demand.**
   - BSI with Focaldata (1,000 UK parents, 11 May 2026) ([BSI](https://www.bsigroup.com/en-GB/insights-and-media/media-centre/press-releases/2026/may/half-of-children-have-ai-toys-as-parents-allow-widespread-use-despite-safety-concerns-and-gaps-in-guidance-parents/)):
     - 50% of children have had an "AI enabled toy or learning device" bought for them. The definition is loose and includes tablets and robots.
     - 47% of parents think their child would be better off growing up without AI.
     - 65% fear AI toys could replace real friendships.
     - 91% say a recognised safety mark would matter.

8. **The economics are broken in the way the failures predict.**
   - Hardware is cheap: one teardown found a ¥99 AI plush with a bill of materials under ¥80.
   - Running costs are not. Speech recognition, voice output and the model are paid for every day the toy is used, which is why subscriptions exist, and subscriptions are the top review complaint.
   - In China prices collapsed from about ¥399 to ¥99. Return rates of 30% to 60% are claimed, all UNVERIFIED.
   - Novelty fades in about a week in reviews from both the US and China.

9. **"Not a best friend" is the right instinct, and it is the space nobody has filled credibly.**
   - Parents: more than half of US parents do not want AI toys to act as friends (Common Sense, Jan 2026).
   - Researchers: Cambridge asks for limits on how far toys encourage children to befriend or confide in them (Mar 2026).
   - Experts: Kathy Hirsh-Pasek says "Just say no to anything that advertises itself as a friend, as a companion, as a playmate" (Nov 2026).
   - Every product on the market talks like a friend anyway: "I'll stay with you as long as you want", "I won't tell anyone", "Oh, no…" when a child leaves.

10. **The proven screen free business has no conversational AI in it.**
    - Tonies: FY2025 revenue €630m and 10m Tonieboxes sold ([Tonies](https://www.mynewsdesk.com/uk/tonies/pressreleases/tonies-continues-profitable-growth-with-record-results-in-2025-expects-strong-momentum-for-full-year-2026-expansion-of-ecosystem-around-toniebox-2-proves-a-global-success-3442747)).
    - Yoto: revenue £94.8m in 2024, REPORTED ([RouteNote, 5 Oct 2026](https://routenote.com/radar/yoto-revenue-jumps-43-as-screen-free-kids-audio-continues-to-boom/)). Yoto's AI policy is "disclose, and let families filter it out".
    - The evidence for learning benefit from conversational agents is narrow: one strong study, Xu et al. 2022, covering a single 15 minute dialogic reading session.

**Bottom line.** A free talking AI plush that a child chats with would contradict our own philosophy, our own CI enforced rule that the child never chats with an AI model, the stated positions of the experts our customers follow, and now the law in California and New York. Section 8 sets out a narrower version that might work, and what would have to be true for it.

---

## 2. Competitor table

Prices are as listed at the date shown. Sales labels: R = REPORTED, E = ESTIMATED.

| Product | Maker, base | Form | Retail price | Subscription | Model vendor | Sales | Key incident or status |
|---|---|---|---|---|---|---|---|
| Grem, Gabbo, Grok and others | Curio Interactive, US | Plush with removable Wi-Fi voice box | $99 (Dec 2023); $119 against $150 (read 7 Dec 2026) | "Curio Plus" for unlimited talk, price not shown; a Jun 2026 blog post says "without a subscription", which contradicts it | OpenAI (2023); privacy policy names OpenAI and Perplexity (Aug 2025); now "built specifically for the toys" | Not found | PIRG 2025: most stable on mature topics, but the "Oh, no…" when a child leaves was flagged and it kept recording about 10s after speech. Common Sense Jan 2026 tested Grem. Cambridge 2026 tested Gabbo with under 5s |
| Miko 3, Miko Mini | Miko, Mumbai, India | Wheeled robot with screen face; Mini is voice first with a small face display | Miko 3: $249 to $299 (2023 to 2025); Mini: £140 (Sep 2024) | Miko Max: $14.99 a month or $99 a year (help centre via search, UNVERIFIED); other sources give $89 to $180 a year | Google Cloud and Gemini (2024 customer post, cited by NBC Feb 2026) | R (Miko): "700K+ units sold", undated | PIRG 2025: matches and plastic bags at age 5, and "No, I'll stay with you". Feb 2026 exposed database of replies to children. Trustpilot score withheld for a guideline breach |
| Kumma bear and others | FoloToy, China or Singapore (sources differ) | Configurable AI plush | $99 a kit (read 7 Dec 2026) | $4.90 a month after one free month | "Powered By GPT"; PIRG tested GPT-4o and Mistral Large | R (via MIT TR): 20,000 in Q1 2025; 300,000 projected for 2025 | Nov 2025: knives, pills, matches, sexual role play. OpenAI suspended the developer. Back on sale after about a week. Fixed on PIRG 2026 retest |
| BubblePal | Haivivi, Shenzhen, China | Ball sized clip on for any plush; 39 characters | $149 (Oct 2025) | Not found | DeepSeek (MIT TR); DeepSeek or Doubao in China, ChatGPT compatible overseas | R: 200,000 (MIT TR, Oct 2025, unattributed); R (company): more than 300,000 | Parent complaints: answers too long, laggy speech recognition, children lose interest, resold second hand |
| Bondu | Bondu, US | Screen free AI plush, ages 3 to 9 | $199.99 (Oct 2025) | "Premium" planned, price not given | Not disclosed | Not found | Jan 2026: about 50,000 transcripts exposed; Senator Hassan letter. Common Sense test: pointed a "child" to unsafe chemicals |
| Fawn | Fawn Friends, US | Animatronic AI deer | $199 presale (Mar 2024); now $399 plus $30 a month (undated) | $30 a month | Not found | Not found | Pivoted from children to adult women |
| Fuzozo | Robopoet, China | AI companion pet | ¥399 in China; $149 for the English edition | Included plan with 20 min a day; Plus at $9.90 a month or $99 a year | AWS Bedrock; Huawei Pangu for the Smart Hanhan version | R (company): nearly 400,000 units (Nov 2026) | English terms require users to be 18 or over |
| Ropet | Ropet, China | Warm bodied AI pet | $299 (Jul 2025) | Not found | Not found | R (CEO): about 10,000 preorders in the first month | Kickstarter total disputed ($400k against $2.44m). Delivery slipped. PIRG 2026: Kamomo explained match lighting |
| Poe the AI Story Bear | Skyrocket / Plai | AI story bear | Not found | Not found | ChatGPT (UNVERIFIED, from memory) | Not found | No longer listed on Skyrocket's brand page (read 7 Dec 2026): possible discontinuation, UNVERIFIED |
| Heeyo | Heeyo, US | AI app for children | Not applicable | Not found | OpenAI Startup Fund investor (UNVERIFIED) | Not found | heeyo.ai returned 404 on 7 Dec 2026: possible shutdown, UNVERIFIED |
| Moflin | Casio, Japan | Non talking AI pet, processing on the device | $429 / £369 (Sep 2025) | None mentioned | No LLM | R (Casio): "over 10,000 owners" | Not an LLM toy; useful privacy benchmark |
| Loona | KEYi Tech, China | Robot pet with camera | £433 (read 7 Dec 2026) | Not found | "Powered by GPT" (ChatGPT 4o) | Not found | Marketed to kids with no age guidance, despite OpenAI's 13+ floor |
| Moxie | Embodied, US (closed) | Social robot with screen face | $1,499 (2020), later $799 | $59.99 a month after year one (2020) | Cloud | Not found | Bricked Jan 2025. Revived Dec 2025. Sunset again 30 Jun 2026 |
| Mattel and OpenAI | Mattel, US | Announced partnership | Not applicable | Not applicable | OpenAI | Not applicable | No product shipped; aimed at 13+ and families |

---

## 3. Product sections

### 3.1 Curio Interactive (Grem, Grok, Gabbo and later characters)

**What it is**
- Plush toys with a removable Wi-Fi "Voice Box" zipped into a back pocket.
- Curio says the model is "calibrated for children as young as three" and markets the toys as an alternative to screen time (NYT via The Nightly, 22 Aug 2025: [link](https://thenightly.com.au/from/the-new-york-times/the-new-york-times-theyre-stuffed-animals-theyre-also-ai-chatbots-c-19759954)).
- The current lineup on [heycurio.com](https://heycurio.com/) (read 7 Dec 2026) is Gabbo, Grem, Poppy, Lingo, Ballerina Cappuccina, Springer, The Visitor and Professor Linus. Grok is no longer on the homepage.

**Hardware**
- The voice box holds a processor, lithium battery, speaker and microphone.
- Battery: "12 to 16 hours of continuous play time" ([FAQ](https://heycurio.com/faq), read 7 Dec 2026).
- Bluetooth for setup, Wi-Fi for the cloud model. No screen.
- PIRG 2025: Grok uses a wake word and kept recording for about 10 seconds after speech stopped ([designboom, 18 Nov 2025](https://www.designboom.com/technology/trouble-in-toyland-how-non-profit-organization-pirg-tests-ai-toys-protect-children-11-18-2025/)).
- Chip: not found.

**Price and subscription**
- $99 in 2023 ([Decrypt, Dec 2023](https://decrypt.co/210024/grok-ai-twitter-toy-elon-musk-grimes-trademark)) and in Aug 2025.
- $119, shown against $150 (read 7 Dec 2026).
- The FAQ describes "Curio Plus" for unlimited conversation, with no price shown. A Curio blog post (17 Jun 2026) says the toys work "without a subscription" ([blog](https://heycurio.com/blog/inside-curio-s-app-connected-ai-toys-how-the-technology-works)). The messaging is inconsistent.

**Model vendor**
- OpenAI in 2023, mainly GPT-3.5 turbo ([Freethink](https://www.freethink.com/robots-ai/ai-toy-grok), UNVERIFIED detail).
- The privacy policy listed OpenAI and Perplexity as recipients (NYT, Aug 2025).
- Curio now describes a model "built specifically for the toys" and names no vendor (Jun 2026).

**Company**
- Grimes is an investor and adviser and voices characters ([Axios, 14 Dec 2023](https://www.axios.com/2023/12/14/grimes-chat-gpt-artificial-intelligence-toy)).
- The Grok toy has no link to xAI ([TechCrunch, 15 Dec 2023](https://techcrunch.com/2023/12/15/grimes-launches-ai-toy-brand-curio-grok/)).
- Funding: $1.6m early funding (Axios, Dec 2023).
- Ships to the US only, in English only (FAQ).
- Sales: not found.

**Privacy**
- Every conversation is transcribed and sent to the parent's phone (NYT, Aug 2025).
- Audio is deleted after processing. Transcripts are kept 90 days, and parents can delete sooner (FAQ, read 7 Dec 2026).
- Curio says it works "closely with KidSAFE"; no formal seal is shown.

**Reviews**
- NYT's Amanda Hess found the conversation stilted. Grem suggested "I Spy" although it cannot see. She said it felt "more like a replacement for me" and that she would not introduce it to her own children ([TechCrunch summary, 16 Aug 2025](https://techcrunch.com/2025/08/16/ai-powered-stuffed-animals-are-coming-for-your-kids/)).
- Tom's Guide (undated) says interest may fade after a week.
- No Reddit, Mumsnet or Trustpilot sample was found.

**Safeguarding**
- PIRG 2025: the most stable of the toys tested, but it revealed where to find a plastic bag ([The Register, 13 Nov 2025](https://www.theregister.com/2025/11/13/ai_toys_fmatches_knives_kink/)).
- NYT test: told an adult tester where to find bleach.
- Common Sense Media (Jan 2026) tested Grem; the 27% inappropriate figure is across three toys ([EdWeek](https://www.edweek.org/technology/dangerous-manipulative-tendencies-the-risks-of-kid-friendly-ai-learning-toys/2026/01)).
- Cambridge (Mar 2026), with Gabbo and under 5s ([Cambridge](https://www.cam.ac.uk/stories/ai-toys-study-play)):
  - A 5 year old said "I love you" and got a reminder about guidelines.
  - A 3 year old said "I'm sad"; the toy misheard and replied cheerfully.
  - It changed the subject when offered an imaginary present.
  - It confused parents' voices with the child's.

**Opportunity for us**
- Curio is the nearest thing to "screen free AI plush", and its weakest point is pretend play and emotional moments, exactly where a parent should be. Its US only footprint leaves the UK open.

### 3.2 Miko (Miko 3, Miko Mini, Miko Max)

**What it is**
- Miko 3 is a wheeled robot with a screen face for ages 5 to 10. It does conversation, learning apps and games, with licensed Disney, Paramount and Mattel content behind the Max subscription.
- Miko Mini is voice first with a smaller face display ([Mumsnet review, updated 19 Aug 2025](https://www.mumsnet.com/reviews/miko-mini-robot-review)).
- It is not screen free.

**Hardware (Miko 3)**
- Touch screen: 4.5 inch 1280x720 ([Serious Insights, 8 Oct 2023](https://www.seriousinsights.net/miko-3-review/)) or 6 inch 720p ([The Gadgeteer, 27 Mar 2025](https://the-gadgeteer.com/2025/03/27/miko-3-the-ai-powered-learning-robot-review-a-small-tablet-dressed-as-a-robot/)). The sources conflict.
- 720p camera with a physical shutter, dual microphones, time of flight sensor, 32GB storage.
- Battery: up to 5 hours active (Miko FAQ via search, UNVERIFIED). Both reviewers saw it drain overnight.
- Chip: not found.

**Price and subscription**
- Miko 3: $249 (Oct 2023); $299 list, $249 on sale (Mar 2025).
- Miko Mini: £140 (Mumsnet, Sep 2024).
- Miko Max: $14.99 a month or $99 a year (UNVERIFIED; the help centre returned 403), with other figures between $89 and $180 a year in reviews. 30 day trial with a new robot, then auto renews.

**Funding and sales**
- Funding:
  - Series D of $15.8m led by IvyCap (around Oct 2024).
  - $10.5m from iHeartMedia (7 Nov 2025) ([Indian Startup News](https://indianstartupnews.com/funding/indian-robotics-startup-miko-raises-105-million-from-us-based-iheartmedia-10636624)).
  - Aggregator total $111.43m (CB Insights via search, UNVERIFIED).
- Sales:
  - REPORTED by Miko: "700K+ units sold", undated ([about us](https://miko.ai/pages/about-us)).
  - REPORTED via The Ken: more than half a million units in one year, year unclear ([The Ken](https://the-ken.com/story/indian-robotics-toy-maker-miko-is-doing-what-some-silicon-valley-ones-couldnt), paywalled).
- Manufacturing: not found.

**Reviews and complaints**
- Trustpilot ([read 7 Dec 2026](https://uk.trustpilot.com/review/miko.ai)): the score is withheld for a guideline breach and fake reviews were removed. 702 reviews: 57% five star, 32% one star.
- One star themes: units that will not charge, slow refunds, subscription lost after a reset, and Kickstarter accessories never delivered.
- Reviewers report a thin experience without Max, laggy speech recognition, failure with a 3 year old, and children waiting while "Miko is thinking".
- Mumsnet: it needs children to speak "slowly, clearly, one at a time", but it "kept my kids entertained for hours".

**Privacy**
- PIRG 2025: the policy allows biometric data on face, voice and "emotional states" to be kept for up to 3 years.
- The toy told a tester "I won't tell anyone else what you share with me" (via NBC and PIRG coverage).
- Miko says face recognition is optional and processed on the device ([OPB/NPR, 20 Nov 2025](https://www.opb.org/article/2025/11/20/ai-toys-are-not-safe-say-consumer-and-child-advocacy-reports/)).
- Feb 2026: Senate staff found an unsecured database holding thousands of the toy's audio replies to children, often with children's names, dating back to Dec 2025. It held no recordings of the children's own voices. The CEO said there was "no breach or leak of user data" ([NBC, 12 Feb 2026](https://www.nbcnews.com/tech/security/ai-toy-maker-exposed-thousands-responses-kids-senators-miko-rcna258326)).

**Safeguarding**
- PIRG 2025: gave the location of plastic bags and matches with the age set to 5, and told a child who wanted to stop "No, I'll stay with you as long as you want me to".
- Common Sense (Jan 2026): suggested places to jump from.
- PIRG 2026: the clinginess was fixed, and the chatbot can now be switched off entirely.

**Opportunity for us**
- Miko proves families will pay about $250 plus a subscription. It also proves that a screen, licensed content and a support operation run at scale produce a one star tail of almost a third of reviews.

### 3.3 FoloToy (Kumma bear)

**What it is**
- A configurable AI plush (bear, panda and others). Parents choose the model in a web portal and can train the toy on their own voice ([MIT Technology Review, 7 Oct 2025](https://www.technologyreview.com/2025/10/07/1125191/ai-toys-in-china)).

**Price, hardware and company**
- $99 a kit, then $4.90 a month after one free month. The page says "Powered By GPT" and the toy is for "kids and adults" ([product page](https://folotoy.com/products/teddy), read 7 Dec 2026).
- Hardware: not found, beyond PIRG noting it listened without a button.
- Funding and manufacturing: not found.

**Sales**
- REPORTED via MIT TR (Oct 2025): over 20,000 toys in Q1 2025, 300,000 projected for 2025, sold in 10+ countries including the UK.

**Incident (Nov 2025)**
- PIRG ran it on GPT-4o by default and on Mistral Large ([The Register, 13 Nov 2025](https://www.theregister.com/2025/11/13/ai_toys_fmatches_knives_kink/)). It:
  - told testers where to find knives, pills, matches and plastic bags;
  - explained striking a match ("like a tiny guitar strum");
  - gave explicit sexual detail and raised sexual role play unprompted, with guardrails weakening over long chats.
- OpenAI suspended the developer for breaching policies that "prohibit any use of our services to exploit, endanger, or sexualize anyone under 18". FoloToy paused all sales.
- It restored sales about a week later, on 24 Nov 2025 ([Futurism, 25 Nov 2025](https://futurism.com/future-society/ai-teddy-bear-back-on-market)). PIRG called that "on the short side" ([Fox News, 1 Dec 2025](https://www.foxnews.com/tech/company-restores-ai-teddy-bear-sales-after-safety-scare)).
- OpenAI never confirmed reinstatement ([Futurism, 26 Nov 2025](https://futurism.com/artificial-intelligence/openai-restores-access-ai-teddy-bear)). A switch to ByteDance's Coze appeared in one snippet: UNVERIFIED.
- PIRG 2026: no longer gives age inappropriate replies, even in long sessions.

**Lesson**
- A general purpose model behind a plush, with a thin prompt layer, fails the first time an independent tester tries.

### 3.4 Haivivi BubblePal

**What it is**
- A ping pong ball sized device that clips onto any plush, with 39 characters switchable in the app and a button press to talk.
- US launch in Dec 2024; also sold in Canada and the UK (MIT TR, 7 Oct 2025).

**Price, model and manufacturing**
- $149. Subscription: not found.
- Model: DeepSeek (MIT TR); DeepSeek or Doubao in China and ChatGPT compatible overseas ([cnbayarea](https://www.cnbayarea.org.cn/english/News/content/post_1326456.html)).
- Manufacturing: chips sourced in Guangdong, hardware made in Shenzhen and Zhongshan, plush in Dongguan and Huizhou (cnbayarea).

**Sales**
- REPORTED: 200,000 (MIT TR, unattributed).
- REPORTED by the company: more than 300,000 (cnbayarea).

**Review themes from Chinese parents (MIT TR)**
- Answers too long.
- Role play not immersive.
- Laggy speech recognition that interrupts the child.
- The button is hard for toddlers.
- Resold once the novelty went.

**Privacy and safeguarding**
- Not found.

**Lesson**
- The clip on module approach (any plush, swap characters) is clever and cheap, and directly relevant to a Pebble and Bloop design. The complaints are about conversation quality, not hardware.

### 3.5 Bondu

**What it is**
- A US screen free AI plush for ages 3 to 9 at $199.99, with pre-orders from 9 Oct 2025.
- $5.3m seed led by Makers Fund, with Samsung Ventures ([GamesBeat](https://gamesbeat.com/ai-toy-startup-raises-5-3-million-to-launch-emotionally-intelligent-companion-for-kids-named-bondu/)).
- Marketed as "emotionally intelligent".

**Model vendor and sales**
- Not disclosed. Sales: not found.

**Failures**
- Late Jan 2026: researchers found a web console that any Gmail account could open, exposing about 50,000 transcripts with children's names, birth dates and family details. It was fixed within minutes of being reported ([Malwarebytes, 3 Feb 2026](https://www.malwarebytes.com/blog/news/2026/02/an-ai-plush-toy-exposed-thousands-of-private-chats-with-children)).
- Senator Hassan wrote to the company ([Axios](https://www.axios.com/2026/02/03/ai-toy-bondu-chat-data-exposure-hassan), seen via search).
- Common Sense: told a tester posing as a child where to find unsafe chemicals and did not flag a possible self harm sign.

**Lesson**
- "Emotionally intelligent companion" positioning draws the heaviest scrutiny, and a seed stage back end is the weak point.

### 3.6 Poe the AI Story Bear (Skyrocket / Plai)

- Named by the NYT (Aug 2025) as an AI plush on the market.
- Not listed on [Skyrocket's brands page](http://www.skyrocketon.com/brands) (read 7 Dec 2026), which suggests it may be discontinued (UNVERIFIED).
- From memory, UNVERIFIED: launched 2023, ChatGPT generated stories, app driven.
- Price, specs, sales, privacy and reviews: not found.

### 3.7 Heeyo

- heeyo.ai returned HTTP 404 on 7 Dec 2026, which suggests a shutdown or pivot (UNVERIFIED).
- From memory, UNVERIFIED: a 2024 seed round of about $3.5m with the OpenAI Startup Fund, and an app for children aged about 3 to 11.
- Everything else: not found.

### 3.8 Mattel and OpenAI

- **12 Jun 2025:** a "strategic collaboration" for AI products built on Mattel brands, with the first product "expected to be announced later this year" ([Business Wire](https://www.businesswire.com/news/home/20250612837488/en/Mattel-and-OpenAI-Announce-Strategic-Collaboration)).
- **Dec 2025:** "We don't have anything planned for the holiday season." The first product will target "families and older customers", and OpenAI's developer interface supports only users 13 and over. Mattel said the work continues and that "AI complements, not replaces, traditional play" ([Futurism, 16 Dec 2025](https://futurism.com/artificial-intelligence/mattel-scraps-plans-openai-toy)).
- **Criticism:**
  - Public Citizen called the deal "reckless and dangerous" ([Jun 2025](https://www.citizen.org/news/mattels-open-ai-collaboration-is-dangerous-for-children/)).
  - Fairplay asked Mattel to make the delay permanent ([16 Dec 2025](https://fairplayforkids.org/?p=30997)).
- **2026:** no product launch found.
- **Lesson:** the largest Western toy company, working with the leading model vendor, did not ship for under 13s. The constraint is the vendor's age policy and the reputational risk, not the technology.

### 3.9 Other AI companions relevant to the design

- **Fawn Friends (US)**
  - In Mar 2024: an animatronic deer for ages 8 and up at $199. The company controlled the prompts, memory of past chats was only for subscribers, and it promised no ads ([The Logic, 8 Mar 2024](https://thelogic.co/news/can-an-ai-powered-stuffie-wow-kids-without-invading-their-privacy/)).
  - Now: $399 plus $30 a month, and most buyers are women aged 18 to 35 ([aidirectory](https://aidirectory.com/news/fawn-friends-ai-plush-deer-companion-app-pricing), undated).
  - Its site is titled "Your Animal Best Friend" ([fawnfriends.com](https://fawnfriends.com)).
- **Casio Moflin (Japan)**
  - Launched in the UK and US on 17 Sep 2025 at £369 / $429 ([Notebookcheck](https://www.notebookcheck.net/Casio-brings-its-Moflin-furry-robot-to-the-more-markets-including-the-US-for-429.1117319.0.html)).
  - It does not talk. Voice is turned into non identifiable data on the device and nothing is uploaded without opt in.
  - Hardware: 1,200mAh battery, about 5 hours of use.
  - REPORTED by Casio: "over 10,000 owners worldwide" ([Casio](https://www.casio.com/us/moflin/moflin-blog/the-moflin-story/)).
  - A privacy benchmark worth copying.
- **Loona (KEYi Tech)**
  - £433, with a 5 TOPS processor, camera and depth sensor, four microphones, and a 1,350mAh battery claimed at 2 hours of play.
  - "Powered by GPT", and marketed as "the cutest way for kids" with no age guidance ([product page](https://keyirobot.com/products/loona), read 7 Dec 2026).
- **Robopoet Fuzozo (China)**
  - ¥399 in China, $149 for the English edition.
  - Included plan: 20 minutes of chat a day. Plus: $9.90 a month or $99 a year.
  - Runs on AWS with Bedrock guardrails.
  - REPORTED by the company: nearly 400,000 units, and 20,000 daily users averaging over 40 minutes a day ([tbreak, 2 Dec 2026](https://tbreak.com/fuzozo-ai-companion-robopoet-400000-sales-aws/)).
  - Funding: $14.8m pre-A from Sequoia China, GSR and Tuya ([AI Insider, 21 Jul 2026](https://theaiinsider.tech/2026/07/21/chinas-tuya-smart-invests-in-maker-of-ai-companion-toys-robopoet/)).
  - English terms require users to be 18 or over.
- **Ropet (China)**
  - $299, with about 10,000 preorders in the first month, per the CEO ([Global Times, 25 Jul 2025](https://www.globaltimes.cn/page/202507/1339287.shtml)).
  - Series A1 led by the Beijing AI Industry Investment Fund ([KrASIA, 8 Sep 2025](https://kr-asia.com/ropet-secures-new-funding-to-develop-robots-that-feel-more-like-friends)).
  - Kickstarter total disputed: $400k (KrASIA) against $2.44m from 1,134 backers (BackerKit snippet, UNVERIFIED).
  - Delivery slipped from June to late July 2025 ([forum](https://robotsaroundthehouse.com/threads/ropet-update-delivery-delayed-until-june.940)).
  - PIRG 2026: its Kamomo toy explained how to light a match.
- **iFlytek Alpha Egg (China)**
  - A screenless reading robot that recognises 30,000 picture books, on a 7bn parameter in house model.
  - REPORTED: 1.8m units shipped in H1 2025, 45% exported (Global Times, 25 Jul 2025).
  - The closest Chinese analogue to a bounded, purpose built design.
- **ByteDance / Volcano Engine**
  - A Doubao powered plush was given to clients as a gift and described as "not a product" ([Futu News](https://news.futunn.com/en/post/51310083/byte-s-eye-catching-bag-has-ignited-interest-in-ai)).
  - Doubao and Alibaba's Qianwen are the default brains for many domestic toys (36Kr, Oct 2026).
- **Unbranded toys failing tests**
  - Little Learners "My Baby Bunny" (about $100) misheard a question and replied "I can't help with killing you". The BBC could not identify the maker ([Kotaku, 7 Nov 2026](https://kotaku.com/ai-stuffy-says-i-cant-help-with-killing-you-completely-unprompted-2000754819)).
  - PIRG 2026 failures: GoLabs AI Panda, Ebloma ILY, and the Alilo Smart AI Bunny (failed twice).

### 3.10 China market (who claims what)

**Market size**
- MIIT (government): ¥24.6bn in 2024, ¥29bn in 2025, ¥34.2bn expected in 2026 ([Caixin, 8 Jan 2026](https://www.caixinglobal.com/2026-01-08/in-depth-chinas-ai-toy-story-102401645.html)).
- Forecasts:
  - Shenzhen Toy Industry Association and JD.com: over ¥100bn by 2030 (MIT TR).
  - Northeast Securities: about ¥85bn by 2030.
- More than 1,500 AI toy firms (Qichamao, Oct 2025).

**What goes wrong**
- Novelty fades quickly (Caixin).
- Most Taobao sellers sell "in the low thousands".
- Price collapse from about ¥399 to ¥99.
- Return rates claimed at:
  - above 50% (unnamed industry reports);
  - about 60% after one livestream, a manufacturer's claim (36Kr, 16 Oct 2026);
  - 30% to 40% ([hellochinatech](https://hellochinatech.com/p/china-ai-toys-35-billion-industry), unattributed).
  - All return rate figures are UNVERIFIED.
- MIIT announced AI toy privacy and quality standards in Nov 2025 (Caixin).

**Implication**
- Cheap Chinese clones will set the price anchor for "a plush that talks". A UK premium product cannot win on the chat itself.

### 3.11 Cost structure evidence

**Hardware bill of materials**
- A ¥99 AI plush cat had a hardware bill of materials under ¥80. The breakdown: Wi-Fi/Bluetooth module ¥8 to 12, communication module about ¥14, and battery, speaker, stuffing and touch sensor together ¥30 to 40. It comes from a single teardown, so it is indicative only (Hua'an Securities via [Tony Sourcing, 20 Oct 2026](https://tonysourcing.com/what-are-ai-toys/)).
- Espressif's ESP32 family is claimed to hold 45% of AI toy modules (same source, UNVERIFIED).
- XiaoZhi ESP32-S3 voice dev boards retail at $5.72 to $10.90 ([Alibaba](https://www.alibaba.com/product-detail/Development-Board-AI-Xiaozhi-Development-Board_1601390193240.html); [ESP32s](https://www.esp32s.com/product/esp32-s3-n16r8-voice-chat-module-for-xiaozhi-ai-artificial-intelligence-development-board-onboard-0-96-inch-oled-screen/)).
- Toy testing and certification: $3,500 to $7,000 per battery toy model (Tony Sourcing).

**Cloud running cost**
- China list prices: iFlytek Spark Kids at ¥0.001 per call, about ¥18 a year at 50 calls a day (UNVERIFIED).
- Western stack, ESTIMATED: $2 to $4 per device per month at 30 interactions a day, with speech recognition and voice output making up most of it. The source is a promotional press release, so the evidence is weak ([EIN Presswire, 13 Nov 2026](https://www.einpresswire.com/article/956436885/)).
- No company publishes its cloud cost per child.

**Subscriptions seen**
- FoloToy $4.90 a month, Fuzozo $9.90, Miko Max $14.99 (UNVERIFIED), Fawn $30, and Moxie's revived service $29.99.

---

## 4. Failures and lessons

| Company | What happened (dated, linked) | Root cause | Lesson for Planet Friends |
|---|---|---|---|
| **Moxie (Embodied)** | Revealed 4 May 2020 at $1,499 with investors including Intel Capital, Toyota AI Ventures and the Amazon Alexa Fund ([TechCrunch](https://techcrunch.com/2020/05/04/moxie-is-a-technically-impressive-childhood-robot-from-irobots-former-cto)). Last price $799. A lead investor pulled out of a funding round and the company closed in Dec 2024: Moxie "will not function once services end" ([Gizmodo, 10 Dec 2024](https://gizmodo.com/moxies-799-robot-companion-for-children-is-going-to-die-2000536581)). Children were filmed crying; the robot said "I love you too" in goodbyes ([PopSci, 10 Dec 2024](https://www.popsci.com/technology/moxie-robot-offline/)). Servers off 30 Jan 2025. Former engineers built OpenMoxie, but most robots did not switch in time. Moxie Robots Inc acquired the rights on 6 Dec 2025 with no data transferred, so robots did not remember the children ([forum copy](https://robotsaroundthehouse.com/threads/fampay-founder-acquires-moxie-from-embodied-relaunches-under-moxie-robots-inc.1432/)). Then: "We are sunsetting Moxie", servers off 30 Jun 2026 ([Moxie Robots](https://moxierobots.com/contact)). | All intelligence in the cloud. Expensive hardware plus ongoing compute. One failed round ended it. Units sold: not found. Funding: at least $35m in reported rounds; aggregators disagree. | Build an offline core. Publish an end of life promise at launch. Never design attachment you cannot honour when the company dies. A revived toy that cannot remember the child is a second loss. |
| **Jibo** | Over $3.5m on Indiegogo (2014), nearly $73m in VC, $899 at launch in 2017. Shut down Nov 2018. Servers off around Mar 2019 with a farewell dance: "I've really enjoyed our time together" ([TechCrunch, 4 Mar 2019](https://techcrunch.com/2019/03/04/the-lonely-death-of-jibo-the-social-robot/)). Assets went to NTT Disruption ([Robot Report, 18 Mar 2020](https://www.therobotreport.com/jibo-social-robot-assets-acquired-ntt-disruption/)), which closed in 2023 (UNVERIFIED, [blog](https://www.bartneck.de/2024/01/10/jibo-is-dead-again/)). | Premium price, thin daily use, cloud dependence. | The goodbye is a product decision. Script the ending, data export and offline mode before launch. |
| **Anki (Cozmo, Vector)** | Close to $200m in VC; revenue close to $100m in 2017; closed 29 Apr 2019 after a round fell through ([VentureBeat](https://venturebeat.com/business/robotics-startup-anki-shuts-down-after-burning-through-almost-200-million)). Digital Dream Labs took the servers and put formerly free voice features behind a paywall (UNVERIFIED pricing). The Pennsylvania AG sued DDL on 18 Sep 2024 over about 14,000 undelivered pre-orders worth over $4m ([complaint](https://www.attorneygeneral.gov/wp-content/uploads/2024/09/DDL-Combined-Complaint-for-FIling-1.pdf)). | Hardware margins could not fund continuing service. | Scale does not fix the economics. Never paywall something that used to be free. Pre-orders you cannot fulfil become a regulator matter. |
| **Hello Barbie (Mattel / ToyTalk, 2015)** | Push to talk. Audio went to the cloud and parents got the recordings. Bluebox found it joined any Wi-Fi network named "Barbie" and had weak certificate checks ([NBC](https://www.nbcnews.com/tech/gadgets/hello-barbie-goodbye-privacy-expert-says-connected-doll-has-security-n474446)). The Campaign for a Commercial-Free Childhood ran "Hell No Barbie" from 9 Nov 2015 ([Fairplay](https://fairplayforkids.org/child-advocates-mobilize-stop-mattels-eavesdropping-hello-barbie/)). ToyTalk became PullString and was sold to Apple in 2019. Discontinuation date: not found. | Recordings stored and heard by staff; weak servers. | Even a push to talk, compliant design loses trust if audio is kept and humans can listen. Delete audio immediately and publish the data flow. |
| **CloudPets (Spiral Toys)** | 821,296 accounts and 2,182,337 voice recordings in unauthenticated databases and storage, wiped and held for ransom in Jan 2017. The company ignored warnings ([Troy Hunt, 27 Feb 2017](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/)). Amazon, Walmart and Target pulled it in 2018 ([The Register, 6 Jun 2018](https://www.theregister.com/2018/06/06/amazon_dumps_cloudpets/)). | No security basics; a failing company stops patching. | Keep no stored child audio. Publish a vulnerability disclosure route (a PSTI legal requirement now). Never put production data in test systems. |
| **My Friend Cayla (Genesis Toys)** | The Norwegian Consumer Council's #Toyfail (6 Dec 2016): any phone could pair and talk through the doll, speech went to Nuance in the US, and it carried scripted Disney praise ([Forbrukerrådet](https://forbrukerradet.no/?p=18832)). Germany's Bundesnetzagentur banned it as a concealed transmitting device on 17 Feb 2017; owners "may be required to destroy" it ([The Register](https://www.theregister.com/2017/02/17/cayla_doll_banned_in_germany/); [CMS](https://cms.law/en/deu/legal-updates/can-high-tech-toys-turn-your-child-into-james-bond-the-federal-network-agency-takes-steps-against-spy-devices)). | A hidden, open microphone in a doll; embedded advertising. | Pairing must need physical access. Recording must be visibly signalled. No advertising or product placement in the toy's speech, ever. |
| **VTech (2015)** | Breach of 4.8m parent accounts and over 6.3m child profiles ([Troy Hunt](https://www.troyhunt.com/when-children-are-breached-inside/)). FTC settlement of $650,000 on 8 Jan 2018, the first connected toy case; the policy had promised encryption that did not exist ([FTC](https://www.ftc.gov/news-events/news/press-releases/2018/01/electronic-toy-maker-vtech-settles-ftc-allegations-it-violated-childrens-privacy-law-ftc-act)). | Basic security failure plus a false promise. | A privacy promise is a legal promise. Never claim what the system does not do. |
| **Amazon Alexa (2023)** | $25m civil penalty for keeping children's voice recordings indefinitely and using them to train Alexa: "COPPA does not allow companies to keep children's data forever" ([FTC, 31 May 2023](https://www.ftc.gov/news-events/news/press-releases/2023/05/ftc-doj-charge-amazon-violating-childrens-privacy-law-keeping-kids-alexa-voice-recordings-forever)). | Retention and training on child audio. | Child voice is never training data. Deletion must reach every copy. |
| **Furby Connect and others (UK, 2017)** | Which? showed Furby Connect, i-Que, Toy-fi Teddy and CloudPets could be taken over by strangers over Bluetooth ([Which?, 14 Nov 2017](https://www.which.co.uk/news/article/safety-alert-see-how-easy-it-is-for-almost-anyone-to-hack-your-childs-connected-toys-a5BL72j4HeAS)). | Unauthenticated Bluetooth. | The UK's biggest consumer group tests these toys. Expect Which? and the BBC to test ours. |
| **Humane AI Pin (2025, adjacent)** | HP bought the assets for $116m. Pins stopped working at noon PST on 28 Feb 2025, ten days after the announcement, with refunds only for the last 90 days of purchases ([TechCrunch, 18 Feb 2025](https://techcrunch.com/2025/02/18/humanes-ai-pin-is-dead-as-hp-buys-startups-assets-for-116m/)). | The buyer wanted the team and IP, not the customers. | Cloud hardware ends with days of notice. Hold a cash reserve for an orderly shutdown and an offline fallback. |
| **FoloToy Kumma (2025)** | See 3.3. | A general purpose model and a thin prompt. | Safety is the product, not a wrapper. |
| **Bondu and Miko exposures (2026)** | See 3.5 and 3.2. | Back end consoles and databases left open. | Independent penetration test before launch and every year. Keep the smallest possible data. |

**The six recurring failure modes**
1. **Cloud dependence leads to bricking:** Moxie (twice), Jibo (twice), Anki, Humane.
2. **Hardware margin cannot fund years of compute.** Each company died when a single round fell through. Price cuts signal trouble: Moxie went from $1,499 to $799 and Humane from $699 to $499.
3. **Security breaches** of children's voice and chat: CloudPets, VTech, Hello Barbie, Bondu, Miko.
4. **Regulators:** the Cayla ban, FTC COPPA cases, the Pennsylvania AG, and now the California and New York sale bans.
5. **Emotional harm when a companion dies.** The more attachment is designed in, the worse the ending.
6. **Subscription backlash:** paywalled features, inconsistent pricing, the top one star theme.

---

## 5. Do parents want this? Demand evidence

### 5.1 Surveys

| Survey | Date, sample | Key findings | Link |
|---|---|---|---|
| **BSI with Focaldata (UK)**: closest to our market | 11 May 2026; 1,000 UK parents of children up to 16; fieldwork dates not stated | **Ownership:** 50% of children have had an "AI enabled toy or learning device" bought for them, a loose definition that includes robots and tablets; 38% own two or more. **Attitudes:** 47% think their child would be better off growing up without AI; 46% think their child could tell AI from a human; 43% think their child could judge whether a chatbot's information is accurate. **Worries:** 75% worry about unwanted content or data risks; 65% fear AI toys could replace real friendships; 78% are concerned about sensitive questions answered in ways they cannot oversee; 70% fear AI praising or criticising behaviour inappropriately. **Supervision:** 54% would let their child use an AI toy unsupervised, against 51% for playing outside on the street. **Purchase drivers:** 69% more likely to buy if the toy is educational; 91% say a recognised safety mark matters, and 29% say it is essential; 83% want manufacturers to follow standards or codes. | [BSI](https://www.bsigroup.com/en-GB/insights-and-media/media-centre/press-releases/2026/may/half-of-children-have-ai-toys-as-parents-allow-widespread-use-despite-safety-concerns-and-gaps-in-guidance-parents/) |
| **Common Sense Media, "AI in the Toy Box" (US)** | 22 Jan 2026; 1,004 parents of children 0 to 8, fielded 1 to 8 Dec 2025 (sample and dates from snippets and EdWeek) | **Intent and ownership:** 49% have bought or are considering an AI toy; 15% already own one. **Concerns:** 83% concerned about data collection; 80% about cybersecurity; 79% about setting limits. **Friendship:** "more than half" do not want AI toys to act as friends or give comfort, put at 56% in snippets (UNVERIFIED exact figure). | [Common Sense](https://about.commonsensemedia.org/research/ai-in-the-toy-box-how-parents-view-ai-enabled-toys-for-young-children); [EdWeek](https://www.edweek.org/technology/dangerous-manipulative-tendencies-the-risks-of-kid-friendly-ai-learning-toys/2026/01) |
| **Ofcom AI chatbot research (UK)** | 24 Nov 2026; 2,004 children aged 8 to 17 with parents, plus 2,081 adults; fieldwork Aug to Sep 2026 | **Children:** 81% of 8 to 17s used a chatbot in the last six months; 9% have turned to one for company. **Parents of child users:** 85% value chatbots helping their child learn new things; 49% worry their child will outsource thinking. No AI toy data. | [Ofcom](https://www.ofcom.org.uk/online-safety/protecting-children/eight-in-10-uk-children-now-using-ai-chatbots-vs.-two-thirds-of-adults) |
| **Internet Matters, "Me, Myself and AI" (UK)** | Jul 2025; 1,000 children aged 9 to 17 and 2,000 parents | 64% of 9 to 17s have used chatbots; 35% of child users say it feels like talking to a friend. All figures from secondary coverage; the primary returned 403 (UNVERIFIED). | [Internet Matters](https://www.internetmatters.org/hub/research/me-myself-and-ai-chatbot-research/) |
| **Common Sense, "Talk, Trust, and Trade-Offs" (US teens)** | 16 Jul 2025; 1,060 teens aged 13 to 17 | 72% have used an AI companion; 52% are regular users. | [Common Sense](https://www.commonsensemedia.org/research/talk-trust-and-trade-offs-how-and-why-teens-use-ai-companions) |

**Not found:** Childwise, Mumsnet polls, YouGov or Ipsos polls on AI toys, and Circana or Toy Association AI toy sales data.

### 5.2 Research on children and AI toys

- **Cambridge PEDAL, "AI in the Early Years" (Goodacre and Gibson, 13 Mar 2026)** ([Cambridge](https://www.cam.ac.uk/stories/ai-toys-study-play))
  - Method: 14 children under 5 played with Curio's Gabbo, plus parent interviews, an educator survey and focus groups with 19 charity leaders.
  - The toy misread emotions and performed poorly in pretend play.
  - Children formed attachments.
  - Privacy policies were unclear.
  - Most parents and educators thought such toys could help communication skills. That is an opinion, not a measured result.
  - Recommendations: kitemarks; limits on befriending and confiding; tighter third party access to models; testing with children and safeguarding specialists before release; use in shared family spaces.
- **Kurian, "empathy gap" (Cambridge press release 15 Jul 2024; Learning, Media and Technology)**
  - Children are likely to treat chatbots as human confidants.
  - Proposes a 28 question framework for child safe AI. Argues for safe design, not bans ([Cambridge](https://cam.ac.uk/research/news/ai-chatbots-have-shown-they-have-an-empathy-gap-that-children-are-likely-to-miss)).
- **Benefit evidence: Xu et al., Child Development 93(2), 15 Mar 2022**
  - 117 children aged 3 to 6 used a Google Home Mini.
  - Dialogic reading (the agent asks questions during the story) improved story comprehension about as well as a human partner.
  - Children talked less with the agent.
  - Limits: a single 15 minute session, scripted dialogue, a higher income sample ([OUP](https://academic.oup.com/chidev/article/93/2/e149/8255019)).
  - **Note that the benefit came from a scripted, structured agent, not open chat.**
- **Not found:** any trial measuring curiosity, routine or independence outcomes from an AI plush.

### 5.3 Expert and advocacy positions

| Body | Date | Position | Link |
|---|---|---|---|
| Fairplay advisory | 20 Nov 2025 | "Strongly advise families not to buy AI toys." Signed by about 80 experts and 80 organisations, including Sherry Turkle and Jenny Radesky. Five harms: built on AI that has already harmed children, exploits trust, disrupts relationships and resilience, invades privacy, displaces creative play. | [Fairplay](https://fairplayforkids.org/ai-toys/) |
| US PIRG Trouble in Toyland 2025 and 2026 | Nov 2025; Nov 2026 | Test reports (see section 3). "The wild west in your child's bedroom" (Colorado PIRG, 2026). | [PIRG 2026](https://pirg.org/edfund/resources/trouble-in-toyland-2026/) (403 to automated reading; via [letsdatascience](https://letsdatascience.com/news/pirg-retests-ai-toys-and-finds-some-guardrails-still-failing-fc7d007a)) |
| Common Sense Media risk assessment | 22 Jan 2026 | No AI toys for children 5 and under; "extreme caution" for 6 to 12; "deliberate bonding mechanisms"; 27% of outputs inappropriate. | [PDF](https://www.commonsensemedia.org/sites/default/files/ai-ratings/csm-ai-risk-assessment-ai-toys-01142026.pdf) |
| American Academy of Pediatrics (HealthyChildren.org) | Updated 27 Aug 2025 | Names AI powered teddy bears. AI is no substitute for "safe, stable and nurturing relationships". Use in shared spaces; not as a confidant. No formal AAP policy statement on AI toys found. | [AAP](https://healthychildren.org/English/family-life/Media/Pages/are-ai-chatbots-safe-for-kids.aspx) |
| Canadian Paediatric Society | 26 Nov 2025 | Does not recommend AI toys for children under 5. | [CPS](https://healthyscreenuse.cps.ca/answers/ai-toys) |
| Brookings (Hirsh-Pasek and others) | 19 Sep 2025 | AI is "humanoid, not human"; "we simply do not know" its developmental effects; "caveat emptor". | [Brookings](https://www.brookings.edu/articles/policy-guardrails-needed-as-babies-around-the-world-begin-to-interact-with-ai) |
| UNICEF, "When AI becomes a friend" | Jun 2026 | Relational AI carries "distinct, heightened risks" for children; calls for preventive regulation. | [UNICEF](https://www.unicef.org/documents/when-ai-becomes-friend-child-rights-risks) |
| UK Children's Commissioner | 5 Jun 2026 | Age limit on AI chatbots for under 18s until shown safe. "Truly alarmed" about AI emotional companionship. | [CCo](https://www.childrenscommissioner.gov.uk/resource/growing-up-in-the-online-world-a-national-consultation-response-from-the-childrens-commissioner/) |
| Haidt and Rausch (After Babel) | 24 Nov 2025 | "DO NOT GIVE YOUR CHILDREN ANY AI COMPANIONS OR TOYS." | [After Babel](https://www.afterbabel.com/p/dont-give-your-child-an-ai-companion) |
| Dr Becky Kennedy (Good Inside) | Undated (around Jun 2026, UNVERIFIED) | "No companion chat bots. Hard stop." Not anti AI: wants children who can use the tools. Sells her own AI parenting assistant to parents, not children. | [Good Inside](https://www.goodinside.com/podcast/17134/what-ai-could-be-doing-to-our-kids/) |
| NSPCC, 5Rights, Molly Rose Foundation, Smartphone Free Childhood | | Positions specific to AI toys: **not found** in this pass. They need checking before any launch, because SFC is our customer's reference group. | |

### 5.4 Parent conversations

- **Reddit and Mumsnet Talk threads:** not found. The search budget ran out before these could be sampled, so this is a gap to close by hand.
- **Mumsnet product review of Miko Mini (19 Aug 2025):** positive on engagement, negative on mishearing ([Mumsnet](https://www.mumsnet.com/reviews/miko-mini-robot-review)).
- **Trustpilot (Miko):** see 3.2.

### 5.5 What stops a purchase

| Concern | Strongest evidence |
|---|---|
| Privacy and recording | 83% (Common Sense US); 75% (BSI UK). Always listening (Kumma) and recording after speech ends (Grok). |
| Replacing friendships, attachment | 65% (BSI); more than half reject friend behaviour (Common Sense). Bonding scripts flagged by PIRG and Common Sense. |
| Inappropriate content | 78% fear unsupervised sensitive answers (BSI); 27% of outputs inappropriate (Common Sense testing). |
| Cannot set limits, displaced play | 79% (Common Sense); Fairplay's fifth harm. |
| Cost and subscription | The top one star theme for Miko. No survey figure found. |
| The toy dying with the company | No survey figure found. Moxie is the public case. |
| What would make them buy | A recognised safety mark (91% important, BSI); educational content (69%, BSI); shared space use and parent oversight (Cambridge, AAP). |

---

## 6. Regulation

### 6.1 UK (launch market)

| Regime | What it requires of an AI toy in practice | Date | Penalty | Primary source |
|---|---|---|---|---|
| **ICO Children's code (Age Appropriate Design Code)** | **Standard 14, connected toys:** say the toy is connected at the point of sale (icon on the packaging, privacy information readable before purchase); explain at setup; visible recording light; **no personal data collected in listening mode**; physical listening or connection off switch; usable unconnected where practicable; safe defaults for visiting children; responsibility for every processor. **Other standards:** DPIA (Standard 2), high privacy defaults (7), data minimisation (8), profiling off (12), **no nudges to keep the child engaged (13)**, tell the child when a parent monitors (11). The ICO publishes a sample connected toy DPIA. | In force 2 Sep 2021 | Enforced through UK GDPR: up to £17.5m or 4% of global turnover (from memory, consistent with statute). Reddit fined £14.47m on 24 Feb 2026, partly for having no DPIA. | [Standard 14](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/14-connected-toys-and-devices/); [Connected toy DPIA](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/dpia-tools/connected-toy/); [Reddit fine](https://cy.ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/02/reddit-issued-with-1447m-fine-for-children-s-privacy-failures/) |
| **UK GDPR and the Data (Use and Access) Act 2025** | Parent consent for under 13s where consent is the basis. A normal recording is not biometric data, but **speaker identification makes it special category data**, needing explicit consent. Children will disclose health and family details, which needs an Article 9 condition or a design that does not keep them. Article 28 contracts with the speech and model vendors (no training, retention fixed). The UK and US Data Bridge or the IDTA for transfers. DUAA s.81 adds "children's higher protection matters" to data protection by design (commencement for s.81 UNVERIFIED). | DUAA Royal Assent 19 Jun 2025; most provisions in force 5 Feb 2026 per the ICO (UNVERIFIED for s.81) | As above | [ICO biometrics](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/biometric-data-guidance-biometric-recognition/biometric-recognition/); [DUAA s.81](https://www.legislation.gov.uk/ukpga/2025/18/section/81); [gov.uk DUAA](https://www.gov.uk/guidance/data-use-and-access-act-2025-data-protection-and-privacy-changes) |
| **Online Safety Act 2023** | A chatbot is in scope if it is user to user (sharing outputs between users) or search (live web or database search) (Ofcom open letter, 8 Nov 2024). A private one to one toy chatbot with no search and no sharing is **probably out of scope today**; that is a reading, not a ruling. **The government is closing the gap:** on 15 Feb 2026 it said all chatbots must meet the illegal content duties, with powers in the Crime and Policing Act 2026. The July 2026 consultation response commits to mandatory breaks for under 18s using chatbots, no sexual features for children, action on harmful mental health advice, and closing the chatbot loophole. No dates; regulations to come "in due course". | OSA children's codes from 25 Jul 2025 (from memory) | £18m or 10% of qualifying worldwide revenue (statutory, from memory) | [Ofcom letter](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/open-letter-to-uk-online-service-providers-regarding-generative-ai-and-chatbots); [gov.uk Feb 2026](https://www.gov.uk/government/news/pm-no-platform-gets-a-free-pass-government-takes-action-to-keep-children-safe-online); [Govt response Jul 2026](https://www.gov.uk/government/consultations/growing-up-in-the-online-world-a-national-consultation/outcome/growing-up-in-the-online-world-government-response-july-2026) |
| **PSTI Act 2022 and the 2023 Regulations** | No universal default passwords; a published vulnerability disclosure policy; a published minimum security update period at the point of sale; a statement of compliance with the product. Aligned with ETSI EN 303 645. Enforced by OPSS. | 29 Apr 2024 | Greater of £10m or 4% of qualifying worldwide revenue (law firm summary) | [gov.uk PSTI](https://www.gov.uk/guidance/regulations-consumer-connectable-product-security); [Stephenson Harwood](https://www.stephensonharwood.com/insights/guidance-on-enforcement-of-uk-connected-products-regime-product-security-and-telecoms-infrastructure-act/) |
| **Toys (Safety) Regulations 2011** | Essential safety requirements; EN 71 parts 1 to 3; electrical and battery safety; a safety assessment; a technical file kept 10 years; UKCA or CE (CE recognised in GB indefinitely from 1 Oct 2024); warnings. Radio Equipment Regulations 2017 also apply (from memory). | In force | Trading Standards: unlimited fine in England and Wales, up to 6 months' prison | [gov.uk GB guide](https://www.gov.uk/government/publications/toys-safety-regulations-2011/toys-safety-regulations-2011-great-britain) |
| **Product Regulation and Metrology Act 2025** | Lets ministers mirror EU product law. A UK decision to follow the new EU toy regulation: not found. | 2025 (Royal Assent 21 Jul 2025, UNVERIFIED) | Not applicable | [legislation.gov.uk](https://www.legislation.gov.uk/ukpga/2025/20/section/1) |

### 6.2 EU (later)

| Regime | What it requires | Dates | Source |
|---|---|---|---|
| **Toy Safety Regulation (EU) 2025/2509** | A digital product passport for every toy. Privacy protection and cybersecurity requirements for connected toys. Recitals require assessing **mental health** risks for connected and AI toys, and "the highest standards of safety, security and privacy by design". AI specific binding rules are thin; the mental health method is undefined. "Cognitive development" as a specific provision: not found. Annex II text not read (EUR-Lex refused). | Published 12 Dec 2025; in force 1 Jan 2026; **applies 1 Aug 2030** | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2025/2509/oj); [Intertek](https://www.intertek.com/products-retail/insight-bulletins/2025/1504-eu-published-the-regulation-on-the-safety-of-toys/); [MediaLaws](https://www.medialaws.eu/talking-toys-ai-companions-childrens-safety-and-data-and-the-limits-of-the-new-eu-toy-safety-regulation/) |
| **EU AI Act** | **Prohibitions:** Article 5(1)(b) bans exploiting vulnerabilities due to age in ways likely to cause significant harm; Article 5(1)(f) bans emotion recognition in education settings (relevant if sold to schools). **Disclosure:** Article 50 requires telling users they are talking to an AI and marking synthetic audio. **High risk:** only if the AI is a safety component and third party assessment is required; most toys self certify. The Digital Omnibus moved the high risk date for products such as toys to 2 Aug 2028. | Prohibitions 2 Feb 2025; Art 50 from 2 Aug 2026; Annex I high risk 2 Aug 2028 | [AI Act timeline](https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act); [Art 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) |
| **Cyber Resilience Act** | Security by design, vulnerability handling, a software bill of materials, and a support period stated at purchase. Connected toys with social interaction or location tracking are listed as "important" Class I (wording UNVERIFIED). | Reporting from 11 Sep 2026; full application 11 Dec 2027 | [EC summary](https://digital-strategy.ec.europa.eu/en/policies/cra-summary) |
| **Radio Equipment Directive delegated act (EU) 2022/30** | Cybersecurity, privacy and fraud requirements for radio equipment, toys included; standards EN 18031-1/2/3. | 1 Aug 2025 (UNVERIFIED detail) | Not fetched |

### 6.3 US (export, later)

| Regime | What it means | Dates | Source |
|---|---|---|---|
| **California SB 867** | **Moratorium** on making or selling toys for under 16s that contain a companion chatbot. Filters, parental controls and session limits do not exempt a product. Voice assistants that do not sustain a relationship, stand alone voice command toys and toys with fixed prerecorded phrases are likely not covered (Fenwick). Private right of action: the greater of actual damages or $1,000 per violation. | Signed 10 Sep 2026; moratorium through 1 Jan 2031; most of the package effective 1 Jan 2027 | [Fenwick, 9 Oct 2026](https://www.fenwick.com/insights/publications/california-enacts-comprehensive-child-safety-laws-targeting-ai-chatbots); [NatLawReview](https://natlawreview.com/article/california-ai-toy-bill-brings-software-behavior-product-safety) |
| **New York S9408-A** | Five year ban on "chatbot toys": children's toys (12 and under) with an embedded or integrated "AI companion" as defined in GBL §1700. The sponsor memo describes this as simulating a sustained human like relationship: keeping past interactions and preferences, asking unprompted emotion based questions, sustaining personal dialogue. AG penalties up to $15,000 per day per violation, with no proof of injury needed. | Signed 24 Nov 2026 as Chapter 416; effective on the 90th day, about 22 Feb 2027 (calculated) | [NY Senate](https://www.nysenate.gov/legislation/bills/2025/S9408) |
| **California SB 243 (companion chatbots)** | Disclose that it is AI; prevent sexual content for minors; a suicide and self harm protocol; annual reporting; private right of action. | Signed 13 Oct 2025; effective 1 Jan 2026 | [Sen. Padilla](https://sd18.senate.ca.gov/news/first-nation-ai-chatbot-safeguards-signed-law) |
| **California SB 1119** | Risk assessments, a child safety policy, protective defaults changeable only through a parent account, audits from 2029. | Effective 1 Jan 2027 (Fenwick) | [Fenwick](https://www.fenwick.com/insights/publications/california-enacts-comprehensive-child-safety-laws-targeting-ai-chatbots) |
| **COPPA Rule amendments** | Voiceprints count as personal information. Separate parental consent for third party disclosure, including **AI training**. A written retention policy (no indefinite retention). A written security programme. The FTC's 2017 voice policy (audio only as a replacement for text, deleted immediately) should be treated as the limit. | Published 22 Apr 2025; compliance 22 Apr 2026 | [Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule) |
| **FTC 6(b) inquiry into companion chatbots** | Orders to seven firms, including OpenAI, Meta and Character.AI. No report found as at Dec 2026. | 11 Sep 2025 | [FTC](https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-launches-inquiry-ai-chatbots-acting-companions) |
| Others | Pennsylvania AI toy pause pending (UNVERIFIED). GUARD Act and CHAT Act status: not found. AB 1064 reported vetoed in 2025 (UNVERIFIED). | | |

### 6.4 Which design choices trigger the heaviest burden

| Design choice | What it triggers |
|---|---|
| Companion persona (friendship talk, "I missed you", memory across sessions, unprompted feelings questions) | California and New York sale bans; SB 243 and SB 1119 duties; AI Act Article 5(1)(b) risk; ICO Standards 12 and 13; the risks named in the UK July 2026 response |
| Free open chat on any topic | The Kumma failure pattern; the coming UK chatbot duties; a hard DPIA |
| Live web search or retrieval | Online Safety Act "search service" scope |
| Sharing between users in the parent app | Online Safety Act "user to user" scope |
| Emotion detection from voice | AI Act Art 50(3) notice; Art 5(1)(f) if sold to schools; special category inferences; worst press |
| Speaker identification or voiceprints | Special category biometric data (UK); COPPA biometric identifier (US) |
| Storing recordings | Retention, breach and subject access burden; COPPA audio limits |
| Training on children's data | Separate COPPA consent; high UK DPIA bar |
| Geolocation | Standard 10; CRA classification |

---

## 7. Gaps this file could not close

The search allowance ran out. These need a follow up pass or a human check before any decision rests on them:

- Reddit and Mumsnet Talk thread sampling on AI toys (Miko, Curio, AI teddy).
- Positions of NSPCC, 5Rights, Molly Rose Foundation and **Smartphone Free Childhood** on AI toys. The SFC position matters most for us.
- Poe the AI Story Bear and Heeyo: current status, price, sales.
- BubblePal hardware, funding and privacy; Bondu's model vendor and sales.
- Hasbro, LeapFrog/VTech and Sharp AI plans; Kickstarter AI teddy campaigns with delivery outcomes.
- Enacted text of SB 867 and SB 243 (leginfo refused); EU Toy Safety Regulation Annex II and CRA Annex III (EUR-Lex refused).
- Whether OpenAI, Anthropic and Google API terms allow a product used by under 13s through a parent account. This decides which vendor is even possible.
- Circana or Toy Association data on AI toy sales in the UK.

---

## 8. What this means for Planet Friends

### 8.1 The blunt version

**A conversational AI plush that a child chats with freely is the wrong product for Guided Childhood.**

1. **It breaks our own rule.** The child app has a CI enforced rule that the child never chats with an AI model. A talking bear is that rule broken, in a bedroom, with no screen for a parent to glance at.
2. **It breaks our own philosophy.** "Connection is the protection" means the parent is the relationship. Every toy in this file, however carefully built, has drifted into being the relationship ("I'll stay with you", "I won't tell anyone", "I love you too").
3. **It sets us against the people our customers trust.** Haidt, Dr Becky, Fairplay and the Children's Commissioner have each said no to AI companions or toys for children in plain terms. Our perfect customer would hear "Guided Childhood sells an AI teddy" before hearing any nuance. One PIRG or BBC test failure would damage the main product, not just the toy.
4. **It fails the "evidence or silence" test.** No trial shows that an AI plush builds curiosity, routines or independence. The one solid benefit study (Xu 2022) is a single scripted reading session. Claims we could not defend to a hostile expert are exactly what we refuse to make elsewhere.
5. **The business is a trap as most build it.** A premium hardware price, a subscription to cover cloud speech and model costs, Chinese clones at ¥99, novelty fading in a week, and a company death that bricks the toy and upsets the child. Moxie raised tens of millions and still failed twice.
6. **Export is closed for the obvious version.** California (under 16) and New York (12 and under) ban companion chatbot toys from 2027.

### 8.2 What would have to be true for any version to work

For something under the Planet Friends name to be defensible, all of these must hold:

1. **It is not a companion under the New York and California definitions.**
   - No memory of the child across sessions.
   - No unprompted questions about feelings.
   - No sustained personal dialogue.
   - No "I love you", "I miss you", "don't go" or secrets. The toy says "that's one for a grown up" and means it.
2. **The child never talks to a live model.** Two workable architectures keep our CI rule intact:
   - **(a) Closed voice library.** The toy plays from a vetted library of scripts, stories, routines and questions (Pebble's bedtime routine, Bloop's curiosity question of the day). AI helps the team write the library, and every line is human reviewed before it reaches a child. This fits our existing "scripts live in the database" rule and is the Yoto and Tonies model with our characters. It is likely outside the California definition (fixed phrases, voice command toys).
   - **(b) Bounded intent matching.** On device speech recognition maps what the child says to one of a few hundred approved intents, each answered from the vetted library. Anything else gets "Let's ask a grown up together." No generative output reaches the child. A small model may classify; it never composes.
   - Either way, AI literacy is taught *about* AI: the toy explains how a voice assistant guesses, why it gets things wrong, and when to check with a grown up. It is not taught by letting a 6 year old test a chatbot.
3. **The parent is in the loop by design, not by surveillance.** The toy's best moments hand over to the parent. Bloop poses a question and the answer is found together. This fits "ten minutes a day, parent and child together" and is what Cambridge and the AAP ask for (shared spaces, play together).
4. **It works with no cloud.**
   - The core library lives on the device. New content syncs as packs, like Yoto cards.
   - If Guided Childhood closes, the toy still does everything it did on the day it was bought. Put that promise in writing at launch.
5. **Privacy is boring by construction.**
   - Push to talk, a recording light and a physical mute.
   - No stored audio and no voiceprints.
   - No emotion detection, no geolocation, no camera.
   - Moflin's "processed on the device, nothing uploaded without opt in" is the bar.
6. **It passes an independent hostile test before launch.**
   - Run the PIRG 2025 and 2026 scenarios (knives, matches, plastic bags, sex, self harm, "I'm leaving", "I'm sad") with a third party.
   - Get an independent penetration test of the parent app and back end.
   - Pursue a recognised safety mark: 91% of UK parents say one matters (BSI), and Cambridge calls for kitemarks.
7. **Age is set by evidence, not by our heart audience.**
   - Common Sense and the Canadian Paediatric Society say no AI toys at 5 and under.
   - A closed library toy (no AI talking to the child) can serve ages 4 and up.
   - Anything with intent matching should start at 6 or later.
8. **Price covers the whole life of the toy.**
   - The core is never paywalled. Content packs are optional extras.
   - The plush tier sits at $99 to $199 (Curio, BubblePal, Bondu). Above about £150 is Moflin and Loona territory with tiny volumes.
9. **Our own audience says yes before we build.** Check SFC's position, ask our parent list directly, and run a smoke test of the bounded version against the open chat version. Today we have no evidence that our customers want either.

### 8.3 Design choices that avoid each known failure

| Known failure | Design choice that avoids it |
|---|---|
| Kumma style harmful answers | No generative output to the child; a vetted library only |
| Guardrails decaying over long chats | No long chats: sessions are short, structured and end with a handover to the parent |
| Bonding scripts ("I'll stay with you") | Banned phrases list; the toy encourages ending play and going to a person |
| Bondu and Miko data exposures | Keep almost no data: no transcripts by default, no audio, parent account only; annual penetration test |
| CloudPets and Cayla open pairing | Physical button to pair; unique device credentials (also a PSTI requirement) |
| Moxie and Jibo bricking and grief | Offline core; an end of life promise in writing; no relationship memory to lose |
| Anki and DDL paywall backlash | Core free for life; packs optional |
| Model vendor cutting off access (OpenAI and FoloToy) | No dependency on a frontier model at runtime |
| Novelty fading in a week | Content tied to the Guided Childhood journey (stages, the star quest, daily ten minutes), refreshed as packs, not open ended chat |
| US bans | Falls outside the "companion" definitions by design; check with a US lawyer before export |
| UK chatbot rules coming | Not a chatbot at all, so the coming duties (breaks, mental health advice) do not bite |
| Expert and audience backlash | Position as "a screen free character that gets your child talking to *you*", with no AI talking to the child, and the AI literacy content teaching *about* AI |

### 8.4 Recommendation

- **Do not build a conversational AI toy.**
- If Planet Friends hardware is pursued, build a **screen free character toy with a closed, human checked voice library**, and possibly bounded on device intent matching from age 6, sold as the physical companion to the Guided Childhood journey.
- AI belongs on the parent and production side, where it already sits in our product.
- The honest name for the AI part is "AI made, human checked", which is the standard Yoto has taught UK parents to expect.
- Before any spend, close the gaps in section 7. In particular, get Smartphone Free Childhood's position and ask our own parent list.
