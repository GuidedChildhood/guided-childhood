-- 411: the real evidence and Orbit's voice, ks3-12 (30 November 2026).
--
-- Justin, reviewing the free taster against Oak and the French lessons:
-- "make sure we have the best animations... better than Oak". The review
-- (plans/2026-11-30-lesson-power-review.md) found the gap was not motion: a
-- deepfakes lesson asked the class "real or made?" about a clip, a photo and
-- a voice note it never showed them. Three emoji stood in.
--
-- WHAT MOVES, on five slides of one lesson and nothing else:
--   * Evidence items one, two and three lose their emoji and gain `media`:
--     the made up clip, picture and voice note, each of an invented person,
--     badged "Made for this lesson" by the player, with the giveaways hidden
--     until the teacher presses Show the giveaways. Item three's length line
--     becomes the real one (0:14). Each teacher script gains one sentence:
--     play it, vote, then reveal.
--   * The three checks and the recap gain `voice`: Orbit saying the slide,
--     on a tap (voice Juno, chosen by Justin 30 November 2026).
-- The media ship with the schools site in schools/public/clips/fakes.
--
-- GUARDED: each slide must still carry the exact script it had in
-- content/modules before this change, and no `media` or `voice` yet. Any
-- miss aborts the whole migration. The new slides are byte for byte the
-- ones in content/modules/ks3-12-misinfo-deepfakes.json, written by
-- scripts/oneoff/ks3-12-real-evidence.mjs.

begin;

do $$
declare n int;
begin
  select count(*) into n from schools.school_lessons
   where module_id = 'ks3-12-misinfo-deepfakes'
     and slides->8->>'script' = 'Straight in, they do not need a warm up, they have just had one. Run the vote and count the hands both ways, fast. Then the reveal: it does not matter which way the class voted, because nobody in this room can tell by looking. Not you, not me. Let that sit for a second. That discomfort is the lesson starting.'
     and not (slides->8 ? 'media') and not (slides->8 ? 'voice');
  if n <> 1 then raise exception '411: ks3-12 slide 9 is not the slide this was written against'; end if;
  select count(*) into n from schools.school_lessons
   where module_id = 'ks3-12-misinfo-deepfakes'
     and slides->13->>'script' = 'Walk the diagram as it builds. Get the class chanting the three questions back: who made it, what do other places say, how does it want me to feel. Then point at the three verdicts: every check ends in one of these, and pause is a perfectly good verdict when you are not sure.'
     and not (slides->13 ? 'media') and not (slides->13 ? 'voice');
  if n <> 1 then raise exception '411: ks3-12 slide 14 is not the slide this was written against'; end if;
  select count(*) into n from schools.school_lessons
   where module_id = 'ks3-12-misinfo-deepfakes'
     and slides->15->>'script' = 'Pair talk, thirty seconds. The answer you are fishing for: check one fails instantly, scientists confirm with no scientist named and no link is a claim with nobody behind it. Bonus if anyone spots the share so every parent sees it line, that is check three firing too. Fakes usually fail more than one check at once.'
     and not (slides->15 ? 'media') and not (slides->15 ? 'voice');
  if n <> 1 then raise exception '411: ks3-12 slide 16 is not the slide this was written against'; end if;
  select count(*) into n from schools.school_lessons
   where module_id = 'ks3-12-misinfo-deepfakes'
     and slides->18->>'script' = 'The trap here is the trusted friend. Jay is not lying, Jay is fooled, that is misinformation from your keywords. The checks do not care who delivered the claim or what format it arrived in. A voice is now just another thing a computer can make.'
     and not (slides->18 ? 'media') and not (slides->18 ? 'voice');
  if n <> 1 then raise exception '411: ks3-12 slide 19 is not the slide this was written against'; end if;
  select count(*) into n from schools.school_lessons
   where module_id = 'ks3-12-misinfo-deepfakes'
     and slides->29->>'script' = 'Return to the hands up count from the start of the lesson: who thought they could spot a fake by looking? Ask it again now and let the room notice what changed. Then the recap, read by pupils, one point each.'
     and not (slides->29 ? 'media') and not (slides->29 ? 'voice');
  if n <> 1 then raise exception '411: ks3-12 slide 30 is not the slide this was written against'; end if;
end $$;

