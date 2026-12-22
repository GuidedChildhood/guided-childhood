-- 436: the everyday script edits from the December words review (22 December 2026).
--
-- Nine reviewers read all 343 scripts and nine sceptics tried to refute every
-- edit. These are the survivors that need no clinician or safeguarding lead.
-- The rest wait in plans/script-review-2026-12-22/for-specialists.md.
-- Before, after, reason and source for each: plans/script-review-2026-12-22/.
--
-- Each update is guarded on the exact words it replaces, so a rerun, or a row
-- edited by hand since, changes nothing.

-- Lunch Not Packed
update public.scripts set say_this = 'Your lunch got left behind today. It happens, and there''s no telling off. Where could your lunch box live so we both spot it in the morning?'
 where id = '7dce6060-e5a5-4a6b-95da-7bf7d74edff2' and say_this = 'If this is a text you receive: I will sort it with the school. Tonight, let us work out how to make sure it does not happen again.';

-- Lunch Not Packed
update public.scripts set not_this = 'I had to stop work because of you. How do you forget your own lunch?'
 where id = '7dce6060-e5a5-4a6b-95da-7bf7d74edff2' and not_this = 'If this is discovered at the door: Right, we will ask school to help you today. We are going to sort this out properly tonight.';

-- The Homework versus Screens Standoff
update public.scripts set why_it_works = 'Homework first suits some homes and starts a row in others. Some children come home worn out and need a break before they can begin. Whichever order you choose, agree it and the end point before the screen goes on, so nobody is bargaining later. If stopping the game is the hard part, make the break a snack and some time outside, and let the game come after.'
 where id = 'cc1d6801-cd9e-4c67-a67c-ab4a442e4935' and why_it_works = 'Homework first always sounds reasonable but ignores how children actually decompress after school. A structured break before homework often produces better quality work than forcing tired children to start immediately. A time boundary gives you cooperation without the war.';

-- The Homework versus Screens Standoff
update public.scripts set tonight = 'Before the device goes on, write the order on a bit of paper together: thirty minutes, timer, homework. Try it for a week, then ask your child how it went.'
 where id = 'cc1d6801-cd9e-4c67-a67c-ab4a442e4935' and tonight = 'Try this sequence this week and notice if homework quality improves. It usually does.';

-- The Homework versus Screens Standoff
update public.scripts set not_this = 'Fine, have it then. But you had better do that homework later or there will be trouble.'
 where id = 'cc1d6801-cd9e-4c67-a67c-ab4a442e4935' and not_this = 'Homework first, always. That is the rule and I am not changing it.';

-- Clicking suspicious links
update public.scripts set say_this = 'If a message you didn''t expect asks you to click something, come and show me first, even if it looks like it''s from a friend. If it''s telling you to hurry, that''s a reason to stop. And if you''ve already clicked, tell me straight away. You won''t be in trouble, and we''ll sort it out together.'
 where id = '115d35b5-6b6b-4111-805b-8f8d456c57de' and say_this = 'If a message you didn''t expect asks you to click something, the answer is always to come and show me first before you do anything. Even if it looks like it''s from someone you know. Real messages don''t need you to click urgently.';

-- Clicking suspicious links
update public.scripts set why_it_works = 'Never click anything is too big a rule to follow, and it teaches nothing. Two signs are easier to remember: I was not expecting this, and it is telling me to hurry. The National Cyber Security Centre lists being rushed as a sign of a scam. Telling them they will not be in trouble matters too, because the sooner you hear about a click, the sooner you can deal with it.'
 where id = '115d35b5-6b6b-4111-805b-8f8d456c57de' and why_it_works = 'Absolute prohibitions create anxiety without building judgement. Teaching the specific red flags, unexpected messages, urgent language, requests to click, and training the habit of checking before clicking gives children a practical filter they can apply. The framing that real messages do not create urgency is a genuinely memorable heuristic.';

-- Gaming going over time
update public.scripts set say_this = 'That game is really hard to stop, and it was made that way. It''s not because you''re bad at stopping. Next time, let''s pick your stopping point before you start. End of a match, or when the timer goes?'
 where id = 'de0bbf64-2c3d-4138-a3b1-382ca8a1bcc0' and say_this = 'The game is designed to keep you in. That is not a character flaw, it is an engineering decision. What would help you stop more easily? Let us think about a system together.';

-- The School Pickup Debrief
update public.scripts set say_this = 'Hello you. Good to see you. Here''s a snack, and no need to talk yet. You can tell me one good thing later, if you fancy.'
 where id = 'c28315da-7d8a-4a80-80be-5cc2b1f89259' and say_this = 'Nothing yet. Just drive. Offer a snack. After ten minutes: anything good happen today?';

-- First social platform request
update public.scripts set why_it_works = 'A flat refusal can end the conversation without ending the interest, and then you may not hear about it again. Looking at the app together keeps you in the loop. Your child learns what to ask: who made this, who can message me, and what age is it for? Rules they helped to work out are often easier to accept, too.'
 where id = '5e89270c-0865-40a3-8091-39665a1fafdb' and why_it_works = 'Blanket refusal at this stage pushes the conversation underground. The child will access it via a friend''s device within the week. Investigating it together keeps you in the loop, teaches critical platform literacy, and means the rules are co-created rather than imposed.';

-- Requests for in-game purchases
update public.scripts set say_this = 'Let''s look at what that costs in real money. That''s about the same as [something they know, like two weeks of pocket money]. I''m not saying never. If it was your own money, would you still want it?'
 where id = '0ececca5-ffc7-46e6-93b9-0e613fcaf533' and say_this = 'Let me show you what that actually costs in real money. That skin costs the same as a trip to the cinema for both of us. I''m not saying never, but I want you to understand what you''re asking for before we decide.';

-- The After School Device Rush
update public.scripts set why_it_works = 'Many children come home worn out, and the game is how they switch off. You do not have to compete with it, you just go first. Ten easy minutes with you gives them another way to come down from the day. Some days you will get a story and some days a shrug, and both are fine.'
 where id = 'e7d498ab-af80-4dff-a201-b966c4dec42a' and why_it_works = 'The transition from school to home is one of the highest stress points of the day. The device is a decompression tool. You cannot compete with it but you can insert yourself before it. Ten minutes of low-pressure conversation gives you information about their day that you will not get later.';

-- Sibling Fights Over One Device
update public.scripts set why_it_works = 'You are both as bad as each other solves nothing and leaves both children feeling hard done by. Holding on to the device takes the heat out of it and gives them something to work out together. If one is younger or quieter, stay close and make sure each gets a turn to speak. You help them talk, and they choose the plan.'
 where id = '96d52710-a852-451e-83d2-9c8a02aa7c46' and why_it_works = 'You are both as bad as each other does nothing to solve the problem and makes both children feel aggrieved. Removing the object and making the resolution their responsibility removes you from the referee role. Most children will reach an agreement faster than you expect when the alternative is no device at all.';

-- Homework Every Night is a Battle
update public.scripts set tonight = 'Set a timer for fifteen minutes and stop when it goes, even if it is not finished. Write one line for the teacher saying how far they got and where they got stuck. If the same subject keeps going wrong, ask the teacher for a quick chat.'
 where id = '70e8017b-ccb9-409c-8339-4629074e67cb' and tonight = 'If the same subject produces a meltdown every week, mention it to the teacher. It often flags a gap the school has not identified.';

-- Devices and sleep
update public.scripts set if_they_push_back = 'If they say "I''ll put it on do not disturb": "Good idea for the day. At night it still sits next to you, and kids with a phone in their room tend to sleep worse, even when they''re not using it. Kitchen it is."

If they say "but I need it for my alarm": "Fair. We''ll get you a proper alarm clock."

If they say "you have yours": "Mine''s in the kitchen too. Same rule for all of us."'
 where id = 'ded831b8-927e-4688-92fe-43cc6c8645c3' and if_they_push_back = 'If they say "I''ll put it on do not disturb": "Good idea for the day. At night it still sits next to you, and kids with a phone in their room tend to sleep worse, even on silent. Kitchen it is."

If they say "but I need it for my alarm": "Fair. We''ll get you a proper alarm clock."

If they say "you have yours": "Mine''s in the kitchen too. Same rule for all of us."';

-- Everyone is on Snapchat and they are not
update public.scripts set say_this = 'You are not making that up, and being left out of plans is a horrible feeling. Snapchat''s own rules say you have to be older, so that one comes later, and that is about the app and not about you. The bit we can sort now is how you hear about things. Who would text you?'
 where id = 'c3b54d49-88a6-4dd0-b138-33a3f58e7dcc' and say_this = 'You are not making that up, and I am not going to pretend it does not matter. Plans really do happen there and being outside that is a horrible feeling. Snapchat is thirteen and up, so the answer for now is no, and that is on the app rather than on you. So the question I actually want to solve is how you hear about things. Who would text you?';

-- The Year 6 phone plan, before the box is opened
update public.scripts set say_this = 'Let us plan your first phone together, before you have one. I do not know exactly when that will be, and I would rather plan it with you than argue about it. There are two things to work out. Where it sleeps at night, somewhere that is not your bedroom, and what it is for to start with. And here is a promise from me. If you ever show me something bad on it, the phone stays yours. Telling me never costs you the phone.'
 where id = '7c9229cc-875c-46a1-b3cf-596828ae85fb' and say_this = 'You are probably getting a phone before secondary school, and I want us to plan it together now rather than fight about it in October. So let us decide three things while it is easy. Where it sleeps at night, which is not your bedroom. What it is for to start with. And a promise from me: if you ever show me something bad on it, the phone stays yours. Telling me never costs you the phone.';

