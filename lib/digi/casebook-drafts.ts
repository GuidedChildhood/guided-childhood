// THE CASEBOOK DRAFTS (DiGi plan week 3, Day 12; 15 December 2026).
//
// Model answers DiGi can lean on, rewritten from the scenario library in
// digi/06-scenarios.md into the shape a live reply must have: the decision in
// the first two sentences, one concrete next step, the words to say, and
// nothing a parent did not ask for. Every row ships as a DRAFT. Nothing here
// reaches a parent until Justin approves it on the signed queue
// (app/api/digi/casebook/route.ts), and then only when DIGI_CASEBOOK is on.
//
// WHAT CHANGED FROM THE LIBRARY, AND WHY
// - No figures and no named studies. The library quotes a few from memory
//   (an hour's sleep onset, Strayer 2015). DiGi never says a number it did not
//   read from its research base in that turn, so a model answer must not teach
//   it to.
// - Evidence is honest. The library's "WHY" lines carry no citations, so a row
//   is professional_judgement unless a sourced finding stands behind it. Justin
//   can raise a level on the queue once a source is attached.
// - No allow or deny, and none of the phrasings that smuggle it in.
// - No dashes, in line with the house rule for every word a parent reads.
//
// WHAT IS LEFT OUT ON PURPOSE
// TR-05 (photos shared with a stranger), WB-05 (an unknown adult messaging)
// and DV-05 (a sexual deepfake) are safeguarding. DiGi answers those through
// the incident route (lib/digi/incident.ts) with the UK routes held in code
// (lib/digi/uk-routes.ts), and retrieval never runs on an incident turn. A
// worked example must never compete with that route.
//
// Written fresh. Never copied from, or built on, a family's chat. Family
// outcomes may feed in later as counts only.
//
// lib/digi/casebook.test.ts holds every rule above.

import type { AgeBand } from '@/lib/content/stages'

export type EvidenceLevel = 'research' | 'official_guidance' | 'family_reported' | 'professional_judgement'

export interface CasebookDraft {
  /** Stable key, also the row's slug. */
  slug: string
  /** Where the case came from, kept for the record. */
  from: string
  ageBand: AgeBand
  /** A made up parent message, as a parent would type it. */
  situation: string
  /** The model reply, in DiGi's voice. */
  reply: string
  /** Why this is the right answer, for the approver and for DiGi. */
  why: string
  evidence: EvidenceLevel
  /** expert_knowledge or script references; the library section as provenance. */
  sources: string[]
  /** Words that help retrieval find it, beyond the situation. */
  tags: string[]
}

const lib = (id: string) => `digi/06-scenarios.md#${id}`

