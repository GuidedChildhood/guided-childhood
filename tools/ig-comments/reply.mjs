// Posts ONE reply under ONE Instagram comment on @guidedchildhood.
//
// Run it only after Justin has said ok to that exact reply in the alert
// session (content/analytics/ig-comment-alerts.md). It never hides, deletes
// or likes anything, and it refuses text that breaks the house rules.
//
// Usage: NODE_USE_ENV_PROXY=1 node tools/ig-comments/reply.mjs <comment-id> "<reply text>"

const [id, text] = process.argv.slice(2);
if (!id || !text) {
  console.error('Usage: reply.mjs <comment-id> "<reply text>"');
  process.exit(1);
}
// Last line of defence; the drafts already passed ai-tells and the voice read.
const banned = [/[\u2012-\u2015\u2212]/, / - /, /#\w/, /https?:\/\//i, /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u];
const hit = banned.find((r) => r.test(text));
if (hit) {
  console.error(`Refused: the reply breaks a house rule (${hit}). Fix the words, then ask Justin again.`);
  process.exit(1);
}
if (text.length > 600) {
  console.error('Refused: over 600 characters. Instagram replies here stay short.');
  process.exit(1);
}

const res = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(id)}/replies`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${process.env.META_ACCESS_TOKEN || 'proxy-injected'}`,
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  body: new URLSearchParams({ message: text }),
});
const body = await res.json().catch(() => ({}));
if (!res.ok || body.error) {
  console.error(`Not posted: ${body.error ? body.error.message : `HTTP ${res.status}`}`);
  process.exit(1);
}
console.log(JSON.stringify({ posted: true, replyId: body.id, to: id }));
