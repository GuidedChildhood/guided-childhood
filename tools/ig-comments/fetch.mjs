// Reads new comments on the family Instagram account (@guidedchildhood) and
// prints them as JSON, for the comment alerts routine
// (content/analytics/ig-comment-alerts.md). It only reads. Posting is done by
// reply.mjs, and only after Justin says ok. Nothing here hides or deletes.
//
// The Meta token is never in this file or in the environment: the cloud
// proxy adds it to every request to graph.facebook.com. Locally, set
// META_ACCESS_TOKEN and it is sent the same way.
//
// Usage: NODE_USE_ENV_PROXY=1 node tools/ig-comments/fetch.mjs [hours=13] [posts=15]
// (NODE_USE_ENV_PROXY sends Node's fetch through the cloud proxy, which adds the token.)
// Needs the token to carry instagram_basic, instagram_manage_comments,
// pages_show_list and pages_read_engagement.

const API = 'https://graph.facebook.com/v21.0';
const hours = Number(process.argv[2] || 13);
const postLimit = Number(process.argv[3] || 15);
const since = Date.now() - hours * 3600 * 1000;

async function get(path) {
  const headers = {};
  // Placeholder in the cloud; the proxy swaps in the saved key.
  headers.Authorization = `Bearer ${process.env.META_ACCESS_TOKEN || 'proxy-injected'}`;
  const res = await fetch(`${API}${path}`, { headers });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) {
    const msg = body.error ? `${body.error.type}: ${body.error.message}` : `HTTP ${res.status}`;
    throw new Error(`${path.split('?')[0]} failed, ${msg}`);
  }
  return body;
}

async function igAccount() {
  if (process.env.META_INSTAGRAM_ID) return { id: process.env.META_INSTAGRAM_ID, username: null };
  const pages = await get('/me/accounts?fields=instagram_business_account{id,username}&limit=25');
  let hit = (pages.data || []).map((p) => p.instagram_business_account).find(Boolean);
  // The Page sits in a business portfolio, so /me/accounts comes back empty
  // for this token; asking the Page itself works (checked 28 December 2026).
  if (!hit) {
    const page = await get(`/${process.env.META_PAGE_ID || '1560723440917227'}?fields=instagram_business_account%7Bid,username%7D`);
    hit = page.instagram_business_account;
  }
  if (!hit) throw new Error('No Instagram account is linked to a Page this token can see. Check instagram_basic was ticked when the token was made.');
  return hit;
}

const ig = await igAccount();
const media = await get(`/${ig.id}/media?fields=id,caption,timestamp,permalink,comments_count&limit=${postLimit}`);
const out = [];
for (const m of media.data || []) {
  if (!m.comments_count) continue;
  const c = await get(`/${m.id}/comments?fields=id,text,username,timestamp,like_count,replies{username}&limit=50`);
  for (const k of c.data || []) {
    if (Date.parse(k.timestamp) < since) continue;
    if (ig.username && k.username === ig.username) continue;
    const answered = (k.replies?.data || []).some((r) => r.username === ig.username);
    out.push({
      id: k.id,
      post: (m.caption || '').split('\n')[0].slice(0, 80),
      permalink: m.permalink,
      username: k.username,
      text: k.text,
      likes: k.like_count || 0,
      at: k.timestamp,
      answered,
    });
  }
}
console.log(JSON.stringify({ account: ig.username, hours, count: out.length, comments: out }, null, 2));
