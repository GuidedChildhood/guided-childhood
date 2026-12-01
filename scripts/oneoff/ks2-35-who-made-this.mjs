#!/usr/bin/env node
// ONE OFF (1 December 2026): wave 2 of the draft curriculum gaps, a new KS2
// lesson, "Who made this, and why?" (plans/2026-12-01-ks2-who-made-this-plan.md).
//
// It closes two GAP rows in shared/schools-nc-tags.ts: citizenship KS2
// 74a89983 (misinformation, disinformation, facts, opinions and false
// information) and computing KS2 d623030b (digital artefacts manipulated to
// mislead, the impact and the motives). It sits between ks1-03 ("looking
// clear is not proof") and ks3-12, and teaches ks3-12's three checks word for
// word at a Year 5 level so Year 7 meets them as a reminder. Deepfakes stay
// ks3-12's: every picture here is changed by hand.
//
// Writes, from the same objects:
//   * content/modules/ks2-35-who-made-this-and-why.json (the mirror the guards read)
//   * content/modules/ks5-20-ai-mastery-data-rights.json, its sign off moved
//     from thirty three to thirty four modules (check-lesson-counts: one more
//     lesson now teaches before it)
//   * supabase/migrations/423_the_lesson_who_made_this_and_why.sql
//
// Every target is checked before anything is written, and the migration
// refuses to run on a database that is not the one this was written against.
//
//   node scripts/oneoff/ks2-35-who-made-this.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const ID = 'ks2-35-who-made-this-and-why'
const FILE = `content/modules/${ID}.json`
const KS5 = 'content/modules/ks5-20-ai-mastery-data-rights.json'
const MIG_NAME = '423_the_lesson_who_made_this_and_why'
const MIG = `supabase/migrations/${MIG_NAME}.sql`
const OLD_SIGN = 'Thirty three modules, and here is where they were all heading. ⭐'
const NEW_SIGN = 'Thirty four modules, and here is where they were all heading. ⭐'

