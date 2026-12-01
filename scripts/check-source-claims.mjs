#!/usr/bin/env node
// WHAT THE SOURCES ACTUALLY SAY.
//
// Every claim below was checked against its PRIMARY document on 11 September
// 2026 by four adversarial verifiers, one per source cluster. They returned 14
// confirmations, 14 corrections and 4 demotions on a lesson that had already
// been applied to production, which is the argument for this file existing:
// the module contract checks structure, the council checks density, and
// neither of them can tell whether a number is true.
//
// The worst one was not a number. We told teachers, on a slide, that a computer
// reader is barred from the GCSE English Language reading paper. JCQ says the
// exact opposite by name, and the bar falls on a HUMAN reader, and on sections
// rather than whole papers. A SENCO could have been told that.
//
// So each entry here is a sentence we must never say again, or one we must
// keep saying, pinned to the source that settles it. Add to it whenever a
// verification pass corrects something: a correction that lives only in a
// commit message comes back the next time someone rewrites the slide.
//
// A CLAIM MAY BE A REGEXP, and three of them are, all for the same reason
// (21 September 2026). Some claims were pinned to a capitalised string, which
// attested two things at once: the claim, and the decision to shout it. The
// must batch in migrations 326 to 336 overruled the shouting on accessibility
// grounds, E34 and the BDA style guide, which rule out capitals for emphasis
// for dyslexic readers. On ks3-24 slide 12 that is not a close call: it is the
// slide written for the dyslexic pupil in the room, about the reader they are
// allowed in an exam, and it was set in capitals.
//
// The claim is what this file is for. The case is not, so where case was only
// emphasis those three are matched case insensitively and the words are still
// required exactly. Use a string everywhere else: an exact match is the
// stronger guard and most of these claims turn on the exact words.
import fs from 'node:fs'

// A claim holds if the string appears, or if the RegExp matches.
const holds = (hay, claim) => (claim instanceof RegExp ? claim.test(hay) : hay.includes(claim))
const show = claim => (claim instanceof RegExp ? claim.source : claim)

// A standalone lesson (schools/lib/taster.ts) lives in content/standalone, and
// its claims are held to the same standard as the scheme's.
const M = f => JSON.parse(fs.readFileSync(fs.existsSync(`content/modules/${f}.json`) ? `content/modules/${f}.json` : `content/standalone/${f}.json`, 'utf8'))
const KS3_24 = 'ks3-24-is-it-doing-my-thinking'
const KS3_22 = 'ks3-22-when-an-ai-acts-like-a-friend'
const KS2_25 = 'ks2-25-stay-the-maker'
const KS3_10 = 'ks3-10-mood-and-screens'
const KS3_11 = 'ks3-11-social-workarounds'
const KS4_17 = 'ks4-17-sextortion'
const SA_PROBLEM = 'what-problem-would-you-solve'
const SA_ENTRE = 'could-you-be-an-entrepreneur'
const SA_GLASSES = 'should-people-wear-smart-glasses'
const KS4_16 = 'ks4-16-consent-images-law'
const KS4_18 = 'ks4-18-radicalisation-misogyny'
const KS2_07 = 'ks2-07-privacy-reputation'