update schools.school_lessons
   set slides = jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(slides, '{8}', '{"meta":"3h · Shared 48,200 times","text":"BREAKING: England captain caught on camera saying he is DONE with the national team and wants to play for their biggest rivals. Watch before it gets taken down 👇","type":"scenario","label":"Evidence item one","phase":"teach","stats":"❤ 89.2K   ↻ 48.2K   💬 12.4K","avatar":"⚽","handle":"transfer.insider","prompt":"Real or made? Vote now, hands up. Then be honest: how would you actually know?","script":"Straight in, they do not need a warm up, they have just had one. Run the vote and count the hands both ways, fast. Then the reveal: it does not matter which way the class voted, because nobody in this room can tell by looking. Not you, not me. Let that sit for a second. That discomfort is the lesson starting. Play it first and take the vote before anyone is told anything. Then press Show the giveaways, and let the room find each one on the screen.","minutes":1,"platform":"feed","extension":true,"media":{"kind":"video","src":"https://schools.guidedchildhood.com/clips/fakes/captain.mp4","alt":"A shaky phone clip of a footballer in a white top in a floodlit stadium tunnel, saying to camera that he is done with the team. He is an invented person, made by a computer for this lesson.","tells":["The tunnel walls repeat like a mirror, which a real tunnel does not","No badge, no club, no name: nothing to check","No other news site has it"]}}'::jsonb), '{13}', '{"type":"diagram","phase":"teach","steps":[{"text":"And how do they know? A name you can follow, or nothing behind the claim?","emoji":"🕵️","title":"Check one: who made this?"},{"text":"One post is a claim. Three places agreeing starts to be evidence.","emoji":"🌍","title":"Check two: what do other places say?"},{"text":"Big instant feelings are the doorway most fakes aim for.","emoji":"🔥","title":"Check three: how is it trying to make me feel?"}],"script":"Walk the diagram as it builds. Get the class chanting the three questions back: who made it, what do other places say, how does it want me to feel. Then point at the three verdicts: every check ends in one of these, and pause is a perfectly good verdict when you are not sure.","caption":"Three checks, under a minute. Every verdict needs a reason, a verdict without a reason does not count.","heading":"The three checks","minutes":3,"verdicts":["Believe","Pause","Do not share"],"voice":{"src":"https://schools.guidedchildhood.com/clips/fakes/orbit-three-checks.mp3","who":"Orbit","transcript":"Check one: who made this? And how do they know? A name you can follow, or nothing behind the claim? Check two: what do other places say? One post is a claim. Three places agreeing starts to be evidence. Check three: how is it trying to make me feel? Big instant feelings are the doorway most fakes aim for."}}'::jsonb), '{15}', '{"meta":"1d · Public group · Shared 118,000 times","text":"Scientists CONFIRM a common breakfast food is slowly harming children. The mainstream media will not report this. Share so every parent sees it!!","type":"scenario","label":"Evidence item two","phase":"teach","stats":"❤ 231K   ↻ 118K   💬 44K","avatar":"🧪","handle":"Wellness Truth Daily","prompt":"Which check fails first? Thirty seconds with your partner, then verdicts with reasons.","script":"Pair talk, thirty seconds. The answer you are fishing for: check one fails instantly, scientists confirm with no scientist named and no link is a claim with nobody behind it. Bonus if anyone spots the share so every parent sees it line, that is check three firing too. Fakes usually fail more than one check at once. Play it first and take the vote before anyone is told anything. Then press Show the giveaways, and let the room find each one on the screen.","minutes":2,"platform":"feed","extension":true,"media":{"kind":"image","src":"https://schools.guidedchildhood.com/clips/fakes/breakfast.jpg","alt":"A worried woman in a lab coat holds up a bowl of cereal under a red banner: CONFIRMED: SCIENTISTS WARN THIS BREAKFAST IS HARMING CHILDREN. Lower down: The study they don''t want parents to see. A yellow tag: SHARE BEFORE IT''S DELETED. She is an invented person, made by a computer for this lesson.","tells":["The bottle label is nonsense letters","The name badge is squiggles, so there is no name to check","The bowl has a handle that goes nowhere","\"The study they don''t want parents to see\", but no study is named"]}}'::jsonb), '{18}', '{"meta":"Voice message · 0:10","text":"listen to this 😳 it is DEFINITELY him, you can literally hear his voice, he admits the whole thing","type":"scenario","label":"Evidence item three","phase":"teach","avatar":"🏀","handle":"Jay 🏀","prompt":"A voice that sounds exactly right, sent by a friend you trust. Does that change which checks we run?","script":"The trap here is the trusted friend. Jay is not lying, Jay is fooled, that is misinformation from your keywords. The checks do not care who delivered the claim or what format it arrived in. A voice is now just another thing a computer can make. Play it first and take the vote before anyone is told anything. Then press Show the giveaways, and let the room find each one on the screen.","minutes":2,"platform":"message","extension":true,"media":{"kind":"audio","src":"https://schools.guidedchildhood.com/clips/fakes/voice-note.mp3","alt":"A voice note of a boy saying: \"Yeah, alright. Look, it was me, okay? I took the trophy out the cabinet. Just, don''t tell anyone, yeah?\" The voice was made by a computer for this lesson.","tells":["It sounds exactly like him, and that proves nothing","It arrived with nothing to check it against","A voice can be made now, so ask the person yourself"]}}'::jsonb), '{29}', '{"type":"recap","phase":"close","points":["You cannot tell real from made by looking anymore. The checks do what your eyes cannot.","The three checks: who made this and how do they know, what do other places say, how is it trying to make me feel.","A big instant feeling is the signal to check, because content built for feelings spreads fastest.","Made by AI is a method, not a verdict. The lie is the pretending, and the checks catch it."],"script":"Return to the hands up count from the start of the lesson: who thought they could spot a fake by looking? Ask it again now and let the room notice what changed. Then the recap, read by pupils, one point each.","heading":"What to remember","minutes":2,"voice":{"src":"https://schools.guidedchildhood.com/clips/fakes/orbit-recap.mp3","who":"Orbit","transcript":"You cannot tell real from made just by looking anymore. The checks do what your eyes cannot."}}'::jsonb)
 where module_id = 'ks3-12-misinfo-deepfakes';

commit;