const must = (cond, msg) => { if (!cond) throw new Error(msg) }
const q = v => "'" + String(v).replace(/'/g, "''") + "'"

must(!existsSync(FILE) || process.argv.includes('--rewrite'), `${FILE} exists; pass --rewrite to regenerate it`)
must(!existsSync(MIG) || process.argv.includes('--rewrite'), `${MIG} exists; pass --rewrite to regenerate it`)

const ks5 = JSON.parse(readFileSync(KS5, 'utf8'))
const signAt = ks5.slides.findIndex(s => s.type === 'digi' && Array.isArray(s.lines) && (s.lines[0] === OLD_SIGN || s.lines[0] === NEW_SIGN))
must(signAt === 29, `ks5-20's sign off is not slide 30 (found ${signAt})`)
const ks5Already = ks5.slides[signAt].lines[0] === NEW_SIGN

const checks = ['Who made this?', 'What do other places say?', 'How is it trying to make me feel?']

const slides = [
  // ── STARTER, 11 ────────────────────────────────────────────────────────
  {
    type: 'title', phase: 'starter', minutes: 1, character: 'bloop',
    eyebrow: 'KS2 · Years 5 and 6',
    title: 'Who made this, and why?',
    script: 'Settle everyone with this slide up. Read the title, then the promise under it, then stop. Do not start on fake news or warnings: this lesson is about a habit of mind, and the habit is a question. Ask the class to say the title back to you once, together. That question is the whole lesson in six words.',
  },
  {
    type: 'digi', phase: 'starter', minutes: 1, character: 'bloop',
    heading: 'Bloop arrives',
    lines: [
      'My cousin sent me a picture of a shark swimming down our high street.',
      'I nearly sent it to everyone I know.',
      'Then I wondered: who made this, and why? Let us find out together.',
    ],
    script: 'Let Bloop land the story before you say anything. The shark in a flooded street is one of the oldest hoax pictures there is, and it comes back after almost every big storm. Ask for hands: who has ever been sent something that turned out not to be true? Most hands go up, and so should yours. Nobody is silly for being fooled, which is the tone for the whole hour.',
  },
  {
    type: 'objective', phase: 'starter', minutes: 2,
    outcome: 'I can ask who made this and why, and run three checks before I believe it.',
    why: 'You will see thousands of posts, pictures and clips this year. Nobody can check all of them for you. Three quick questions can.',
    gains: [
      'Fact, opinion or false, and a mistake or a trick',
      'Why posts get made, and how pictures are changed',
      'The three checks, and how to check',
    ],
    script: 'Read the outcome and the why slowly. Then say what today is not: it is not a lesson about the internet being bad, and nobody is being told to stop looking at anything. It is a lesson about being the person in the room who asks the good question.',
  },
  {
    type: 'discussion', phase: 'starter', minutes: 3, mode: 'pairs', seconds: 90,
    prompt: 'Somebody in your class says a famous footballer is moving to your town. How could you find out if it is true?',
    lookFor: 'Ask who told them, look it up, see if the news says it, ask a grown up. Listen for the child who asks where the person heard it, because that is check one before anybody has taught it. Praise it by name and say you will come back to it.',
    script: 'Ninety seconds in pairs, timer on screen. Take three answers and write the key words on the board without judging them. Keep the board: by the end of cycle three the class will see that they already had most of the three checks, and that is a good feeling to give them.',
  },
  {
    type: 'keywords', phase: 'starter', minutes: 2,
    heading: 'Four words for today',
    words: [
      { word: 'fact', meaning: 'Something that can be checked and shown to be true. A week has seven days.' },
      { word: 'opinion', meaning: 'What somebody thinks or feels. You can agree or disagree, but nobody can check it. Pizza is the best food.' },
      { word: 'misinformation', meaning: 'Something false, shared by somebody who believes it is true. They are mistaken, not lying.' },
      { word: 'disinformation', meaning: 'Something false, made or shared on purpose to trick people. The maker knows it is not true.' },
    ],
    script: 'Say each word, class repeats it. The two long words are the ones to spend time on, and they differ by one idea: did the person know? Give the class a hook: dis is for deliberate. Misinformation is a mistake, disinformation is deliberate. You will use these words in the exit check, so make sure every child can say both.',
  },
  {
    type: 'choice', phase: 'starter', minutes: 2,
    question: 'Remember the detective question from when you were younger? A picture looks really clear and sharp. Does that prove it is real?',
    options: [
      { text: 'Yes, a clear picture is always real', correct: false, feedback: 'A picture can be sharp, bright and clear and still not show what really happened. Clear is how it looks, not whether it is true.' },
      { text: 'No, looking clear is not proof', correct: true, feedback: 'Exactly right, and you have known it since Year 1. Today we find out the reasons a picture might be changed, and who changes them.' },
      { text: 'Only if it is in colour', correct: false, feedback: 'Colour makes no difference at all. Black and white pictures can be true and colour ones can be false.' },
    ],
    script: 'A retrieval question from the Year 1 lesson on real, pretend, or made by a computer. If your class met it, say so out loud. Most will get this right, which is the point: start the hour with a win, and use the answer as the bridge. Looking clear is not proof, so what is? That is what today is for.',
  },

  // ── CYCLE ONE, 12: Fact, opinion or false ──────────────────────────────
  {
    type: 'concept', phase: 'teach', minutes: 2, emoji: '🔍',
    heading: 'Fact, opinion or false',
    body: 'A fact can be checked: our school has a library. An opinion is what somebody thinks: our school has the best playground. Both are fine, as long as you know which is which. False is different. It is a sentence pretending to be a fact that is not true: our school is closing on Friday. The trick online is that all three can look exactly the same.',
    script: 'This is the hinge of cycle one. Read each example and ask the class to call out which it is before you say. The key teaching point is the last sentence: online, an opinion is often dressed up as a fact, and a false sentence is often dressed up as news. Write fact, opinion, false on the board as three columns; you will fill them in later.',
  },
  {
    type: 'choice', phase: 'teach', minutes: 2,
    question: 'Which one of these is an opinion?',
    options: [
      { text: 'Football is the most exciting sport in the world', correct: true, feedback: 'Yes. That is what somebody feels. Lots of people agree, lots do not, and nobody can check it.' },
      { text: 'A football match lasts ninety minutes', correct: false, feedback: 'That one can be checked in the rules, so it is a fact. Extra time is a different story.' },
      { text: 'England won the World Cup in 1966', correct: false, feedback: 'That can be checked too, in lots of places that agree. A fact, even if it was a long time ago.' },
    ],
    script: 'Hands or devices. Watch for children who pick the first option and then say they disagree with it: that is the whole idea. You can disagree with an opinion and it is still an opinion. You cannot disagree with a fact; you can only check it.',
  },
  {
    type: 'concept', phase: 'teach', minutes: 2, emoji: '🤷',
    heading: 'Mistaken or on purpose',
    body: 'When something false gets shared, ask one more question. Did the person believe it? Then it is misinformation: they were fooled, and they are not lying. Or did somebody make it to trick people? Then it is disinformation: the maker knew it was false. The same post can be both. It starts as a trick, and then kind people share it because they believe it.',
    script: 'Use the hook from the keywords: dis is for deliberate. The last two sentences matter most. A false post usually travels because good people share it to warn or help others, which is why being fooled is not a reason to feel stupid. It is also why the checks matter: the kindest people are the ones a trick most needs.',
  },
  {
    type: 'scenario', phase: 'teach', minutes: 2, extension: true,
    platform: 'message', label: 'Evidence item one',
    handle: 'Gran 💐', avatar: '👵',
    text: 'Did you see this?! They are cancelling the summer holidays from next year. Pass it on so all the mums and dads know 😮',
    meta: 'Family chat · Forwarded many times',
    prompt: 'Is Gran lying? Think about it for thirty seconds.',
    script: 'Put this up and read it in a Gran voice if you like; it helps. Thirty seconds in pairs, then take answers. The answer you want is no: Gran believes it and is trying to help. The post is false, but she is not lying. Ask: so who made it up? Nobody knows, and that is the point of the next cycle.',
  },
  {
    type: 'choice', phase: 'teach', minutes: 2, extension: true,
    question: 'Gran believes the post and shares it to warn people. What is it?',
    options: [
      { text: 'Disinformation, because Gran is lying', correct: false, feedback: 'Gran is not lying. She believes it. Disinformation needs somebody who knows it is false, and that is not her.' },
      { text: 'Misinformation: it is false, and Gran believes it', correct: true, feedback: 'Exactly. She has been fooled, which happens to everybody. Whoever first made it up may well have known, and for them it was disinformation.' },
      { text: 'A fact, because Gran sent it', correct: false, feedback: 'We love Gran, but who sent it does not make it true. A fact is something that can be checked, and this one cannot.' },
    ],
    script: 'The misconception check for cycle one. The third option is the warm wrong answer: we trust the people we love, and that is exactly how false posts travel. Say that kindly. Trusting Gran is right; trusting everything Gran forwards is a different thing.',
  },
  {
    type: 'discussion', phase: 'teach', minutes: 2, extension: true, mode: 'pairs', seconds: 60,
    prompt: 'Why do you think somebody would make up a post like that in the first place?',
    lookFor: 'For attention, as a joke that got out of hand, to make people worried or cross, to get lots of shares. Some will say to get money, which is sharp. Write the reasons on the board: cycle two sorts them.',
    script: 'Sixty seconds in pairs. Take four reasons and write them up. Do not correct any of them; every one is a real reason somebody makes a post. Then say: that question has a name, and it is the title of today. Who made this, and why?',
  },

  // ── CYCLE TWO, 14: Who made this, and why? ─────────────────────────────
  {
    type: 'concept', phase: 'teach', minutes: 2, emoji: '🧑‍💻',
    heading: 'Who made this, and why?',
    body: 'Nothing online just appears. Every post, picture and clip was made by a person, for a reason. Most reasons are fine: to tell you something, or to make you laugh. Some are about money: to sell you something, or to get as many clicks as possible, because clicks earn money. And a few are made to trick you. Knowing the reason tells you how much to trust it.',
    script: 'Point back at the reasons on the board from the last discussion and match them to the reasons on this slide. The money one surprises most children: they have never thought of a click as worth anything. Say it plainly. Every time a post is opened or shared, somebody can earn from it, so some posts are built to be opened and shared rather than to be true.',
  },
  {
    type: 'diagram', phase: 'teach', minutes: 2,
    heading: 'Four reasons somebody makes a post',
    steps: [
      { title: 'To tell you something', emoji: '📰', text: 'News, a school letter, a weather warning.' },
      { title: 'To make you laugh', emoji: '😂', text: 'A joke or a silly edit. Not meant to be believed.' },
      { title: 'To sell or get clicks', emoji: '🛒', text: 'More people looking means more money for the maker.' },
      { title: 'To trick you', emoji: '🎭', text: 'False on purpose, so you believe it or pay.' },
    ],
    verdicts: ['Who made it?', 'Why?', 'How much do I trust it?'],
    script: 'Walk the four, pointing at each, and say the line that sits under them: same screen, same look, four very different reasons, and the reason tells you how much to trust it. Then point at the verdict chips and say: for any post, we ask these three, in this order. The second card needs a word: a joke is fine, until somebody shares it without saying it was a joke, and then it can turn into misinformation. That links cycle one to this one.',
  },
  {
    type: 'choice', phase: 'teach', minutes: 2,
    question: 'A video says THIS ONE TRICK will make you taller, and it has a big Buy now button. Why was it most likely made?',
    options: [
      { text: 'To sell you something', correct: true, feedback: 'Yes. The Buy now button gives it away. When a post wants your money, its job is to sell, not to be true.' },
      { text: 'To tell you the news', correct: false, feedback: 'News does not usually come with a Buy now button. That button is the clue to the real reason.' },
      { text: 'To make you laugh', correct: false, feedback: 'It might be funny, but nobody puts a Buy now button on a joke. The reason is money.' },
    ],
    script: 'Quick one, thirty seconds. Ask one child to point at the clue in the question. The skill is noticing what a post wants you to do next: buy, click, share or just know something. What it wants you to do is usually why it was made.',
  },
  {
    type: 'concept', phase: 'teach', minutes: 2, emoji: '🖼️',
    heading: 'A picture can be changed to mislead',
    body: 'Pictures feel like proof, because a camera just points at what is there. But a picture can be changed after it is taken, and some changes are made to mislead you. Most edits are harmless, like brightening a dark photo. So the question is never was it edited? It is: was it changed to make me believe something that did not happen?',
    script: 'Link straight back to the starter: looking clear is not proof. The teaching point is the difference between editing and misleading. Nearly every photo online has been edited a little, and that is fine. Some children will have edited photos themselves; ask who has added a filter or cropped a picture, and say that is exactly the same tool, used for a different reason.',
  },
  {
    type: 'diagram', phase: 'teach', minutes: 2,
    heading: 'Three ways to change a picture',
    caption: 'All three take seconds on a phone.',
    steps: [
      { title: 'Crop it', emoji: '✂️', text: 'Cut off the edges. A busy fair looks empty.' },
      { title: 'Swap the words', emoji: '🏷️', text: 'A real photo, with the wrong place or day under it.' },
      { title: 'Edit it', emoji: '🎨', text: 'Add, remove or stretch things. A fish twice its size.' },
    ],
    verdicts: ['What was left out?', 'Where was it really?', 'What was changed?'],
    script: 'Walk the three, and say why it matters: because all three take seconds, a picture on its own is never proof. The second is the sneakiest because the photo itself is real: only the words under it are false, and those words do all the work. For each card, ask the class to say the question on its chip out loud. Those three questions are how you catch each change.',
  },
  {
    type: 'scenario', phase: 'teach', minutes: 2, extension: true,
    platform: 'feed', label: 'Evidence item two',
    handle: 'Fair Watch', avatar: '🎡',
    text: 'LOL 😂 look how EMPTY the Brookside school fair was this year. Three stalls and nobody there. Total flop!!',
    meta: '2h · Shared 3,400 times',
    stats: '❤ 9K   ↻ 3.4K   💬 610',
    prompt: 'The photo shows three empty stalls in a corner. What might be just outside the picture?',
    script: 'Read the post, then ask the question on screen. Take answers: the rest of the field, the crowd, the queue for the bouncy castle. Then tell them the made up story: the full photo showed a packed field, and whoever posted it chose the one empty corner and cropped away everything else. Nothing in the picture is false. What was left out is what misleads.',
  },
  {
    type: 'choice', phase: 'teach', minutes: 2,
    question: 'Somebody crops a photo of a busy fair so it looks empty, then posts it to make fun of the school. Who could that hurt?',
    options: [
      { text: 'Nobody, it is only a photo', correct: false, feedback: 'A photo can change what thousands of people believe. That is why somebody bothered to crop it.' },
      { text: 'The people who worked hard on the fair, and everyone who believes it', correct: true, feedback: 'Yes. The helpers feel laughed at, and everyone who believes it now knows something that is not true. Changing a picture to mislead always has somebody on the end of it.' },
      { text: 'Only the person who posted it', correct: false, feedback: 'They might get in trouble, but the hurt lands on other people first: the helpers, and everyone who was fooled.' },
    ],
    script: 'The cycle two check, and the impact question the curriculum asks for. Push past the first answer: ask the class to name three people who might feel bad when they see the post. Then ask why somebody would do it: to look funny, to get shares, because they do not like the school. Motive and impact, together, are the cycle.',
  },

  // ── CYCLE THREE, 11: The three checks ──────────────────────────────────
  {
    type: 'diagram', phase: 'teach', minutes: 3,
    heading: 'The three checks',
    steps: [
      { title: checks[0], emoji: '🕵️', text: 'A name you can look up, or nobody at all?' },
      { title: checks[1], emoji: '🌍', text: 'Two or three trusted places agreeing starts to be proof.' },
      { title: checks[2], emoji: '🔥', text: 'A big, fast feeling is the moment to slow down.' },
    ],
    verdicts: ['Believe', 'Pause', 'Do not share'],
    script: 'These are the three checks, and the class will meet them again, in exactly these words, in Year 7. Walk them steadily. Then point back at the board from the starter discussion: the class already had most of these. Check one is what you have been asking all lesson. Check three is the one everybody skips, because noticing your own feelings is the hardest. The three verdicts at the bottom are the only answers: believe, pause, or do not share. They take under a minute, and pause is a perfectly good answer.',
  },
  {
    type: 'concept', phase: 'teach', minutes: 2, emoji: '🧭',
    heading: 'How to check what is true',
    body: 'You do not need to be a detective to check. Look for the same story on a news site made for young people, like BBC Newsround. See whether two or three other places you trust say the same thing. Ask a grown up you trust to look with you. And if you cannot check it? Then it stays a maybe, and a maybe never gets shared.',
    script: 'This is check two made practical for a ten year old, who often has no account and no search habit of their own. Most children do not know there is a news service made for them; show them it exists if you can. Land the last sentence hard. A maybe never gets shared is the rule to take home, and it costs nothing.',
  },
  {
    type: 'choice', phase: 'teach', minutes: 2, toolStrip: true,
    question: 'A post says your favourite singer is visiting your school. Nobody else says so. What now?',
    options: [
      { text: 'Share it fast, before anyone else', correct: false, feedback: 'Being first feels great, but if it is false you have just fooled all your friends. Fast sharing is what a trick is hoping for.' },
      { text: 'Keep it as a maybe until you can check', correct: true, feedback: 'Exactly. Check two failed: nobody else says it. So it stays a maybe, and a maybe never gets shared.' },
      { text: 'Believe it, it would be amazing', correct: false, feedback: 'Wanting something to be true is a feeling too, and check three is about feelings. Exciting news needs checking as much as scary news.' },
    ],
    script: 'Whole class. The third option is the one to talk about: check three is not only about scary posts. A post that makes you really excited is pulling the same lever as one that makes you scared. Ask which check failed first here. The answer is check two.',
  },
  {
    type: 'scenario', phase: 'teach', minutes: 2, extension: true,
    platform: 'feed', label: 'Evidence item three',
    handle: 'Breaking News 24/7 ✅', avatar: '🚨',
    text: 'BREAKING: every phone in the country will stop working on Saturday for an update. SHARE before this is deleted!!',
    meta: 'Just now · Shared 52,000 times',
    prompt: 'Run the three checks, one at a time. Which one fails first?',
    script: 'Run the checks out loud with the class, one at a time. Check one: Breaking News 24/7 is a name, but whose? A tick and the word news prove nothing. Check two: nobody else says it, and a thing this big would be everywhere. Check three: shock, and a hurry, which is the oldest trick there is. Verdict: do not share. Share before this is deleted is a sentence that only ever appears on false posts.',
  },
  {
    type: 'discussion', phase: 'teach', minutes: 2, extension: true, mode: 'pairs', seconds: 60,
    prompt: 'Which of the three checks will be hardest for you to remember when a post is really exciting or really scary? Why?',
    lookFor: 'Honesty. Most will say check three, because when you feel something big you stop thinking. Naming your own weak check is how you fix it.',
    script: 'Sixty seconds in pairs. Take three answers and say yours too, because adults skip check three as often as children do. The honest answer from you is the most useful thing in this slide.',
  },

  // ── PRACTISE, 18 ───────────────────────────────────────────────────────
  {
    type: 'interactive', phase: 'practise', minutes: 1, component: 'star-breath',
    config: {
      seconds: 4, character: 'bloop', register: 'playful',
      heading: 'Half time · everyone together',
      prompt: 'Two breaths: in as Bloop grows, out as Bloop shrinks. Then say the three checks to your neighbour, in order, without looking.',
    },
    script: 'Half time. Two breaths with the whole room, in as Bloop grows and out as Bloop shrinks. Then thirty seconds of saying the three checks to a neighbour without looking at the board. If a pair gets stuck, the order is who, where else, how do I feel.',
  },
  {
    type: 'interactive', phase: 'practise', minutes: 5, component: 'verdict-sort',
    caption: 'Fact, opinion or false?',
    config: {
      label: 'Sort the posts · tap a verdict',
      verdicts: ['Fact', 'Opinion', 'False'],
      doneTitle: 'Posts sorted!',
      doneBody: 'Fact, opinion or false. And for every false one, ask: a mistake, or a trick?',
      items: [
        { text: 'The Moon goes round the Earth.', answer: 0, why: 'You can check it in any science book, and they all agree. A fact.' },
        { text: 'Cats are better than dogs.', answer: 1, why: 'What somebody feels. Plenty of people disagree, and nobody can check it.' },
        { text: 'Goldfish can only remember things for three seconds.', answer: 2, why: 'A famous false fact. Goldfish can remember things for months. It sounds like a fact, and it is not one.' },
        { text: 'This is the funniest video on the whole internet.', answer: 1, why: 'Funny is a feeling, so this is an opinion, however sure it sounds.' },
        { text: 'There are seven days in a week.', answer: 0, why: 'Easy to check, and true everywhere. A fact.' },
        { text: 'Eating carrots lets you see in the dark.', answer: 2, why: 'An old false story. Carrots are good for your eyes, but nobody can see in the dark.' },
      ],
    },
    script: 'Five minutes. Read each card, the class votes with fingers for one, two or three, then reveal. The two false ones are the teaching moments: both sound exactly like facts, which is the point of cycle one. After each false card, ask the follow up: if somebody shared this believing it, what is it? Misinformation.',
  },
  {
    type: 'interactive', phase: 'practise', minutes: 3, component: 'class-tally', extension: true,
    caption: 'The honest hands up. There is a best answer, and a reason to argue.',
    config: {
      question: 'A post says a new sweet makes you run faster, and it has a Buy now link. Why was it made?',
      options: ['To tell you something', 'To make you laugh', 'To sell or get clicks', 'To trick you'],
    },
    script: 'Read the question, ten seconds of silent thinking, then count hands for each answer and tap the bars up. Most will split between sell and trick, and that split is the lesson: a post can be both. It sells, and it uses a false claim to do it. Ask one volunteer from each of those two bars to give their reason.',
  },
  {
    type: 'tryit', phase: 'practise', minutes: 4,
    heading: 'The detective sheet, on paper',
    body: 'Three posts are on your sheet. For each one, write: fact, opinion or false. Who made it, and why. And which of the three checks you would run first. You have four minutes.',
    script: 'Hand out the detective sheet from the printed pack. Four minutes, quietly. Support: do the first post together on the board, then let them do the other two. Stretch: for the false post, write one sentence about who it could hurt. Walk the room and look for reasons, not just verdicts: a verdict without a reason does not count.',
  },
  {
    type: 'discussion', phase: 'practise', minutes: 3, extension: true, mode: 'pairs', seconds: 90,
    prompt: 'Swap sheets with your partner. Do you agree on why each post was made? Where you disagree, say your reason.',
    lookFor: 'Disagreement with reasons is the win here. Two children who argue about whether a post was made to sell or to trick have understood cycle two.',
    script: 'Ninety seconds. This is peer marking without calling it that. Take one disagreement out loud and let the class settle it, rather than settling it yourself.',
  },
  {
    type: 'choice', phase: 'practise', minutes: 2, extension: true,
    question: 'A photo of a giant wave over your town is everywhere. It was really taken somewhere else, years ago. How was it changed?',
    options: [
      { text: 'It was cropped', correct: false, feedback: 'Nothing was cut off. The whole photo is there, and the photo itself is real.' },
      { text: 'The words were swapped', correct: true, feedback: 'Exactly. The photo is real, the caption lies, and the caption is what people believe. Where was it really?' },
      { text: 'Nothing was changed, so it is true', correct: false, feedback: 'The photo was not touched, but the words under it were changed, and that is enough to mislead.' },
    ],
    script: 'The hardest of the three changes to spot, so worth one more go. Old storm and flood photos come back with new captions after almost every big weather event. Ask which of the three checks would catch it: check two, because a real wave over your town would be on the news everywhere.',
  },

  // ── PROVE, 4 ──────────────────────────────────────────────────────────
  {
    type: 'choice', phase: 'prove', minutes: 2,
    question: 'Exit check. Mia\'s uncle shares a post that is false, but he believes it is true. What is it?',
    options: [
      { text: 'Misinformation', correct: true, feedback: 'Correct. It is false, and he believes it, so he has been fooled rather than lying.' },
      { text: 'Disinformation', correct: false, feedback: 'Disinformation needs somebody who knows it is false. He does not. Dis is for deliberate.' },
      { text: 'An opinion', correct: false, feedback: 'An opinion is what somebody thinks or feels. This post claims to be a fact, and it is a false one.' },
    ],
    script: 'Ten seconds of quiet thinking, then vote. If a large part of the room picks disinformation, go back to the hook: dis is for deliberate, and the uncle did not mean it.',
  },
  {
    type: 'choice', phase: 'prove', minutes: 2,
    question: 'Exit check. Somebody cuts the edges off a photo so a small crowd looks enormous. What did they do?',
    options: [
      { text: 'Cropped it, to make people believe something that is not true', correct: true, feedback: 'Correct. Nothing in the photo is false. What was cut away is what misleads.' },
      { text: 'Swapped the words, to make people laugh', correct: false, feedback: 'The words were not touched. The edges were cut off, which is cropping.' },
      { text: 'Nothing, a photo cannot mislead', correct: false, feedback: 'A photo can mislead by what it leaves out. That is exactly why somebody cropped it.' },
    ],
    script: 'Same routine. The third option tells you who still believes a photo is proof. Note those names for a quiet word next lesson rather than now.',
  },

  // ── CLOSE, 5 ──────────────────────────────────────────────────────────
  {
    type: 'recap', phase: 'close', minutes: 2,
    heading: 'What to remember',
    points: [
      'A fact can be checked. An opinion is a view. False pretends to be a fact.',
      'Misinformation is a mistake. Disinformation is deliberate.',
      'Every post has a maker and a reason: to tell, amuse, sell or trick.',
      'A picture can be cropped, recaptioned or edited, so on its own it is never proof.',
      'Who made this? What do other places say? How is it trying to make me feel?',
    ],
    script: 'Read the five points at a steady pace. Let the last one land as the takeaway, and ask the class to say the three checks with you one last time.',
  },
  {
    type: 'digi', phase: 'close', minutes: 1, character: 'bloop',
    heading: 'Bloop\'s mission for you',
    lines: [
      'Tonight, find one thing somebody at home has seen online: a post, a picture or a clip.',
      'Ask them: who made this, and why?',
      'Then run the three checks together. Two detectives are better than one!',
    ],
    script: 'Let Bloop give the mission, the bubbles appear on their own. The mission is deliberately done with a grown up rather than alone: the child teaches the checks, and the parent note going home tonight carries the same three, so the grown up knows what is coming.',
  },
  {
    type: 'interactive', phase: 'close', minutes: 1, component: 'passport-page',
    config: {
      placement: 'builder', moduleId: ID, register: 'playful',
      heading: 'The passport',
      prompt: 'Today filled a little of the AI and chatbots page. Tap to fill it in.',
      after: 'A full page brings the big check, and the big check earns Bloop\'s stamp.',
      button: 'Fill the page',
    },
    script: 'The passport is the book of getting ready for screens and phones, all the way to sixteen, and many of your families keep it at home in the parents app. One volunteer taps Fill the page; the ring and the area bar move by one, and the class says the word stamp. Nobody can fail the passport, it only fills up. The parent note going home says which page today filled.',
  },
  {
    type: 'digi', phase: 'close', minutes: 1,
    heading: 'DiGi\'s last word',
    lines: [
      'Every post was made by somebody, for a reason.',
      'Now you know how to ask who, and why.',
      'Facts, opinions, mistakes and tricks: you can tell them apart. See you next lesson!',
    ],
    script: 'Let DiGi land the ending, the bubbles appear on their own. Exit quizzes go out as this plays if you are using the paper ones.',
  },
]

const starterQuiz = {
  title: 'Before we start',
  instructions: 'Four questions. Nobody marks these and nobody sees them but you.',
  questions: [
    { q: 'A picture looks really clear. Does that prove it is real?', options: ['Yes', 'No, looking clear is not proof', 'Only if it is new'], answer: 1 },
    { q: 'Which of these can be checked?', options: ['Pizza is the best food', 'A week has seven days', 'Blue is the nicest colour'], answer: 1 },
    { q: 'Somebody made a post. Why might they have made it?', options: ['There is always a reason', 'Posts just appear', 'Computers make all of them by themselves'], answer: 0 },
    { q: 'You see something online that worries you. What do you do?', options: ['Keep it to yourself', 'Tell a grown up you trust', 'Share it with everyone'], answer: 1 },
  ],
}
const exitQuiz = {
  title: 'Before you go',
  instructions: 'Four questions on today. Keep this in your book.',
  questions: [
    { q: 'Somebody shares a false post but believes it is true. What is it?', options: ['Misinformation', 'Disinformation', 'An opinion'], answer: 0 },
    { q: 'Which one is an opinion?', options: ['The Moon goes round the Earth', 'This is the best song ever made', 'A week has seven days'], answer: 1 },
    { q: 'A real photo is posted with a caption saying it happened somewhere else. Which way was it changed?', options: ['It was cropped', 'The words were swapped', 'Nothing was changed'], answer: 1 },
    { q: 'Which is one of the three checks?', options: ['How many likes has it got?', 'What do other places say?', 'Is it in colour?'], answer: 1 },
  ],
}

const module = {
  module_id: ID,
  key_stage: 'KS2',
  sort_order: 35,
  row: {
    title: 'Who made this, and why?',
    year_band: 'Years 5 and 6',
    audience: 'teacher',
    efcw_strands: [5],
    statutory_hooks: [
      'Draft national curriculum 2028, citizenship KS2 (what misinformation and disinformation are, checking accuracy, facts, opinions and false information)',
      'Draft national curriculum 2028, computing KS2 (how digital artefacts can be manipulated to mislead, the impact and motives)',
      'RSHE 2026 (how to take a critical approach to what they see and read online)',
    ],
    ailit_domains: [],
    evidence_anchor: 'The draft national curriculum published as data on 30 November 2026 sets misinformation, disinformation and media manipulated to mislead at Key Stage 2, in citizenship and in computing',
    single_action_outcome: 'I can ask who made this and why, and run three checks before I believe it.',
    character_cast: 'Bloop opens with the shark picture, DiGi closes on telling them apart',
    scaffold: 'NOTICE',
    sort_order: 35,
  },
  slides,
  video_beats: [],
  assessment: {
    retrieval_starter: starterQuiz,
    exit_quiz: exitQuiz,
    in_lesson_checks: [
      'The choice on which sentence is an opinion, after fact, opinion or false',
      'The choice on who a cropped photo could hurt, which is the motive and impact check for cycle two',
      'The choice on the singer visiting school, which checks that exciting news is checked too',
    ],
    action_commitment: {
      stem: 'Tonight I will ask ______ who made something they saw online, and why, and run the three checks with them.',
      note: 'Collected on the learning record. The person at home and the post are theirs to choose, which is what makes it get done.',
    },
    teacher_judgement: {
      scale: ['secure', 'developing', 'revisit'],
      descriptors: {
        secure: 'Sorts fact, opinion and false with reasons, and names who made a post, why, and a check to run.',
        developing: 'Sorts fact and opinion but treats every false post as lying, or names the checks without using them.',
        revisit: 'Treats a clear photo or a confident sentence as proof, or cannot say why a post was made.',
      },
    },
  },
  parent_note: {
    headline: 'What we taught today, and one thing to try at home',
    taught: 'Today your child learned to tell facts, opinions and false information apart, and the difference between a mistake (misinformation, when somebody shares something false believing it) and a trick (disinformation, made false on purpose). They learned that every post is made by somebody for a reason, that pictures can be cropped, recaptioned or edited to mislead, and three checks to run before believing anything: who made this, what do other places say, and how is it trying to make me feel.',
    try_this: 'Pick one thing you saw online this week, a post, a picture or a clip, and ask your child to run the three checks on it with you. Let them lead. If you cannot check it, say so out loud: it stays a maybe, and a maybe never gets shared.',
    family_question: 'Explain to me the three checks you run before you believe something online.',
    listen_for: 'You hear who made this, what do other places say, and how is it trying to make me feel, and that a maybe never gets shared.',
    then_ask: 'What is the difference between a mistake and a trick?',
    passport: 'This lesson has a place on your child\'s passport page, the journey to sixteen that home and school build together. The class met it today; it goes on the page when your child does its own short check at home, in their app. Each stage ends with a stamp that is earned, never just a birthday reached. The skill this lesson builds is checking before believing.',
    no_login_required: true,
  },
  teacher_notes: {
    learning_objective: 'To tell facts, opinions and false information apart, explain how and why posts and pictures are changed to mislead, and check before believing or sharing.',
    essential_question: 'Who made this, and why?',
    timing: '75 minutes: starter 11, cycle one 12, cycle two 14, cycle three 11, practise 18, prove 4, close 5. The core is 55 minutes: the slides marked extension can all be dropped and every phase, both requirements and the exit check still run.',
    cycles: [
      { verb: 'Notice', title: 'Fact, opinion or false', minutes: 12, outcome: 'I can say whether a sentence is a fact, an opinion or false, and whether a false one is a mistake or a trick.' },
      { verb: 'Understand', title: 'Who made this, and why?', minutes: 14, outcome: 'I can say why somebody made a post, and name three ways a picture is changed to mislead and who that hurts.' },
      { verb: 'Apply', title: 'The three checks', minutes: 11, outcome: 'I can run the three checks and say how I would check whether something is true.' },
    ],
    tool: { heading: 'The three checks', lines: checks, strapline: 'Under a minute, and a maybe never gets shared.' },
    keywords: ['fact', 'opinion', 'misinformation', 'disinformation'],
    prior_knowledge: [
      'Builds on the Year 1 lesson Real, pretend, or made by a computer, where the class learned that looking clear is not proof, and on the KS2 lesson on how algorithms work, where they met the idea that feeds show more of what gets clicked. Neither is required. If your class has done them, name them out loud.',
    ],
    key_learning_points: [
      'A fact can be checked, an opinion is somebody\'s view, and false information pretends to be a fact that is not true. Online, all three can look the same.',
      'Misinformation is false and shared by somebody who believes it. Disinformation is false and made or shared on purpose to trick.',
      'Every post is made by somebody for a reason: to tell, to amuse, to sell or get clicks, or to trick. The reason tells you how much to trust it.',
      'A picture can be cropped, given false words, or edited to mislead, and that always lands on somebody: the people in it and the people who believe it.',
      'The three checks: who made this, what do other places say, how is it trying to make me feel. If you cannot check it, it stays a maybe.',
    ],
    misconceptions: [
      'That a clear photo is proof. Most children know this in principle and forget it in practice, which is why the starter retrieves it and cycle two shows three ways it fails.',
      'That anybody who shares something false is lying. Cycle one exists to separate the mistake from the trick, so a child can be fooled without feeling stupid.',
      'That an opinion said confidently is a fact. The sort in the practise phase has two of each so the class meets it more than once.',
    ],
    i_can: [
      'I can say whether something is a fact, an opinion or false.',
      'I can ask who made this and why, and run three checks before I believe it.',
    ],
    commitment_stem: 'Tonight I will ask ______ who made something they saw online, and why, and run the three checks with them.',
    teacher_tip: 'Keep it light and keep yourself in it. Say out loud that adults are fooled all the time, including you, because a child who thinks being fooled is shameful will hide it rather than check. Avoid real current hoaxes about real people or tragedies: every example in this deck is made up on purpose, so nobody in the room has a stake in one.',
    equipment: 'Projector. The detective sheet from the printed pack, one per child. No pupil devices needed.',
    paper_fallback: 'The whole lesson runs from the printed pack with no screen: the three checks and the three ways to change a picture are diagrams in the pack, the six sort cards are on the back page, and the three made up posts are printed on the detective sheet.',
    differentiation: {
      support: 'teach fact and opinion first and add false only once those two are secure; use dis is for deliberate as the memory hook, and give the three checks on a bookmark strip.',
      stretch: 'ask who benefits each time a false post is shared, and why a post might be made to sell and to trick at the same time.',
    },
    send: 'The four keywords each come with one short example sentence, which can be taught as cards with pictures. The three checks have a gesture each if you want one: a hand shading the eyes for who, pointing away for other places, a hand on the heart for feelings. Read the scenario posts aloud rather than relying on the wall.',
    passport_stage: 'builder',
    worksheet: 'The detective sheet',
    worksheet_items: [
      'Post one: fact, opinion or false? Who made it, and why?',
      'Post two: fact, opinion or false? Who made it, and why?',
      'Post three: fact, opinion or false? Who made it, and why?',
      'The check I would run first, and one sentence on who a false post could hurt',
    ],
    starter_quiz: starterQuiz,
    exit_quiz: exitQuiz,
    evidence_base: [
      {
        claim: 'Pupils at Key Stage 2 should be taught what misinformation and disinformation are, and how to check accuracy and distinguish between facts, opinions and false information.',
        source: 'Department for Education, draft national curriculum, citizenship, Key Stage 2, Media and information literacy, published as data on 30 November 2026 (release 0.1.0, Open Government Licence v3.0).',
        status: 'Draft statutory content. Cycles one and three and the practise sort are built on it.',
      },
      {
        claim: 'Pupils at Key Stage 2 should be taught how digital artefacts can be manipulated to mislead, and the impact and motives behind this.',
        source: 'Department for Education, draft national curriculum, computing, Key Stage 2, Creating and evaluating digital artefacts, published as data on 30 November 2026 (release 0.1.0, Open Government Licence v3.0).',
        status: 'Draft statutory content. Cycle two is built on it: four motives, three ways a picture is changed, and who it hurts.',
      },
      {
        claim: 'Check two, what do other places say, is lateral reading: leaving the page to see what other sources say about it, which is how professional fact checkers work.',
        source: 'Wineburg and McGrew, Lateral Reading and the Nature of Expertise, Teachers College Record, 2019. The same source ks3-12 uses, so the two lessons teach one method.',
        status: 'mechanism',
      },
      {
        claim: 'False news tends to provoke strong reactions and to spread further than the truth, which is why check three asks how a post is trying to make you feel.',
        source: 'Vosoughi, Roy and Aral, The spread of true and false news online, Science, 2018.',
        status: 'mechanism',
      },
    ],
    hard_questions: [
      { question: 'How do I know the news is not lying too?', answer: 'A good question, and the honest answer is that news gets things wrong sometimes. The difference is that a proper news site says who wrote it, can be checked against other places, and corrects its mistakes. That is checks one and two. No source is perfect; some are much easier to check.' },
      { question: 'My dad shares stuff like that all the time.', answer: 'Lots of grown ups do, because they want to help people. That is misinformation, not lying. Tonight\'s mission is a chance to show him the three checks, kindly.' },
      { question: 'Is editing a photo wrong?', answer: 'No. Nearly every photo is edited a bit, and you probably edit yours. It only becomes a problem when it is changed to make people believe something that did not happen.' },
      { question: 'What if it is true and I do not share it?', answer: 'Then nothing bad happens. If it is true, it will still be true when you have checked it, and other places will say so too.' },
    ],
    parent_questions: [
      { question: 'Will this make my child distrust everything?', answer: 'No. The lesson teaches that most posts are made for fine reasons, and gives three quick checks rather than suspicion. The rule it ends on is that a maybe never gets shared, not that nothing can be believed.' },
      { question: 'Does it cover AI fakes and deepfakes?', answer: 'Not in this lesson. Every example here is a photo changed by hand. Faces and voices made by a computer are taught in Year 7, using the same three checks your child learned today.' },
      { question: 'Were real news stories used?', answer: 'No. Every post in the lesson is made up for it, so no child has a stake in a real story and nothing upsetting is shown.' },
    ],
    subject_knowledge: [
      { heading: 'Misinformation and disinformation, at a Year 5 level', body: 'The two words differ by intent. Misinformation is false content shared by somebody who believes it; disinformation is false content made or shared deliberately to deceive. The same item usually begins as one and travels as the other: somebody invents it, and kind people pass it on. The lesson teaches the distinction with the hook dis is for deliberate, and the definitions match ks3-12 word for word so Year 7 builds on them rather than relearning them.' },
      { heading: 'Three ways a picture misleads, without a computer making it', body: 'Cropping removes context, so a corner can stand for a whole scene. Recaptioning attaches a real photo to a false time or place, and is the most common way old storm and flood photos resurface after new events. Editing adds, removes or distorts content. All three are done by a person with ordinary tools. Images made start to finish by a computer, and cloned faces and voices, are deliberately left to ks3-12, which teaches them with the same three checks.' },
      { heading: 'Why the checks are the same as Year 7', body: 'The three checks in this lesson are ks3-12\'s, in the same words and order: who made this, what do other places say, how is it trying to make me feel. A child who learns one method in Year 5 and meets it again in Year 7 has a habit; a child who meets two different methods has two half habits. The Year 5 version adds the practical step a ten year old needs: a news site made for young people, two or three places agreeing, and a grown up to look with.' },
    ],
  },
  dsl_note: {
    required: false,
    concern_form_linked: false,
    note: 'This lesson is about a skill rather than a harm, and every example is made up. Two things to watch for anyway. A child may mention a frightening hoax they have seen, which should be met calmly and checked together rather than dismissed. A child may describe being sent edited or faked pictures of themselves or a classmate, which is a safeguarding matter and should go to the DSL the same day under your safeguarding policy, quietly and after the lesson rather than in front of the room.',
  },
}

// ── WRITE THE FILES ──────────────────────────────────────────────────────
const total = slides.reduce((a, s) => a + s.minutes, 0)
const core = slides.filter(s => !s.extension).reduce((a, s) => a + s.minutes, 0)
must(total === 75, `the lesson runs ${total} minutes, not 75`)
must(core === 55, `the core is ${core} minutes, not 55`)

writeFileSync(FILE, JSON.stringify(module, null, 2) + '\n')
if (!ks5Already) {
  ks5.slides[signAt].lines[0] = NEW_SIGN
  writeFileSync(KS5, JSON.stringify(ks5, null, 2) + '\n')
}

// ── THE MIGRATION ────────────────────────────────────────────────────────
const row = module.row
const jq = v => q(JSON.stringify(v))
const textArray = xs => xs.length ? `array[${xs.map(q).join(',')}]` : 'array[]::text[]'
const intArray = xs => xs.length ? `array[${xs.map(n => q(String(n))).join(',')}]::int[]` : 'array[]::int[]'

// The proof the row arrived intact, recomputed on the server from the same
// file (scripts/module-string-hash.mjs), with its own header comment dropped.
const proof = execFileSync('node', ['scripts/module-string-hash.mjs', FILE, '--assert', MIG_NAME], { encoding: 'utf8' })
  .split('\n').filter(l => !l.startsWith('--')).join('\n').trim()

const sql = `-- 423 WHO MADE THIS, AND WHY? A KS2 LESSON ON NEWS, SOURCES AND EDITED PICTURES.
--
-- Justin, 1 December 2026: build wave 2 of the draft curriculum gaps
-- (plans/2026-12-01-curriculum-gaps-plan.md, plans/2026-12-01-ks2-who-made-this-plan.md).
-- Adds ks2-35, Bloop opening and DiGi closing, for Years 5 and 6: fact,
-- opinion or false; misinformation and disinformation; four reasons a post
-- is made; three ways a picture is changed to mislead and who it hurts; and
-- ks3-12's three checks, word for word, at a Year 5 level. No deepfakes:
-- they stay ks3-12's. It closes two GAP rows in shared/schools-nc-tags.ts,
-- citizenship KS2 74a89983 and computing KS2 d623030b, which now read TAUGHT.
--
-- THE SIGN OFF MOVES WITH IT. ks5-20 closes by counting the modules that led
-- to it; one more now teaches before it, so thirty three becomes thirty four.
-- check-lesson-counts.mjs holds the file to it.
--
-- Guarded, in order: a backup of the table with row level security on; it
-- stops if the module id already exists or the sign off no longer reads
-- thirty three; the new row is proved against its file (slides, strings, one
-- hash); the table grew by exactly one and no other lesson moved except the
-- one line of ks5-20.
--
-- Written by scripts/oneoff/ks2-35-who-made-this.mjs from the same objects as
-- content/modules/${ID}.json, never by hand. Not applied until Justin says Migrate.

begin;

create table schools.school_lessons_backup_423 as select * from schools.school_lessons;
alter table schools.school_lessons_backup_423 enable row level security;

do $$
begin
  if exists (select 1 from schools.school_lessons where module_id = ${q(ID)}) then
    raise exception '423: ${ID} already exists, and this migration only ever inserts';
  end if;
  if (select slides->${signAt}->'lines'->>0 from schools.school_lessons where module_id = 'ks5-20-ai-mastery-data-rights') is distinct from ${q(OLD_SIGN)} then
    raise exception '423: ks5-20''s sign off is not the line this was written against';
  end if;
end $$;

insert into schools.school_lessons (
  module_id, title, key_stage, year_band, audience,
  efcw_strands, statutory_hooks, ailit_domains,
  evidence_anchor, single_action_outcome, character_cast,
  slides, video_beats, assessment, parent_note, teacher_notes, dsl_note,
  sort_order, scaffold
) values (
  ${q(ID)}, ${q(row.title)}, ${q(module.key_stage)}, ${q(row.year_band)}, ${q(row.audience)},
  ${intArray(row.efcw_strands)}, ${textArray(row.statutory_hooks)}, ${textArray(row.ailit_domains)},
  ${q(row.evidence_anchor)}, ${q(row.single_action_outcome)}, ${q(row.character_cast)},
  ${jq(module.slides)}::jsonb, ${jq(module.video_beats)}::jsonb, ${jq(module.assessment)}::jsonb,
  ${jq(module.parent_note)}::jsonb, ${jq(module.teacher_notes)}::jsonb, ${jq(module.dsl_note)}::jsonb,
  ${module.sort_order}, ${q(row.scaffold)}
);

update schools.school_lessons
   set slides = jsonb_set(slides, '{${signAt},lines,0}', to_jsonb(${q(NEW_SIGN)}::text))
 where module_id = 'ks5-20-ai-mastery-data-rights';

-- The new row is the file, string for string.
${proof}

-- The table grew by one, and nothing else moved but the one sign off line.
do $$
declare before_n int; after_n int; moved int;
begin
  select count(*) into before_n from schools.school_lessons_backup_423;
  select count(*) into after_n from schools.school_lessons;
  if after_n is distinct from before_n + 1 then
    raise exception '423: expected one new row, the table went from % to %', before_n, after_n;
  end if;
  select count(*) into moved
  from schools.school_lessons l
  join schools.school_lessons_backup_423 b using (module_id)
  where l.module_id <> 'ks5-20-ai-mastery-data-rights'
    and row_to_json(l)::text is distinct from row_to_json(b)::text;
  if moved <> 0 then
    raise exception '423: % other lesson(s) moved', moved;
  end if;
  if (select count(*) from schools.school_lessons l join schools.school_lessons_backup_423 b using (module_id)
      where l.module_id = 'ks5-20-ai-mastery-data-rights'
        and (l.slides #- '{${signAt},lines,0}')::text is distinct from (b.slides #- '{${signAt},lines,0}')::text) <> 0 then
    raise exception '423: ks5-20 moved beyond its one sign off line';
  end if;
end $$;

commit;
`
writeFileSync(MIG, sql)
console.log(`${FILE}: ${slides.length} slides, ${total} minutes, core ${core}`)
console.log(`${KS5}: sign off ${ks5Already ? 'already' : 'now'} reads thirty four`)
console.log(`${MIG}: ${sql.length} chars`)