-- The Year 6 phone plan, before the box is opened
update public.scripts set why_it_works = 'For many children the first phone comes with the move to secondary school. In the UK, smartphone ownership jumps from 56 percent of ten year olds to 83 percent of eleven year olds. It is easier to plan while the phone is still an idea than to change the rules once the box is open, whenever your family decides that day is.

Where it charges matters because a review covering about 125,000 children, mostly teenagers, found that those with a device in the bedroom at night were more likely to sleep too little, even when they were not using it. That is a link rather than proof of cause, but it is a good reason to start with the charger downstairs. What it is for matters because it is easier to add things later than to take them away. And the promise matters because, in the Children''s Commissioner''s guide for parents, most children said they would not go to their parents first if something bad happened online. One reason they gave was the fear of losing the phone.

Planning it now gives your child a hand in it, so it has a better chance of feeling like their plan as well as yours.'
 where id = '7c9229cc-875c-46a1-b3cf-596828ae85fb' and why_it_works = 'The first phone lands with the move to secondary school. In the UK, ownership jumps from 56 percent of ten year olds to 83 percent of eleven year olds, and Ofcom calls starting senior school the tipping point. A parent who plans in Year 6 is planning in the one year when the phone is still an idea rather than an object, and every decision is easier before the box is opened.

Three decisions carry almost all the evidence. Where it charges, because a device in the bedroom overnight, even switched off, costs sleep across 125,000 children, and the first phone shows up in sleep before it shows up anywhere else. What it is for, because a phone that starts narrow can widen, and one that starts wide cannot be narrowed without a war. And the no confiscation promise, because the Children''s Commissioner found many children would not turn to their family first when something goes wrong online, and the reason is that telling has cost them the phone before.

Saying all three now, out loud, in the child''s hearing, does something a rule imposed in October cannot: it makes the child a co author of the plan, and children keep plans they helped write.';

-- Screen Time Before School Has Happened Again
update public.scripts set say_this = 'I noticed the screen was on before school today. That was not what we agreed. What happened?'
 where id = '977367b4-09ad-4642-a5d9-79f0cab86fd6' and say_this = 'Nothing this morning. Tonight: I noticed the device was on before school. That was not the agreement. What happened?';

-- Screen Time Before School Has Happened Again
update public.scripts set tonight = 'Leave it this morning and say it this evening, when nobody is rushing. Once you have talked, pick a charging spot downstairs together and plug it in there before bed. Put yours next to it.'
 where id = '977367b4-09ad-4642-a5d9-79f0cab86fd6' and tonight = 'If it happens again, a conversation about the charging location. Structural change beats repeated consequence.';

-- Will Not Go to Sleep
update public.scripts set tonight = 'Keep the promise. Set a timer for ten minutes, go back when it ends, say goodnight in one calm sentence and leave again. Do the same each time. Before you go, make sure the room is dark, quiet and not too warm.'
 where id = '0062a466-15a0-45fe-b289-19d45f6c2e87' and tonight = 'Check the bedroom environment: temperature, light, sound. Blackout blinds, white noise, and a cool room change the sleep context more reliably than behaviour management.';

-- Will Not Go to Sleep
update public.scripts set why_it_works = 'Nobody can fall asleep on command, so "go to sleep" gives a child a job they cannot do. "You do not need to be asleep yet" takes that pressure off and leaves them something they can manage, which is resting quietly in bed. If they know when you are coming back, they have less reason to call out and check. It may take a few nights of doing it the same way.'
 where id = '0062a466-15a0-45fe-b289-19d45f6c2e87' and why_it_works = 'Close your eyes does nothing for a child whose nervous system is still activated. You do not need to be asleep yet removes the performance pressure of sleep itself, which paradoxically makes sleep arrive faster. The ten minute check-in promise keeps the anxiety manageable without rewarding the calling out.';

-- They Are Fighting Over Something Specific
update public.scripts set why_it_works = 'At this age, "sort it out yourselves" can mean the loudest child wins. You do not have to decide who is right. You just make sure each of them gets heard. In a study of 48 families with children aged five to ten, some parents were taught to help both sides talk it through. Those parents said their children compromised more than the other families did. One at a time is how that starts.'
 where id = '8a8dd4cc-d48b-4e40-80e1-886c7ce22dce' and why_it_works = 'Sort it out yourselves works well with children over ten who have the tools for conflict resolution. For younger children it usually means the loudest or most persistent child wins, and the resentment builds. Giving each child thirty uninterrupted seconds to say their piece de-escalates faster than any other approach.';

-- A Day Where Everything Went Wrong
update public.scripts set why_it_works = 'Nobody handles every moment well. What you can do is come back afterwards and put it right. A short, honest sorry with no excuses shows your child how to mend things after a row. The studies on this are with teenagers, and there a sincere sorry from a parent goes along with them telling their parents more. You will have a chance to do that tomorrow.'
 where id = '9f23ea6b-a3cd-4fd3-b36a-2b0884c3e219' and why_it_works = 'The parenting research literature is consistent on one thing above all others: children need a parent who is present and who repairs after hard moments, not a parent who handles every moment perfectly. You will have a chance to repair tomorrow. That is what the research actually shows matters.';

-- Left out of the friendship group
update public.scripts set tonight = 'Sit with them for ten minutes and ask, "What was the worst bit of today?" Just listen, and leave your ideas for another day. Then do something ordinary and nice together, like a hot chocolate or a game of cards.'
 where id = '91cc4cb0-b5ef-42cb-ad21-e0f1b8a14387' and tonight = 'Grieve it with them before you strategise. Today is for the feeling.';

-- A lie that got bigger
update public.scripts set check_back = 'When the truth arrives, say, "Thank you for telling me. That was hard." Then keep your word, so no telling off. If something needs putting right, do it together. After that, do not bring the lie up again.'
 where id = '0a9f3c23-ffef-4c7a-aa0b-a4eb428e8653' and check_back = 'When the truth arrives, thank them for it before you deal with the thing itself. The order matters more than anything else here.';

-- Falling behind at school
update public.scripts set check_back = 'Ask school for a review date rather than waiting for the next report, and ask what they will look at to see if the help is working. Extra help takes time, often a term or so. Look for one small thing they can do now that they could not do before, and tell them you saw it.'
 where id = 'd9f6041f-593a-46b9-9d02-56c2ed456b42' and check_back = 'Ask school for a review date rather than waiting for the next report. Six weeks of targeted help changes a great deal at this age.';

-- The device turn war
update public.scripts set say_this = 'Controller down for a minute, please. Nobody is losing their turn. From now on a timer decides the turns, not me, and not whoever shouts loudest. When it is calm we start again, and you both get the same.'
 where id = '2a5b60ec-d30d-4682-9ac2-42ed602054be' and say_this = 'Pause it, right now, mid game is fine. The rule stands: turns are ten minutes and the timer is the referee. If the arguing carries on, the screen has a rest and nobody loses their turn, it just waits for calm.';

-- They cannot stop in the middle of a match
update public.scripts set why_it_works = 'The refusal is usually not about you. In a team game, leaving mid match can spoil it for the other players, and at eight to ten the fear of being the one who let everyone down is completely real. Punishing that tells them you do not understand the thing they care about.
Asking how long is left treats them as the person who knows, which is true. It also turns a demand into an agreement they had a hand in.
Agreeing the number of matches first is still a clear ending, and it is one they can keep without letting a team down. A UK study of nearly 5,000 children aged ten to fifteen found that those who played for less than an hour a day were doing a little better than those who did not play at all, and those who played for more than three hours were doing a little worse. The differences were small and the children were a bit older than yours. It does not tell you the right number of matches, but it does suggest a little is fine.'
 where id = 'c34dec15-0836-4e59-8a60-beb42a1236f4' and why_it_works = 'The refusal is usually not about you. In a team game, leaving mid match takes the other players down with you, and at eight to ten the fear of being the one who let everyone down is enormous and completely real. Punishing that teaches them you do not understand the thing they care about, and the next time it happens they will simply hide the console.
Asking how long is left does three things at once. It treats them as the person who knows, which is true. It gives them something to be competent at, which is most of why the game has them in the first place. And it turns a demand into an agreement they had a hand in, which is the difference between compliance and cooperation.
The reason this holds up is that the target is a sensible middle rather than zero. The research on this is consistent that moderate play beats both extremes, so a house rule that never asks a child to abandon a team is not a soft rule, it is a workable one, and a workable rule gets followed for years.';

-- The stopping point agreed in a calm moment
update public.scripts set say_this = 'The hard bit is always the stopping, so let''s decide the stopping before we start. When you put it on after school, what ends it? The end of the episode, the kitchen timer, or tea on the table? You pick, and then that is the deal and I will not add a warning.'
 where id = 'bb4ebbdb-7899-4971-aec0-5377d1d551b8' and say_this = '(Not at the screen. At the weekend, or on the walk home.) The hard bit is always the stopping, so let''s decide the stopping before we start. When you put it on after school, what ends it? The end of the episode, the kitchen timer, or tea on the table? You pick, and then that is the deal and I will not add a warning.';

