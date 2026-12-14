-- 432: the screen endings study, said the way it was found (14 December 2026).
--
-- The citation check for the 2 January timer film read Hiniker, Suh, Cao and
-- Kientz (CHI 2016) in full. Script 9671 said endings set by "the timer
-- going" went better than a parent interrupting. The paper never tested
-- timers: its technology endings were the show, the game or the battery, and
-- its parent endings were decisions made on the spot. "The one close study"
-- cannot be checked, the researchers only suggest why warned children were
-- more upset, the second study is two toddlers, and the RCPCH guidance is the
-- archived 2019 fact sheet. Each sentence now says what was found.
--
-- Two guarded replaces on the exact current phrases, so a rerun, or a live
-- row already edited by hand, changes nothing.

update public.scripts
   set why_it_works = replace(why_it_works,
         'The one close study of how screen time ends in families (28 families with children aged 1 to 5, and 380 endings) found two things. Endings set by the technology itself, the episode finishing or the timer going, went better than a parent interrupting. And children who had been warned were more upset, not less, which the researchers think is partly because parents warn when they already expect trouble. Advance notice alone did not help in a separate behaviour study either.',
         'A diary study of how screen time ends in families (28 families with children aged 1 to 5, and 380 endings) found two things. Children were less upset when the screen itself ended things, the episode or the game finishing, than when a parent decided on the spot. And children who had been warned were more upset, not less, which the researchers suggest may be partly because parents warn when they expect trouble. In a small behaviour study of two toddlers, advance notice alone did not help either.')
 where sort_order = 9671
   and why_it_works like '%' || 'The one close study of how screen time ends in families (28 families with children aged 1 to 5, and 380 endings) found two things. Endings set by the technology itself, the episode finishing or the timer going, went better than a parent interrupting. And children who had been warned were more upset, not less, which the researchers think is partly because parents warn when they already expect trouble. Advance notice alone did not help in a separate behaviour study either.' || '%';

update public.scripts
   set why_it_works = replace(why_it_works,
         'The RCPCH tells families to agree their screen plan in exactly this way, as a family, when nobody is mid episode.',
         'In its 2019 guidance, the RCPCH advised families to agree their screen plan in exactly this way, as a family, in a calm moment.')
 where sort_order = 9671
   and why_it_works like '%' || 'The RCPCH tells families to agree their screen plan in exactly this way, as a family, when nobody is mid episode.' || '%';
