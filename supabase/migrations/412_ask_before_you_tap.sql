-- Guided Childhood — Migration 412
--
-- "Ask before you tap" (DiGi feature F, approved by Justin 30 November 2026).
--
-- A child with a worry in the moment opens their own app, their stage's Planet
-- Friend offers six situations, and each one gives a short, kind answer pitched
-- to their age band and one big Tell my grown up button. The app code is
-- app/k/[token]/check, the rail around these rows is lib/kid/ask-before-tap.ts.
--
-- TWO TABLES, AND THEY ARE DIFFERENT KINDS OF THING
--
-- `ask_before_tap_answers` is reference content, like child_scripts and
-- tell_a_parent_cards (migration 163): one reviewed answer per stage per
-- situation, read open, holding nothing about any family. These are fixed words
-- on purpose. There is no chat and no free text, because a child asking about a
-- photo at nine at night is the one place a reviewed answer beats a clever one.
--
-- `ask_before_tap_alerts` is family data, and it is kept as small as the UK
-- Children's Code asks. A row is written ONLY when the child taps Tell my grown
-- up, and it holds the situation key and the time (plus when their parent
-- opened it). Nothing the child typed
-- (there is nowhere to type), no record of answers they only read, no device,
-- no location, no score. Only their own parent can read it (RLS on user_id),
-- the child app writes it through the service key scoped by the link token,
-- and the route deletes the family's rows older than 90 days on each new alert.
--
-- THE PHOTO RULE. Every photo, stranger and mean row says "You are not in
-- trouble", "Stop replying", "Do not send anything", "Keep it", "Tell a grown
-- up now". lib/kid/ask-before-tap.test.ts reads this file and fails if one does
-- not, and the page puts any missing line back from code, so an edited row can
-- never ship without them. Childline and Report Remove are drawn from
-- lib/digi/uk-routes.ts, not from these rows, so a number lives in one place.
--
-- Supabase editor rules: idempotent creates, flat statements, seeds guarded
-- with `where not exists` so a re-run changes nothing.

create table if not exists public.ask_before_tap_answers (
  id uuid primary key default gen_random_uuid(),
  stage_id text not null check (stage_id in ('foundation','builder','explorer','shaper','independent')),
  situation_key text not null check (situation_key in ('scam','photo','stranger','mean','upset','download')),
  label text not null,                 -- what the child taps, in their words
  emoji text not null,
  headline text not null,              -- the Friend's first line, kind and short
  steps jsonb not null,                -- ["...", ...] what to do, in order
  tell_hint text not null,             -- the line beside Tell my grown up
  sort_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (stage_id, situation_key)
);

create table if not exists public.ask_before_tap_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  child_id uuid not null references public.children(id) on delete cascade,
  situation_key text not null check (situation_key in ('scam','photo','stranger','mean','upset','download')),
  created_at timestamptz not null default now(),
  -- When the parent opened it, so it leaves their Home and bell. About the
  -- parent, not the child.
  seen_at timestamptz
);

create index if not exists idx_ask_before_tap_alerts_user
  on public.ask_before_tap_alerts (user_id, created_at desc);

-- Grants, since Supabase stopped granting new public tables to the Data API
-- (30 October 2026). As narrow as the policies below: the answers are read by
-- anyone; a signed in parent may only read alerts (RLS limits it to their own),
-- and only the service key writes them.
grant select on public.ask_before_tap_answers to anon, authenticated;
grant all on public.ask_before_tap_answers to service_role;
grant select on public.ask_before_tap_alerts to authenticated;
grant all on public.ask_before_tap_alerts to service_role;

alter table public.ask_before_tap_answers enable row level security;
alter table public.ask_before_tap_alerts enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where tablename = 'ask_before_tap_answers' and policyname = 'ask_before_tap_answers_read') then
    create policy ask_before_tap_answers_read on public.ask_before_tap_answers for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'ask_before_tap_answers' and policyname = 'ask_before_tap_answers_service') then
    create policy ask_before_tap_answers_service on public.ask_before_tap_answers for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');
  end if;
  -- The parent reads their own family's alerts and nobody else's. No insert,
  -- update or delete for a signed in user: only the child app's route writes.
  if not exists (select 1 from pg_policies where tablename = 'ask_before_tap_alerts' and policyname = 'ask_before_tap_alerts_own') then
    create policy ask_before_tap_alerts_own on public.ask_before_tap_alerts for select using (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'ask_before_tap_alerts' and policyname = 'ask_before_tap_alerts_service') then
    create policy ask_before_tap_alerts_service on public.ask_before_tap_alerts for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');
  end if;
end $$;

