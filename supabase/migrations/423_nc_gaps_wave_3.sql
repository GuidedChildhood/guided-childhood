-- 423: wave 3 of the draft national curriculum gaps (1 December 2026).
--
-- Justin: "do wave 3 here". The draft 2028 national curriculum
-- (oaknational/national-curriculum-dataset, release 0.1.0) sets citizenship
-- at Key Stage 1: different forms of media and sources of news. ks1-03 gets
-- one concept slide, "Where does news come from?", and takes its two minutes
-- from the paper practice, so the lesson stays 50 minutes.
-- Plan: plans/2026-12-01-curriculum-gaps-plan.md. Tags: shared/schools-nc-tags.ts.
--
-- GUARDED: the lesson must hold the exact anchor, donor slide, cycles and
-- timing line this was written against, and not have the new slide yet.
-- Any miss aborts. The new bytes are the ones in content/modules, written by
-- scripts/oneoff/nc-gaps-wave-3.mjs.

begin;

-- ks1-03-real-pretend-computer
do $$
declare n int;
begin
  select count(*) into n from schools.school_lessons
   where module_id = 'ks1-03-real-pretend-computer'
     and slides->9 = '{"mode":"pairs","type":"discussion","phase":"teach","prompt":"A picture shows a purple elephant doing the shopping in a supermarket. Talk to your partner: real, pretend, or computer made? What is your clue?","script":"Sixty seconds, partner talk, start the timer on screen. Kneel in with two or three pairs and ask for the clue, not just the answer. After the chime take three answers. Best case someone says it looks like a real photo but elephants are not purple, celebrate that loudly: THAT is detective thinking, your eyes said maybe but your brain said no.","lookFor":"The clue matters more than the verdict. Listen for elephants are not purple, elephants do not go shopping, I have never seen that in real life. Any pair saying it looks real BUT could not happen has fully got it.","minutes":3,"seconds":60}'::jsonb
     and teacher_notes->'cycles' = '[{"verb":"Look","title":"Three kinds of pictures","minutes":7,"outcome":"I can spot that a picture might be pretend or made by a computer."},{"verb":"Ask","title":"The detective question","minutes":7,"outcome":"I can stop and ask real, pretend, or computer made before I believe it."}]'::jsonb
     and slides->12 = '{"body":"Real, pretend, or computer made? Not sure? Question mark.","type":"tryit","label":"Your turn","phase":"practise","script":"Hand out the worksheets. Read each of the six items aloud, one at a time, giving thinking time before pupils circle. Bookmark strips with the detective question go on every table. Nobody has to be certain: if a child is not sure they put a question mark, and we investigate those together at the end. Support table works with you and does items one to three together out loud. Early finishers get the stretch: draw your own computer made picture idea, the sillier the better. Circulate and collect one brilliant clue to share with the class.","heading":"Detective practice","minutes":10}'::jsonb
     and teacher_notes->>'timing' = '50 minutes: starter 12, teach cycles 14, practise 11, prove 4, close 5, class interactive 4'
     and not exists (select 1 from jsonb_array_elements(slides) x where x->>'heading' = 'Where does news come from?');
  if n <> 1 then raise exception '423: ks1-03-real-pretend-computer is not the lesson this was written against'; end if;
end $$;

update schools.school_lessons
   set slides = jsonb_insert(
         jsonb_set(slides, '{12}', '{"body":"Real, pretend, or computer made? Not sure? Question mark.","type":"tryit","label":"Your turn","phase":"practise","script":"Hand out the worksheets. Read each of the six items aloud, one at a time, giving thinking time before pupils circle. Bookmark strips with the detective question go on every table. Nobody has to be certain: if a child is not sure they put a question mark, and we investigate those together at the end. Support table works with you and does items one to three together out loud. Early finishers get the stretch: draw your own computer made picture idea, the sillier the better. Circulate and collect one brilliant clue to share with the class.","heading":"Detective practice","minutes":8}'::jsonb),
         '{10}', '{"type":"concept","phase":"teach","emoji":"📰","minutes":2,"heading":"Where does news come from?","body":"News tells us what is happening in the world. It can come from the TV, the radio, a newspaper, a website, or a grown up telling us. Some news is made by people whose job is to check it first. Some is just somebody typing. So when we hear news, we use our detective question too: who told us, and how do they know?","script":"Ask first: where did you last hear some news? Take three answers and point at the matching picture as each one comes up: TV, radio, newspaper, a phone, a grown up. Then the key line: some news is checked by people whose job is checking, and some is just somebody typing. Finish with the two detective words for news, out loud together: who told us, and how do they know? Keep it light: this is about asking, not about being worried by the news."}'::jsonb, false),
       teacher_notes = jsonb_set(jsonb_set(teacher_notes, '{timing}', to_jsonb('50 minutes: starter 12, teach cycles 16, practise 9, prove 4, close 5, class interactive 4'::text)), '{cycles}', '[{"verb":"Look","title":"Three kinds of pictures","minutes":7,"outcome":"I can spot that a picture might be pretend or made by a computer."},{"verb":"Ask","title":"The detective question","minutes":9,"outcome":"I can stop and ask real, pretend, or computer made before I believe it."}]'::jsonb)
 where module_id = 'ks1-03-real-pretend-computer';

commit;
