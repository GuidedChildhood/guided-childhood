-- 433: the 1.4 slides say what the film says (14 December 2026).
--
-- The animated 1.4 film, the parent lesson row and its chant teach "turn it
-- over, go and tell" and the "uh oh feeling". The live ten minute slides for
-- "When screens make you sad" still taught "stop and tell" and "tummy
-- feeling". A four year old needs one set of words, so the slides move to the
-- film's. Justin's yes, 14 December 2026. Detail:
-- content/child-films/animation-pilot-1.4/lesson-data-check.md
--
-- Phrase swaps on the slide text, so nothing else in the lesson moves. The
-- feeling is called a helper, as the film says, not a superpower. The guard
-- fails the migration if any old wording is left, or if the row is not found.

do $m$
declare n int;
begin
  update public.lessons set
    slides = (replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(slides::text,
    'has anything on a screen ever given you a funny feeling in your tummy?',
    'has anything on a screen ever given you an uh oh feeling, a funny feeling in your tummy?'),
    'Today we make one simple family rule for those moments: stop and tell.',
    'Today we learn one simple family rule for those moments: turn it over, go and tell.'),
    'I can stop and tell my grown up when a screen makes me feel bad.',
    'I can turn it over and go and tell my grown up when a screen makes me feel bad.'),
    'I listen to my funny tummy feeling',
    'I listen to my uh oh feeling'),
    'I know the stop and tell rule',
    'I know the turn it over, go and tell rule'),
    '"stop and tell"',
    '"turn it over, go and tell"'),
    'Our family rule: put the screen down and tell your grown up.',
    'Our family rule: turn the screen face down, then go and tell your grown up.'),
    '"tummy feeling"',
    '"uh oh feeling"'),
    'The funny feeling inside that says something is wrong.',
    'The funny feeling inside, in your tummy, your face or your heart, that says something is wrong.'),
    'These two are the whole lesson in four words.',
    'These two are the whole lesson.'),
    '"Your tummy knows first"',
    '"Your uh oh feeling knows first"'),
    'Your tummy feels funny, or your face goes hot. That feeling is your body saying: get help.',
    'Your tummy feels wobbly, your face goes hot, or your heart goes fast. That is your uh oh feeling, your body saying: get help.'),
    'The funny feeling is a superpower. It tells us it is time for the rule.',
    'The uh oh feeling is a helper. It tells us it is time for the rule.'),
    '"Stop and tell"',
    '"Turn it over. Go and tell!"'),
    '"🛑"',
    '"🙌"'),
    'Stop: put the screen down. Tell: find your grown up and say what happened.',
    'Turn it over: put the screen face down. Go and tell: find your grown up and say what happened.'),
    'if you stop and tell, I will never be cross with you',
    'if you turn it over and tell me, I will never be cross with you'),
    'and let them put it down, come to you and tell.',
    'and let them turn it face down, come to you and tell.'),
    'The strong move is easier: put it down and tell your grown up.',
    'The strong move is easier: turn it over and tell your grown up.'),
    'Stop, put the screen down and tell your grown up',
    'Turn the screen over and go and tell your grown up'),
    'That is stop and tell, done perfectly.',
    'That is turn it over, go and tell, done perfectly.'),
    'Put the screen down and tell your grown up.',
    'Turn the screen over and tell your grown up.'),
    'Stop and tell is getting someone OUT of trouble.',
    'Going to tell is getting someone OUT of trouble.'),
    'The strong move is still stop and tell.',
    'The strong move is still turn it over, go and tell.'),
    'how the yucky feeling gets sorted',
    'how the uh oh feeling gets sorted'),
    'Your tummy feeling is a helper, not a bother.',
    'Your uh oh feeling is a helper, not a bother.'),
    'Stop: put the screen down. Tell: find your grown up.',
    'Turn it over: screen face down. Go and tell: find your grown up.'),
    'They put it down, come and find you, and tell.',
    'They turn it face down, come and find you, and tell.'),
    'Your funny tummy feeling is a superpower.',
    'Your uh oh feeling is a helper.'),
    'Stop and tell: put it down, find your grown up.',
    'Turn it over. Go and tell! Screen face down, find your grown up.'))::jsonb,
    try_this = replace(try_this, 'Agree the stop and tell rule today', 'Agree the turn it over, go and tell rule today')
  where stage_id = 'foundation' and audience = 'parent' and status = 'live' and title = 'When screens make you sad';
  get diagnostics n = row_count;
  if n <> 1 then raise exception '433: expected one live 1.4 parent lesson, found %', n; end if;
  if exists (select 1 from public.lessons where stage_id = 'foundation' and audience = 'parent' and status = 'live' and title = 'When screens make you sad'
             and (slides::text || coalesce(try_this, '')) ~* 'stop and tell|tummy feeling|superpower|yucky') then
    raise exception '433: old wording still in the 1.4 slides';
  end if;
end $m$;