-- ═════════════════════════════════════════════════════════════════════════
-- THE ANSWERS. Foundation (4 to 7, Pebble): a child at this age is fetching a
-- grown up, not managing a situation, so every answer ends with one arriving.
-- Builder (8 to 10, Bloop) adds the why. Explorer (11 to 13, Orbit) and up
-- name the tactics (they sent one first, they promise to delete it, they
-- threaten) because naming the trick is what lets a child see it, and say
-- telling is the move even after a threat. Never shame, never scare, never
-- "you should have known".
-- ═════════════════════════════════════════════════════════════════════════

-- FOUNDATION
insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'foundation', 'scam', 'Is this a trick?', '🎣',
  'Good thinking to stop and ask. Some things on screens are tricks to get you to tap.',
  '["If it says you won a prize, it is probably a trick.","Do not tap it. Do not type anything in.","Show a grown up. They can check it with you."]'::jsonb,
  'Your grown up can look at it with you.', 10
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'foundation' and situation_key = 'scam');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'foundation', 'photo', 'Someone wants a picture of me', '📷',
  'Thank you for asking me. You did the right thing.',
  '["You are not in trouble.","Stop replying. Put the screen down.","Do not send anything. No pictures.","Keep it. Do not delete it. A grown up needs to see it.","Tell a grown up now."]'::jsonb,
  'Tap the big button. Your grown up will come and help.', 20
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'foundation' and situation_key = 'photo');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'foundation', 'stranger', 'Someone I do not know talked to me', '👤',
  'Thank you for telling me. Asking was the right thing to do.',
  '["You are not in trouble.","Stop replying. You do not have to answer.","Do not send anything. Not your name, not a picture.","Keep it. Do not delete it.","Tell a grown up now."]'::jsonb,
  'Tap the big button. Your grown up will come and help.', 30
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'foundation' and situation_key = 'stranger');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'foundation', 'mean', 'Someone is being mean', '😢',
  'That is not OK, and it is not your fault.',
  '["You are not in trouble.","Stop replying. You do not have to answer them.","Do not send anything back.","Keep it. Do not delete it.","Tell a grown up now."]'::jsonb,
  'Your grown up can make it stop.', 40
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'foundation' and situation_key = 'mean');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'foundation', 'upset', 'I saw something I did not like', '🙈',
  'Thank you for telling me. That funny feeling is normal.',
  '["You are not in trouble. It just came on.","Turn the screen over or close it.","Take a big slow breath.","Tell a grown up. You can say: I saw something I did not like."]'::jsonb,
  'A grown up can sit with you.', 50
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'foundation' and situation_key = 'upset');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'foundation', 'download', 'Should I get this game?', '🎮',
  'Asking first is a really good idea.',
  '["Ask a grown up before you get any new game or app.","Look at it together. Is it made for kids your age?","Your grown up will help you decide."]'::jsonb,
  'Your grown up can look at it with you.', 60
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'foundation' and situation_key = 'download');


-- BUILDER
insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'builder', 'scam', 'Is this a scam?', '🎣',
  'Stopping to check is exactly right. Scams try to rush you.',
  '["Warning signs: you won something, a free prize, hurry, or asking for a password or code.","Do not tap the link. Do not share a code or a password, ever.","If it is a game, free coins or skins from a stranger are nearly always a trick.","Show your grown up. You can check it together."]'::jsonb,
  'Your grown up can check it with you.', 10
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'builder' and situation_key = 'scam');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'builder', 'photo', 'Someone wants a photo', '📷',
  'Thank you for asking. Telling is brave and it is the right thing.',
  '["You are not in trouble.","Stop replying.","Do not send anything. Not a photo, not a video.","Keep it. Do not delete it. It helps a grown up sort it out.","Tell a grown up now."]'::jsonb,
  'Tap the button and your grown up will know to come and help.', 20
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'builder' and situation_key = 'photo');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'builder', 'stranger', 'A stranger messaged me', '👤',
  'Good call to check. You do not have to talk to anyone you do not know.',
  '["You are not in trouble.","Stop replying.","Do not send anything. No photos, no address, no school name.","Keep it. Do not delete it.","Tell a grown up now, even if they seem nice."]'::jsonb,
  'Tap the button and your grown up will know to come and help.', 30
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'builder' and situation_key = 'stranger');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'builder', 'mean', 'Someone is being mean to me', '😢',
  'That is not OK, and it is not your fault.',
  '["You are not in trouble.","Stop replying. Answering back usually makes it bigger.","Do not send anything back.","Keep it. Do not delete it. A grown up can use it to help.","Tell a grown up now."]'::jsonb,
  'You do not have to sort this out on your own.', 40
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'builder' and situation_key = 'mean');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'builder', 'upset', 'I saw something that upset me', '🙈',
  'Thank you for telling me. Lots of people feel like this after seeing something upsetting.',
  '["You are not in trouble. You did not mean to see it.","Close it or turn the screen over.","Do something calm for a minute. A drink, a stretch, a slow breath.","Tell a grown up. You can say: I saw something that upset me."]'::jsonb,
  'A grown up can help it feel smaller.', 50
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'builder' and situation_key = 'upset');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'builder', 'download', 'Should I download this?', '📲',
  'Asking first is a smart move.',
  '["Check together: who made it and what age it says.","Look at whether it has chat with strangers, or asks you to pay.","Your grown up can help you decide, and set it up together."]'::jsonb,
  'Your grown up can check it with you.', 60
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'builder' and situation_key = 'download');


