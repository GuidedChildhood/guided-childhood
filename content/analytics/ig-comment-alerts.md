# Instagram comment alerts

Twice a day (10:47 and 18:47 UK) a fresh session reads new comments on the
family Instagram account (@guidedchildhood), drafts a checked reply to each one
worth answering, and asks Justin for his ok. Only the replies he says ok to are
posted. Nothing is ever hidden, deleted or posted without that ok.

## What the run does

1. `NODE_USE_ENV_PROXY=1 node tools/ig-comments/fetch.mjs 13` lists comments
   from the last 13 hours with their ids, marking the ones already answered.
   Nothing unanswered: send nothing and stop.
2. Read the family voice: `.claude/skills/family-social` and
   `content/brand-story/`. This is the family account, not Justin's LinkedIn
   voice, but it is still his words: warm, plain, British, never corporate.
3. Sort each comment: supporter, parent question, sceptic, hostile, troll,
   another brand advertising, distress. Leave trolls, memes and other brands
   alone, and say so in one line. Distress or safeguarding signs: warmth and a
   signpost to a GP or a professional, no selling, flagged first.
4. Draft one to three short sentences. Agree with whatever is fair first.
   Usually end with one real, easy question that a parent would want to answer
   (what they tried, what age, what worked), never a question for its own sake.
   No dashes, no emojis, no hashtags, no links. Facts about games and apps only
   from `lib/app-safety/apps.ts`. Never invent a number, a story or a child.
   Where several comments make the same point, one reply under the best of
   them covers the lot.
5. Every draft passes all three checks before Justin sees it:
   `npm run ai-tells -- <file>`, `npm run rhythm -- <file>`, and the read in
   `.claude/skills/founder-voice-review/SKILL.md` (the ear checks and the read
   aloud test). A draft that fails is rewritten, not sent.
6. Send ONE message: the replies numbered, each under the first words of the
   comment it answers, then: "Reply ok to post them all, ok 1 3 for some, or
   change 2 to ... to edit one."

## Posting, only after his ok

When Justin answers in that session, post exactly the replies he named, one
at a time:

    NODE_USE_ENV_PROXY=1 node tools/ig-comments/reply.mjs <comment-id> "<reply>"

`reply.mjs` refuses dashes, links, hashtags and emojis as a last guard. An
edited reply goes through the three checks again before it is posted. Then
read back what was posted, and give the comment log lines
(`content/analytics/linkedin-comment-log.jsonl`, platform "instagram", name
"IG commenter", never the handle). "log them" opens one small pull request.

## Setup and renewal

The token is the GC ad uploader app's, with `instagram_manage_comments`, saved
as the network secret for graph.facebook.com. It lasts about 60 days. When a
run reports an OAuth error, make a new one in the Graph API Explorer, extend it
in the Access Token Debugger, and save it in the environment's network secrets.
