// WHAT A PARENT TYPES, AND WHAT WE THEN CALL IT FOR EVER.
//
// Justin, 10 September 2026: "they can free type in Something else and can have
// spelling mistakes and that carries through every time we reference it, how
// can we fix?"
//
// He is right, and it is worse than cosmetic. seedBaselineConcerns takes the
// typed line as BOTH the label a parent reads on every check in and the slug
// that keys the row, so "wont get of the switch" becomes a permanent title and
// a permanent key, and every screen that mentions the worry mentions the typo:
// the check in, the weekly email, What is working, DiGi's live concerns block,
// the passport stamp when they finally sort it.
//
// ── THE THREE PARTS OF THE FIX, IN ORDER OF HOW MUCH THEY CATCH ─────────────
//
// 1. MOST FREE TEXT IS A WORRY WE ALREADY HAVE, in the parent's own words.
//    "wont get off fortnite" is controller fights. "tikok" is social media.
//    Matching it back to the tile gives us OUR spelling, and it does something
//    better than tidy the words: it puts the row on the same slug as the tile,
//    so it shares history, scripts and the pathway content instead of being a
//    lonely one off nobody has written anything for.
//
// 2. WHAT IS LEFT GETS TIDIED, NOT CORRECTED. Trimmed, spaces collapsed,
//    trailing punctuation dropped, first letter up, capped. We never guess at
//    the spelling of a worry we did not recognise: "Ollie's Discord" is not a
//    mistake, and an app that rewrites a parent's words is worse than one that
//    keeps them exactly.
//
// 3. AND THE PARENT CAN RENAME IT. The only honest cure for a typo in somebody
//    else's words is to let them fix it. That is a screen rather than a
//    function, and it is the next piece of work; this file is what stops most
//    of them being typed in the first place.
//
// Deterministic on purpose. No model call: this runs on the signup path, it has
// to be instant, and a matcher whose answers can change between two runs is not
// something to key a database row on.

/**
 * The tiles we can match back to, with the words parents actually use.
 *
 * ── FIRST MATCH WINS, SO THE NARROW ONES COME FIRST (22 December 2026) ──────
 *
 * This list was written for nine tiles and there are twelve. "Spending on
 * Roblox", "strangers on Roblox" and "getting off the Switch" all landed on
 * Controller fights, a tile retired in November; WhatsApp groups landed on
 * phones, YouTube on social media, and homework and getting round the rules
 * landed nowhere. Now the thing they are worried about is read before the name
 * of the game it happens in, and a game on its own means coming off it, which
 * is what parents post about most (content/parent-problem-log.md).
 */
const MATCHES: { slug: string; label: string; terms: string[] }[] = [
  {
    slug: 'ai-chatbots',
    label: 'AI chatbots',
    terms: ['ai', 'chatbot', 'chatgpt', 'character ai', 'characterai', 'bot', 'gemini'],
  },
  {
    slug: 'game-spending',
    label: 'Spending in games',
    terms: ['robux', 'vbucks', 'v bucks', 'spending', 'spends', 'spent', 'loot box', 'loot boxes', 'skins',
      'in app purchases', 'in game purchases', 'my card'],
  },
  {
    slug: 'game-chat',
    label: 'Who they talk to in games',
    terms: ['stranger', 'grooming', 'voice chat', 'game chat', 'who he talks', 'who she talks', 'who they talk',
      'who he is talking', 'who she is talking', 'who they are talking', 'online friends', 'friends online', 'people online'],
  },
  {
    slug: 'seen-something',
    label: 'What they come across online',
    terms: ['porn', 'pornography', 'violent', 'violence', 'gore', 'scary', 'inappropriate',
      'adult content', 'nudes', 'self harm', 'suicide'],
  },
  {
    slug: 'getting-round-rules',
    label: 'They get round the rules',
    terms: ['vpn', 'bypass', 'gets round', 'get round', 'getting round', 'gets around', 'get around', 'getting around',
      'sneaks', 'sneaking', 'sneaky', 'passcode', 'password'],
  },
  {
    slug: 'group-chats',
    label: 'Group chats',
    terms: ['whatsapp', 'group chat', 'groupchat', 'class chat', 'class group'],
  },
  {
    slug: 'endless-youtube',
    label: 'Endless YouTube',
    terms: ['youtube', 'you tube', 'shorts'],
  },
  {
    slug: 'homework-screens',
    label: 'Homework and school',
    terms: ['homework', 'schoolwork', 'school work', 'revision', 'google classroom'],
  },
  {
    slug: 'social-media',
    label: 'Social media',
    terms: ['tiktok', 'instagram', 'insta', 'snapchat', 'snap', 'facebook',
      'social media', 'reels', 'influencer', 'followers'],
  },
  {
    slug: 'wont-put-down',
    label: 'Coming off screens',
    terms: ['xbox', 'playstation', 'ps4', 'ps5', 'switch', 'nintendo', 'fortnite',
      'roblox', 'minecraft', 'gaming', 'games', 'game', 'console', 'controller', 'cod',
      'meltdown', 'tantrum'],
  },
  {
    slug: 'phones-and-messaging',
    label: 'Phones and messaging',
    terms: ['phone', 'mobile', 'iphone', 'messages', 'messaging', 'texting'],
  },
  {
    slug: 'bedtime-screens',
    label: 'Bedtime screens',
    terms: ['bedtime', 'bed', 'sleep', 'asleep', 'night', 'nighttime', 'late'],
  },
  {
    slug: 'mood-after-screens',
    label: 'Mood after screens',
    terms: ['mood', 'moody', 'angry', 'anger', 'grumpy', 'irritable', 'shouting', 'temper'],
  },
  {
    slug: 'wont-put-down',
    label: 'Coming off screens',
    terms: ['put it down', 'off the screen', 'screen time', 'screentime', 'hours',
      'addicted', 'obsessed', 'glued', 'come off', 'get off', 'getting off', 'turn it off'],
  },
  {
    slug: 'morning-tv',
    label: 'Morning TV',
    terms: ['morning', 'breakfast', 'before school', 'tv', 'telly'],
  },
]

