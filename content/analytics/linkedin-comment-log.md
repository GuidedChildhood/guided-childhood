# LinkedIn comment log

Justin, 21 December 2026: record every comment and reply so we can learn from
them and build posts from them.

`linkedin-comment-log.jsonl` holds one line per comment. The comment helper
session adds a line each time Justin pastes a thread. Justin does nothing extra.

| Field | What it holds |
|---|---|
| date | the day the comment was left, as best known |
| post | the GDC number, or null for someone else's post |
| space | own (his post), elsewhere (a comment he left on another post) or repost |
| platform | instagram for the family account; missing means LinkedIn. Instagram handles are not logged: name is "IG commenter" |
| name, role | first name and the role on their profile line. Nothing else: no surname, no profile link |
| type | supporter, curious parent, sceptic, ban-it camp, hostile, peer, distress, customer |
| words | rough word count, for the Friday MER count (ten or more qualifies) |
| point | their point in one line, paraphrased |
| reply | drafted, posted, or skipped; which version if there were two; then a colon and the gist of what we said, so the next reply can build on it |
| repliedBack | true or false once known, null until then |
| postSeed | a post idea the comment suggests, or null |

**How it is used.** The Friday review (section 1b3 of `friday-review.md`) reads
it for three things: qualifying comments per post, objections that have come up
three times (each one is a post seed for the register), and which reply types
earn a reply back. A seed still goes through the normal evidence and voice
checks before it becomes a post.

**Privacy.** Comments are public, but the log keeps only what the job needs. A
distress or safeguarding comment is logged as type distress with no point text.
