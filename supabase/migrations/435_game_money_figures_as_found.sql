-- 435: the game money figures, said the way Ofcom found them (15 December 2026).
--
-- The citation check for the guides rewrite went back to the sources for the
-- line under script 9651 and the matching row in DiGi's knowledge bank.
--
--   "97 percent of 8 to 17 year olds play games online": not in the report it
--   was credited to. Children's Online Experiences (May 2026) says 72 percent.
--   The 97 traces only to an Ofcom web article of June 2025 and does not
--   reconcile to a table in the survey behind it. Removed.
--
--   "53 percent of them spend real money": real, but it is from Ofcom's
--   Children's online spending and potential financial harm, quantitative
--   research (2,205 UK 8 to 17 year olds, fieldwork March 2025), and the base
--   is children who had played games on any device in the last month.
--
--   "a third say they often regret it": 32 percent of those who had spent
--   money while gaming in the last month. Two checks disagreed on whether the
--   report says "often", and Ofcom's own Online Nation 2025 restates it
--   without the word, so the line says only what both support.
--
-- The knowledge row also named the wrong report and linked to it. Its vector
-- goes with the old wording, so it is cleared and the knowledge embed sweep
-- (lib/digi/knowledge-embed.ts) gives the row a fresh one.
--
-- Guarded on the exact current wording, so a rerun, or a live row already
-- edited by hand, changes nothing.

update public.scripts
   set why_it_works = replace(why_it_works,
         'In the UK, 97 percent of 8 to 17 year olds play games online and 53 percent of them spend real money inside those games, and among children who spent last month a third say they often regret it.',
         'When Ofcom asked UK 8 to 17 year olds in March 2025, 53 percent of those who had played games in the last month had spent money while gaming, and 32 percent of those who had spent said they regretted purchases.')
 where sort_order = 9651
   and why_it_works like '%' || 'In the UK, 97 percent of 8 to 17 year olds play games online and 53 percent of them spend real money inside those games, and among children who spent last month a third say they often regret it.' || '%';

update public.expert_knowledge
   set embedding = null,
       source_name = 'Ofcom, Children''s online spending and potential financial harm (2025)',
       url = 'https://www.ofcom.org.uk/siteassets/resources/documents/online-safety/research-statistics-and-data/online-services-research/childrens-online-spending-and-potential-financial-harm-quantitative-research.pdf',
       finding = 'In an Ofcom survey of 2,205 UK 8 to 17 year olds in March 2025, 53% of those who had played games in the last month had spent money while gaming in that month, and 32% of those who had spent said they regretted purchases. The money arrives before the phone. Agree a fixed monthly amount in advance and never top it up mid month (UK figures).'
 where source_name = 'Ofcom, Children''s Online Experiences 2026'
   and finding = '97% of UK 8 to 17 year olds play games online and 53% of them spend real money inside those games; among children who spent in the last month, 32% say they often regret it. The money arrives before the phone. Agree a fixed monthly amount in advance and never top it up mid month (UK figures).';