/** One edit apart, and no further. Enough for a slip, not enough to guess. */
function withinOneEdit(a: string, b: string): boolean {
  if (a === b) return true
  if (Math.abs(a.length - b.length) > 1) return false
  // Walk both, allowing exactly one insertion, deletion or substitution.
  let i = 0, j = 0, edits = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue }
    if (++edits > 1) return false
    if (a.length > b.length) i++
    else if (a.length < b.length) j++
    else { i++; j++ }
  }
  return edits + (a.length - i) + (b.length - j) <= 1
}

/**
 * Which known worry this text is, or null when it is genuinely their own.
 *
 * A term matches when it appears in the text, or when a word of the text is one
 * edit from it. The one edit rule is deliberately limited to terms of five
 * letters or more: at four letters "bed" and "bad", "game" and "gate" are one
 * edit apart and the match would be a coin toss.
 */
export function matchWorry(raw: string): { slug: string; label: string } | null {
  const text = raw.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
  if (!text) return null
  const words = text.split(' ')

  for (const m of MATCHES) {
    for (const term of m.terms) {
      if (term.includes(' ')) {
        if (text.includes(term)) return { slug: m.slug, label: m.label }
        continue
      }
      if (words.includes(term)) return { slug: m.slug, label: m.label }
      if (term.length >= 5 && words.some(w => w.length >= 5 && withinOneEdit(w, term))) {
        return { slug: m.slug, label: m.label }
      }
    }
  }
  return null
}

/**
 * Their words, presentable, with the meaning untouched.
 *
 * Trimmed, spaces collapsed, trailing punctuation dropped, first letter up,
 * capped at 80. SHOUTING is brought down because a label is not a raised voice,
 * but nothing inside a normally typed line is changed: an app that corrects a
 * parent's spelling of their own child's game is an app that has stopped
 * listening.
 */
export function tidyWorry(raw: string): string {
  let s = (raw ?? '').replace(/\s+/g, ' ').trim().replace(/[.,;:!?]+$/, '').slice(0, 80)
  if (!s) return ''
  const letters = s.replace(/[^A-Za-z]/g, '')
  if (letters.length > 3 && letters === letters.toUpperCase()) s = s.toLowerCase()
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** The kebab key, from whatever we settled on rather than from what was typed. */
export function worrySlug(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)
}

/**
 * What a typed worry becomes: a known one where we recognise it, their own
 * tidied words where we do not.
 *
 * `matched` is returned rather than inferred so the caller can tell a parent
 * what happened. Quietly filing "wont get off fortnite" under Controller fights
 * is right; doing it without saying so is how a parent comes to believe the app
 * lost their answer.
 */
export function resolveWorry(raw: string): { slug: string; label: string; matched: boolean } {
  const tidy = tidyWorry(raw)
  if (!tidy) return { slug: '', label: '', matched: false }
  const hit = matchWorry(tidy)
  if (hit) return { ...hit, matched: true }
  return { slug: worrySlug(tidy), label: tidy, matched: false }
}

/** How many worries of their own a parent can add on the stage check. */
export const OWN_WORRIES_MAX = 6

/**
 * Everything a parent typed, as separate lines (22 December 2026). They can add
 * as many as they like, and the answer is saved as one string with a line each,
 * so every row written before this still reads as the single worry it was.
 */
export function ownLines(raw: string | null | undefined): string[] {
  const out: string[] = []
  for (const line of (raw ?? '').split('\n')) {
    const t = line.replace(/\s+/g, ' ').trim()
    if (t && !out.some(o => o.toLowerCase() === t.toLowerCase())) out.push(t)
  }
  return out.slice(0, OWN_WORRIES_MAX)
}

/**
 * Those lines as worries. "Robux, strangers and homework" in one box is three
 * of ours, so a line is split at commas and "and" only when every part is a
 * different worry we know. "Tears, shouting and slammed doors" stays whole.
 */
export function resolveOwn(raw: string | null | undefined): { slug: string; label: string; matched: boolean }[] {
  const out: { slug: string; label: string; matched: boolean }[] = []
  for (const line of ownLines(raw)) {
    const parts = line.split(/,|;|&|\band\b/i).map(p => p.trim()).filter(Boolean)
    const hits = parts.map(p => matchWorry(p)?.slug)
    const split = parts.length > 1 && hits.every(Boolean) && new Set(hits).size === parts.length
    for (const w of (split ? parts : [line]).map(resolveWorry)) {
      if (w.slug && !out.some(o => o.slug === w.slug)) out.push(w)
    }
  }
  return out
}
