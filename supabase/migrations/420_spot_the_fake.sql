-- 420: spot the fake (claimed as 418, renumbered on 1 December 2026 when another 418 was claimed first), the ks3-12 game (1 December 2026).
--
-- Justin: "build the spot the fake game next". A tap game on the lesson's own
-- made up items (the health scare picture, a still of the footballer clip,
-- and the voice note with nothing to look at), ending on the three checks.
-- Plan: plans/2026-12-01-spot-the-fake-plan.md. Component: spot-the-fake in
-- shared/components/interactives.
--
-- WHAT MOVES, in one lesson and nothing else:
--   * a new interactive slide after the spread race (it becomes slide 25);
--   * the paper practice gives it 3 of its 15 minutes (body and script say
--     twelve), so the lesson stays 75 minutes and the 55 minute core holds;
--   * the teacher notes' timing line names it.
--
-- GUARDED: slide 24 must be the spread race, slide 25 the paper practice
-- with its exact body, script and 15 minutes, the timing line its exact
-- text, and no spot the fake slide yet. Any miss aborts. The new bytes are
-- the ones in content/modules, written by scripts/oneoff/ks3-12-spot-the-fake.mjs.

begin;

do $$
declare n int;
begin
  select count(*) into n from schools.school_lessons
   where module_id = 'ks3-12-misinfo-deepfakes'
     and slides->23->>'component' = 'spread-race'
     and slides->24->>'body' = 'Your teacher has six items on the worksheet: posts, a screenshot chain, and a described video. Run the three checks on each and give a verdict: believe, pause, or do not share. You have fifteen minutes. Verdicts need reasons, a verdict without a reason does not count.'
     and slides->24->>'script' = 'Hand out the worksheet or booklets. Fifteen minutes, bookmark strips on tables for anyone who needs the checks in front of them. Support group works items one to three together with you. Stretch question for early finishers: who benefits when item four spreads? Circulate and collect one great reason to read out.'
     and (slides->24->>'minutes')::int = 15
     and teacher_notes->>'timing' = '75 minutes as scripted: starter 11 with the DiGi welcome, teach cycles 29, half time pause 1 with Orbit, spread race 4, paper practice 15, exit checks 4, close 11 with Orbit’s mission and the passport beat. To fit a 55 minute period: run one discussion instead of two, and give paper practice 10 with items five and six as homework.'
     and not exists (select 1 from jsonb_array_elements(slides) x where x->>'component' = 'spot-the-fake');
  if n <> 1 then raise exception '420: ks3-12 is not the lesson this was written against'; end if;
end $$;

update schools.school_lessons
   set slides = jsonb_insert(
         jsonb_set(slides, '{24}', '{"body":"Your teacher has six items on the worksheet: posts, a screenshot chain, and a described video. Run the three checks on each and give a verdict: believe, pause, or do not share. You have twelve minutes. Verdicts need reasons, a verdict without a reason does not count.","type":"tryit","label":"Your turn","phase":"practise","script":"Hand out the worksheet or booklets. Twelve minutes, bookmark strips on tables for anyone who needs the checks in front of them. Support group works items one to three together with you. Stretch question for early finishers: who benefits when item four spreads? Circulate and collect one great reason to read out.","heading":"Detective practice, on paper","minutes":12}'::jsonb),
         '{24}', '{"type":"interactive","phase":"practise","component":"spot-the-fake","minutes":3,"caption":"Point at the giveaway. The last one has nothing to look at.","config":{"rounds":[{"src":"https://schools.guidedchildhood.com/clips/fakes/breakfast.jpg","alt":"The made up health scare post: a worried woman in a lab coat holds a bowl of cereal under a red CONFIRMED banner.","heading":"The health scare: find three giveaways","tells":[{"label":"The bottle label is nonsense letters","areas":[{"x":0.106,"y":0.346,"r":0.09}]},{"label":"The name badge is squiggles","areas":[{"x":0.741,"y":0.722,"r":0.1}]},{"label":"The bowl has a handle that goes nowhere","areas":[{"x":0.505,"y":0.615,"r":0.08}]}]},{"src":"https://schools.guidedchildhood.com/clips/fakes/captain-still.jpg","alt":"A still from the made up footballer clip: a man in a white top in a floodlit concrete tunnel.","heading":"The footballer clip: find the giveaway","tells":[{"label":"The tunnel walls are a mirror image of each other","areas":[{"x":0.1,"y":0.42,"r":0.11},{"x":0.9,"y":0.42,"r":0.11}]}]},{"kind":"audio","src":"https://schools.guidedchildhood.com/clips/fakes/voice-note.mp3","alt":"The made up voice note: a boy saying it was him who took the trophy out of the cabinet.","heading":"The voice note: nothing to look at","prompt":"Your eyes cannot help here. Which check would you run?","checks":["Who made this?","What do other places say?","How is it trying to make me feel?"]}]},"script":"Spot the fake, three rounds, about a minute each. The class points and calls out, you tap the spot they name; a ring shows each giveaway they find, and Show the rest gives them what they missed. Round two has one giveaway: ask what is odd about the walls. Round three is the voice note again, and there is nothing to look at. Ask: which check would you run? Land it: today we found giveaways, but the next fake may have none at all, and that is exactly why the three checks matter more than our eyes."}'::jsonb),
       teacher_notes = jsonb_set(teacher_notes, '{timing}', to_jsonb('75 minutes as scripted: starter 11 with the DiGi welcome, teach cycles 29, half time pause 1 with Orbit, spread race 4, spot the fake 3, paper practice 12, exit checks 4, close 11 with Orbit’s mission and the passport beat. To fit a 55 minute period: run one discussion instead of two, and give paper practice 10 with items five and six as homework.'::text))
 where module_id = 'ks3-12-misinfo-deepfakes';

commit;
