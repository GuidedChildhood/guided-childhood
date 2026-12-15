-- Guided Childhood — Migration 434
--
-- THE DiGi CASEBOOK (week 3 of plans/2026-12-digi-final-plan.md, approved by
-- Justin 30 November 2026; built 15 December 2026, PR 2003).
--
-- A small table of model answers. Each row is a made up parent message, the
-- child's age band, the reply DiGi should give, why it is right, its sources
-- and an honest evidence level. When a parent asks something close to an
-- APPROVED row, DiGi sees the one or two nearest as worked examples, under
-- every house rule and never over one (lib/digi/casebook.ts). The same rows
-- will feed Try DiGi, the search pages and the weekly email, so one approved
-- answer is written once and used everywhere.
--
-- WHO CAN REACH IT. Nobody but the service role. RLS is on with no policy,
-- so a parent's session reads and writes nothing here; the server reads
-- approved rows with the admin client, and Justin decides rows on the signed
-- queue (app/api/digi/casebook/route.ts). No family data lives in this table:
-- every situation is written fresh, never from a family's chat.
--
-- STATUS. Every seeded row is a draft. Only status 'approved' is ever read
-- into a reply, and only while DIGI_CASEBOOK=on (off by default until the
-- evals say otherwise). Declined and retired rows stay as the record.
--
-- EMBEDDING. Optional, the same 1024 dimensions as digi_memory (migration
-- 045), filled when EMBEDDING_API_KEY is set. Without it DiGi ranks by shared
-- words, so the Casebook works with or without the embedding service.
--
-- Supabase editor rules: idempotent creates, flat statements, seeds guarded
-- with `on conflict (slug) do nothing` so a re run never resets a decision.

create extension if not exists vector;