-- Ask the AI together, hints not answers
update public.scripts set tonight = 'Tonight, sit together and use your account, with you doing the typing. ChatGPT, for one, is not meant for under 13s. Leave out names, school and photos. Ask it one homework question twice, first for the answer and then for how to work it out, and talk about the difference. Then ask it something you both know, and see whether it gets it right.'
 where id = 'e7091c15-2116-4a21-81b0-bbb6b0b4ed19' and tonight = 'Tonight, ask it one homework question together the wrong way and the right way, and watch the difference. Then ask it something you both know the answer to, and see whether it gets it right.';

-- Ask the AI together, hints not answers
update public.scripts set why_it_works = 'AI arrives well before the phone. In the US, 81 percent of 9 to 12 year olds already use some form of AI, and in the UK over half of 8 to 17s have. The child is learning it either way; the only question is whether a parent is beside them for the first lessons.

The rule leans on a randomised trial with nearly a thousand secondary pupils in Turkey: those given a chatbot that handed out answers did worse on the exam once it was taken away than those whose tutor only gave hints. It is one trial. A later study of American college students found answers with an explanation did better than hints, and a 2026 Stanford review of 52 studies calls the two results conflicting. What that review does find is that AI tends to go better when it supports the learning than when it produces the work, though neither way reliably improves it. So "explain and quiz, never answer" is a sensible default a nine year old can hold, not a proven cure, and the way to know if it is working is to watch whether they can do it without the chatbot.

The checking habit matters as much. Ofcom showed a picture made by AI to teenagers who said they could spot one, and a quarter of them got it wrong. A child who has caught the chatbot being wrong, sitting next to you, has a reason to check it next time. That is a good habit to start early.'
 where id = 'e7091c15-2116-4a21-81b0-bbb6b0b4ed19' and why_it_works = 'AI arrives well before the phone. In the US, 81 percent of 9 to 12 year olds already use some form of AI, and in the UK over half of 8 to 17s have. The child is learning it either way; the only question is whether a parent is beside them for the first lessons.

The rule leans on a randomised trial with nearly a thousand secondary pupils in Turkey: those given a chatbot that handed out answers did worse on the exam once it was taken away than those whose tutor only gave hints. It is one trial. A later study of American college students found answers with an explanation did better than hints, and a 2026 Stanford review of 52 studies calls the two results conflicting. What that review does find is that AI tends to go better when it supports the learning than when it produces the work, though neither way reliably improves it. So "explain and quiz, never answer" is a sensible default a nine year old can hold, not a proven cure, and the way to know if it is working is to watch whether they can do it without the chatbot.

The checking habit matters as much. Ofcom found teenagers confident they could spot AI content, and a quarter of the confident ones failed when tested. A child who learns at nine that the chatbot can be wrong, because they caught it being wrong with you, has the one defence that will still work at fifteen. This is the Sesame Street finding in a new coat: the screen plus a grown up saying something about it beats the screen alone, every time.';

-- Ten minutes with a real book, and a story tent
update public.scripts set if_they_push_back = 'If they say, "I would rather watch it," say, "Fair enough, let us do both. You read it first, and then you can tell me what the film got wrong." If this book is not for them, let them swap it for another one.'
 where id = 'b3fb24a3-b521-401a-adf0-3934ab4c7100' and if_they_push_back = 'I would rather watch it. Say fine, after the ring. The book first, the film as the treat.';

-- The counting hunt
update public.scripts set if_they_push_back = 'If they say, "I got it wrong twice," say, "Spider legs are hard to count. You went back and looked again, and that is what got you there."'
 where id = '14a7a54e-5cc9-4a8d-b92f-5ec1009d1ad0' and if_they_push_back = 'I got it wrong twice. So did everyone. The planet did not count. It just waited for you to look again.';

-- Phone to bed, unasked, and a night light for it
update public.scripts set why_it_works = 'Doing it before anyone asked is your child starting to run this for themselves. Say plainly what you saw, so they know you noticed, and ask how they did it. That keeps it their idea, and gives it a better chance of happening again.'
 where id = 'f0b21d36-f982-4766-9464-9215782f6725' and why_it_works = 'The habit the whole product is built around, done by the child without a prompt, is worth more than a hundred reminders. Thanking it, plainly, is what makes it stick.';

-- Phone constantly out at meals
update public.scripts set for_your_child = 'I meant it when I said meals are our time. I like hearing about your day more than anything else going on in mine. Nothing is wrong between us, I just want more of you at the table.'
 where id = '07ab2111-5c25-4e58-87c4-dfbd9dd148aa' and for_your_child = 'I meant it when I said meals are our time, Teo. I like hearing about your day more than anything else going on in mine. Nothing is wrong between us, I just want more of you at the table.';

-- Password safety
update public.scripts set say_this = 'Your password is the key to everything you have online. Let us make yours out of three random words, and not your pet or your team, because people can guess those. Keep it from your friends, even your best one, because friendships change.'
 where id = '6d30d4af-b701-42d8-9147-150778509bd7' and say_this = 'Your password is basically the key to your whole digital life. Let''s make sure yours is actually strong. A good password is long and random, not a word or a name. And you never share it, even with your best friend, because friendships change.';

-- Deepfakes and manipulated images
update public.scripts set say_this = 'That might be fake, and I cannot always tell either. AI can make it look like a real person said something they never said. So let us not go by the picture. Let us find out who posted it first, and whether any news we trust is showing it too.'
 where id = '2e40edf9-b2d2-4759-8fef-c94b0d4a6215' and say_this = 'What you just saw might have been a deepfake. AI can now make videos and images of real people doing or saying things they never did. It is getting hard to tell the difference. Let me show you some of the signs to look for.';

-- Deepfakes and manipulated images
update public.scripts set tonight = 'Pick one surprising clip together tonight. Find out who posted it first, then look for the same story from one news source you both trust.'
 where id = '2e40edf9-b2d2-4759-8fef-c94b0d4a6215' and tonight = 'Look up a short explainer about deepfake detection together tonight and practise spotting one or two examples from the examples available online.';

-- Gaming until very late
update public.scripts set say_this = 'Finish this match, then it goes off for tonight. It is really late and I do not want an argument at this hour. Tomorrow we will sit down and work out together what made it so hard to stop.'
 where id = 'da562baa-6cac-4877-9dc5-4ec2b3e3676d' and say_this = 'It''s really late and you''re going to be exhausted tomorrow. I''m not going to have a big argument about it now, but we need to talk tomorrow about what went wrong tonight and how we fix it.';

-- Binge watching
update public.scripts set say_this = 'Let this episode finish, then come and find me in the kitchen. I am not cross, I just want to see how you are. These shows roll straight into the next one, so shall we turn autoplay off together?'
 where id = 'ab1f2c84-d1c1-4558-99c2-26600ca325e6' and say_this = 'That''s a lot of episodes today. I''m not angry, but I want to check in. How are you actually feeling right now? Sometimes watching a lot in one go is a sign something else is going on.';

-- Screen time tied to mood
update public.scripts set say_this = 'That looked like a rubbish moment. I reach for my phone when I feel like that too. What would help right now, something to eat, a walk round the block, or five minutes of moaning to me?'
 where id = 'ed42047a-e593-4aa2-8f51-feb30e3e29b7' and say_this = 'I''ve noticed you tend to reach for your phone whenever things feel hard. That''s really common, and I get it. I want to make sure you have other ways to deal with those feelings too, because the screen will not always be there.';

-- Phone constantly out at meals
update public.scripts set say_this = 'Phones away while we eat, and that includes mine. Look, there it goes. Now tell me one thing that made you laugh today.'
 where id = '07ab2111-5c25-4e58-87c4-dfbd9dd148aa' and say_this = 'Phones away at meals is a family rule, and that includes mine. This is our time to actually talk. What''s going on with you today?';

-- Family agreement conversation
update public.scripts set why_it_works = 'At this age, having a say matters. A limit they helped to write can feel fairer than one handed down to them. It will not end every argument, but it gives you both something calm to point to when the next one starts.'
 where id = '4925a5b4-f841-43e6-bd1f-3d38ab1fc15f' and why_it_works = 'Co-created agreements have significantly better compliance than imposed rules. Research on adolescent behaviour consistently shows that perceived fairness and autonomy are the mechanisms. The agreement also creates a reference point for future conversations that is not a power struggle.';

-- They cannot sleep because of their phone
update public.scripts set why_it_works = 'A bare rule gives them something to fight. A shared reason gives them something to test. In one study that filmed 11 to 14 year olds at home, using a screen once in bed was linked to less sleep, more so with games and messaging. Screens earlier in the evening made little difference. So the bed is the place to start, and they can help choose how.'
 where id = '37bf2b23-71ea-4b09-9e18-c716b68b80a6' and why_it_works = 'Dictating a rule without any shared reasoning creates something to fight against rather than something to follow. Explaining the actual neuroscience in plain terms, that screens genuinely delay the onset of sleep, gives your child a real reason rather than an arbitrary one. Inviting them to co-create the solution dramatically increases compliance.';

-- Distracted by notifications
update public.scripts set say_this = 'Every buzz pulls your attention away, even when you do not pick the phone up. Let us go through them together and turn off the ones that can wait. You choose which ones stay.'
 where id = '44bc05ef-2357-4fc5-8dd3-05d1c828a609' and say_this = 'Every buzz yanks your attention away, and it takes ages to get it back, so you are working twice as hard for half the result. Let us turn off the notifications that are not urgent and protect your focus.';