// [module, source, never | null, always | null, why]
const CLAIMS = [
  // JCQ, Access Arrangements and Reasonable Adjustments 2025/26, March 2026 amended
  [KS3_24, 'JCQ', 'Nobody may read it aloud', null,
   'reversed: JCQ permits a computer reader in a paper testing reading'],
  [KS3_24, 'JCQ', 'construct relevance, computer reader', null,
   'construct is not JCQ language and the doctrine attaches to human readers'],
  [KS3_24, 'JCQ', 'Allowed, because reading is not what maths measures', null,
   'the permission does not hinge on what the paper measures'],
  // Case insensitive since 21 September 2026: the capitals were emphasis and
  // E34 took them off this slide of all slides. The rule is what is attested.
  [KS3_24, 'JCQ', null, /computer reader is allowed/i, 'the rule that actually exists'],
  [KS3_24, 'JCQ', null, /human reader is not allowed/i, 'the half that is barred'],
  [KS3_24, 'JCQ', null, '50 percent extra time', 'what a barred candidate gets instead'],
  [KS3_24, 'JCQ', null, 'sections, not whole papers', 'the scope of the bar'],

  // Bastani et al, PNAS 122(26) e2422633122, 2025
  [KS3_24, 'Bastani', 'came out ahead', null,
   'no arm beat the control. The hints arm was indistinguishable from it'],
  [KS3_24, 'Bastani', 'and kept it', null, 'implies retained gain, which the paper denies'],
  [KS3_24, 'Bastani', 'did best on the exam', null, 'false premise, nobody did best'],
  [KS3_24, 'Bastani', 'Years 10 and 11', null,
   'the sample was Turkish grades 9 to 11, roughly ages 14 to 17'],
  [KS3_24, 'Bastani', 'hints only removed the harm', null,
   'the paper says largely mitigated, and observes no positive effect'],
  [KS3_24, 'Bastani', null, 'aged about 14 to 17', 'the real age band'],
  [KS3_24, 'Bastani', null, 'no positive effect observed', 'the limit the paper states itself'],
  [KS3_24, 'Bastani', null, 'measure performance rather than learning',
   'the practice figures were scored with the tool still in hand'],
  [KS3_24, 'Bastani', null, 'e2422633122', 'the article locator, so the claim is findable'],
  [KS3_22, 'Bastani', 'harm disappearing when guardrails', null, 'same overstatement, other module'],
  [KS3_22, 'Bastani', 'guardrails removed the harm', null, 'same overstatement, other module'],

  // Oxford University Press, Navigating AI in Education, 9 June 2026
  [KS3_24, 'OUP', 'Three thousand pupils', null,
   'the 72 percent is from the 704 pupil qualitative strand, not the 3,100 survey'],
  [KS3_24, 'OUP', 'offered AI during a piece of school work', null,
   'it was a paragraph about AI inside a study, not ordinary schoolwork'],
  [KS3_24, 'OUP', null, '704 pupils across 20 schools', 'the real base'],
  [KS3_24, 'OUP', null, 'ceiling rather than the everyday rate',
   'demand characteristics: the setting plausibly inflates the decline rate'],
  [KS3_24, 'OUP', null, 'Teaching the AI Native Generation',
   'the 62 percent belongs to the October 2025 report, not this one'],

  // Ofcom, Children and Parents: Media Use and Attitudes Report 2025/26, 21 May 2026
  [KS3_24, 'Ofcom', 'failed the test', null, 'it was one image, not a test with a pass mark'],
  [KS3_24, 'Ofcom', 'Media Use and Attitudes, May 2026', null, 'incomplete title and date'],
  [KS3_24, 'Ofcom', null, 'Media Use and Attitudes Report 2025/26', 'the full title'],
  [KS3_24, 'Ofcom', null, 'do not say children your age',
   "Ofcom's base is 13 to 17, and a Year 7 class sits below it"],

  // Rozenblit and Keil 2002, Mills and Keil 2004
  [KS3_24, 'Keil', 'fall sharply', null, 'unquantified. It is a medium effect, d about 0.49'],
  [KS3_24, 'Keil', 'Most hands go up', null, 'd of 0.49 does not license most on a single item'],
  [KS3_24, 'Keil', null, '1 to 7 scale', 'their instrument, which is not our out of 5 drill'],
  [KS3_24, 'Keil', null, 'No study covers 11 to 13', 'this class is an inference, not a finding'],

  // ks2-25. The KS2 lesson makes a DIFFERENT argument on purpose, and the line
  // it must not cross is the one the KS3 lesson stands on. Bastani is 14 to 17
  // at one Turkish school and has nothing to say about a Year 4 class, so it
  // appears in this module exactly once, in the evidence base, marked as out of
  // scope. Anything that reads like the KS3 claim has crossed the line.
  [KS2_25, 'Bastani', '17 percent', null,
   'the exam grade result is 14 to 17 year olds and must never be taught to this age group'],
  [KS2_25, 'Bastani', '48 percent', null, 'same trial, same age problem'],
  [KS2_25, 'Bastani', '127 percent', null, 'same trial, same age problem'],
  [KS2_25, 'Bastani', null, 'deliberately NOT used here',
   'the one mention is the note recording that it is out of scope. Losing that note loses the reason'],
  [KS2_25, 'Keil', null, 'works in steps',
   'the effect is weak or absent for facts and procedures, so the drill must name a mechanism'],
  [KS2_25, 'Keil', 'Most hands go up', null, 'd is about 0.49, which does not license most'],
  [KS2_25, 'metaphor', null, 'It is an analogy, not a finding about brains',
   'the muscle line is a picture, and the teacher notes have to keep saying so'],

  // The V1 evidence pass, 24 September 2026 (migrations 344 to 347).
  // Orben and Przybylski, Nature Human Behaviour 3, 173 to 182, 2019
  [KS3_10, 'Orben', 'What showed up as mattering more was what you do', null,
   'the Oxford study never measured what you do on a screen; sleep, breakfast and bullying had the bigger links'],
  [KS3_10, 'Orben', 'how you use screens really does show up in the data', null, 'same misattribution, teacher script'],
  [KS3_10, 'Orben', 'it says HOW their apps make you feel is what counts', null, 'same misattribution, quiz feedback'],
  [KS3_10, 'Orben', 'the biggest studies say what young people do', null, 'same misattribution, the note that goes home'],
  [KS3_10, 'Orben', null, '355,358 young people', 'the real base, three surveys'],
  // Beyens, Pouwels, van Driel, Keijsers and Valkenburg, Scientific Reports 10, 10763, 2020
  [KS3_10, 'Beyens', 'most linked with feeling flat', null,
   'after passive use 46 percent felt better, 44 percent no different, 10 percent worse'],
  [KS3_10, 'apps', 'no app has ever asked', null, 'mood apps ask exactly that; the claim is about feeds'],
  // DSIT, Children's circumvention behaviours online, 14 July 2026; GOV.UK, 1 August 2025
  [KS3_11, 'age checks', 'It knows the age you typed in', null,
   'since July 2025 many platforms check age with more than a typed birthday'],
  [KS3_11, 'Ofcom', 'Reports from a child account are prioritised', null,
   'no source found; the law requires clear, easy reporting for children'],
  [KS3_11, 'TikTok', 'its only job is to keep you there longer', null,
   'TikTok ranks by predicted interest, and only is more than any source says'],
  [KS3_11, 'DSIT', null, "Children's circumvention behaviours online", 'the 2026 source for the statistic slide'],
  // NCA alert for education settings, April 2024, and its press release of 29 April 2024
  [KS4_17, 'NCA', 'paying never ends it', null,
   'the NCA says there is no guarantee paying stops it, and they will likely ask for more'],
  [KS4_17, 'NCA', 'it has never been the end of it', null, 'same, hard question'],
  [KS4_17, 'NCA', 'Paying is the one move that never works', null, 'same, recap'],
  [KS4_17, 'NCA', 'why paying never makes it stop', null, 'same, the note that goes home'],
  [KS4_17, 'NCA', 'often within minutes', null, 'the NCA says some cases went from first contact to blackmail in under an hour'],
  [KS4_17, 'NCA', null, 'no guarantee', "the NCA's own wording on paying"],
  [KS4_17, 'CEOP', 'The police child protection command', null,
   'CEOP is a command of the National Crime Agency, and reports go to its Child Protection Advisors'],
  [KS4_17, 'law', 'Sending an image is not a crime committed against yourself', null,
   'under 18 it is illegal to make an image even of yourself (UKCIS), so the lesson must never imply sending is not a crime'],
  // UKCIS, Sharing nudes and semi nudes: advice for education settings, March 2024
  [KS4_17, 'UKCIS', 'send, describe or forward', null,
   'UKCIS bases the response on what the DSL is told about the image, so a pupil may describe it'],
  [KS4_17, 'NCA', 'the pathway is DSL, then CEOP report', null,
   "the alert says the DSL refers a disclosure to the police and/or children's services"],
  [KS4_17, 'NCA', null, 'refers it straight away to the police', 'the referral the alert directs'],

  // What problem would you solve?, the standalone lesson, 24 September 2026.
  // WEF, The Future of Jobs Report 2025, January 2025: a survey of employers'
  // expectations, pages 26, 32 and 37, read in the original.
  [SA_PROBLEM, 'WEF', /AI (will|is going to) (take|replace|destroy) (\d|a third|half|most|millions|one in)/i, null,
   'the report attributes its job churn to every trend together and never gives a number of jobs AI will take'],
  [SA_PROBLEM, 'WEF', '92 million', null,
   'jobs displaced by every trend together, so on a wall it reads as AI taking them'],
  [SA_PROBLEM, 'WEF', 'skills will become useless', null,
   'employers expect 39 percent of core skills to change, which is not the same as becoming useless'],
  [SA_PROBLEM, 'WEF', 'WEF admits', null,
   'the report calls its survey a pioneering measurement tool, so it admits no such thing'],
  [SA_PROBLEM, 'WEF', null, 'not a measurement of the future', 'the survey is what employers expect'],
  [SA_PROBLEM, 'WEF', null, 'share of the time spent on tasks, not a count of jobs', 'what the 47 percent is a share of'],
  // Each platform's own help pages, read 24 September 2026 (undated).
  [SA_PROBLEM, 'platforms', /can earn [^.]*at 13/i, null,
   'YouTube pays under 18s only through a parent or guardian, and TikTok and Instagram money features are 18 and over'],
  [SA_PROBLEM, 'platforms', 'Instagram Bonuses are', null,
   'Bonuses are by invitation and Instagram states no age for them'],
  [SA_PROBLEM, 'platforms', null, 'YouTube only pays under 18s through a parent or guardian', 'the YouTube rule'],
  [SA_PROBLEM, 'platforms', null, "TikTok's rewards and gifts, and Instagram's gifts and subscriptions, are for over 18s", 'the TikTok and Instagram rules'],
  [SA_PROBLEM, 'platforms', null, 'Bonuses are by invitation and the pages state no age', 'the limit the lesson keeps to'],
  // Bastani et al 2025, the same trial ks3-24 rests on.
  [SA_PROBLEM, 'Bastani', null, 'say it as a borrowed result', 'maths, older pupils, so it is borrowed'],
  [SA_PROBLEM, 'Bastani', null, 'no positive effect observed', 'the limit the paper states itself'],

  // ks4-16, consent, images and the law, 25 September 2026 (migration 350).
  // legislation.gov.uk, UKCIS March 2024, RSHE July 2025, KCSIE 2026, the IWF.
  [KS4_16, 'PCA 1978', 'no exceptions', null,
   's.1A is a narrow defence for 16 and 17 year olds living together as partners, so there is one'],
  [KS4_16, 'RSHE 2025', null, 'agreeing is no defence', 'a crime even of someone who has consented'],
  [KS4_16, 'CJA 1988', null, 'the law only protects someone who did not ask for an image and did not keep it',
   'the s.160(2)(c) defence, which a received image is not left without'],
  [KS4_16, 'PCA 1978', null, 'If it looks like a real photo of someone under 18, the law treats it exactly like a photograph.',
   'a pseudo photograph is one that appears to be a photograph (s.7(7)); a cartoon is a different law'],
  [KS4_16, 'IWF', 'takes images down', null, 'the IWF works to remove an image that breaks the law, and acted on 1,175 of 1,894 reports in 2025'],
  [KS4_16, 'IWF', 'can take it down', null, 'same: it cannot promise every copy'],
  [KS4_16, 'IWF', 'free, confidential and works', null, 'same'],
  [KS4_16, 'NCA', 'never ends it', null, 'no guarantee it stops, and they will likely ask for more'],
  [KS4_16, 'CEOP', null, 'sending more is no guarantee it stops', "CEOP: don't send them anything as they will just ask for more"],
  [KS4_16, 'Madigan 2018, Mori 2022', 'single most used pressure line', null, 'nothing ranks the pressure lines'],
  [KS4_16, 'Madigan 2018, Mori 2022', null, 'Most young people have never sent one', 'about one in five or fewer have sent one'],
  [KS4_16, 'KCSIE 2026', null, 'the law exists to protect young people, not to criminalise them', 'para 557'],
  [KS4_16, 'NCA', null, "the NCA alert directs the DSL to refer it to the police and/or children's social care",
   'the referral the alert directs'],

  // ks4-18, radicalisation and misogyny, 25 September 2026 (migration 351).
  [KS4_18, 'Prevent', 'most common on ramp', null,
   'no UK source ranks misogyny, and Prevent does not record it as a category'],
  [KS4_18, 'Prevent', 'most common pipeline entrance', null, 'same'],
  [KS4_18, 'Prevent', 'most common version', null, 'same, in the parent note'],
  [KS4_18, 'DSIT 2026', null, 'Misogyny is a common way in', 'what the sources support'],
  [KS4_18, 'KCSIE 2026', 'KCSIE names misogynistic content and incel culture', null,
   'KCSIE names misogyny (paras 23, 34, 160, 193) and never incels'],
  [KS4_18, 'KCSIE 2026', 'both name misogyny and incel culture', null, 'same'],
  [KS4_18, 'RSHE 2025', null, 'the RSHE guidance names misogyny and so called incels', 'RSHE items 9 and 12'],
  [KS4_18, 'Educate Against Hate', 'one playbook and three targets', null,
   'the sources say radicalisation is like grooming; isolate, flatter, escalate is this lesson\'s own model'],
  [KS4_18, 'Educate Against Hate', /same playbook as (every|any) other grooming/i, null, 'same'],
  [KS4_18, 'the lesson', 'Attention, belonging, then isolation', null,
   'contradicted the slides; the steps are isolate, flatter, escalate'],
  [KS4_18, 'Rathje 2021', 'strongest attention fuel', null,
   'Rathje measured sharing of US political posts, not attention, and compared a few language features'],
  [KS4_18, 'Regehr 2025', 'single most engineered thing', null, 'no source for the superlative'],
  [KS4_18, 'Regehr 2025', 'the drift is the design', null, 'drift is recorded; design is not'],
  [KS4_18, 'Educate Against Hate', 'single most radicalising', null, 'judging can push someone deeper; nothing ranks it'],
  [KS4_18, 'Home Office', 'never be in trouble', null,
   'no source promises it; the DfE suggests saying you are not in any trouble, and a referral is no record'],
  [KS4_18, 'NCA', 'Paying never ends it', null, 'no guarantee paying stops the threats'],
  [KS4_18, 'NCA', 'almost always continue', null, 'they will likely ask for more'],

  // ks2-07, privacy and reputation, 25 September 2026 (migration 352). Each
  // app's own help pages, the NCSC, CEOP, Apple, YouGov 2017 and ONS 2020.
  [KS2_07, 'Snapchat, Instagram', 'you will never know', null,
   'Snapchat tells the sender about a screenshot, and Instagram blocks some'],
  [KS2_07, 'Snapchat', null, 'nobody can stop a person photographing a screen with another phone',
   "Snapchat's own safety page: a picture of the Snap with another device"],
  [KS2_07, 'Instagram, Snapchat', /only removes it from your view/i, null,
   'unsend and delete for everyone take a message out of the chat'],
  [KS2_07, 'Instagram, Snapchat', /delete only removes your copy/i, null, 'same'],
  [KS2_07, 'Instagram', null, 'Instagram keeps deleted posts for 30 days', 'Recently deleted'],
  [KS2_07, 'NCSC', 'unlock forgotten passwords', null,
   "the NCSC names a first pet's name as a security question; streets and teachers were never sourced"],
  [KS2_07, 'Apple', 'location switch', null, 'location in a photo is the camera setting, not a switch in each app'],
  [KS2_07, 'YouGov 2017', 'secondary schools, clubs', null, 'only employers are sourced as looking people up'],
  [KS2_07, 'ONS 2020', null, 'someone from their own school', 'what the ONS asked about, online bullying'],

  // Could you be an entrepreneur?, the second standalone lesson, 26 September
  // 2026. ONS Business demography 2024, ONS EMP01, DBT Business population
  // estimates 2025, HMRC Personal incomes 2023 to 2024, DWP Family Resources
  // Survey 2024 to 2025, GEM UK 2024/25, Stephan, Rauch and Hatak 2023,
  // Blanchflower and Oswald 1998, gov.uk and legislation.gov.uk, each
  // platform's own terms, Cifas and the Home Office, all read in the original.
  // The myths the lesson tests ("most fail in the first year", "pays more")
  // appear on purpose in the sort and the quiz options, so they are pinned to
  // the slides that answer them (below), not banned from the whole module.
  [SA_ENTRE, 'ONS Business demography', /\b[5-9]\d ?(%|percent|in 100) of (new )?(businesses|start ?ups) fail/i, null,
   'the popular failure figures are not the ONS ones: about 95 in 100 of the businesses born in 2019 lasted a year'],
  [SA_ENTRE, 'ONS Business demography', null, 'the figures record that a business stopped trading, not why',
   'a death on the register means it stopped trading, and the data do not say why'],
  [SA_ENTRE, 'Stephan, Rauch and Hatak 2023', /entrepreneurs are happier/i, null,
   'a little more satisfied with their work on average and no more stressed, and less happy when pushed into it'],
  [SA_ENTRE, 'Oosterbeek 2010, von Graevenitz 2010', /(reveals?|uncovers?|shows? you) (whether you have )?(a |your )?(hidden )?(talent|gift)/i, null,
   'no study shows a small try reveals a talent; the lesson says it shows what the work is like'],
  [SA_ENTRE, 'Oosterbeek 2010, von Graevenitz 2010', /(beats|better than|more than) (a|any) (personality )?quiz/i, null,
   'no study tests a small try against a quiz'],
  [SA_ENTRE, 'Cifas 2026', 'more than 13,000', null, 'Cifas says nearly 13,000; the higher figure is a secondary misreading'],
  [SA_ENTRE, 'Cifas 2026', /\b69 ?(%|percent)/, null, 'Cifas says 70 percent; 69 is a secondary misreading'],
  [SA_ENTRE, 'Cifas 2026', null, 'nearly 13,000 cases of this in the first half of 2026, up 70 percent', 'the Cifas figures, as Cifas gives them'],
  [SA_ENTRE, 'Home Office 2024', null, 'treats a child drawn in as a victim to protect',
   'financial exploitation of a child is child criminal exploitation, and the child is the victim'],
  [SA_ENTRE, 'the lesson', 'Squibb', null, 'Justin decided the lesson neither names him nor uses his figures'],
  [SA_ENTRE, 'Bjorvatn 2020', null, 'A job, a business, or both at once are all good ways to work.',
   'an entrepreneurship show that set business against school cost pupils schooling; the lesson ranks no path'],
  // What the second check against the primaries corrected on 26 September,
  // so none of it comes back.
  [SA_ENTRE, 'Stephan 2023, Stephan 2018', /what matters more is why/i, null,
   'neither source compares the motive gap with the self employed versus employee gap; why they do it also matters'],
  [SA_ENTRE, 'Zhao 2010, Rauch and Frese 2007', /quizz?es tell you (very )?little/i, null,
   'no source tests quizzes, and personality is moderately linked, so a quiz is only part of the picture'],
  [SA_ENTRE, 'Zhao 2010, Rauch and Frese 2007', /traits (help|matter) a little/i, null,
   'both meta analyses call the links moderate'],
  [SA_ENTRE, 'Blanchflower and Oswald 1998', /childhood test scores/i, null,
   'the 1958 measure was a teacher\'s personality rating at age 7'],
  [SA_ENTRE, 'gov.uk trading allowance', /first £1,000[^.]*nothing to tell HMRC/i, null,
   'the allowance counts takings before costs, and above £1,000 HMRC must be told'],
  [SA_ENTRE, 'legislation.gov.uk', 'keeps an adult responsible until 18', null,
   'no law does; the age 18 comes from the platforms\' own terms'],

  // Should people wear smart glasses?, the third standalone lesson, 28
  // September 2026. Every line below was corrected or confirmed against the
  // original page by four checkers: Meta's UK pages and leaflets, the BBC, the
  // Highway Code and THINK!, the College of Optometrists, JCQ and the DfE, and
  // the Votes for Schools results page. The myth the lesson tests ("it is
  // against the law to film anyone") is a quiz option on purpose, so it is
  // pinned to the feedback that answers it (below), not banned from the module.
  [SA_GLASSES, 'Meta UK privacy page', null, 'Meta says that if its glasses detect the light has been covered or tampered with, the camera switches off',
   'the switch off is Meta\'s own claim and depends on the glasses detecting it'],
  [SA_GLASSES, 'BBC, 8 January 2026', null, 'some ways of hiding the light still work',
   'the BBC confirmed some methods hide the light while recording, so the light is not enough on its own'],
  [SA_GLASSES, 'Meta UK privacy policy, Gen 3 leaflet', null, 'Meta says its glasses are for ages 13 and up',
   'Meta\'s own age line; the Supplemental Terms say less and are not the source'],
  [SA_GLASSES, 'Meta translation help page', /translat[^.]{0,60}\bout loud\b/i, null,
   'nothing Meta publishes says the other person hears it out loud; they read it in the Meta AI app'],
  [SA_GLASSES, 'Meta translation help page', null, '20 languages with an internet connection and six without one',
   'the 20 needs the internet, and six work offline'],
  [SA_GLASSES, 'College of Optometrists, PubMed search', /smart glasses (can |will |do )?(damage|harm|hurt|ruin) (your |children'?s |our |the )?eyes(?!\?)/i, null,
   'no study has tested smart glasses and children\'s eyesight'],
  [SA_GLASSES, 'College of Optometrists, PubMed search', null, 'whether wearing smart glasses affects children\'s eyesight',
   'the honest gap, said as one'],
  [SA_GLASSES, 'Highway Code Rule 1', null, 'avoid unnecessary distractions', 'the Highway Code\'s own words for pedestrians'],
  [SA_GLASSES, 'THINK!', null, 'doubles between the ages of 9 and 11', 'the ages THINK! gives, the years this lesson is for'],
  [SA_GLASSES, 'Engadget, EFF, June 2026', /glasses (can|will) recogni[sz]e (people|faces|who)/i, null,
   'face recognition has not launched: the code was reported and appears to have been removed'],
  [SA_GLASSES, 'Engadget, EFF, June 2026', null, 'Meta has not launched face recognition on its glasses',
   'Meta: nothing has shipped and no final decision has been made'],
  [SA_GLASSES, 'JCQ 2026', null, /says no smart glasses/i, 'JCQ names smart glasses, and the poster outside each exam room says so'],
  [SA_GLASSES, 'DfE Mobile phones in schools 2026', /DfE[^.]{0,120}\b(bans?|names?) smart glasses/i, null,
   'the guidance covers smart technology that can record, but does not name glasses'],
  [SA_GLASSES, 'DfE Mobile phones in schools 2026', null, 'The guidance does not name smart glasses', 'what the guidance actually says'],
  [SA_GLASSES, 'Votes for Schools results page', null, '52.4 percent of primary pupils said people should wear smart glasses',
   'the primary question was should people wear them'],
  [SA_GLASSES, 'Votes for Schools results page', null, '52.6 percent of secondary voters said they would not wear them',
   'the secondary question was would you wear them, so the two are never added together'],
  [SA_GLASSES, 'Votes for Schools results page', null, '63 percent of boys said they would wear them against 30 percent of girls',
   'the gender split, at secondary'],

]

// Some claims have to be pinned to ONE field. "works in steps" also appears in
// the teacher script for the same slide, so a whole module search still finds
// it after the pupil facing body has lost it, which is precisely the regression
// that matters: the class is told to pick anything they learned this week, and
// the demonstration then fails in front of them.
const FIELD_CLAIMS = [
  [KS3_24, 'Keil', m => m.slides.find(s => s.heading === 'The explain it back test').body, null, 'works in steps',
   'the illusion is weak or absent for facts and procedures, so the pupil facing drill must name a mechanism'],
  // Was 'WORKS IN STEPS', and the note here used to say it was shouted on
  // purpose so seven year olds could not miss the constraint. E34 took the
  // capitals off on 21 September 2026 for the same reason as the JCQ pair, and
  // the same edit swapped column subtraction for how a circuit lights a bulb,
  // because a procedure is exactly the kind of thing this lesson's own evidence
  // base says the explain it back effect was NOT found for. The mechanism
  // constraint is what is attested; how loudly it is said is not.
  [KS2_25, 'Keil', m => m.slides[16].body, null, /works in steps/i,
   'same rule, KS2 drill. The drill only works on something with a mechanism'],
  // Pinned to the evidence base row rather than the module, because the same
  // phrase also appears in subject_knowledge. Gutting the row while leaving the
  // teacher note intact would otherwise pass, and the row is the load bearing
  // one: it is the only age matched claim this lesson stands on.
  [KS2_25, 'Keil', m => m.teacher_notes.evidence_base[0].claim, null, 'grades 2 and 4, roughly ages 7 to 10',
   'the age matched evidence this lesson actually rests on'],
  // The slide pupils read is the one that has to say what the Oxford data found
  // mattered more. The teacher script alone would not stop the wall reverting.
  [KS3_10, 'Orben', m => m.slides[7].body, null, 'Sleep, breakfast and being bullied',
   'what the same data found mattered far more than screen time'],
  // The stat pupils read has to say whose expectation it is.
  [SA_PROBLEM, 'WEF', m => m.slides[5].claim, null, 'Employers say people alone do 47 percent of work tasks today',
   'an employer estimate, said as one, on the slide the class reads'],
  // Could you be an entrepreneur?: each figure on the slide the class reads,
  // because the same numbers also sit in scripts and notes, and a wall that
  // lost one would still pass a whole module search.
  [SA_ENTRE, 'ONS Business demography', m => m.slides[10].claim, null,
   'about 95 in 100 were still going a year later, 56 after three years and 38 after five',
   'the 2019 cohort as ONS gives it: 94.6, 55.9 and 38.4 percent'],
  [SA_ENTRE, 'ONS EMP01', m => m.slides[7].claim, null, 'More than 1 in 8 people in work in the UK are self employed',
   '4,530,513 of 34,477,788 is 13.1 percent, more than one in eight'],
  [SA_ENTRE, 'DBT Business population estimates', m => m.slides[7].claim, null, '3 in 4 employ nobody but their owners',
   '75 percent did not employ anyone aside from the owners'],
  [SA_ENTRE, 'HMRC Personal incomes', m => m.slides[5].script, null,
   'more than a quarter of the people with any income from working for themselves also had employment income that year',
   '1.56 million of 5.34 million, 29 percent, and HMRC counts pay or some taxable benefits, so not "a job"'],
  [SA_ENTRE, 'DWP Family Resources Survey', m => m.slides[12].claim, null,
   'the typical person takes home £22,800 a year. The typical full time employee takes home £29,000',
   'the full time medians after tax, 2024 to 2025'],
  [SA_ENTRE, 'Stephan, Rauch and Hatak 2023', m => m.slides[14].body, null,
   'a little more satisfied with their work than employees, and no more stressed', 'work satisfaction d = 0.129, negative wellbeing d = 0.000'],
  [SA_ENTRE, 'GEM UK 2024/25', m => m.slides[16].body, null,
   '58 in 100 adults who saw a good chance to start a business said fear of failing would stop them',
   'the fear of failure rate is asked only of adults who see a good opportunity'],
  [SA_ENTRE, 'Blanchflower and Oswald 1998', m => m.slides[18].body, null, 'did not strongly predict',
   'childhood psychological test scores are not strongly correlated with later self employment'],
  // The child employment rule in force is 7pm. The Children's Wellbeing and
  // Schools Act 2026 rewrites it to 8pm, but that section is not yet in force,
  // and legislation.gov.uk shows the new text first, so a quick reader would
  // teach it. Nothing a pupil or teacher reads in the slides may say 8pm.
  [SA_ENTRE, 'CYPA 1933 s.18 as in force', m => JSON.stringify(m.slides), /\b8 ?(pm|p\.m\.)|\b8\.00\b/i, null,
   'the 8pm finish is not in force; the rule is never before 7am or after 7pm'],
  [SA_ENTRE, 'gov.uk Child employment', m => m.slides[20].steps[1].text, null, 'Never in school hours, before 7am or after 7pm',
   'the hours rule in force'],
  [SA_ENTRE, 'Children (NI) Order 1995 art. 135', m => m.slides[20].steps[1].title, null, 'From 13 or 14',
   'Northern Ireland allows part time work from 13 everywhere, and some councils elsewhere allow it'],
  [SA_ENTRE, 'CYPA 1933 s.20', m => m.slides[20].steps[0].text, null, 'No selling or busking in the street',
   'street trading is banned for children of school age; "on your own" wrongly implied an adult makes it legal'],
  [SA_ENTRE, 'Companies Act 2006 s.157', m => m.slides[20].steps[2].text, null, 'You can be a company director',
   'a director must be at least 16, UK wide'],
  [SA_ENTRE, 'platform terms', m => m.slides[20].steps[3].text, null, 'Until then, an adult is responsible',
   'every selling and payment service checked needs an adult under 18'],
  // Should people wear smart glasses?: what the class reads on the wall, since
  // the same facts also sit in scripts and notes.
  [SA_GLASSES, 'Meta UK privacy policy, Gen 3 leaflet', m => m.slides[7].caption, null, 'Meta says its glasses are for ages 13 and up',
   'the age line on the slide that shows the new glasses'],
  [SA_GLASSES, 'Votes for Schools results page', m => m.slides[8].figure, null, '58,767', 'young people who took part in the vote'],
  [SA_GLASSES, 'Votes for Schools', m => [9, 12, 15].map(i => m.slides[i].label).join(' | '), null,
   /^[^|]*Votes for Schools, September 2026[^|]*\|[^|]*Votes for Schools, September 2026[^|]*\|[^|]*Votes for Schools, September 2026[^|]*$/,
   'every pupil quote on the wall carries the credit, as promised to Votes for Schools'],
  [SA_GLASSES, 'Sexual Offences Act 2003 s67, and the law on filming in public', m => m.slides[17].options[2].feedback, null,
   'not usually against the law to film in a public place', 'the answer to the myth, on the slide that tests it'],
  [SA_GLASSES, 'the clip, checked with two speech models', m => m.slides[19].alternative.spoken.join(' | '), null,
   'Ask first! Is it OK if I take your photo? | Someone filming you? Say, please stop, thank you. | Still filming? Tell an adult you trust.',
   'the words Bloop actually says in job 20310134, so the alternative never drifts from the film'],
  [SA_GLASSES, 'Meta UK privacy page', m => m.slides[26].options.find(o => o.correct).text, null, 'So people nearby can tell the camera is on',
   'the light is a warning for people nearby, not a torch'],
]

// The exit quiz and starter quiz each exist TWICE, in teacher_notes and in
// assessment. Correcting one and not the other is exactly the mistake that got
// past the first pass, so the copies must stay identical.
const TWINS = [['exit_quiz', 'exit_quiz'], ['starter_quiz', 'retrieval_starter']]

const cache = {}
const text = id => (cache[id] ??= JSON.stringify(M(id)))
let bad = 0
for (const [id, source, never, always, why] of CLAIMS) {
  const hay = text(id)
  if (never && holds(hay, never)) {
    bad++; console.error(`  FAIL ${id} [${source}] says "${show(never)}"\n         ${why}`)
  }
  if (always && !holds(hay, always)) {
    bad++; console.error(`  FAIL ${id} [${source}] no longer says "${show(always)}"\n         ${why}`)
  }
}
for (const [id, source, pick, never, always, why] of FIELD_CLAIMS) {
  let v
  try { v = String(pick(M(id))) } catch { v = '' }
  if (never && holds(v, never)) {
    bad++; console.error(`  FAIL ${id} [${source}] that field says "${show(never)}"\n         ${why}`)
  }
  if (always && !holds(v, always)) {
    bad++; console.error(`  FAIL ${id} [${source}] that field no longer says "${show(always)}"\n         ${why}`)
  }
}
for (const id of [KS3_24, KS2_25, SA_PROBLEM, SA_ENTRE, SA_GLASSES]) {
  const m = M(id)
  for (const [a, b] of TWINS) {
    const x = m.teacher_notes?.[a], y = m.assessment?.[b]
    if (!x || !y) continue
    if (JSON.stringify(x) !== JSON.stringify(y)) {
      bad++
      console.error(`  FAIL ${id}: teacher_notes.${a} and assessment.${b} have drifted apart.\n` +
                    `         They are the same quiz. Correct one and you must correct both.`)
    }
  }
}
console.log(bad
  ? `\ncheck-source-claims: ${bad} failing`
  : `check-source-claims: ${CLAIMS.length + FIELD_CLAIMS.length} verified claims hold, quiz copies in sync.`)
process.exit(bad ? 1 : 0)
