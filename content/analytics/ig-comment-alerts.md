# Instagram comment alerts

Twice a day a fresh session reads new comments on the family Instagram account
(@guidedchildhood), drafts a reply to each one worth answering, and sends Justin
one push message. Justin posts every reply himself. Nothing is ever posted,
hidden or deleted by Claude.

## What the run does

1. `NODE_USE_ENV_PROXY=1 node tools/ig-comments/fetch.mjs 13` lists comments from the last 13 hours
   (the gap between runs plus an hour of overlap) that we have not answered.
   No new comments: send nothing and stop.
2. Read the family voice first: `.claude/skills/family-social` and
   `content/brand-story/`. This is the family account, not Justin's LinkedIn voice.
3. Sort each comment: supporter, parent question, sceptic, hostile, troll,
   distress. Leave trolls and memes alone, and say so in one line.
   Distress or safeguarding signs: warmth and a signpost to a GP or a
   professional, no selling, and flag it at the top of the message.
4. Draft replies of one to three short sentences. No dashes, no emojis, no
   hashtags, no links. Every claim about a game or an app comes from
   `lib/app-safety/apps.ts` (checked figures) or is left out. Never invent a
   number or a story. Where four comments make the same point, one reply
   under the best of them covers the lot.
5. Run `npm run ai-tells` on the drafts.
6. Send one push message: how many comments, which to answer first (most
   likes, any distress), each reply ready to copy with the first words of the
   comment it answers, and the comment log lines underneath.

## The comment log

The run does not commit. It ends with the lines for
`content/analytics/linkedin-comment-log.jsonl` (platform "instagram", name
"IG commenter", never the handle). Justin says "log them" in that session and it
opens one small pull request.

## Setup (once, Justin)

The Meta app from `content/ads/SETUP.md` needs one more permission:
`instagram_manage_comments`, next to `instagram_basic`, `pages_show_list` and
`pages_read_engagement`. Make a new token, extend it in the Access Token
Debugger, and save it in the secure form Claude opens for graph.facebook.com.
A long lived token lasts about 60 days; when the run reports an OAuth error,
make a new one the same way.