-- Posting content they might regret
update public.scripts set say_this = 'I saw your post, and you are not in trouble. Who did you picture seeing it? Let us think about who else might, then you tell me whether you still want it up.'
 where id = 'd447b64b-37b2-454d-b09c-3f3e8983a6fe' and say_this = 'I saw that post and I want to talk about it, not to embarrass you but because I''m not sure you''ve thought through who might see it and what they might think. Can we talk about it?';

-- Comparing followers and likes
update public.scripts set why_it_works = 'Minding about likes is not shallow. At this age, what friends think matters a great deal, and these apps put a number on it. Saying so can help your child see why it stings, without feeling silly for minding. It may not take the sting away tonight, so stay close and keep listening.'
 where id = '398907a1-2e68-4fc4-afae-b679e68fd8a3' and why_it_works = 'Calling out the behaviour as shallow misidentifies the problem and shames a child for responding normally to a system that was deliberately designed to provoke exactly this response. Explaining the mechanics of how these platforms manufacture feelings of social comparison gives children a framework for understanding their own reaction rather than feeling pathetic for having it. That framework is protective and lasts beyond the immediate conversation.';

-- When one parent is stricter
update public.scripts set say_this = 'We do not always agree on screens, and that is for the grown ups to sort out, not you. Tonight we will do the same as last night. Once we have talked, we will tell you together.'
 where id = '6a197098-3efd-4cb4-91d8-3795880fea9b' and say_this = 'Your dad and I do not always agree on screen rules, and that is something we are sorting out between us. It is not your job to play us off each other, and we will get on the same page.';

-- Sunday Night and the Device Spiral
update public.scripts set why_it_works = 'Plenty of children feel heavier on a Sunday night with school in the morning. The phone may be how they are coping with that, rather than where it came from. Sitting with them first gives them something else to lean on, and makes it easier for them to tell you what is bothering them.'
 where id = 'a9bf10d2-6b27-4f8f-8135-5db8fd4f6709' and why_it_works = 'Sunday night anxiety is real and increasingly common in children aged 10 to 14. The device is not causing the anxiety. It is being used to manage it. Acknowledging the feeling and offering presence is more useful than removing the coping mechanism without replacing it.';

-- When the Phone Breaks or Gets Lost
update public.scripts set tonight = 'If it is only broken, this can wait until tomorrow. If it is lost or stolen, mark it as lost tonight, with Find My for an iPhone or Find Hub for an Android, then ring your network and ask them to block it. If it was stolen, report it to the police on 101, and do not go after it yourselves. Tomorrow, when they are calm, plan together what happens next.'
 where id = '23b67479-6361-4b83-a4fe-17dd511ef671' and tonight = 'When they are calm, have a brief practical conversation about what happens next. Not as a punishment. As a plan.';

-- When They Use Their Phone to Avoid an Awkward Situation
update public.scripts set say_this = 'I noticed you find it easier to go on your phone when things feel a bit uncomfortable. Most people do, me included. What is it like when you put it away?'
 where id = 'e07cdbcf-18cc-4c67-a428-8f24d4f6ad33' and say_this = 'Nothing right now. Later, in private: I noticed you find it easier to go on your phone when things feel a bit uncomfortable. Most people do. What is it like when you put it away?';

-- TV Shows That Are Too Old
update public.scripts set tonight = 'Check the age rating before you press play. If it is a 15 or an 18, watch some on your own first and save the watching together for tomorrow. When you do watch, pause once and ask, what do you make of that? If it is not right yet, say: I gave it a proper look, and I think it is one for when you are older. Shall we find something else for tonight?'
 where id = '0dcf9c40-795c-4a82-993d-1ada42350315' and tonight = 'If after watching you decide it is not right: I watched it with you and I do not think it is for now. Not for another year or two. That is a decision, not a punishment.';

-- Older Sibling Being Unkind
update public.scripts set say_this = 'I have noticed how things are between you and your brother or sister. I am not here to give you a lecture, but the unkind part needs to stop. What is going on for you at the moment?'
 where id = '4a474074-f887-4b3b-bd15-1dfd27db629a' and say_this = 'A word quietly with the older child: I have noticed what is happening with your brother or sister. I am not accusing you. But I need it to stop.';

-- Puberty and the mood swings
update public.scripts set tonight = 'Pick a calm moment tonight and agree one word between you that means, this feeling is too big, give me ten minutes. You can use it as well. Next time it all comes out, answer the feeling and let the words go.'
 where id = 'a1bfd942-3639-4bad-a1a9-4304022cd834' and tonight = 'Do not take the content of the outburst literally. Respond to the state, not the sentence.';

-- They cannot settle to anything any more
update public.scripts set say_this = 'I have noticed you find it hard to stay with things at the moment, and I do not think you are being lazy. I wonder if lots of quick videos make slow things feel harder. I might be wrong, so shall we test it? One slow thing together tonight, you pick, and both our phones go in the other room.'
 where id = '54d2b361-e11b-4fb8-b6fe-598af8145bb2' and say_this = 'I have noticed you find it hard to stay with things at the moment and I do not think that is you being lazy. Twenty videos in ten minutes trains your brain to expect something new every thirty seconds, and then a chapter of a book feels broken. It is not broken. It is just slow, and slow takes practice again.';

-- The class group at eleven at night
update public.scripts set tonight = 'Mute the group together tonight and choose Always, because the 8 hour option can run out before breakfast. Then put the phone on charge outside the bedroom. Muting only works if the phone is not in reach. The messages will still be there in the morning.'
 where id = '9dfcab36-6c7e-43a5-99f8-569584d4678b' and tonight = 'Mute it tonight until eight in the morning, together, and put the phone somewhere outside the bedroom. Muting only works if the phone is not in reach.';

-- The morning was decided last night
update public.scripts set say_this = 'I think our mornings are being decided the night before, and I do not want to fight you at seven. Let us try two things for a fortnight. The phone charges in the kitchen, and screens stop an hour before you sleep. You pick the time. In the morning I will not say a word about the phone, and breakfast will be there.'
 where id = 'e70aef61-c918-41a2-b50a-717be76d78c1' and say_this = '(In the evening, not at 7am.) I think our mornings are being decided the night before, and I do not want to fight you at seven. So two things from tonight: the phone charges in the kitchen, and screens stop an hour before you go to sleep. Pick the time. In the morning I will not say a word about the phone, and breakfast will be there.';

-- Meltdown when screen time ends
update public.scripts set why_it_works = 'Stopping something you love is hard at this age, and the skill of stopping is still growing. The tears are not naughtiness. In one small study of children aged one to five, parents found screens went off more easily when it was part of the routine, and a two minute warning tended to make things worse. So agree the ending before the screen goes on, name the feeling when it comes, and go straight into the next thing together.'
 where id = '8c69f7bd-4149-4581-a950-45df4c7b5cdf' and why_it_works = 'The meltdown is a nervous system response, not a behaviour problem. Dopamine drops sharply when stimulation stops. Shaming the reaction teaches the child to hide their feelings, not regulate them. Naming the feeling and offering a bridge activity rewires the transition over time.';

-- Screens before bed
update public.scripts set why_it_works = 'Bright evenings make it harder for a small body to get ready for sleep. In one small study of three and four year olds, even dim light in the hour before bed held back the body''s own sleep signal. In a UK trial, toddlers whose families took screens out of that hour slept a bit better. They were younger than your child, so try it and see what you notice. Giving the reason, and having something cosy ready instead, can make the change easier to take.'
 where id = '9fa1c85a-3d8c-402c-9531-4459c272ccff' and why_it_works = 'Blue light and fast-moving content raise alertness at exactly the time children need to be winding down, making it harder to fall asleep and reducing sleep quality. Framing it as brain science rather than a rule removes the battle of wills. A consistent pre-sleep routine without screens is one of the highest-impact things you can do for a young child''s mood and behaviour the next day.';

-- Getting their first console
update public.scripts set why_it_works = 'It is easier to agree how something works before it starts than to change it once everyone is used to it. Children often take a rule more seriously when they had a real say in it. If they answer "all day", smile and offer two choices you are happy with, such as one game or two. They still get to choose, and you have decided what is on offer.'
 where id = '38166969-307d-4dd8-b550-13d3e2565284' and why_it_works = 'Setting expectations before a habit forms is far easier than trying to pull back after one has formed. Inviting a child to name what they think is fair gives them ownership of the limit, which dramatically increases their likelihood of following it. Getting the rules in place before the console is switched on means the boundaries are established rather than invented in conflict.';

-- When They Say Everything Is Boring Without a Screen
update public.scripts set why_it_works = 'A screen hands a child the next thing to do. In play they have to come up with it themselves, and getting going can feel slow. The moaning is real, not put on. Naming it, giving it an end point and stepping back leaves room for an idea of their own. Some days nothing much comes of it, and that is fine too.'
 where id = 'dc6bc0ce-cfc7-46a9-a4d3-82728da521d0' and why_it_works = 'The brain takes time to shift from the high stimulation of a screen to the lower stimulation of real-world play. The uncomfortable gap is real, not performed. Naming it, giving it a time limit, and stepping back is usually enough. The ten minutes almost always produces something.';