create table if not exists public.digi_casebook (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  from_ref text,                       -- where the case came from (the scenario library id)
  age_band text not null check (age_band in ('4-7','8-10','11-13','13-15','16+')),
  situation text not null,             -- a made up parent message
  reply text not null,                 -- the approved model answer
  why text not null,
  evidence text not null default 'professional_judgement'
    check (evidence in ('research','official_guidance','family_reported','professional_judgement')),
  sources text[] not null default '{}',
  tags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft','approved','declined','retired')),
  decided_at timestamptz,
  embedding vector(1024),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.digi_casebook enable row level security;
grant select, insert, update, delete on public.digi_casebook to service_role;

create index if not exists idx_digi_casebook_status on public.digi_casebook (status);
create index if not exists idx_digi_casebook_embedding
  on public.digi_casebook using hnsw (embedding vector_cosine_ops);

-- The search by meaning. Approved rows only, so a draft can never be returned
-- however close it is. Service role only, like the table.
create or replace function public.match_digi_casebook(
  query_embedding vector(1024),
  match_count int default 2
)
returns table (slug text, age_band text, situation text, reply text, why text, tags text[], similarity float)
language sql stable
as $$
  select c.slug, c.age_band, c.situation, c.reply, c.why, c.tags,
         1 - (c.embedding <=> query_embedding) as similarity
  from public.digi_casebook c
  where c.status = 'approved'
    and c.embedding is not null
  order by c.embedding <=> query_embedding
  limit match_count;
$$;

revoke all on function public.match_digi_casebook(vector, int) from public, anon, authenticated;
grant execute on function public.match_digi_casebook(vector, int) to service_role;

-- seed:start (generated from lib/digi/casebook-drafts.ts by draftsToSql; do not edit by hand)
insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('early-morning-ipad', 'MO-01', '4-7', 'I came down at six and she was already on the iPad in the dark. This is the third time this week.', 'This is a structure problem, not a behaviour one, so the fix is where the iPad sleeps rather than a punishment. Tonight it charges in the kitchen, somewhere she cannot reach, and that is where it lives overnight from now on.

Say it in the afternoon, not at six in the morning: "I found the iPad on the sofa this morning. From tonight it sleeps in the kitchen, like my phone does. You are not in trouble. We are just making mornings easier."

Then give the early mornings something else: a box of books or drawing things by her bed that are only for before breakfast.', 'Early sneaking is a habit loop that forms when the screen is in reach and willpower is low. Moving the device ends the loop without teaching her to hide it better.', 'professional_judgement', array['digi/06-scenarios.md#MO-01']::text[], array['morning', 'sneaking', 'ipad', 'tablet', 'early', 'charging']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('early-morning-tv-older', 'MO-01', '8-10', 'My 9 year old is getting up before everyone to play on the Switch. I only find out because the battery is flat.', 'Treat it as a sign the current setup is not working rather than as sneakiness, and change where the Switch spends the night. It charges downstairs in a spot you choose, and it comes back after he is dressed.

Tell him calmly, in the day: "I worked out the Switch is getting used before anyone is up. It is going to charge downstairs from tonight. No blame, it is just too easy to grab when it is by your bed."

If he asks for a morning slot, agree one on the family plan, after breakfast and shoes, so the morning game is something he earns in daylight.', 'Punishing the sneaking teaches better hiding. A change of structure plus an agreed morning slot removes the reason to sneak.', 'professional_judgement', array['digi/06-scenarios.md#MO-01']::text[], array['morning', 'sneaking', 'switch', 'console', 'early', 'charging']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('morning-battle-ready-first', 'MO-02', '8-10', 'Every single school morning is a fight to get him off his tablet and into his uniform.', 'Flip the order: screens come after he is ready, not before, and that ends most of the fight. Shoes on and bag by the door first, then he can have a short, agreed slot until it is time to leave.

Say it the evening before, when nobody is in a hurry: "I am changing mornings for a week. Screens start once you are dressed and your bag is ready. Then you get your time until we go. Let us try it and see."

Calling it a one week trial matters. At the end of the week, ask him how it went and adjust together.', 'Access after readiness turns the screen into the reward for getting ready instead of the obstacle to it, and a trial lowers resistance.', 'professional_judgement', array['digi/06-scenarios.md#MO-02']::text[], array['morning', 'school', 'getting ready', 'tablet', 'routine']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('morning-battle-teen-phone', 'MO-02', '13-15', 'My 14 year old scrolls in bed every morning and then we are all late. Shouting is not working.', 'Stop competing with the phone at seven in the morning and settle it the night before. The simplest version: the phone charges outside her room overnight and she gets it back once she is downstairs and ready.

Bring it to her as a problem to solve together: "Mornings are stressing us both out. I think the phone in bed is the bit making us late. Can we try it charging on the landing for a week, with an alarm clock by your bed? If you have a better idea, I am listening."

At fourteen, her having a say in the plan is what makes it stick.', 'Teenagers keep agreements they helped make. Moving the decision to a calm moment takes the morning confrontation out of it.', 'professional_judgement', array['digi/06-scenarios.md#MO-02', 'digi/06-scenarios.md#EB-02']::text[], array['morning', 'school', 'late', 'phone', 'bedroom', 'teen']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('breakfast-table-phone', 'MO-03', '11-13', 'He eats breakfast staring at his phone and does not say a word to me. I feel invisible.', 'Make breakfast phone free for everyone, you included, and it stops being a rule aimed at him. Phones go face down in one place for the ten minutes you eat.

Say: "Breakfast is going to be phones down for all of us. Mine too. Ten minutes, then they come back."

Then do it first and every time. If you check yours at the table, the rule is over. Use the time for one easy question about his day ahead, nothing heavy.', 'Children copy what their parents do around phones far more than what they are told. A rule the parent keeps is a rule that lasts.', 'professional_judgement', array['digi/06-scenarios.md#MO-03']::text[], array['breakfast', 'meal', 'phone', 'connection', 'modelling']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('mid-game-late-for-school', 'MO-04', '8-10', 'He is mid game in the morning and just refuses to move. We are late most days.', 'Agree the ending the evening before, so there is nothing to argue about in the morning. The game comes after he is dressed with his bag by the door, and it stops at the end of the match that is running when you call shoes.

Say tonight: "Tomorrow the game comes after you are ready, and it stops at the end of the match when I call shoes. We are agreeing it now so there is nothing to fight about in the morning."

If it goes wrong, use a consequence you will actually carry out and that fits, such as no game on the next school morning, and say it calmly once.', 'An ending agreed before the screen goes on causes less upset than a warning shouted at the end, and a consequence only works if the child believes it will happen.', 'professional_judgement', array['digi/06-scenarios.md#MO-04']::text[], array['morning', 'school', 'late', 'game', 'ending', 'transition']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('weekend-gaming-all-morning', 'MO-05', '11-13', 'On Saturdays he is on his game from waking up until lunch. We never go anywhere.', 'The fix is to add something before the game rather than to cap the game. Try a weekend rhythm where something outside or active comes first, then gaming.

Say: "Weekends are going to start differently. Something outside first, then your game. Not a punishment. I am doing it with you."

Pick the first one together this Saturday: a walk to get breakfast, a kickabout, a bike ride. Doing it with him is what makes it a family habit and not a rule pointed at him.', 'The problem is usually the absence of anything else, not the gaming itself. Putting the other activity first keeps the game as the reward.', 'professional_judgement', array['digi/06-scenarios.md#MO-05']::text[], array['weekend', 'gaming', 'saturday', 'outside', 'activity']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('straight-to-phone-after-school', 'AS-01', '11-13', 'Her bag hits the floor and the phone is out before she has even said hello.', 'Ask for a short, guaranteed slice of her first, then let her go. Bag away, a snack, one thing about her day, and then the phone is hers.

Say: "I want ten minutes of you when you get in. Snack, tell me one thing about your day, then you are free. That is the new routine."

Keep it short and keep your side of it. When she knows it is finite, she stops resisting it. Some days you will get one word. That still counts.', 'Children need a way to come down after school. A short connection that is guaranteed and finite is far easier to accept than an open ended demand.', 'professional_judgement', array['digi/06-scenarios.md#AS-01']::text[], array['after school', 'phone', 'hello', 'connection', 'routine']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('need-phone-for-homework', 'AS-02', '13-15', 'She says she needs her phone for homework but every time I look she is on TikTok.', 'Ask about the homework rather than the lie. Find out what she actually needs it for, and move that part to a laptop somewhere shared while the phone stays down.

Say: "Tell me what the homework is. What do you need the phone for? If it is research, use the laptop at the kitchen table and the phone can sit with me till you are done."

If a teacher really does set phone based work, check the task with her and give the phone back for that part only.', 'Calling out the lie starts an argument. Asking about the work either gets the honest answer or shows her you are paying attention, without a fight.', 'professional_judgement', array['digi/06-scenarios.md#AS-02']::text[], array['homework', 'phone', 'tiktok', 'school', 'excuse']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('homework-with-tiktok-open', 'AS-03', '13-15', 'He does his homework with YouTube or TikTok running beside it and says it helps him focus.', 'Treat it as something to test with him, not a rule to win. Agree a short block where it is one or the other, then see whether the work gets done faster.

Say: "I am not going to lecture you. I just want your homework done so your evening is yours. Try half an hour with the phone in the other room and see if it is quicker. If it is not, we talk again."

If he likes background sound, music without a screen is a fair middle ground.', 'Asking a teenager to test it for himself respects him and usually settles it, because splitting attention makes work slower and he can feel that.', 'professional_judgement', array['digi/06-scenarios.md#AS-03']::text[], array['homework', 'focus', 'youtube', 'tiktok', 'multitasking']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('gaming-with-online-friends', 'AS-04', '11-13', 'He goes straight to his room and games for hours with people I have never met.', 'Start with curiosity about the people, not alarm about the game. At this age gaming is mostly social, and the parent who asks about the friends hears far more than the one who worries about the hours.

Say: "Tell me about who you play with. Not because I am worried, I just want to know who your people are."

Then sit in for one session this week and let him show you. It tells you who is in the voice chat and how he talks to them, and it gives you the context for any rule you agree later.', 'Interest in his social life keeps him talking, and that is the thing that protects him if something goes wrong online.', 'professional_judgement', array['digi/06-scenarios.md#AS-04']::text[], array['gaming', 'online friends', 'voice chat', 'bedroom', 'strangers']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('checking-phone-constantly', 'AS-05', '13-15', 'She gets in from school and checks her phone every couple of minutes. It feels obsessive.', 'Ask what she is waiting for before you set any limit. Constant checking is very often worry about something social: a reply, a group chat, being left out.

Say: "I have noticed you check your phone a lot when you get in. What are you waiting to hear about? Is something going on?"

If something is going on, help with that first. If it is just habit, agree one phone free stretch in the early evening and keep it short.', 'Naming the behaviour gently opens the door. Calling it obsessive closes it, and the real cause stays hidden.', 'professional_judgement', array['digi/06-scenarios.md#AS-05']::text[], array['checking', 'anxiety', 'social', 'phone', 'after school']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('dinner-table-phones-family', 'MT-01', '11-13', 'We cannot get through one family dinner without someone on their phone, and I am guilty too.', 'Make it a game for the whole family and it stops being a battle. Phones go face down in the middle of the table, and whoever picks theirs up first does the washing up.

Say: "New rule for all of us. Phones in the middle for dinner. First person to touch theirs does the washing up. I am in."

Start tonight and lose it gracefully if it is you. A light consequence that applies to everyone works where a ban aimed at one person fails.', 'A rule the parent keeps too takes away the "but you do it" argument, and a light, funny consequence keeps it friendly.', 'professional_judgement', array['digi/06-scenarios.md#MT-01']::text[], array['dinner', 'meal', 'phones', 'family', 'table']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('dinner-table-little-ones', 'MT-01', '4-7', 'My 6 year old wants the tablet at the table or he will not eat.', 'Keep screens away from the table and make the meal itself easier to sit through. Expect some protest for a few days, and stay kind and boring about it.

Say: "The tablet waits on the side while we eat. You can have it after."

Give him a job and a reason to talk: he sets the spoons, and everyone shares one good thing from their day. Keep meals short at this age. If he eats a little less for a day or two while he adjusts, that is fine.', 'A screen at the table quickly becomes the condition for eating. Calm consistency over a few days usually resets it.', 'professional_judgement', array['digi/06-scenarios.md#MT-01']::text[], array['dinner', 'meal', 'tablet', 'eating', 'young child']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('sibling-phone-fairness', 'MT-02', '8-10', 'My 13 year old has a phone and my 10 year old says it is completely unfair that she does not.', 'Answer with a pathway, not a comparison: same age, same conversation. That is a kind of fairness a ten year old can accept.

Say: "You will have the same things at the same age. When you are thirteen we will have exactly the conversation we had with your sister. It is not about favourites."

Then give her something on her own path now, such as a shared family tablet slot or a watch that calls home, so it is a pathway she is already on rather than a wait.', 'Children care about fair process. An age based pathway feels fair; "life is not fair" stores resentment.', 'professional_judgement', array['digi/06-scenarios.md#MT-02', 'digi/06-scenarios.md#SB-01']::text[], array['siblings', 'fairness', 'phone', 'first phone', 'unfair']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('parent-on-phone-too', 'MT-03', '11-13', 'I keep telling him to put his phone away while I am on mine. I know I do it. How do I change?', 'Say it out loud to him, and then change one visible habit first. Owning it takes away the "but you do it" argument before it starts.

Say: "I am going to start putting my phone away at dinner. I have not been good at this and that is on me. Let us do it together."

Pick the one moment that matters most, usually dinner or the walk to school, and keep your phone out of sight for it. Small and consistent beats a big promise.', 'Admitting your own inconsistency is one of the strongest trust moves a parent can make, and it gives any rule you ask of him real weight.', 'professional_judgement', array['digi/06-scenarios.md#MT-03']::text[], array['modelling', 'parent phone', 'dinner', 'hypocrisy', 'habits']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('ten-more-minutes-loop', 'EB-01', '4-7', 'Every night it is just ten more minutes, and then we are fighting for an hour.', 'Let a timer hold the line instead of you, and make the clean handover worth something. A timer goes on with a warning before the end, and when it rings the tablet goes to the kitchen, every time.

Say: "When the timer rings, the tablet goes to the kitchen. If you hand it over without a fight, you choose what we do together before bed."

The first few nights are the test. If you give in once, the whole system resets, so keep it boring and the same.', '"This is the last time" stops meaning anything after the third time. A timer takes the authority out of the argument, and a small reward changes the mood of the handover.', 'professional_judgement', array['digi/06-scenarios.md#EB-01']::text[], array['bedtime', 'ten more minutes', 'timer', 'handover', 'tablet']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('ten-more-minutes-older', 'EB-01', '8-10', 'Bedtime screen handover is a nightly war with my 9 year old. He always wants one more video.', 'Agree the ending before the screen goes on, and let him own part of it. The time is set together, the device goes to its charging spot when the time is up, and a clean handover earns him something small.

Say before he starts: "You have until half seven. When it is time, the tablet goes on the kitchen charger. If it is a clean handover, you pick the story tonight."

Then follow through every night. Consistency is the whole of it.', 'An agreed ending lands better than one announced at the end, and a predictable routine removes the nightly negotiation.', 'professional_judgement', array['digi/06-scenarios.md#EB-01', 'digi/06-scenarios.md#MO-04']::text[], array['bedtime', 'one more video', 'handover', 'youtube', 'tablet']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('phone-as-alarm-bedroom', 'EB-02', '13-15', 'She says she needs her phone in her room as an alarm and will not accept it charging downstairs.', 'Solve the alarm and the argument goes with it. Buy a cheap alarm clock, and the phone charges outside her room overnight, yours too.

Say: "I will get you an alarm clock tonight, so the alarm is sorted. Phones charge on the landing, mine as well. It is not about trust, it is about sleep."

If she pushes back, ask what else the phone in the room is for. The real answer, usually late chats with friends, is the conversation worth having.', 'Taking her reason seriously and removing it builds far more trust than overruling it, and the parent keeping the same rule makes it fair.', 'professional_judgement', array['digi/06-scenarios.md#EB-02']::text[], array['bedroom', 'alarm', 'charging', 'sleep', 'phone', 'night']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('light-under-door-midnight', 'EB-03', '13-15', 'She says she is asleep but I can see the screen light under her door at midnight.', 'Stay calm tonight and save the real conversation for tomorrow. Name what you know, take the phone to the kitchen for the night, and go to bed.

Say tonight: "I know you are awake. I am not angry. Phone in the kitchen tonight please, and we will talk tomorrow about a setup that works."

Tomorrow, in daylight, agree the plan together: where the phone sleeps and what time it goes there. A fight at midnight only teaches her to hide it better.', 'A calm line at night keeps you in charge without damaging the relationship, and a daylight conversation is where agreements get made.', 'professional_judgement', array['digi/06-scenarios.md#EB-03']::text[], array['night', 'bedtime', 'phone', 'late', 'sneaking']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('sneaked-device-back', 'EB-04', '11-13', 'He handed his phone in at bedtime but I found out he had the old one hidden and was using that.', 'Treat it as a broken setup to fix together, not as proof he cannot be trusted. Say that you know, keep your voice level, and ask him to help design the new arrangement.

Say: "I found out about last night. I am not going to shout, but I need you to know I know. The setup is not working. What do you think we need to change?"

The old phone goes with the other one overnight from now on. Write down what you agree, so you both know what happens next time.', '"You are a liar" attacks his character and changes nothing. Asking him to help fix it shows it is a shared problem.', 'professional_judgement', array['digi/06-scenarios.md#EB-04']::text[], array['sneaking', 'old phone', 'bedtime', 'trust', 'lying']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('gaming-till-2am-grades', 'EB-05', '13-15', 'He is shattered every morning, I know he is gaming until the early hours, and his school reports are slipping.', 'Lead with what he can see, tiredness and the reports, rather than with a rule. Then agree a lights out time for the console together, with it charging outside his room.

Say: "You are not doing worse because you are not clever. You are tired. I want to fix that with you. What would make a gaming finish time actually work for you?"

He may suggest weekends late and school nights earlier. That is a fair trade worth agreeing. Review it together after two weeks.', 'Linking the reports to sleep is evidence he can see, and protecting his dignity keeps him working on the solution with you.', 'professional_judgement', array['digi/06-scenarios.md#EB-05']::text[], array['gaming', 'late night', 'sleep', 'school', 'grades', 'console']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('screen-time-report-3am', 'LN-01', '13-15', 'The screen time report says she was on her phone between midnight and three last night.', 'Look at the report with her rather than at her. Say you are worried rather than angry, and ask her to help you understand what was happening.

Say: "The screen time report shows you were on your phone till three. I am not angry, I am worried. Sleep matters a lot at your age. Can you look at it with me and tell me what was going on?"

Whatever the reason, agree where the phone sleeps from tonight. A month long ban just ends in a fight the day it is lifted.', 'Looking at the data together sets a habit of openness. Long bans create a power struggle that resets the moment they end.', 'professional_judgement', array['digi/06-scenarios.md#LN-01']::text[], array['night', 'screen time report', 'sleep', 'phone', 'late']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('child-admits-night-checking', 'LN-02', '11-13', 'My daughter woke me at 2am to tell me she could not sleep because she kept wanting to check her phone.', 'Thank her first. She has just told you something honest, and how you take it decides whether she tells you the next thing.

Say: "Thank you for telling me. That really helps. It sounds like the phone in your room is making sleep harder. Shall we try it charging downstairs for two weeks and see if you feel different?"

Let her choose where it charges. Check in at the end of the two weeks and let her say how her sleep has been.', 'An "I told you so" at that moment ends the honesty. Thanks plus a shared experiment keeps it.', 'professional_judgement', array['digi/06-scenarios.md#LN-02']::text[], array['night', 'sleep', 'honesty', 'phone', 'bedroom']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('younger-sibling-furious', 'SB-01', '8-10', 'My 8 year old is furious that her big brother has a phone and she has nothing.', 'Answer with the same age, same conversation rule, and avoid saying he is more mature. Comparison breeds resentment; age based fairness is something she can accept.

Say: "When you are his age, we will have exactly the same conversation we had with him. The plan is the same for everyone."

Then show her the first steps on her own path, like her own slot on the family tablet, so she can see she is on the way too.', 'A maturity comparison invites her to prove herself in unhelpful ways. An age based pathway is neutral and fair.', 'professional_judgement', array['digi/06-scenarios.md#SB-01']::text[], array['siblings', 'fairness', 'phone', 'jealous', 'younger']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('little-one-watching-big-screen', 'SB-02', '4-7', 'My 6 year old sits next to her 12 year old brother and watches whatever he is watching.', 'Make the older child a partner in the house standard, not the one to blame. When the little one is watching, the screen follows the youngest viewer''s rules.

Say to him, kindly: "When your sister is watching with you, it is as if I am watching too. Pick something that works for her, or watch yours when she is in bed."

Thank him when he gets it right. Give him his own time later in the evening for his things.', 'He did not necessarily choose to share. Shared responsibility gets his buy in; blame gets resentment.', 'professional_judgement', array['digi/06-scenarios.md#SB-02']::text[], array['siblings', 'younger', 'watching', 'age rating', 'shared screen']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('siblings-fight-over-ipad', 'SB-03', '8-10', 'My two fight over the family iPad every single day.', 'Write a rota together and the scarcity that causes the fights goes away. Each child has their slot, and handover at the end of a slot is part of the deal.

Say: "We are going to make a rota together. Everyone gets their time. When your time ends, you hand it over. If you cannot, you miss your next slot."

Put the rota on the fridge. Deal with whoever does not hand over, rather than taking it from both.', 'Taking the iPad from both punishes the child who did not start it. A rota makes access predictable and fair.', 'professional_judgement', array['digi/06-scenarios.md#SB-03']::text[], array['siblings', 'ipad', 'sharing', 'rota', 'fighting']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('older-sibling-teaching-workarounds', 'SB-04', '13-15', 'My 14 year old has been showing his 9 year old sister how to get around the parental controls.', 'Bring him onto your side rather than casting him as the bad influence. Ask what made the rules feel worth getting round. That question is usually the real conversation.

Say: "I know what has been going on. You are old enough to understand why her settings are there. I need you on my side, not working round me. Was there something about the rules that felt unfair?"

If he names something fair, change it. Then ask him to help set up her controls properly with you.', 'Workarounds often mean the rules feel arbitrary. Asking him and acting on a fair point builds buy in.', 'professional_judgement', array['digi/06-scenarios.md#SB-04']::text[], array['siblings', 'parental controls', 'workaround', 'bypass', 'older']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('lied-about-tiktok', 'TR-01', '11-13', 'She told me she was on a game, but I found out she was on TikTok. She is 11.', 'Make the lie the conversation, not the app. Calmly tell her the honesty matters more to you, then talk through why the rule exists and what you need instead.

Say: "I am not going to punish you for TikTok. I want to talk about why we have the rule and what is on there. The lie bothers me more than the app."

TikTok''s own rules say thirteen, so agree what she can use now and what she is working towards, with the steps written down.', 'A ban on the app teaches better hiding. Naming honesty as what you value builds the thing you need.', 'professional_judgement', array['digi/06-scenarios.md#TR-01']::text[], array['lying', 'tiktok', 'honesty', 'social media', 'underage']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('cleared-history', 'TR-02', '13-15', 'I looked at his phone and the history had been cleared. He only does that when he is hiding something.', 'Name the effect on you without demanding the phone. Telling him clearing it makes you more worried, not less, gives him something to act on and leaves the door open.

Say: "I noticed your history was cleared. I am not going to make you show me. But when it is cleared, I worry more, not less. If something is going on, I would rather hear it from you."

Then leave it, and be around later. If there is something, it often comes out a day or two after.', 'Demanding the phone starts a fight. An honest open door is what gets the information in the end.', 'professional_judgement', array['digi/06-scenarios.md#TR-02']::text[], array['history', 'deleted', 'privacy', 'hiding', 'trust']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('found-something-worrying', 'TR-03', '13-15', 'I saw something on her phone that really alarmed me and I do not know what to do.', 'Do not open with "explain this". Invite her to help you understand, and say plainly that you are worried, not angry.

Say: "I want to talk about something I saw. I am not going to pretend I did not see it. I am not angry, I am worried. Can you help me understand what is going on?"

If what you saw involves an adult she does not know, a request for images or anything sexual, stop and tell me what it was. That needs a different, step by step plan.', 'How you react the first time decides whether she comes to you the second time. A safeguarding sign needs the incident route, not a conversation script.', 'professional_judgement', array['digi/06-scenarios.md#TR-03']::text[], array['worrying', 'found', 'phone', 'alarm', 'conversation']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('secret-instagram-account', 'TR-04', '13-15', 'I have found out she has a second Instagram account I did not know about.', 'Do not shut it down tonight. Ask what made a secret account feel necessary, because that reason is what you actually need to fix.

Say: "I know about the account. I am not shutting it down tonight. I want to understand why you needed one I did not know about. If something about how we handle your main account made this feel necessary, I want to know."

Then agree together what happens to it: a privacy check you do side by side, and what stays private and what does not.', 'Closing the account without the reason just pushes the next one further out of sight.', 'professional_judgement', array['digi/06-scenarios.md#TR-04']::text[], array['secret account', 'finsta', 'instagram', 'social media', 'trust']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('first-phone-request-9', 'DV-01', '8-10', 'He is 9 and asking for a smartphone because his friends have them. I do not know when is right.', 'Answer with a pathway rather than a yes or a no: what he wants it for, and what needs to be in place first. That makes any later yes feel earned, and it gives you time.

Say: "Let us talk about what you want it for and build towards it together. What would you use it for?" Then listen. Then: "Here is what we need in place first."

The usual first steps are a phone that only calls and texts, or a watch that calls home, plus a family agreement about where it charges at night. Each step he handles well moves him on.', '"Too young" is a refusal he will try to get round. A pathway makes you a fair partner in the decision.', 'professional_judgement', array['digi/06-scenarios.md#DV-01']::text[], array['first phone', 'smartphone', 'friends', 'age', 'readiness']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('first-phone-request-11', 'DV-01', '11-13', 'She has started secondary school and says she is the only one without a phone.', 'This is the stage where a phone usually makes sense for getting to and from school, so the question is which phone and on what terms rather than whether. Start with the uses she needs, and add the rest in steps.

Say: "You are right that you need a way to reach me now. Let us agree what the phone is for first, and what we add as you show me you can handle it."

Write a short family agreement before it arrives: where it charges at night, which apps come first, and when you review it. Setting up the controls together means she knows what is on and why.', 'A phone with agreed terms and a review date builds trust; a phone handed over with no plan is far harder to shape later.', 'professional_judgement', array['digi/06-scenarios.md#DV-01']::text[], array['first phone', 'secondary school', 'year 7', 'agreement', 'controls']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('asking-for-tiktok-12', 'DV-02', '11-13', 'She is 12 and asking for TikTok. All her friends have it.', 'Have the proper conversation rather than a flat no, and start by looking at it together. TikTok sets thirteen in its own terms, so at twelve the pathway is what she can do now and what she is working towards.

Say: "I want to talk about this properly. Can we sit together for ten minutes and look at what TikTok actually is? Then we can agree what happens at thirteen."

Until then, agree something she can do now, such as watching with you on your account. When the time comes, the app check here gives you the setup steps.', 'A parent who has looked at the platform has influence when access comes. A bare legal age does not explain anything.', 'professional_judgement', array['digi/06-scenarios.md#DV-02']::text[], array['tiktok', 'social media', 'age 13', 'friends', 'app']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('in-game-purchase-card', 'DV-03', '11-13', 'I found charges on my card for in game purchases that I never agreed to.', 'Find out what he understood before you decide anything. Game currencies are built to hide the real money, and he may not have realised he was spending pounds.

Say tonight: "I found charges on my card. This is about money and trust, not just games. Tell me what happened."

Then take two steps: ask the platform about a refund, and switch on purchase approval so every buy needs your OK. If he understood and did it anyway, agree how he pays some of it back.', 'Deciding the consequence before you know the facts gives a worse outcome than finding out first.', 'professional_judgement', array['digi/06-scenarios.md#DV-03']::text[], array['in game purchases', 'money', 'card', 'spending', 'v bucks', 'robux']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('ai-for-homework', 'DV-04', '13-15', 'I am fairly sure she is using ChatGPT to write her essays.', 'Talk about how she uses it, not whether. AI will be part of her working life, so the useful conversation is about using it well and honestly.

Say: "I want to talk about AI and schoolwork. Not to catch you out, but because this is going to come up for the rest of your life. What do you actually use it for?"

Then agree a line together that matches her school''s policy: fine for explaining a topic or checking her own draft, not for writing what she hands in.', '"That is cheating" closes a conversation she needs. A parent who takes AI seriously has credibility on how to use it.', 'professional_judgement', array['digi/06-scenarios.md#DV-04']::text[], array['ai', 'chatgpt', 'homework', 'essay', 'cheating']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('game-invite-from-classmate', 'plan week 2', '8-10', 'Someone sent my 9 year old a game invite and the message says they are from her class. Should she accept?', 'Check who it really is before she joins, because the message saying they are from her class is only what the sender claims. Ask her, or the other child''s parent, whether that friend actually sent it.

Once you know it is the classmate, a yes with conditions is reasonable: she plays with that friend, with chat set to friends only, in a shared room for the first few games.

Say to her: "Let us check it is really her first. If it is, you can play, with chat on friends only and the game downstairs for now."', 'Separating what the sender says from what the parent has checked is the step most often missed. Once checked, naming the conditions is a pathway, not a bare yes.', 'professional_judgement', array['plans/2026-12-digi-final-plan.md#week-2']::text[], array['game invite', 'friend request', 'classmate', 'roblox', 'chat', 'stranger']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('friend-request-unknown-player', 'plan week 2', '11-13', 'A player he does not know keeps sending him friend requests in his game and says they are the same age.', 'Treat the age as a claim, not a fact, and keep the request unanswered until he can say who this is in real life. If he cannot, the request stays declined.

Say: "If you do not know them offline, we do not add them, whatever age they say they are. If they keep trying, show me and we will block and report it together."

While you are there, check his friends and chat settings with him so new contacts need approval. If the player asks him to move to another app, send photos or keep secrets, tell me straight away.', 'Online, a stated age proves nothing. A simple "only people you know offline" rule is easy to keep and protects without fear.', 'professional_judgement', array['plans/2026-12-digi-final-plan.md#week-2']::text[], array['friend request', 'stranger', 'gaming', 'chat', 'unknown player']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('caught-on-phone-in-class', 'SC-01', '13-15', 'The school rang to say they caught her on her phone in a lesson.', 'Let the school consequence stand on its own and do not add a second one at home. Use your part to find out what made the phone feel more important in that lesson.

Say: "I heard from school. I am not adding a punishment on top of theirs. But I want to know what was going on in that lesson."

The answer is often boredom, worry about a message or a friendship problem. That is what you can actually help with.', 'Punishing twice feels unfair and changes nothing. The question about the lesson opens the real conversation.', 'professional_judgement', array['digi/06-scenarios.md#SC-01']::text[], array['school', 'phone in class', 'teacher', 'detention', 'lesson']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('class-group-chat-upset', 'SC-02', '11-13', 'She came home in tears about something in the class WhatsApp group.', 'See what happened before you decide anything, and tell her you are on her side. Telling her to just leave the group cuts her off from her friends and solves nothing.

Say: "Can you show me? I want to understand exactly what happened before we decide what to do. I am on your side."

If it is unkind messages, help her screenshot them and decide together whether to mute, reply or tell school. If it is repeated or threatening, keep the screenshots and contact the school.', 'The child who shows you her phone in a hard moment is learning you will help, not judge.', 'professional_judgement', array['digi/06-scenarios.md#SC-02']::text[], array['group chat', 'whatsapp', 'bullying', 'exclusion', 'school']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('school-phone-ban-struggle', 'SC-03', '11-13', 'His school has just banned phones and he is finding it really hard.', 'Back the rule and still take the difficulty seriously. Find out which part is hardest, and sort that part.

Say: "Tell me the hardest bit. Is it being bored, missing what your friends are saying, or not being able to reach me?"

If it is reaching you, agree a plan through the school office. If it is the group chat, a short catch up time after school can take the pressure off.', 'Celebrating the ban dismisses a real difficulty. Understanding what he misses lets you fix the actual problem.', 'professional_judgement', array['digi/06-scenarios.md#SC-03']::text[], array['school phone ban', 'phone free school', 'school', 'rules']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('ai-essay-submitted', 'SC-04', '16+', 'I read his essay and it is clearly written by AI, and he has already handed it in.', 'Understand what happened before you contact anyone. He may have used AI for research or written none of it, and you need to know which before you act.

Say: "I read your essay. I want to talk before anything else gets handed in. What did you write, and what did the AI do? I am not calling school tonight."

If most of it was AI, the strongest step is for him to tell his teacher himself. You can support him to do it.', '"I want to understand before I act" keeps communication open, and owning it himself is the step that teaches the most.', 'professional_judgement', array['digi/06-scenarios.md#SC-04']::text[], array['ai', 'essay', 'school', 'chatgpt', 'plagiarism']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('flat-after-instagram', 'WB-01', '13-15', 'She seems fine until she goes on Instagram, and then she is flat or tearful.', 'Share what you have noticed and ask whether she has noticed it too, rather than telling her what is causing it. Her own observation is what leads to change.

Say: "I have noticed something and wanted to check in. Sometimes after Instagram you seem a bit down. Have you noticed that too?"

If she agrees, suggest a small experiment together, such as unfollowing accounts that make her feel worse. If low mood carries on for weeks, or she talks about hurting herself, speak to your GP.', 'A conclusion before the conversation shuts it down. Inviting her to notice it herself makes change more likely.', 'professional_judgement', array['digi/06-scenarios.md#WB-01']::text[], array['mood', 'instagram', 'sad', 'social media', 'wellbeing']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('cannot-stop-gaming', 'WB-02', '13-15', 'He genuinely cannot stop gaming, even when he says he wants to.', 'Offer an experiment, not a label. A week with an agreed finish time, and he reports back on how he feels, keeps him in charge of noticing the change.

Say: "Not a ban, an experiment. One week where the game goes off at nine, and you tell me if you feel any different."

Make the finish easy by agreeing it at the start of each session. If it is affecting school, sleep or friendships badly and the experiment does not help, talk to your GP.', 'Calling him addicted shames without changing anything. An experiment he agrees to gets honoured.', 'professional_judgement', array['digi/06-scenarios.md#WB-02']::text[], array['gaming', 'cannot stop', 'compulsion', 'addicted', 'habits']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('saw-something-disturbing', 'WB-03', '8-10', 'He came to me upset because he saw something disturbing on YouTube.', 'Thank him for coming to you before anything else, and tell him he has not done anything wrong. That is what makes him come to you next time.

Say: "I am really glad you told me. You have not done anything wrong. Can you tell me what you saw, in your own words?"

Then help him settle, and do the practical part together: report the video, and check whether YouTube Kids or a supervised account suits him better for now.', '"Why were you watching that" implies blame and stops the next disclosure. Recommendations surface things children never chose.', 'professional_judgement', array['digi/06-scenarios.md#WB-03']::text[], array['disturbing', 'scary', 'youtube', 'upset', 'content']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('anxious-about-likes', 'WB-04', '13-15', 'She is anxious about whether people like her online and checks constantly.', 'Ask what the checking is for and how it feels. Telling her to stop caring gives her nothing she can actually do.

Say: "Can I ask you something? When you check, what are you hoping to see? And how does it feel when there is nothing there?"

Listen more than you advise. Then help her find one thing that meets the same need offline, time with a good friend or something she is good at, and agree a phone free hour together each evening.', 'Asking how it feels is the way into every useful conversation about wellbeing.', 'professional_judgement', array['digi/06-scenarios.md#WB-04']::text[], array['anxiety', 'likes', 'social media', 'checking', 'self esteem']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('autistic-meltdown-ipad-ending', 'ND-01', '4-7', 'When I take the iPad away my autistic son has a complete meltdown. It does not feel worth the fight.', 'Design the ending so it is visible and predictable, rather than sudden. A visual timer he can watch, a warning before it ends, and putting the iPad away together turns the ending into a routine.

Say before he starts: "When the timer gets to zero, we put the iPad to bed together. If we do it calmly, you choose the film tonight."

Expect it to take a couple of weeks. The meltdown is dysregulation, not defiance, so stay calm and keep the routine the same.', 'Transitions are often the hard part for autistic children. A visible countdown changes the experience of stopping.', 'professional_judgement', array['digi/06-scenarios.md#ND-01']::text[], array['autism', 'meltdown', 'transition', 'ipad', 'neurodivergent', 'timer']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('adhd-impulse-screens', 'ND-02', '8-10', 'My son has ADHD and cannot regulate his screen time at all. The impulse control is not there.', 'Change the environment so his willpower does not have to win. When time is up, the device goes in a box in a cupboard, out of sight.

Say: "We are going to make it easier on your brain. When time is up, the tablet goes in its box in the cupboard. Let us try it for a week."

Add a visual timer, and give him something active to move straight on to. Praise the handover, not just the time limit.', 'ADHD affects self control, not effort. Structure does the work the brain cannot yet do reliably.', 'professional_judgement', array['digi/06-scenarios.md#ND-02']::text[], array['adhd', 'impulse', 'neurodivergent', 'screen time', 'tablet']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('unknown-online-community', 'LG-01', '13-15', 'I have found out my son is part of an online community I do not recognise and I am worried what it is.', 'Start with curiosity, not surveillance. Ask him to tell you about it, because for many young people an online community is the first place they feel safe.

Say: "Can you tell me about the community you are part of? I want to understand it, not because I am worried, because I want to know who your people are."

If anything he shows you involves adults asking for images or private chats, or pressure to keep secrets, that is a safety issue, and you can come back to me with it.', 'If he is LGBTQ+, how you respond may be the first big sign of whether you are safe to tell. Surveillance can remove the only safe space he has.', 'professional_judgement', array['digi/06-scenarios.md#LG-01']::text[], array['online community', 'lgbtq', 'identity', 'discord', 'curiosity']::text[])
on conflict (slug) do nothing;

insert into public.digi_casebook (slug, from_ref, age_band, situation, reply, why, evidence, sources, tags)
values ('targeted-for-being-gay', 'LG-02', '13-15', 'He is getting targeted messages online about being gay.', 'Tell him clearly that this is not his fault and that you are going to help. Then look at what has been sent, together.

Say: "Show me what has been happening. You have done nothing wrong, and this is not your fault. I want to help you deal with it."

Save screenshots, then block and report the accounts together. If it comes from people at school, tell the school with the screenshots. If any message threatens him, report it to the police.', 'Suggesting he be more private puts the blame on him. Unambiguous support from a parent protects.', 'professional_judgement', array['digi/06-scenarios.md#LG-02']::text[], array['harassment', 'lgbtq', 'bullying', 'gay', 'messages']::text[])
on conflict (slug) do nothing;
-- seed:end