export const CASEBOOK_DRAFTS: CasebookDraft[] = [
  // ── MORNINGS ─────────────────────────────────────────────────────────────
  {
    slug: 'early-morning-ipad', from: 'MO-01', ageBand: '4-7',
    situation: 'I came down at six and she was already on the iPad in the dark. This is the third time this week.',
    reply: 'This is a structure problem, not a behaviour one, so the fix is where the iPad sleeps rather than a punishment. Tonight it charges in the kitchen, somewhere she cannot reach, and that is where it lives overnight from now on.\n\nSay it in the afternoon, not at six in the morning: "I found the iPad on the sofa this morning. From tonight it sleeps in the kitchen, like my phone does. You are not in trouble. We are just making mornings easier."\n\nThen give the early mornings something else: a box of books or drawing things by her bed that are only for before breakfast.',
    why: 'Early sneaking is a habit loop that forms when the screen is in reach and willpower is low. Moving the device ends the loop without teaching her to hide it better.',
    evidence: 'professional_judgement', sources: [lib('MO-01')], tags: ['morning', 'sneaking', 'ipad', 'tablet', 'early', 'charging'],
  },
  {
    slug: 'early-morning-tv-older', from: 'MO-01', ageBand: '8-10',
    situation: 'My 9 year old is getting up before everyone to play on the Switch. I only find out because the battery is flat.',
    reply: 'Treat it as a sign the current setup is not working rather than as sneakiness, and change where the Switch spends the night. It charges downstairs in a spot you choose, and it comes back after he is dressed.\n\nTell him calmly, in the day: "I worked out the Switch is getting used before anyone is up. It is going to charge downstairs from tonight. No blame, it is just too easy to grab when it is by your bed."\n\nIf he asks for a morning slot, agree one on the family plan, after breakfast and shoes, so the morning game is something he earns in daylight.',
    why: 'Punishing the sneaking teaches better hiding. A change of structure plus an agreed morning slot removes the reason to sneak.',
    evidence: 'professional_judgement', sources: [lib('MO-01')], tags: ['morning', 'sneaking', 'switch', 'console', 'early', 'charging'],
  },
  {
    slug: 'morning-battle-ready-first', from: 'MO-02', ageBand: '8-10',
    situation: 'Every single school morning is a fight to get him off his tablet and into his uniform.',
    reply: 'Flip the order: screens come after he is ready, not before, and that ends most of the fight. Shoes on and bag by the door first, then he can have a short, agreed slot until it is time to leave.\n\nSay it the evening before, when nobody is in a hurry: "I am changing mornings for a week. Screens start once you are dressed and your bag is ready. Then you get your time until we go. Let us try it and see."\n\nCalling it a one week trial matters. At the end of the week, ask him how it went and adjust together.',
    why: 'Access after readiness turns the screen into the reward for getting ready instead of the obstacle to it, and a trial lowers resistance.',
    evidence: 'professional_judgement', sources: [lib('MO-02')], tags: ['morning', 'school', 'getting ready', 'tablet', 'routine'],
  },
  {
    slug: 'morning-battle-teen-phone', from: 'MO-02', ageBand: '13-15',
    situation: 'My 14 year old scrolls in bed every morning and then we are all late. Shouting is not working.',
    reply: 'Stop competing with the phone at seven in the morning and settle it the night before. The simplest version: the phone charges outside her room overnight and she gets it back once she is downstairs and ready.\n\nBring it to her as a problem to solve together: "Mornings are stressing us both out. I think the phone in bed is the bit making us late. Can we try it charging on the landing for a week, with an alarm clock by your bed? If you have a better idea, I am listening."\n\nAt fourteen, her having a say in the plan is what makes it stick.',
    why: 'Teenagers keep agreements they helped make. Moving the decision to a calm moment takes the morning confrontation out of it.',
    evidence: 'professional_judgement', sources: [lib('MO-02'), lib('EB-02')], tags: ['morning', 'school', 'late', 'phone', 'bedroom', 'teen'],
  },
  {
    slug: 'breakfast-table-phone', from: 'MO-03', ageBand: '11-13',
    situation: 'He eats breakfast staring at his phone and does not say a word to me. I feel invisible.',
    reply: 'Make breakfast phone free for everyone, you included, and it stops being a rule aimed at him. Phones go face down in one place for the ten minutes you eat.\n\nSay: "Breakfast is going to be phones down for all of us. Mine too. Ten minutes, then they come back."\n\nThen do it first and every time. If you check yours at the table, the rule is over. Use the time for one easy question about his day ahead, nothing heavy.',
    why: 'Children copy what their parents do around phones far more than what they are told. A rule the parent keeps is a rule that lasts.',
    evidence: 'professional_judgement', sources: [lib('MO-03')], tags: ['breakfast', 'meal', 'phone', 'connection', 'modelling'],
  },
  {
    slug: 'mid-game-late-for-school', from: 'MO-04', ageBand: '8-10',
    situation: 'He is mid game in the morning and just refuses to move. We are late most days.',
    reply: 'Agree the ending the evening before, so there is nothing to argue about in the morning. The game comes after he is dressed with his bag by the door, and it stops at the end of the match that is running when you call shoes.\n\nSay tonight: "Tomorrow the game comes after you are ready, and it stops at the end of the match when I call shoes. We are agreeing it now so there is nothing to fight about in the morning."\n\nIf it goes wrong, use a consequence you will actually carry out and that fits, such as no game on the next school morning, and say it calmly once.',
    why: 'An ending agreed before the screen goes on causes less upset than a warning shouted at the end, and a consequence only works if the child believes it will happen.',
    evidence: 'professional_judgement', sources: [lib('MO-04')], tags: ['morning', 'school', 'late', 'game', 'ending', 'transition'],
  },
  {
    slug: 'weekend-gaming-all-morning', from: 'MO-05', ageBand: '11-13',
    situation: 'On Saturdays he is on his game from waking up until lunch. We never go anywhere.',
    reply: 'The fix is to add something before the game rather than to cap the game. Try a weekend rhythm where something outside or active comes first, then gaming.\n\nSay: "Weekends are going to start differently. Something outside first, then your game. Not a punishment. I am doing it with you."\n\nPick the first one together this Saturday: a walk to get breakfast, a kickabout, a bike ride. Doing it with him is what makes it a family habit and not a rule pointed at him.',
    why: 'The problem is usually the absence of anything else, not the gaming itself. Putting the other activity first keeps the game as the reward.',
    evidence: 'professional_judgement', sources: [lib('MO-05')], tags: ['weekend', 'gaming', 'saturday', 'outside', 'activity'],
  },

  // ── AFTER SCHOOL ─────────────────────────────────────────────────────────
  {
    slug: 'straight-to-phone-after-school', from: 'AS-01', ageBand: '11-13',
    situation: 'Her bag hits the floor and the phone is out before she has even said hello.',
    reply: 'Ask for a short, guaranteed slice of her first, then let her go. Bag away, a snack, one thing about her day, and then the phone is hers.\n\nSay: "I want ten minutes of you when you get in. Snack, tell me one thing about your day, then you are free. That is the new routine."\n\nKeep it short and keep your side of it. When she knows it is finite, she stops resisting it. Some days you will get one word. That still counts.',
    why: 'Children need a way to come down after school. A short connection that is guaranteed and finite is far easier to accept than an open ended demand.',
    evidence: 'professional_judgement', sources: [lib('AS-01')], tags: ['after school', 'phone', 'hello', 'connection', 'routine'],
  },
  {
    slug: 'need-phone-for-homework', from: 'AS-02', ageBand: '13-15',
    situation: 'She says she needs her phone for homework but every time I look she is on TikTok.',
    reply: 'Ask about the homework rather than the lie. Find out what she actually needs it for, and move that part to a laptop somewhere shared while the phone stays down.\n\nSay: "Tell me what the homework is. What do you need the phone for? If it is research, use the laptop at the kitchen table and the phone can sit with me till you are done."\n\nIf a teacher really does set phone based work, check the task with her and give the phone back for that part only.',
    why: 'Calling out the lie starts an argument. Asking about the work either gets the honest answer or shows her you are paying attention, without a fight.',
    evidence: 'professional_judgement', sources: [lib('AS-02')], tags: ['homework', 'phone', 'tiktok', 'school', 'excuse'],
  },
  {
    slug: 'homework-with-tiktok-open', from: 'AS-03', ageBand: '13-15',
    situation: 'He does his homework with YouTube or TikTok running beside it and says it helps him focus.',
    reply: 'Treat it as something to test with him, not a rule to win. Agree a short block where it is one or the other, then see whether the work gets done faster.\n\nSay: "I am not going to lecture you. I just want your homework done so your evening is yours. Try half an hour with the phone in the other room and see if it is quicker. If it is not, we talk again."\n\nIf he likes background sound, music without a screen is a fair middle ground.',
    why: 'Asking a teenager to test it for himself respects him and usually settles it, because splitting attention makes work slower and he can feel that.',
    evidence: 'professional_judgement', sources: [lib('AS-03')], tags: ['homework', 'focus', 'youtube', 'tiktok', 'multitasking'],
  },
  {
    slug: 'gaming-with-online-friends', from: 'AS-04', ageBand: '11-13',
    situation: 'He goes straight to his room and games for hours with people I have never met.',
    reply: 'Start with curiosity about the people, not alarm about the game. At this age gaming is mostly social, and the parent who asks about the friends hears far more than the one who worries about the hours.\n\nSay: "Tell me about who you play with. Not because I am worried, I just want to know who your people are."\n\nThen sit in for one session this week and let him show you. It tells you who is in the voice chat and how he talks to them, and it gives you the context for any rule you agree later.',
    why: 'Interest in his social life keeps him talking, and that is the thing that protects him if something goes wrong online.',
    evidence: 'professional_judgement', sources: [lib('AS-04')], tags: ['gaming', 'online friends', 'voice chat', 'bedroom', 'strangers'],
  },
  {
    slug: 'checking-phone-constantly', from: 'AS-05', ageBand: '13-15',
    situation: 'She gets in from school and checks her phone every couple of minutes. It feels obsessive.',
    reply: 'Ask what she is waiting for before you set any limit. Constant checking is very often worry about something social: a reply, a group chat, being left out.\n\nSay: "I have noticed you check your phone a lot when you get in. What are you waiting to hear about? Is something going on?"\n\nIf something is going on, help with that first. If it is just habit, agree one phone free stretch in the early evening and keep it short.',
    why: 'Naming the behaviour gently opens the door. Calling it obsessive closes it, and the real cause stays hidden.',
    evidence: 'professional_judgement', sources: [lib('AS-05')], tags: ['checking', 'anxiety', 'social', 'phone', 'after school'],
  },

  // ── MEALTIMES ────────────────────────────────────────────────────────────
  {
    slug: 'dinner-table-phones-family', from: 'MT-01', ageBand: '11-13',
    situation: 'We cannot get through one family dinner without someone on their phone, and I am guilty too.',
    reply: 'Make it a game for the whole family and it stops being a battle. Phones go face down in the middle of the table, and whoever picks theirs up first does the washing up.\n\nSay: "New rule for all of us. Phones in the middle for dinner. First person to touch theirs does the washing up. I am in."\n\nStart tonight and lose it gracefully if it is you. A light consequence that applies to everyone works where a ban aimed at one person fails.',
    why: 'A rule the parent keeps too takes away the "but you do it" argument, and a light, funny consequence keeps it friendly.',
    evidence: 'professional_judgement', sources: [lib('MT-01')], tags: ['dinner', 'meal', 'phones', 'family', 'table'],
  },
  {
    slug: 'dinner-table-little-ones', from: 'MT-01', ageBand: '4-7',
    situation: 'My 6 year old wants the tablet at the table or he will not eat.',
    reply: 'Keep screens away from the table and make the meal itself easier to sit through. Expect some protest for a few days, and stay kind and boring about it.\n\nSay: "The tablet waits on the side while we eat. You can have it after."\n\nGive him a job and a reason to talk: he sets the spoons, and everyone shares one good thing from their day. Keep meals short at this age. If he eats a little less for a day or two while he adjusts, that is fine.',
    why: 'A screen at the table quickly becomes the condition for eating. Calm consistency over a few days usually resets it.',
    evidence: 'professional_judgement', sources: [lib('MT-01')], tags: ['dinner', 'meal', 'tablet', 'eating', 'young child'],
  },
  {
    slug: 'sibling-phone-fairness', from: 'MT-02', ageBand: '8-10',
    situation: 'My 13 year old has a phone and my 10 year old says it is completely unfair that she does not.',
    reply: 'Answer with a pathway, not a comparison: same age, same conversation. That is a kind of fairness a ten year old can accept.\n\nSay: "You will have the same things at the same age. When you are thirteen we will have exactly the conversation we had with your sister. It is not about favourites."\n\nThen give her something on her own path now, such as a shared family tablet slot or a watch that calls home, so it is a pathway she is already on rather than a wait.',
    why: 'Children care about fair process. An age based pathway feels fair; "life is not fair" stores resentment.',
    evidence: 'professional_judgement', sources: [lib('MT-02'), lib('SB-01')], tags: ['siblings', 'fairness', 'phone', 'first phone', 'unfair'],
  },
  {
    slug: 'parent-on-phone-too', from: 'MT-03', ageBand: '11-13',
    situation: 'I keep telling him to put his phone away while I am on mine. I know I do it. How do I change?',
    reply: 'Say it out loud to him, and then change one visible habit first. Owning it takes away the "but you do it" argument before it starts.\n\nSay: "I am going to start putting my phone away at dinner. I have not been good at this and that is on me. Let us do it together."\n\nPick the one moment that matters most, usually dinner or the walk to school, and keep your phone out of sight for it. Small and consistent beats a big promise.',
    why: 'Admitting your own inconsistency is one of the strongest trust moves a parent can make, and it gives any rule you ask of him real weight.',
    evidence: 'professional_judgement', sources: [lib('MT-03')], tags: ['modelling', 'parent phone', 'dinner', 'hypocrisy', 'habits'],
  },

  // ── EVENINGS AND BEDTIME ─────────────────────────────────────────────────
  {
    slug: 'ten-more-minutes-loop', from: 'EB-01', ageBand: '4-7',
    situation: 'Every night it is just ten more minutes, and then we are fighting for an hour.',
    reply: 'Let a timer hold the line instead of you, and make the clean handover worth something. A timer goes on with a warning before the end, and when it rings the tablet goes to the kitchen, every time.\n\nSay: "When the timer rings, the tablet goes to the kitchen. If you hand it over without a fight, you choose what we do together before bed."\n\nThe first few nights are the test. If you give in once, the whole system resets, so keep it boring and the same.',
    why: '"This is the last time" stops meaning anything after the third time. A timer takes the authority out of the argument, and a small reward changes the mood of the handover.',
    evidence: 'professional_judgement', sources: [lib('EB-01')], tags: ['bedtime', 'ten more minutes', 'timer', 'handover', 'tablet'],
  },
  {
    slug: 'ten-more-minutes-older', from: 'EB-01', ageBand: '8-10',
    situation: 'Bedtime screen handover is a nightly war with my 9 year old. He always wants one more video.',
    reply: 'Agree the ending before the screen goes on, and let him own part of it. The time is set together, the device goes to its charging spot when the time is up, and a clean handover earns him something small.\n\nSay before he starts: "You have until half seven. When it is time, the tablet goes on the kitchen charger. If it is a clean handover, you pick the story tonight."\n\nThen follow through every night. Consistency is the whole of it.',
    why: 'An agreed ending lands better than one announced at the end, and a predictable routine removes the nightly negotiation.',
    evidence: 'professional_judgement', sources: [lib('EB-01'), lib('MO-04')], tags: ['bedtime', 'one more video', 'handover', 'youtube', 'tablet'],
  },
  {
    slug: 'phone-as-alarm-bedroom', from: 'EB-02', ageBand: '13-15',
    situation: 'She says she needs her phone in her room as an alarm and will not accept it charging downstairs.',
    reply: 'Solve the alarm and the argument goes with it. Buy a cheap alarm clock, and the phone charges outside her room overnight, yours too.\n\nSay: "I will get you an alarm clock tonight, so the alarm is sorted. Phones charge on the landing, mine as well. It is not about trust, it is about sleep."\n\nIf she pushes back, ask what else the phone in the room is for. The real answer, usually late chats with friends, is the conversation worth having.',
    why: 'Taking her reason seriously and removing it builds far more trust than overruling it, and the parent keeping the same rule makes it fair.',
    evidence: 'professional_judgement', sources: [lib('EB-02')], tags: ['bedroom', 'alarm', 'charging', 'sleep', 'phone', 'night'],
  },
  {
    slug: 'light-under-door-midnight', from: 'EB-03', ageBand: '13-15',
    situation: 'She says she is asleep but I can see the screen light under her door at midnight.',
    reply: 'Stay calm tonight and save the real conversation for tomorrow. Name what you know, take the phone to the kitchen for the night, and go to bed.\n\nSay tonight: "I know you are awake. I am not angry. Phone in the kitchen tonight please, and we will talk tomorrow about a setup that works."\n\nTomorrow, in daylight, agree the plan together: where the phone sleeps and what time it goes there. A fight at midnight only teaches her to hide it better.',
    why: 'A calm line at night keeps you in charge without damaging the relationship, and a daylight conversation is where agreements get made.',
    evidence: 'professional_judgement', sources: [lib('EB-03')], tags: ['night', 'bedtime', 'phone', 'late', 'sneaking'],
  },
  {
    slug: 'sneaked-device-back', from: 'EB-04', ageBand: '11-13',
    situation: 'He handed his phone in at bedtime but I found out he had the old one hidden and was using that.',
    reply: 'Treat it as a broken setup to fix together, not as proof he cannot be trusted. Say that you know, keep your voice level, and ask him to help design the new arrangement.\n\nSay: "I found out about last night. I am not going to shout, but I need you to know I know. The setup is not working. What do you think we need to change?"\n\nThe old phone goes with the other one overnight from now on. Write down what you agree, so you both know what happens next time.',
    why: '"You are a liar" attacks his character and changes nothing. Asking him to help fix it shows it is a shared problem.',
    evidence: 'professional_judgement', sources: [lib('EB-04')], tags: ['sneaking', 'old phone', 'bedtime', 'trust', 'lying'],
  },
  {
    slug: 'gaming-till-2am-grades', from: 'EB-05', ageBand: '13-15',
    situation: 'He is shattered every morning, I know he is gaming until the early hours, and his school reports are slipping.',
    reply: 'Lead with what he can see, tiredness and the reports, rather than with a rule. Then agree a lights out time for the console together, with it charging outside his room.\n\nSay: "You are not doing worse because you are not clever. You are tired. I want to fix that with you. What would make a gaming finish time actually work for you?"\n\nHe may suggest weekends late and school nights earlier. That is a fair trade worth agreeing. Review it together after two weeks.',
    why: 'Linking the reports to sleep is evidence he can see, and protecting his dignity keeps him working on the solution with you.',
    evidence: 'professional_judgement', sources: [lib('EB-05')], tags: ['gaming', 'late night', 'sleep', 'school', 'grades', 'console'],
  },

  // ── LATE NIGHT ───────────────────────────────────────────────────────────
  {
    slug: 'screen-time-report-3am', from: 'LN-01', ageBand: '13-15',
    situation: 'The screen time report says she was on her phone between midnight and three last night.',
    reply: 'Look at the report with her rather than at her. Say you are worried rather than angry, and ask her to help you understand what was happening.\n\nSay: "The screen time report shows you were on your phone till three. I am not angry, I am worried. Sleep matters a lot at your age. Can you look at it with me and tell me what was going on?"\n\nWhatever the reason, agree where the phone sleeps from tonight. A month long ban just ends in a fight the day it is lifted.',
    why: 'Looking at the data together sets a habit of openness. Long bans create a power struggle that resets the moment they end.',
    evidence: 'professional_judgement', sources: [lib('LN-01')], tags: ['night', 'screen time report', 'sleep', 'phone', 'late'],
  },
  {
    slug: 'child-admits-night-checking', from: 'LN-02', ageBand: '11-13',
    situation: 'My daughter woke me at 2am to tell me she could not sleep because she kept wanting to check her phone.',
    reply: 'Thank her first. She has just told you something honest, and how you take it decides whether she tells you the next thing.\n\nSay: "Thank you for telling me. That really helps. It sounds like the phone in your room is making sleep harder. Shall we try it charging downstairs for two weeks and see if you feel different?"\n\nLet her choose where it charges. Check in at the end of the two weeks and let her say how her sleep has been.',
    why: 'An "I told you so" at that moment ends the honesty. Thanks plus a shared experiment keeps it.',
    evidence: 'professional_judgement', sources: [lib('LN-02')], tags: ['night', 'sleep', 'honesty', 'phone', 'bedroom'],
  },

  // ── SIBLINGS ─────────────────────────────────────────────────────────────
  {
    slug: 'younger-sibling-furious', from: 'SB-01', ageBand: '8-10',
    situation: 'My 8 year old is furious that her big brother has a phone and she has nothing.',
    reply: 'Answer with the same age, same conversation rule, and avoid saying he is more mature. Comparison breeds resentment; age based fairness is something she can accept.\n\nSay: "When you are his age, we will have exactly the same conversation we had with him. The plan is the same for everyone."\n\nThen show her the first steps on her own path, like her own slot on the family tablet, so she can see she is on the way too.',
    why: 'A maturity comparison invites her to prove herself in unhelpful ways. An age based pathway is neutral and fair.',
    evidence: 'professional_judgement', sources: [lib('SB-01')], tags: ['siblings', 'fairness', 'phone', 'jealous', 'younger'],
  },
  {
    slug: 'little-one-watching-big-screen', from: 'SB-02', ageBand: '4-7',
    situation: 'My 6 year old sits next to her 12 year old brother and watches whatever he is watching.',
    reply: 'Make the older child a partner in the house standard, not the one to blame. When the little one is watching, the screen follows the youngest viewer\'s rules.\n\nSay to him, kindly: "When your sister is watching with you, it is as if I am watching too. Pick something that works for her, or watch yours when she is in bed."\n\nThank him when he gets it right. Give him his own time later in the evening for his things.',
    why: 'He did not necessarily choose to share. Shared responsibility gets his buy in; blame gets resentment.',
    evidence: 'professional_judgement', sources: [lib('SB-02')], tags: ['siblings', 'younger', 'watching', 'age rating', 'shared screen'],
  },
  {
    slug: 'siblings-fight-over-ipad', from: 'SB-03', ageBand: '8-10',
    situation: 'My two fight over the family iPad every single day.',
    reply: 'Write a rota together and the scarcity that causes the fights goes away. Each child has their slot, and handover at the end of a slot is part of the deal.\n\nSay: "We are going to make a rota together. Everyone gets their time. When your time ends, you hand it over. If you cannot, you miss your next slot."\n\nPut the rota on the fridge. Deal with whoever does not hand over, rather than taking it from both.',
    why: 'Taking the iPad from both punishes the child who did not start it. A rota makes access predictable and fair.',
    evidence: 'professional_judgement', sources: [lib('SB-03')], tags: ['siblings', 'ipad', 'sharing', 'rota', 'fighting'],
  },
  {
    slug: 'older-sibling-teaching-workarounds', from: 'SB-04', ageBand: '13-15',
    situation: 'My 14 year old has been showing his 9 year old sister how to get around the parental controls.',
    reply: 'Bring him onto your side rather than casting him as the bad influence. Ask what made the rules feel worth getting round. That question is usually the real conversation.\n\nSay: "I know what has been going on. You are old enough to understand why her settings are there. I need you on my side, not working round me. Was there something about the rules that felt unfair?"\n\nIf he names something fair, change it. Then ask him to help set up her controls properly with you.',
    why: 'Workarounds often mean the rules feel arbitrary. Asking him and acting on a fair point builds buy in.',
    evidence: 'professional_judgement', sources: [lib('SB-04')], tags: ['siblings', 'parental controls', 'workaround', 'bypass', 'older'],
  },

  // ── TRUST ────────────────────────────────────────────────────────────────
  {
    slug: 'lied-about-tiktok', from: 'TR-01', ageBand: '11-13',
    situation: 'She told me she was on a game, but I found out she was on TikTok. She is 11.',
    reply: 'Make the lie the conversation, not the app. Calmly tell her the honesty matters more to you, then talk through why the rule exists and what you need instead.\n\nSay: "I am not going to punish you for TikTok. I want to talk about why we have the rule and what is on there. The lie bothers me more than the app."\n\nTikTok\'s own rules say thirteen, so agree what she can use now and what she is working towards, with the steps written down.',
    why: 'A ban on the app teaches better hiding. Naming honesty as what you value builds the thing you need.',
    evidence: 'professional_judgement', sources: [lib('TR-01')], tags: ['lying', 'tiktok', 'honesty', 'social media', 'underage'],
  },
  {
    slug: 'cleared-history', from: 'TR-02', ageBand: '13-15',
    situation: 'I looked at his phone and the history had been cleared. He only does that when he is hiding something.',
    reply: 'Name the effect on you without demanding the phone. Telling him clearing it makes you more worried, not less, gives him something to act on and leaves the door open.\n\nSay: "I noticed your history was cleared. I am not going to make you show me. But when it is cleared, I worry more, not less. If something is going on, I would rather hear it from you."\n\nThen leave it, and be around later. If there is something, it often comes out a day or two after.',
    why: 'Demanding the phone starts a fight. An honest open door is what gets the information in the end.',
    evidence: 'professional_judgement', sources: [lib('TR-02')], tags: ['history', 'deleted', 'privacy', 'hiding', 'trust'],
  },
  {
    slug: 'found-something-worrying', from: 'TR-03', ageBand: '13-15',
    situation: 'I saw something on her phone that really alarmed me and I do not know what to do.',
    reply: 'Do not open with "explain this". Invite her to help you understand, and say plainly that you are worried, not angry.\n\nSay: "I want to talk about something I saw. I am not going to pretend I did not see it. I am not angry, I am worried. Can you help me understand what is going on?"\n\nIf what you saw involves an adult she does not know, a request for images or anything sexual, stop and tell me what it was. That needs a different, step by step plan.',
    why: 'How you react the first time decides whether she comes to you the second time. A safeguarding sign needs the incident route, not a conversation script.',
    evidence: 'professional_judgement', sources: [lib('TR-03')], tags: ['worrying', 'found', 'phone', 'alarm', 'conversation'],
  },
  {
    slug: 'secret-instagram-account', from: 'TR-04', ageBand: '13-15',
    situation: 'I have found out she has a second Instagram account I did not know about.',
    reply: 'Do not shut it down tonight. Ask what made a secret account feel necessary, because that reason is what you actually need to fix.\n\nSay: "I know about the account. I am not shutting it down tonight. I want to understand why you needed one I did not know about. If something about how we handle your main account made this feel necessary, I want to know."\n\nThen agree together what happens to it: a privacy check you do side by side, and what stays private and what does not.',
    why: 'Closing the account without the reason just pushes the next one further out of sight.',
    evidence: 'professional_judgement', sources: [lib('TR-04')], tags: ['secret account', 'finsta', 'instagram', 'social media', 'trust'],
  },

  // ── DEVICES AND APPS ─────────────────────────────────────────────────────
  {
    slug: 'first-phone-request-9', from: 'DV-01', ageBand: '8-10',
    situation: 'He is 9 and asking for a smartphone because his friends have them. I do not know when is right.',
    reply: 'Answer with a pathway rather than a yes or a no: what he wants it for, and what needs to be in place first. That makes any later yes feel earned, and it gives you time.\n\nSay: "Let us talk about what you want it for and build towards it together. What would you use it for?" Then listen. Then: "Here is what we need in place first."\n\nThe usual first steps are a phone that only calls and texts, or a watch that calls home, plus a family agreement about where it charges at night. Each step he handles well moves him on.',
    why: '"Too young" is a refusal he will try to get round. A pathway makes you a fair partner in the decision.',
    evidence: 'professional_judgement', sources: [lib('DV-01')], tags: ['first phone', 'smartphone', 'friends', 'age', 'readiness'],
  },
  {
    slug: 'first-phone-request-11', from: 'DV-01', ageBand: '11-13',
    situation: 'She has started secondary school and says she is the only one without a phone.',
    reply: 'This is the stage where a phone usually makes sense for getting to and from school, so the question is which phone and on what terms rather than whether. Start with the uses she needs, and add the rest in steps.\n\nSay: "You are right that you need a way to reach me now. Let us agree what the phone is for first, and what we add as you show me you can handle it."\n\nWrite a short family agreement before it arrives: where it charges at night, which apps come first, and when you review it. Setting up the controls together means she knows what is on and why.',
    why: 'A phone with agreed terms and a review date builds trust; a phone handed over with no plan is far harder to shape later.',
    evidence: 'professional_judgement', sources: [lib('DV-01')], tags: ['first phone', 'secondary school', 'year 7', 'agreement', 'controls'],
  },
  {
    slug: 'asking-for-tiktok-12', from: 'DV-02', ageBand: '11-13',
    situation: 'She is 12 and asking for TikTok. All her friends have it.',
    reply: 'Have the proper conversation rather than a flat no, and start by looking at it together. TikTok sets thirteen in its own terms, so at twelve the pathway is what she can do now and what she is working towards.\n\nSay: "I want to talk about this properly. Can we sit together for ten minutes and look at what TikTok actually is? Then we can agree what happens at thirteen."\n\nUntil then, agree something she can do now, such as watching with you on your account. When the time comes, the app check here gives you the setup steps.',
    why: 'A parent who has looked at the platform has influence when access comes. A bare legal age does not explain anything.',
    evidence: 'professional_judgement', sources: [lib('DV-02')], tags: ['tiktok', 'social media', 'age 13', 'friends', 'app'],
  },
  {
    slug: 'in-game-purchase-card', from: 'DV-03', ageBand: '11-13',
    situation: 'I found charges on my card for in game purchases that I never agreed to.',
    reply: 'Find out what he understood before you decide anything. Game currencies are built to hide the real money, and he may not have realised he was spending pounds.\n\nSay tonight: "I found charges on my card. This is about money and trust, not just games. Tell me what happened."\n\nThen take two steps: ask the platform about a refund, and switch on purchase approval so every buy needs your OK. If he understood and did it anyway, agree how he pays some of it back.',
    why: 'Deciding the consequence before you know the facts gives a worse outcome than finding out first.',
    evidence: 'professional_judgement', sources: [lib('DV-03')], tags: ['in game purchases', 'money', 'card', 'spending', 'v bucks', 'robux'],
  },
  {
    slug: 'ai-for-homework', from: 'DV-04', ageBand: '13-15',
    situation: 'I am fairly sure she is using ChatGPT to write her essays.',
    reply: 'Talk about how she uses it, not whether. AI will be part of her working life, so the useful conversation is about using it well and honestly.\n\nSay: "I want to talk about AI and schoolwork. Not to catch you out, but because this is going to come up for the rest of your life. What do you actually use it for?"\n\nThen agree a line together that matches her school\'s policy: fine for explaining a topic or checking her own draft, not for writing what she hands in.',
    why: '"That is cheating" closes a conversation she needs. A parent who takes AI seriously has credibility on how to use it.',
    evidence: 'professional_judgement', sources: [lib('DV-04')], tags: ['ai', 'chatgpt', 'homework', 'essay', 'cheating'],
  },
  {
    slug: 'game-invite-from-classmate', from: 'plan week 2', ageBand: '8-10',
    situation: 'Someone sent my 9 year old a game invite and the message says they are from her class. Should she accept?',
    reply: 'Check who it really is before she joins, because the message saying they are from her class is only what the sender claims. Ask her, or the other child\'s parent, whether that friend actually sent it.\n\nOnce you know it is the classmate, a yes with conditions is reasonable: she plays with that friend, with chat set to friends only, in a shared room for the first few games.\n\nSay to her: "Let us check it is really her first. If it is, you can play, with chat on friends only and the game downstairs for now."',
    why: 'Separating what the sender says from what the parent has checked is the step most often missed. Once checked, naming the conditions is a pathway, not a bare yes.',
    evidence: 'professional_judgement', sources: ['plans/2026-12-digi-final-plan.md#week-2'], tags: ['game invite', 'friend request', 'classmate', 'roblox', 'chat', 'stranger'],
  },
  {
    slug: 'friend-request-unknown-player', from: 'plan week 2', ageBand: '11-13',
    situation: 'A player he does not know keeps sending him friend requests in his game and says they are the same age.',
    reply: 'Treat the age as a claim, not a fact, and keep the request unanswered until he can say who this is in real life. If he cannot, the request stays declined.\n\nSay: "If you do not know them offline, we do not add them, whatever age they say they are. If they keep trying, show me and we will block and report it together."\n\nWhile you are there, check his friends and chat settings with him so new contacts need approval. If the player asks him to move to another app, send photos or keep secrets, tell me straight away.',
    why: 'Online, a stated age proves nothing. A simple "only people you know offline" rule is easy to keep and protects without fear.',
    evidence: 'professional_judgement', sources: ['plans/2026-12-digi-final-plan.md#week-2'], tags: ['friend request', 'stranger', 'gaming', 'chat', 'unknown player'],
  },

  // ── SCHOOL ───────────────────────────────────────────────────────────────
  {
    slug: 'caught-on-phone-in-class', from: 'SC-01', ageBand: '13-15',
    situation: 'The school rang to say they caught her on her phone in a lesson.',
    reply: 'Let the school consequence stand on its own and do not add a second one at home. Use your part to find out what made the phone feel more important in that lesson.\n\nSay: "I heard from school. I am not adding a punishment on top of theirs. But I want to know what was going on in that lesson."\n\nThe answer is often boredom, worry about a message or a friendship problem. That is what you can actually help with.',
    why: 'Punishing twice feels unfair and changes nothing. The question about the lesson opens the real conversation.',
    evidence: 'professional_judgement', sources: [lib('SC-01')], tags: ['school', 'phone in class', 'teacher', 'detention', 'lesson'],
  },
  {
    slug: 'class-group-chat-upset', from: 'SC-02', ageBand: '11-13',
    situation: 'She came home in tears about something in the class WhatsApp group.',
    reply: 'See what happened before you decide anything, and tell her you are on her side. Telling her to just leave the group cuts her off from her friends and solves nothing.\n\nSay: "Can you show me? I want to understand exactly what happened before we decide what to do. I am on your side."\n\nIf it is unkind messages, help her screenshot them and decide together whether to mute, reply or tell school. If it is repeated or threatening, keep the screenshots and contact the school.',
    why: 'The child who shows you her phone in a hard moment is learning you will help, not judge.',
    evidence: 'professional_judgement', sources: [lib('SC-02')], tags: ['group chat', 'whatsapp', 'bullying', 'exclusion', 'school'],
  },
  {
    slug: 'school-phone-ban-struggle', from: 'SC-03', ageBand: '11-13',
    situation: 'His school has just banned phones and he is finding it really hard.',
    reply: 'Back the rule and still take the difficulty seriously. Find out which part is hardest, and sort that part.\n\nSay: "Tell me the hardest bit. Is it being bored, missing what your friends are saying, or not being able to reach me?"\n\nIf it is reaching you, agree a plan through the school office. If it is the group chat, a short catch up time after school can take the pressure off.',
    why: 'Celebrating the ban dismisses a real difficulty. Understanding what he misses lets you fix the actual problem.',
    evidence: 'professional_judgement', sources: [lib('SC-03')], tags: ['school phone ban', 'phone free school', 'school', 'rules'],
  },
  {
    slug: 'ai-essay-submitted', from: 'SC-04', ageBand: '16+',
    situation: 'I read his essay and it is clearly written by AI, and he has already handed it in.',
    reply: 'Understand what happened before you contact anyone. He may have used AI for research or written none of it, and you need to know which before you act.\n\nSay: "I read your essay. I want to talk before anything else gets handed in. What did you write, and what did the AI do? I am not calling school tonight."\n\nIf most of it was AI, the strongest step is for him to tell his teacher himself. You can support him to do it.',
    why: '"I want to understand before I act" keeps communication open, and owning it himself is the step that teaches the most.',
    evidence: 'professional_judgement', sources: [lib('SC-04')], tags: ['ai', 'essay', 'school', 'chatgpt', 'plagiarism'],
  },

  // ── WELLBEING ────────────────────────────────────────────────────────────
  {
    slug: 'flat-after-instagram', from: 'WB-01', ageBand: '13-15',
    situation: 'She seems fine until she goes on Instagram, and then she is flat or tearful.',
    reply: 'Share what you have noticed and ask whether she has noticed it too, rather than telling her what is causing it. Her own observation is what leads to change.\n\nSay: "I have noticed something and wanted to check in. Sometimes after Instagram you seem a bit down. Have you noticed that too?"\n\nIf she agrees, suggest a small experiment together, such as unfollowing accounts that make her feel worse. If low mood carries on for weeks, or she talks about hurting herself, speak to your GP.',
    why: 'A conclusion before the conversation shuts it down. Inviting her to notice it herself makes change more likely.',
    evidence: 'professional_judgement', sources: [lib('WB-01')], tags: ['mood', 'instagram', 'sad', 'social media', 'wellbeing'],
  },
  {
    slug: 'cannot-stop-gaming', from: 'WB-02', ageBand: '13-15',
    situation: 'He genuinely cannot stop gaming, even when he says he wants to.',
    reply: 'Offer an experiment, not a label. A week with an agreed finish time, and he reports back on how he feels, keeps him in charge of noticing the change.\n\nSay: "Not a ban, an experiment. One week where the game goes off at nine, and you tell me if you feel any different."\n\nMake the finish easy by agreeing it at the start of each session. If it is affecting school, sleep or friendships badly and the experiment does not help, talk to your GP.',
    why: 'Calling him addicted shames without changing anything. An experiment he agrees to gets honoured.',
    evidence: 'professional_judgement', sources: [lib('WB-02')], tags: ['gaming', 'cannot stop', 'compulsion', 'addicted', 'habits'],
  },
  {
    slug: 'saw-something-disturbing', from: 'WB-03', ageBand: '8-10',
    situation: 'He came to me upset because he saw something disturbing on YouTube.',
    reply: 'Thank him for coming to you before anything else, and tell him he has not done anything wrong. That is what makes him come to you next time.\n\nSay: "I am really glad you told me. You have not done anything wrong. Can you tell me what you saw, in your own words?"\n\nThen help him settle, and do the practical part together: report the video, and check whether YouTube Kids or a supervised account suits him better for now.',
    why: '"Why were you watching that" implies blame and stops the next disclosure. Recommendations surface things children never chose.',
    evidence: 'professional_judgement', sources: [lib('WB-03')], tags: ['disturbing', 'scary', 'youtube', 'upset', 'content'],
  },
  {
    slug: 'anxious-about-likes', from: 'WB-04', ageBand: '13-15',
    situation: 'She is anxious about whether people like her online and checks constantly.',
    reply: 'Ask what the checking is for and how it feels. Telling her to stop caring gives her nothing she can actually do.\n\nSay: "Can I ask you something? When you check, what are you hoping to see? And how does it feel when there is nothing there?"\n\nListen more than you advise. Then help her find one thing that meets the same need offline, time with a good friend or something she is good at, and agree a phone free hour together each evening.',
    why: 'Asking how it feels is the way into every useful conversation about wellbeing.',
    evidence: 'professional_judgement', sources: [lib('WB-04')], tags: ['anxiety', 'likes', 'social media', 'checking', 'self esteem'],
  },

  // ── NEURODIVERGENT ───────────────────────────────────────────────────────
  {
    slug: 'autistic-meltdown-ipad-ending', from: 'ND-01', ageBand: '4-7',
    situation: 'When I take the iPad away my autistic son has a complete meltdown. It does not feel worth the fight.',
    reply: 'Design the ending so it is visible and predictable, rather than sudden. A visual timer he can watch, a warning before it ends, and putting the iPad away together turns the ending into a routine.\n\nSay before he starts: "When the timer gets to zero, we put the iPad to bed together. If we do it calmly, you choose the film tonight."\n\nExpect it to take a couple of weeks. The meltdown is dysregulation, not defiance, so stay calm and keep the routine the same.',
    why: 'Transitions are often the hard part for autistic children. A visible countdown changes the experience of stopping.',
    evidence: 'professional_judgement', sources: [lib('ND-01')], tags: ['autism', 'meltdown', 'transition', 'ipad', 'neurodivergent', 'timer'],
  },
  {
    slug: 'adhd-impulse-screens', from: 'ND-02', ageBand: '8-10',
    situation: 'My son has ADHD and cannot regulate his screen time at all. The impulse control is not there.',
    reply: 'Change the environment so his willpower does not have to win. When time is up, the device goes in a box in a cupboard, out of sight.\n\nSay: "We are going to make it easier on your brain. When time is up, the tablet goes in its box in the cupboard. Let us try it for a week."\n\nAdd a visual timer, and give him something active to move straight on to. Praise the handover, not just the time limit.',
    why: 'ADHD affects self control, not effort. Structure does the work the brain cannot yet do reliably.',
    evidence: 'professional_judgement', sources: [lib('ND-02')], tags: ['adhd', 'impulse', 'neurodivergent', 'screen time', 'tablet'],
  },

  // ── LGBTQ+ ───────────────────────────────────────────────────────────────
  {
    slug: 'unknown-online-community', from: 'LG-01', ageBand: '13-15',
    situation: 'I have found out my son is part of an online community I do not recognise and I am worried what it is.',
    reply: 'Start with curiosity, not surveillance. Ask him to tell you about it, because for many young people an online community is the first place they feel safe.\n\nSay: "Can you tell me about the community you are part of? I want to understand it, not because I am worried, because I want to know who your people are."\n\nIf anything he shows you involves adults asking for images or private chats, or pressure to keep secrets, that is a safety issue, and you can come back to me with it.',
    why: 'If he is LGBTQ+, how you respond may be the first big sign of whether you are safe to tell. Surveillance can remove the only safe space he has.',
    evidence: 'professional_judgement', sources: [lib('LG-01')], tags: ['online community', 'lgbtq', 'identity', 'discord', 'curiosity'],
  },
  {
    slug: 'targeted-for-being-gay', from: 'LG-02', ageBand: '13-15',
    situation: 'He is getting targeted messages online about being gay.',
    reply: 'Tell him clearly that this is not his fault and that you are going to help. Then look at what has been sent, together.\n\nSay: "Show me what has been happening. You have done nothing wrong, and this is not your fault. I want to help you deal with it."\n\nSave screenshots, then block and report the accounts together. If it comes from people at school, tell the school with the screenshots. If any message threatens him, report it to the police.',
    why: 'Suggesting he be more private puts the blame on him. Unambiguous support from a parent protects.',
    evidence: 'professional_judgement', sources: [lib('LG-02')], tags: ['harassment', 'lgbtq', 'bullying', 'gay', 'messages'],
  },
]