-- The Teeth Brushing Standoff
update public.scripts set tonight = 'Tonight, let them choose a song that lasts about two minutes, and use the same one tomorrow morning. They have a go first, then you finish off. Children still need a grown up helping or watching until they are about seven.'
 where id = '344083e8-8c80-41b6-b695-f71929b786f1' and tonight = 'This week, let them pick their own toothbrush or toothpaste at the shops. Ownership changes the dynamic more than any strategy.';

-- How Did the Morning Go
update public.scripts set say_this = 'This is for you: take a breath. One hard morning does not define your parenting or their day. You can make it up later with a hug, and a sorry if you need one.'
 where id = '3e8c5043-3899-4942-8701-d0d1d393d5b4' and say_this = 'This is for you: take a breath. One hard morning does not define your parenting or their day. Most children leave the house upset and walk into school fine.';

-- How Did the Morning Go
update public.scripts set why_it_works = 'Cross mornings happen in loving families. What helps a child is finding out that the two of you can fall out and come back together again. A warm hello, a hug and one question about their day is a good way to do it. If you shouted, a short sorry shows them how making up is done.'
 where id = '3e8c5043-3899-4942-8701-d0d1d393d5b4' and why_it_works = 'The morning rupture that loops in your head all day is a normal feature of parenting young children. Research on attachment consistently shows that the rupture is not what matters. The repair is what matters. A warm pickup, a hug, one question about their day is the repair.';

-- Choosing Dinner is a Crisis
update public.scripts set say_this = 'I am making pasta tonight. Red sauce or cheese sauce, you pick.'
 where id = '3d6f3a22-b6e3-4645-91dc-4b95a345978f' and say_this = 'I am making pasta tonight. You can choose the sauce. Those are the two options.';

-- They Will Not Stop Fighting
update public.scripts set why_it_works = 'Asking what is wrong with them tells two stuck children that they are the problem. Brothers and sisters fall out a lot, and nobody listens well while they are furious, so a break comes first, with no blame. The learning comes after. In a small study, parents who learned to help their children hear each other''s side said they compromised more often. Once they are calm, ask each one what happened and what they could try next.'
 where id = 'c311eaae-b508-4e33-b0c6-532ba8bfaa2a' and why_it_works = 'What is wrong with you two invites children to define themselves as a problem rather than two people who are stuck in a conflict. Sibling conflict is developmental and normal. Separation without judgment gives both children the regulation break they need. Most sibling arguments dissolve within twenty minutes if you remove the audience.';

-- A Good Day Worth Noticing
update public.scripts set why_it_works = 'Hard days stick and easy days slip by, so it is easy to believe it is all hard. Naming a good one gives you a fairer picture. It takes ten seconds, and it gives you something true to remember on the next hard day.'
 where id = '6efaded0-bc23-43a5-b1e5-8004f022aaaa' and why_it_works = 'The negativity bias in parenting is real. Hard days lodge. Easy days slip. Deliberately naming a day that went well is not naivety. It is calibration. Research on wellbeing consistently shows that actively noticing positive moments protects parents against burnout and improves their capacity for hard days.';

-- The full body tantrum
update public.scripts set why_it_works = 'A tantrum is a feeling that has got bigger than your child can manage, not a plan to be difficult. Reasoning and threats bounce off because they cannot take much in right now. It can feel endless, but in a study of children up to five, about three in four tantrums were over within five minutes. Some do go on longer. Staying close means they are not alone in it. If you need a few slow breaths, take them where they can see you. The talking comes after.'
 where id = 'e58edf4d-5ba4-4ede-8f25-f90caaf5470c' and why_it_works = 'A tantrum at this age is a nervous system that has run out of capacity, not a decision to be difficult. The thinking part of the brain is offline while it is happening, which is why reasoning, bargaining and threats all bounce off. Your calm presence is the only thing that helps, because a regulated adult beside them is what lets their system come back down. The talking comes after, never during.';

-- Throwing things
update public.scripts set say_this = 'I am putting these out of reach for now. You are allowed to be cross. When your body is calm, we will sort this out together.'
 where id = 'f4e54aae-351b-4631-b4c4-8f53f4c04e90' and say_this = 'I am going to move you away from the things you can throw. When your body is calm we will sort this out together.';

-- Scared of the dark
update public.scripts set say_this = 'The dark can feel scary, because your brain works extra hard to look after you at night. I am close by. Let us take three slow breaths together, and then I will pop back in five minutes.'
 where id = 'f9a5829d-9e2e-4395-aa5e-0e586f6e3b19' and say_this = 'Your brain is doing the thing brains do at night, looking for danger. Nothing is here. I have checked and I am nearby.';

-- They told a lie
update public.scripts set why_it_works = 'A lot of lying at this age is wishing it had gone differently, or worry about what you will do. In one study of children aged 4 to 8, telling them they would feel good about being honest worked better when they were not expecting to be punished. So taking some of the worry out of the moment gives the truth more room. You can still wipe up the mess together once you both know what happened.'
 where id = 'cd43854f-95c2-4646-8667-4dc8f10362a3' and why_it_works = 'Most lying at this age is wish thinking or fear of your reaction rather than deception. Interrogation teaches a child to lie better, because it demonstrates that being caught is dangerous. Making honesty the safer option is the only thing that produces an honest child, and it costs you the satisfaction of the confrontation.';

-- They will not share
update public.scripts set tonight = 'Practise it at home with one of their toys. You ask for a turn, they say, ''I am not finished yet,'' and you wait where they can see you. When they hand it over, say, ''You chose to give me a turn. Thank you.'''
 where id = '1aadd70d-9655-4fba-b613-3af25fb8cb88' and tonight = 'Try it once with a timer nobody controls, so it is the clock ending the turn and not you.';

-- Starting school
update public.scripts set say_this = 'School is a lot when it is new, and you look worn out. You are not doing it wrong. Here is your snack. Tomorrow at breakfast I will tell you who is picking you up.'
 where id = '36ad9642-e6a7-40d9-b1a1-2641e630b183' and say_this = 'School uses up all your energy right now. You are not doing it wrong. It gets easier and I will be here every day when you come out.';

-- They will not get up in the morning
update public.scripts set tonight = 'Work on tonight, not the morning. At tea, while everyone is calm, say, ''Tonight the telly goes off after this one, and then it is bath, a story and an early bed.'' Aim for screens off about an hour before sleep. If that is too much today, just get the telly off a bit sooner than last night.'
 where id = 'f173fa56-b175-4b61-90c5-7bea68567ef3' and tonight = 'Fix the night, not the morning. Tell them the plan this afternoon while everyone is calm, never at bedtime: screens off thirty minutes earlier than usual, wind down starts straight after dinner, and tomorrow morning gets ten extra minutes of buffer. One calm early night usually repairs the whole rhythm.';

-- Sibling fight over the device
update public.scripts set if_they_push_back = 'If they both shout ''Me!'', do not try to work out who is right. Say, ''I did not see, so we start again. Heads or tails for who goes first, and you both get ten minutes.'' If the one waiting cries, sit with them and say, ''Waiting is hard. You are next. Shall we watch the timer together?'''
 where id = '954358c1-8839-45f6-a4b9-86552de2b786' and coalesce(if_they_push_back, '') = '';

-- Sibling fight over the device
update public.scripts set check_back = 'In a week, notice whether they reach for the timer before they shout for you. If they do, say, ''You two sorted that out yourselves.'' If the same row keeps coming, ask them both when they are calm, ''What would make turns feel fair?'' and try one of their ideas.'
 where id = '954358c1-8839-45f6-a4b9-86552de2b786' and coalesce(check_back, '') = '';

-- They launched a rocket and built it onto their planet
update public.scripts set not_this = 'That is not a real rocket, it is only a box.'
 where id = '0e7ff85d-da8a-45c5-9273-56acfa7dac06' and not_this = 'That is not a real rocket. Of course it is not. Everything on the planet is built from something they did.';

-- Helping hands, and a robot helper
update public.scripts set say_this = 'I noticed you did that job and nobody asked you to. It really helped me. What made you pick that one?'
 where id = 'a6524eec-f061-4d8d-9c5a-3f43307488fd' and say_this = 'What made you pick that one? Did anyone notice?';

-- The two minute warning is making it worse
update public.scripts set why_it_works = 'A countdown feels fair to you. To a four year old it can sound like something nice is about to be taken away, and you are the one taking it. In one small study, 28 families with children aged 1 to 5 kept a diary of screen endings for two weeks. Endings went more easily when the programme reached a natural stop or the device itself cut out, and a two minute warning was followed by more upset, not less. It is one small study, so treat it as something worth trying.

So the move is to hand the ending to the programme. Pick ones with a clear finish, turn off autoplay, and agree the stopping point before it starts, while they are calm. Then let them press the button. It is easier to end something yourself than to have it ended for you.

The same idea can grow with them, to the console and then the phone: agree the stopping point first, and make it a real finishing line, not a time that lands in the middle of something.'
 where id = 'c6510bcb-5ffa-4bb2-a80d-d0116e6c6be6' and why_it_works = 'The countdown feels like fairness, and for a four year old it is a slow burning threat with a parent attached to it. Researchers who studied 55 families of under sixes found that endings set by the technology, the episode finishing or the device timing itself out, went more smoothly than endings called by a parent, and endings with a spoken two minute warning were followed by more upset, not less. The child was not being defiant. A warning from you makes you the thing that ends the fun; an episode ending is just the world.