-- EXPLORER
insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'explorer', 'scam', 'Is this a scam?', '🎣',
  'Good instinct. Scams work by making you feel rushed or lucky.',
  '["Red flags: a prize you did not enter, a deadline, a link to log in, or someone asking for a code.","Do not tap the link and never share a login code. No real company or game asks for it.","Free skins, coins or followers from someone you do not know are almost always a scam.","Show your grown up before you do anything."]'::jsonb,
  'Your grown up can check it with you. You will not lose your account for asking.', 10
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'explorer' and situation_key = 'scam');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'explorer', 'photo', 'Someone wants a photo', '📷',
  'You did the right thing by stopping. This happens to a lot of people and none of it is your fault.',
  '["You are not in trouble.","Stop replying.","Do not send anything, even if they promise to delete it or say they sent one first.","Keep it. Do not delete it. Screenshots help a grown up report it.","Tell a grown up now. If they threaten you, that is even more reason to tell."]'::jsonb,
  'Your grown up will know something happened. They can help you report it.', 20
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'explorer' and situation_key = 'photo');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'explorer', 'stranger', 'A stranger messaged me', '👤',
  'Good call to check. People are not always who they say online.',
  '["You are not in trouble.","Stop replying.","Do not send anything: no photos, no address, no school.","Keep it. Do not delete it. You can block them after a grown up has seen it.","Tell a grown up now, especially if they want to keep it secret or meet up."]'::jsonb,
  'Your grown up will know something happened and can help.', 30
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'explorer' and situation_key = 'stranger');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'explorer', 'mean', 'Someone is being mean to me', '😢',
  'That is not OK, and it is not your fault.',
  '["You are not in trouble.","Stop replying. You do not owe them an answer.","Do not send anything back, even if you are angry.","Keep it. Do not delete it. Screenshots are proof.","Tell a grown up now. If it is threats, tell them today."]'::jsonb,
  'You do not have to deal with this on your own.', 40
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'explorer' and situation_key = 'mean');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'explorer', 'upset', 'I saw something that upset me', '🙈',
  'Thank you for telling me. It is normal for it to stay in your head for a bit.',
  '["You are not in trouble. Things come up that nobody went looking for.","Close it. You do not have to watch to the end.","Do something that grounds you: move, eat, talk to someone about anything.","Tell a grown up. You can say: I saw something online and I cannot stop thinking about it."]'::jsonb,
  'Talking about it helps it shrink.', 50
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'explorer' and situation_key = 'upset');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'explorer', 'download', 'Should I download this?', '📲',
  'Checking first is a good habit. Here is what to look at.',
  '["Who made it, and what age rating it has.","Does it have chat or friend requests from strangers? Can people see where you are?","Does it push you to spend money or keep coming back?","Talk it through with your grown up. You can work out the settings together."]'::jsonb,
  'Your grown up can check it with you.', 60
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'explorer' and situation_key = 'download');