So the move is to hand the ending to the content. Pick programmes with a clear finish, set the device to stop itself where you can, and agree the stopping point before it starts, when they are calm enough to agree to anything. Then let them press the button. A child who ends it is competent; a child who has it ended on them is bereaved.

This is the first version of a rule that will follow them all the way to the console at ten and the phone at eleven: stop at the real finishing line, agreed in advance, never a clock time that lands in the middle of something.';

-- Bored is where it starts
update public.scripts set why_it_works = 'If the tablet comes back at the first whine, whining is what a child learns to try next time. Leaving a small gap, kindly, gives them a chance to come up with something themselves, and that takes practice.

We do not know of a study that says how long it takes a small child, so do not watch the clock. Some find something quickly and some need a hand to start. There is a hint from research with adults and university students: skipping around online videos to escape boredom tended to leave them more bored. That was not a study of four year olds, so take it as a clue.

So say that being bored is ordinary, tell them how long you will be busy so it does not feel like a no to them, and leave a hint in the room: the chart they made, a box, some crayons. If they are really stuck, start something with them for a minute and then go back to what you were doing.'
 where id = '295b8d1a-3458-46c0-856c-07a2509299b1' and why_it_works = 'Boredom is not the problem, it is the doorway, and the screen is what stops a child walking through it. Seven experiments with more than a thousand people found that skipping and switching to escape boredom made people more bored and less satisfied, not less. A child who is handed the tablet at the first whine learns that bored is unbearable, and the next whine comes sooner.

The three minutes are real. Almost every child who is left with nothing, kindly and calmly, finds something within a few minutes, and the finding is the skill. What breaks it is the parent filling the gap, with a screen or with themselves. So the move is to name the boredom out loud as ordinary, put a time on your own unavailability so it is not a rejection, and leave a hint in the room: the paper chart they made, a box, a window.

This is the first version of a rule that follows them to sixteen: the thing after the screen is theirs to find. A child who can be bored at five can be alone with their thoughts at fifteen.';

-- Bored is where it starts
update public.scripts set say_this = 'Bored is the bit before you think of something. I am cooking until the timer goes, and then I will come and find you. Your chart is on the fridge if you want an idea.'
 where id = '295b8d1a-3458-46c0-856c-07a2509299b1' and say_this = 'Bored is fine. Bored is the bit before you think of something. I am going to be in here for twenty minutes, and you are going to be bored for about three of them, and then something will happen. Your chart is on the fridge if your brain wants a hint.';

-- The first twenty minutes home
update public.scripts set why_it_works = 'A child who has held it together all day in a busy classroom often lets go with the person they trust most. Falling apart at the gate does not mean you have done something wrong. Lunch was a few hours ago too, and hunger and tiredness can look a lot like defiance.

So take two loads off before asking anything: food in the hand, and no questions. There is nothing magic about twenty minutes, it is just easy to remember. Ask about their day at tea, and make it small: who did you sit with at lunch, what was the worst bit.

This is also when the screen gets asked for. In one small diary study of families with children aged 1 to 5, endings were easier when they were part of a routine, or when the programme itself finished. So if it goes on, say first what the ending will be, and pick something that has one.'
 where id = 'c3d693b2-2bd0-48f1-8099-3365fa0faaac' and why_it_works = 'A child who has held it together all day in a room of thirty lets go with the one person it is safe to let go with. The meltdown at the gate is a sign of trust, and it is one of the most common things parents describe about primary pick up. The hour after school is also when most children have not eaten for three or four hours, and hunger and tiredness look exactly like defiance.

So the move is to take the two biggest loads off before asking anything: food in the hand, and no questions. Children told us themselves, in the Children''s Commissioner''s survey of nearly two thousand, that the shouting and the rush are what they mind most about the school day edges. The question about their day will get a better answer at tea, when it is specific: who did you sit with at lunch, what was the worst bit.

This is also the moment the screen gets asked for, and in the one diary study of how screen time ends, the endings that went best were the ones agreed before the screen went on. If it goes on, say when it ends first.';

-- Late night phone use affecting sleep
update public.scripts set tonight = 'Send one short article, then suggest a swap. For three nights, both your phones charge outside the bedroom, from a time they choose. On day four, ask how the mornings felt.'
 where id = '31d61a49-04fc-4a2b-8949-01a13a53e560' and tonight = 'Find one short, credible article about phones and sleep quality tonight and send it with a one-line message rather than a lecture, then leave it at that.';

-- Late night phone use affecting sleep
update public.scripts set why_it_works = 'Criticising how they look or lecturing them tends to end the conversation. Asking permission first keeps you on the same side. Facts alone do not always change a sleep habit though, so pair them with one small thing to try. In one study, 12 to 19 year olds were asked to stop using screens after nine on school nights for two weeks, and those who cut down tended to fall asleep earlier and sleep longer. Letting them choose the time, and doing it yourself too, helps it feel fair.'
 where id = '31d61a49-04fc-4a2b-8949-01a13a53e560' and why_it_works = 'Criticising appearance or lecturing about choices that feel autonomous to a young adult shuts the conversation down immediately. Offering information as something worth knowing rather than a corrective keeps the relationship collaborative. At this stage your job is to equip them with evidence and then trust them to act on it, which is also the only approach that actually works.';

-- Sleep and study balance
update public.scripts set why_it_works = 'Sleep helps the brain hold on to what it has learned, so the trade off is real and worth naming plainly. Some structure may still help at this age. In one study of 13 to 18 year olds, those whose parents set a school night bedtime slept a little longer and felt less tired, though that only shows a link. A time they choose, and you both stick to, keeps some of that structure and gives them practice at running it before they leave home.'
 where id = 'd2229dca-e667-46b4-8471-1d367c2ea736' and why_it_works = 'Young adults regulate sleep best when they own the decision and understand the cost, because soon no one will set their bedtime. Sleep consolidates learning, so the trade off is concrete and worth naming plainly. Handing them the facts and the choice builds the self regulation they will need in every term and every job ahead.';

-- Sleep and study balance
update public.scripts set tonight = 'Ask them to pick their own cut off for school nights, and where the phone goes when it comes. Pick one for yourself too. On Sunday, ask each other how it went.'
 where id = 'd2229dca-e667-46b4-8471-1d367c2ea736' and tonight = 'Share one fact about sleep and learning, then leave the decision genuinely with them.';

-- Social media fast or digital detox
update public.scripts set why_it_works = 'Saying they should have done it sooner sounds like criticism. Asking what would make it easier moves you from talking about it to planning it. Be honest that a break may not change how they feel. When ten studies were pooled in 2025, there was no clear effect on mood or life satisfaction. So treat it as their own experiment. The useful part is noticing what they missed, what they did not, and what they want to keep.'
 where id = '6637f769-82ad-4131-9429-81ee2c50a2c2' and why_it_works = 'A social media fast can be a genuinely valuable reset, but suggesting they should have done it sooner makes it feel like criticism rather than support. Asking what would make it easier shifts from talking about it to actually planning it. The research on even brief breaks from social media shows measurable improvements in mood and subjective wellbeing, which is worth sharing as motivation rather than as a lecture.';

-- The 2am Discovery
update public.scripts set say_this = 'I saw you were up late last night. I am not checking on you, but I am a bit worried. What is going on?'
 where id = '04f0566d-764d-4a28-a065-1cab7cb7c4b8' and say_this = 'Nothing tonight. Tomorrow: I saw you were up late last night. I am not checking on you but I am a bit worried. What is going on?';

-- The 2am Discovery
update public.scripts set tonight = 'If it is the middle of the night, just say "Night, love" and go back to bed. Tomorrow, pick a moment side by side, in the car or making tea. Say the line, then stop talking and listen.'
 where id = '04f0566d-764d-4a28-a065-1cab7cb7c4b8' and tonight = 'A genuine conversation about sleep, not a rule about phones. Share what you know about sleep and mood without turning it into a lecture.';

-- The lifelong, ongoing nature of this conversation
update public.scripts set tonight = 'Ask them to choose one small way you will stay in touch once they go, like a Sunday call, a photo of their tea or a shared playlist. Put the first one in both your phones tonight.'
 where id = 'f20e18c6-b69b-42b1-abec-5d59cb6ccc89' and tonight = 'Tell them this conversation has no finish line, and that you are in it alongside them for good.';

-- They failed something that mattered
update public.scripts set tonight = 'Let it be a bad day. Check just one thing: is there a deadline this week? If it is A level results and they still want to go this year, popular Clearing courses can fill quickly, so offer to sit beside them while they make the call. Everything else can wait.'
 where id = 'dde94019-5c8c-4df9-850f-015654d5dd8a' and tonight = 'Let it be a bad day. Do not plan anything.';

-- University, or not
update public.scripts set why_it_works = 'In one study of first year students in Italy, those who were there for their own reasons thought less about dropping out, and parents who backed their choices were part of that. Backing either route removes the need to rebel against the one you prefer, and comparing real costs and outcomes gives them something to reason with rather than a verdict to accept.'
 where id = '9a245d46-d36b-4ecb-8189-ac67df8dcbcb' and why_it_works = 'A decision made to satisfy a parent is the one most likely to be abandoned in the first year. Backing either route removes the need to rebel against the preferred one, and comparing real costs and outcomes gives them something to reason with rather than a verdict to accept.';

-- Managing their own screen time as a young adult
update public.scripts set say_this = 'How you spend your time is up to you now. I''m just curious. Is there anything you keep meaning to do that the phone eats up first? If there is, I''m happy to help you make room for it.'
 where id = '65e4231f-5d3d-4971-99be-4aa2510f2c6d' and say_this = 'You''re at an age where you get to decide how you use your time. I just want to ask how you feel it''s going. Do you feel like you''re getting what you want out of life, or does the screen time feel out of balance?';

-- Helping them curate a healthier feed
update public.scripts set say_this = 'Your feed learns from what you do on it, so you can teach it something new. Shall we follow a few accounts that make you curious, and mute a few that make you feel rubbish? Some apps let you reset it and start again too. Then see in a couple of weeks if it feels any different.'
 where id = 'd6bb1434-1905-4a2b-973c-57269d094729' and say_this = 'The good news is that the algorithm learns fast. You do not have to overhaul everything at once. Start by following a few accounts that make you feel curious or capable rather than inadequate, and over a couple of weeks the whole feel of the feed shifts.';

-- Fear of missing out driven by social media
update public.scripts set say_this = 'It hurts when it looks like everyone is out and you are not. You are seeing the best ten seconds of their night, not the whole of it. Was there something you were hoping to be asked to?'
 where id = 'feed58f2-aaa5-421d-af6e-e4168c844616' and say_this = 'That feeling of everyone being somewhere amazing without you is really common and it''s genuinely uncomfortable. It''s also worth knowing that what you''re seeing online is people''s highlight reel, and even they don''t feel as good as it looks most of the time.';

-- Online rejection affecting real-world mood
update public.scripts set say_this = 'It hurts to be ignored, online or anywhere else. You are not being silly. Tell me what happened, because you matter a lot more to me than the numbers do.'
 where id = '57a18521-a403-44d1-a40e-86964b6ec1bb' and say_this = 'Being ignored online actually activates the same part of the brain as physical pain, so what you are feeling is not an overreaction. It genuinely hurts. And I want to talk about what happened because you matter a lot more than the numbers do.';

-- Online rejection affecting real-world mood
update public.scripts set why_it_works = 'Friends matter a great deal at this age, and being left out hurts wherever it happens. Telling a child it does not count can teach them to keep it to themselves. Naming the hurt first, then asking what happened, shows them it is worth bringing to you.'
 where id = '57a18521-a403-44d1-a40e-86964b6ec1bb' and why_it_works = 'Telling a child their online pain does not count in real life is factually inaccurate and emotionally dismissive. Validating the neuroscience behind social rejection gives them a real explanation and removes the shame of caring so much. Moving from validation into a direct expression of their value then gives them something solid to hold onto.';

-- Late night device use
update public.scripts set tonight = 'Choose together where the phone will charge overnight, somewhere outside the bedroom, and put yours there too. Then set the wifi to go off at ten for the whole house, and tell them before you do it. The charging spot matters most, because a phone can carry on without the wifi.'
 where id = 'abb1acd6-c240-4740-b6db-379b2c901351' and tonight = 'Put the router on a smart plug. Set it to switch off at 10pm. Tell them in advance. Make it a household rule, not a punishment.';

-- Gaming culture and toxic masculinity
update public.scripts set tonight = 'Sit with them for ten minutes while they play. Ask who is who in the chat and what the jokes mean. Then ask one thing. Is there anyone in there who gets it worse than the others?'
 where id = '6383c880-5d7a-4a51-a72d-8a9a08395e03' and tonight = 'Watch a short video together about gaming culture and toxic masculinity tonight, and ask your teenager what they think of it rather than telling them what to think.';

-- Being caught in an online pile-on
update public.scripts set tonight = 'If it was aimed at them, screenshot the messages, mute the thread and ask what would help before you do anything else. If they joined in, help them pick one thing to put right tonight, such as taking a comment down or sending a private sorry.'
 where id = 'f22f1654-678f-41cb-a6ae-bce3b6c4b9dd' and tonight = 'If your teenager was a participant, help them think through one step they could take to reduce the harm, whether that is removing a comment, messaging the person privately, or something else, and support them to do it.';

-- Using social media to cope with loneliness
update public.scripts set tonight = 'Ask them who they feel most like themselves with. Then offer one easy thing this week, such as a lift, tea at yours or a film night, and let them do the inviting. If no name comes, do not push. Plan something small with them yourself.'
 where id = 'd3de7223-ebad-498c-999a-7f9cad11f8d7' and tonight = 'Think about whether your teenager has one or two relationships outside the home that feel genuinely nourishing and, if not, think about one practical step you could take to help that happen.';

-- Revenge posting and screenshot sharing
update public.scripts set say_this = 'They hurt you, and I can see why you want to hit back. Once it is out there, you cannot choose who passes it on, and the trouble can land on you. What do you really want to happen here?'
 where id = 'afeaf0ca-79d4-42b8-b01c-ada0a7b120d4' and say_this = 'I understand why it feels satisfying to fight back that way. And I need to talk with you honestly about what usually happens next, because I want to protect you as much as the other person.';

-- Revenge posting and screenshot sharing
update public.scripts set tonight = 'Let them write the whole post in their notes, every word, and leave it there until tomorrow. Read it together after school and see how it feels then. If something has already gone up, sit with them while they take it down.'
 where id = 'afeaf0ca-79d4-42b8-b01c-ada0a7b120d4' and tonight = 'Look up your local school policy on sharing private messages together so your child understands the concrete consequences, and talk through what they actually want the outcome to be.';

-- Refusing to come off their phone
update public.scripts set why_it_works = 'A review of studies on children and teenagers found that using a phone or tablet near bedtime goes with less sleep, and so does just having one within reach. That is a link, not a certainty, but sleep is worth guarding at this age. Holding one clear line, and staying open on everything else, gives you far less to argue about.'
 where id = 'f4501a1a-6bee-4736-8edf-8b838172eac8' and why_it_works = 'The bedroom rule is the highest-leverage structural intervention in adolescent device research. Sleep disruption is the mechanism for most phone-related harm at this stage. Holding the line on the bedroom, while negotiating everything else, keeps the relationship functional and the highest-risk behaviour addressed.';

-- Gambling mechanics in games
update public.scripts set tonight = 'Open the game together and look for the odds on one box or pack. If you cannot find them, that tells you both something too. Then add up what has been spent this month and ask what they think of the number.'
 where id = '623f8aa1-7192-4dce-bb5f-2c40a9d74f95' and tonight = 'Look up how variable reward schedules work together tonight and have a genuine conversation about where else your teenager encounters them beyond games.';

-- Gambling mechanics in games
update public.scripts set check_back = 'Notice whether they mention odds, spending or game design unprompted, even in passing. A few days later, say, "I have been thinking about those odds we looked for. Have you spotted anything else that works like that since, apps, adverts, anything?"'
 where id = '623f8aa1-7192-4dce-bb5f-2c40a9d74f95' and check_back = 'Notice whether they mention odds, spending or game design unprompted, even in passing. A few days later, say, "I''ve been thinking about those reward schedules we looked up. Have you spotted them anywhere else since, apps, adverts, anything?"';

-- Performing for social media rather than living
update public.scripts set say_this = 'What do you love doing that never makes it online? I would like to hear about it, and maybe do a bit of it with you. No photos needed.'
 where id = '265a7fff-c697-42e8-bb93-11574bf0e543' and say_this = 'I''ve noticed a lot of what you do lately seems to be about what it looks like online. That''s completely normal at your age, but I want to check in. Is there stuff you genuinely want to do that doesn''t make it to the feed?';

-- Influencer culture and unrealistic standards
update public.scripts set tonight = 'Scroll their feed together for five minutes and play spot the ad. Each time you find one, ask who paid for it, and whether you would both have known.'
 where id = '7b4c940e-22c9-493c-969f-dd509947c052' and tonight = 'Pick one piece of sponsored content your teenager follows tonight and look up together what the disclosure requirements are and what the influencer is actually being paid to promote.';

-- Renegotiating the phone-free bedroom
update public.scripts set say_this = 'You are older now, so let us talk about this properly. This is about sleep, not trust, and a phone in arm''s reach makes sleep harder for me too. What would work for you and still keep it out of reach at night?'
 where id = '5048e112-92c3-449a-89ea-b8f066ed08df' and say_this = 'You are older now, so let us talk about this properly rather than me just laying down the law. The reason is not trust, it is sleep. Your phone in arm''s reach at night makes good sleep almost impossible for anyone, me included. Let us find a version of this that works for you.';

-- Someone is spreading rumours
update public.scripts set say_this = 'That is a horrible thing to go through, and it must be maddening when it is not true. Who knows the real story and would stick up for you? Let us start with them, then decide together what you want to do.'
 where id = 'efa24635-8d36-4148-a500-043194388505' and say_this = 'That is a horrible thing to go through, and the fact that it is not true makes it even more frustrating. The people who matter will figure out what is real. For now, let us think together about who you trust and what, if anything, you want to do about it.';

-- The school is involved
update public.scripts set not_this = 'I am going to ring the head and make sure they deal with this properly.'
 where id = '5378c245-85ac-4d4b-9427-0ff0537e0ef8' and not_this = 'I am going to call the principal and make sure they deal with this properly.';