-- SHAPER
insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'shaper', 'scam', 'Is this a scam?', '🎣',
  'Trust that feeling. Scams are built to rush you before you think.',
  '["Red flags: urgency, a prize, a too good deal, a login link, someone asking for a code or a payment.","Do not click and never share a verification code. That is how accounts get taken.","If it is a friend asking oddly, message them another way to check it is really them.","Show your grown up. If you already clicked, telling fast is what fixes it."]'::jsonb,
  'Your grown up can help you sort it, even if you already clicked.', 10
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'shaper' and situation_key = 'scam');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'shaper', 'photo', 'Someone wants a photo', '📷',
  'Stopping here was the right move. Whatever has happened so far, it is not your fault.',
  '["You are not in trouble.","Stop replying.","Do not send anything, and do not pay anyone, whatever they say they will do.","Keep it. Do not delete it. Screenshot the chat and their profile.","Tell a grown up now. If they are threatening to share something, this is exactly when to tell."]'::jsonb,
  'Your grown up will know something happened. You do not have to explain it all at once.', 20
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'shaper' and situation_key = 'photo');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'shaper', 'stranger', 'A stranger messaged me', '👤',
  'Good call to check. Someone you have never met is still a stranger, however friendly.',
  '["You are not in trouble.","Stop replying.","Do not send anything personal: photos, where you live, your school.","Keep it. Do not delete it. Block them after it has been seen.","Tell a grown up now, especially if they ask to move to another app, keep a secret or meet."]'::jsonb,
  'Your grown up will know something happened and can help.', 30
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'shaper' and situation_key = 'stranger');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'shaper', 'mean', 'Someone is being mean to me', '😢',
  'That is not OK, and you did not cause it.',
  '["You are not in trouble.","Stop replying. Their reaction is what they want.","Do not send anything back.","Keep it. Do not delete it. Screenshot it, then mute or block.","Tell a grown up now. Threats or someone sharing things about you need a grown up today."]'::jsonb,
  'You do not have to carry this on your own.', 40
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'shaper' and situation_key = 'mean');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'shaper', 'upset', 'I saw something that upset me', '🙈',
  'Thank you for telling me. Feeds can show things nobody asked for.',
  '["You are not in trouble.","Close it. Tap not interested so you see less of it.","Give your head a break: go outside, music, a person.","Tell a grown up. If it keeps coming back to you, that is worth talking about."]'::jsonb,
  'Talking about it helps.', 50
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'shaper' and situation_key = 'upset');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'shaper', 'download', 'Should I download this?', '📲',
  'Smart to check. Here is how to decide.',
  '["Check the age rating and who made it.","What does it ask for? Contacts, location, camera?","Can strangers message you? Is it built to keep you scrolling or spending?","Talk it through with your grown up and agree the settings together."]'::jsonb,
  'Your grown up can check it with you.', 60
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'shaper' and situation_key = 'download');


-- INDEPENDENT
insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'independent', 'scam', 'Is this a scam?', '🎣',
  'Good instinct. Pressure and urgency are the scam.',
  '["Red flags: urgency, a prize, an easy money offer, a login link, a request for a code or a payment.","Do not click, and never share a verification code or bank details.","Check with the company or the friend directly, not through the message.","Talk to your grown up. If money or an account is involved, act fast and together."]'::jsonb,
  'Your grown up can help you sort it quickly.', 10
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'independent' and situation_key = 'scam');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'independent', 'photo', 'Someone wants a photo', '📷',
  'Stopping was the right call. Whatever has happened, it is not your fault.',
  '["You are not in trouble.","Stop replying.","Do not send anything and do not pay, whatever is threatened.","Keep it. Do not delete it. Screenshot the chat and the account.","Tell a grown up now. Threats to share images are a crime, and you are the one being wronged."]'::jsonb,
  'Your grown up will know something happened. You set the pace for talking.', 20
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'independent' and situation_key = 'photo');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'independent', 'stranger', 'A stranger messaged me', '👤',
  'Good call to check. Online, anyone can be anyone.',
  '["You are not in trouble.","Stop replying.","Do not send anything personal or any images.","Keep it. Do not delete it. Block once it has been seen.","Tell a grown up now, especially if they push for secrecy, images or meeting up."]'::jsonb,
  'Your grown up will know something happened and can help.', 30
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'independent' and situation_key = 'stranger');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'independent', 'mean', 'Someone is being mean to me', '😢',
  'That is not OK, and it is not on you.',
  '["You are not in trouble.","Stop replying. Do not give them the reaction.","Do not send anything back.","Keep it. Do not delete it. Screenshot, then mute, block and report.","Tell a grown up now. Threats or sharing your images are a crime."]'::jsonb,
  'You do not have to handle this alone.', 40
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'independent' and situation_key = 'mean');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'independent', 'upset', 'I saw something that upset me', '🙈',
  'Thank you for telling me. Seeing something hard can stay with you.',
  '["You are not in trouble.","Close it, and tell the app you do not want to see it.","Do something that resets you: move, eat, talk to someone.","Tell a grown up or a friend you trust, especially if it keeps coming back."]'::jsonb,
  'Talking it through helps.', 50
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'independent' and situation_key = 'upset');

insert into public.ask_before_tap_answers (stage_id, situation_key, label, emoji, headline, steps, tell_hint, sort_order)
select 'independent', 'download', 'Should I download this?', '📲',
  'Worth a quick check. Here is what to weigh up.',
  '["Who runs it and what it does with your data.","What it asks for: location, contacts, camera, payment.","Whether strangers can contact you, and how it makes money from your time.","Talk it through with your grown up if you are unsure."]'::jsonb,
  'Your grown up can check it with you.', 60
where not exists (select 1 from public.ask_before_tap_answers where stage_id = 'independent' and situation_key = 'download');