-- Anxiety triggered by online news
update public.scripts set tonight = 'Ask which part is worrying them most, and talk about just that part. Then ask if there is one small thing they would like to do about it, such as writing to your MP or giving to a collection. If not, that is fine too.'
 where id = 'a0da0481-30c4-4673-beb9-a6ec49aaa7f2' and tonight = 'Help your child identify one thing they can actually do, however small, in response to something that distressed them, because agency is the single most effective antidote to anxiety.';

-- Your digital footprint
update public.scripts set say_this = 'Before you post something, picture it as a screenshot in someone else''s chat. If you would still be fine with that, post it. If you are not sure, leave it until tomorrow.'
 where id = '135c4be1-9746-49ef-8ac5-6f8124afd2c5' and say_this = 'Think of everything you post as a trail of footprints. Most lead somewhere good, but they all stay in the ground, so it is worth choosing where you step.';

-- The Instagram Comparison Crash
update public.scripts set say_this = 'You seem a bit flat after being on there. People mostly post their best bits, so it is easy to feel like everyone else has it sorted. Was it one post that got to you, or the whole lot?'
 where id = '15ed6149-1bbf-4560-98d3-4e090cc1a51f' and say_this = 'You seem a bit flat after being on there. Instagram is genuinely designed to make everyone feel like everyone else has something they don''t. Even the people posting it feel it.';

-- The Instagram Comparison Crash
update public.scripts set why_it_works = 'Telling a teenager it is not real does not help, because the feeling is real even when the picture is not. Saying that people post their best bits takes the blame off them. It also lands differently on different teenagers. In one small study of 14 and 15 year olds, most felt no different after scrolling Instagram, some felt better and a few felt worse. So asking which post got to them tells you more than any rule about the app.'
 where id = '15ed6149-1bbf-4560-98d3-4e090cc1a51f' and why_it_works = 'Telling a teenager that social media is not real does not help because the emotional response is real even when the content is not. Naming the design of the platform rather than their response to it shifts it from a personal weakness to a systemic problem. You are not broken for feeling this. The app is built to make you feel this.';

-- The Instagram Comparison Crash
update public.scripts set tonight = 'Later this evening, ask which accounts leave them feeling good and which leave them flat. If one comes straight to mind, show them they can mute it without the person knowing.'
 where id = '15ed6149-1bbf-4560-98d3-4e090cc1a51f' and tonight = 'One question, not tonight: what do you actually feel when you come off it? Good, flat, or somewhere in between? You do not need to change anything yet. Just notice.';

-- AI for coursework
update public.scripts set tonight = 'Take one piece of marked work and find what the teacher has said about using AI for it. If you cannot find it, help them write a one line message to ask, and keep AI out of anything they hand in until they hear back. If it is allowed, they save what they asked and what it said, and say so on the work.'
 where id = 'b7c1a1ee-0960-4902-bbea-f9d184156a65' and tonight = 'Take one assignment and agree where AI can help and where it cannot.';

-- Grades and screen time
update public.scripts set say_this = 'School looks like it has got harder lately, and I want to help. I have noticed more time on screens too, and I do not know if that is the cause or a break from it. What do you think is going on?'
 where id = '907318a3-f189-4213-ae23-fe55948076b1' and say_this = 'I have noticed school is getting harder while screens are getting more time, and I do not think that is a coincidence. I am not here to blame you, I want to help you find the balance back.';

-- The school phone ban
update public.scripts set tonight = 'Ask what they will miss having it for most. Then sort that one thing together tonight, such as how they will reach you if plans change after school.'
 where id = '9f4edf63-2662-4753-b864-1e981ff9ef94' and tonight = 'After a week, ask what is different at school now, good or bad.';

-- The Car Journey Phone Bubble
update public.scripts set say_this = '(After a few quiet minutes in the car) I am going to put some music on. You can choose if you want.'
 where id = '16449a28-4fc8-4a23-a554-950c06bd1291' and say_this = 'Nothing for now. After a few minutes: I am going to put some music on. You can choose if you want.';

-- The Weekend Disappearing Act
update public.scripts set say_this = '(Knock, wait, then open the door a little) Hey. I am making tea. Come and sit with me for ten minutes.'
 where id = '2ff91204-632c-4cde-8f95-25178fb03261' and say_this = 'Knock and open the door slightly: Hey. I am making tea. Come and sit with me for ten minutes.';

-- The Weekend Disappearing Act
update public.scripts set why_it_works = 'Wanting time alone is an ordinary part of being a teenager, so one long Sunday tells you very little. Telling them it is not healthy starts an argument. A cup of tea does not. Ten minutes with no agenda gives them an easy way back into the room, and lets you see how they are.'
 where id = '2ff91204-632c-4cde-8f95-25178fb03261' and why_it_works = 'Six hours in a bedroom is often a sign that something is going on, not that your child is lazy. The that is not healthy framing invites an argument. Tea is a bridge. Ten minutes without an agenda is more likely to surface what is happening than any direct question.';

-- When You Notice the Light Under the Door at Midnight
update public.scripts set say_this = '(Leave it tonight. Say this tomorrow, when you are both calm) I noticed you were up late last night. I am not angry, just a bit worried. What was keeping you up?'
 where id = '4f163802-0c8e-4d7b-94ed-6a42ac175e18' and say_this = 'Nothing tonight. Tomorrow: I noticed you were up late last night. I am not angry. I am just a bit worried. What is going on?';

-- They Were Rude to You Today
update public.scripts set say_this = '(Later, once you are both calm) The way you spoke to me earlier was not okay. I am not angry now, but I need you to know. What was going on for you?'
 where id = '2ad2ee7f-66cc-4313-aac8-6ff2385e60cb' and say_this = 'If they are still around: I need to say something. The way you spoke to me earlier was not okay. I am not angry now. But I need you to know.';

-- They Were Rude to You Today
update public.scripts set tonight = 'If you snapped too, say sorry for your part first. Say your line once, then leave it there and do something ordinary together. If it keeps happening, pick a calm moment this week to ask how things are for them generally.'
 where id = '2ad2ee7f-66cc-4313-aac8-6ff2385e60cb' and tonight = 'If this is a pattern and not an isolated incident, that is worth a brief conversation about what is going on for them generally. Persistent rudeness is often a sign of something else.';

-- When Your Rules Are Different From Their Friends' Parents
update public.scripts set say_this = 'It is horrible being the one who is not doing it. Different families make different choices, so another parent saying yes does not settle it for me. Your reasons might, though. Tell me what you are missing out on, then I will tell you what worries me, and we will work out the next step.'
 where id = 'd3491fe5-fd55-4ea8-8c1e-10e033bc6423' and say_this = 'I understand you think this is unfair. Different families make different choices and I have made mine. I am always happy to hear your argument but I will not change my mind because another parent said yes.';

-- The phone is in their room all night
update public.scripts set why_it_works = 'Lead with sleep and you are on their side. Lead with the phone and you are the opposition.
A rule announced at the door gives a teenager nothing to do except resist it. A fortnight with a review at the end gives them a say. It is also honest, because you do not know yet whether it will help this particular child.
At thirteen to fifteen the pull is often their friends rather than the screen itself. Going quiet at ten can cost them something, so say out loud that they can tell people, and help them find the words.
Keep the claim modest. In one large study of slightly younger children, those who slept near a phone got about twenty minutes less sleep on school nights. That is a link and not proof of a cause, but it is a good enough reason to try it and see.'
 where id = 'ff89f533-9983-4634-b232-2d10d2e7628f' and why_it_works = 'Lead with sleep and you are on their side. Lead with the phone and you are the opposition, and at this age the opposition loses.
The permanent rule announced at the door is the version that fails, because it gives a teenager nothing to do except resist it. A fortnight with a review at the end gives them something they badly need at this age, which is a say. It also happens to be honest: you genuinely do not know yet whether it will help this particular child, and saying so is not weakness.
Two things worth knowing while you have the conversation. The first is that at thirteen to fifteen the pull is very often social rather than the screen itself. Being the one who goes quiet at ten has a cost among their friends, and a rule that ignores that will be broken quietly rather than argued with. Say out loud that they can tell people, and help them find the words.
The second is that the evidence here does not support fear. Average effects are small and causation is genuinely unsettled, which is exactly why the right move is preparing and supporting rather than banning. What is not in doubt is that a phone in the bed shortens sleep, and short sleep does the rest. Keep the claim to the bit that is solid and you will not be arguing about a headline neither of you has read.';

-- More online than in person
update public.scripts set say_this = 'Online friends count, and I am not knocking them. I have just noticed you are not seeing your mates in person much lately. Is that how you like it, or has something got a bit harder?'
 where id = '27ad1019-1fae-44fd-af31-6c9cd3a68b7d' and say_this = 'Online friends count, and I am not knocking them. I have just noticed you are not seeing your mates in person much lately, and I want to check that is a choice and not something easier to hide behind.';

-- They want a part time job
update public.scripts set tonight = 'Write down the hours you both think would work, then check them against the rules together. In term time in England, school age children can work up to 12 hours a week, with no more than 2 hours on a school day or a Sunday. Look up child work permits on your council website too, because many councils ask for one.'
 where id = 'd18ca13f-d27f-40f8-8603-4cb2728aa671' and tonight = 'Agree a maximum number of hours in writing before they accept anything.';
