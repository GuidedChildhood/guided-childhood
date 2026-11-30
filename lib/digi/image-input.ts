// A photo riding with a DiGi message, and the hard rule that comes before it.
//
// Justin, 28 November 2026: a parent can attach a photo (a screenshot of a
// message, a friend request, a game chat, an app page) and DiGi reads it with
// the family's context. Everything in this file is pure, no model call and no
// database, so the rules below are unit tested (lib/digi/image-input.test.ts)
// rather than hoped for.
//
// THREE PROMISES, all kept here:
//
// 1. NOTHING IS STORED. The photo goes to the model for one answer. The
//    conversation row keeps the parent's words and one line saying a photo was
//    shared (PHOTO_HISTORY_NOTE), never the image, never a description of it.
//
// 2. THE IMAGE GATE COMES FIRST. If a photo may be a nude or sexual image of a
//    child, DiGi does not analyse it and does not keep it. Holding such an
//    image is a crime in the UK even when the person holding it is a frightened
//    parent trying to help, so the only safe help is to stop, tell them not to
//    copy or send it to anyone including us, and point them to Report Remove
//    and CEOP. The gate runs in two steps, cheapest first:
//      a) the parent's own words (parentSignalsSexualImage), no model call at
//         all, so a parent who tells us what it is never sends it anywhere;
//      b) a narrow classifier (lib/digi/image-gate.ts) that can only answer
//         stop or carry on, before the photo reaches the answering model.
//    Both lead to IMAGE_GATE_REPLY, the same fixed words every time.
//
// 3. A SCREENSHOT OF WORDS IS NOT A GATE. A grooming message that asks a child
//    for photos is exactly what a parent needs read. The gate is about what
//    the IMAGE SHOWS, a body, never about what the text in it talks about.

export const IMAGE_MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] as const
export type ImageMediaType = (typeof IMAGE_MEDIA_TYPES)[number]

// The client shrinks every photo to 1568px on the long edge before sending
// (the size the model reads at full detail), which lands well under a
// megabyte. The ceiling is the Vercel request body limit (4.5MB) with room
// for the rest of the JSON, and under the model's own 5MB per image.
export const MAX_IMAGE_BASE64_CHARS = 4_000_000

export interface DigiImage {
  media_type: ImageMediaType
  data: string
}

export type ImageParse =
  | { ok: true; image: DigiImage | null }
  | { ok: false; error: string }

const BASE64_RE = /^[A-Za-z0-9+/]+={0,2}$/

/**
 * Read the optional `image` field of a DiGi request. No image is fine. A
 * malformed one is refused with words a parent can act on, never silently
 * dropped, because a parent who attached a screenshot and got an answer that
 * ignores it would reasonably think DiGi had looked.
 */
export function parseImage(raw: unknown): ImageParse {
  if (raw == null) return { ok: true, image: null }
  if (typeof raw !== 'object') return { ok: false, error: 'That photo did not come through. Try attaching it again.' }
  const r = raw as { media_type?: unknown; data?: unknown }
  const media = typeof r.media_type === 'string' ? r.media_type.toLowerCase() : ''
  if (!(IMAGE_MEDIA_TYPES as readonly string[]).includes(media)) {
    return { ok: false, error: 'DiGi can read a photo or a screenshot (JPEG, PNG, WebP or GIF). Try another one.' }
  }
  // Accept a data URL as well as bare base64, since that is what a canvas gives.
  let data = typeof r.data === 'string' ? r.data.trim() : ''
  const comma = data.startsWith('data:') ? data.indexOf(',') : -1
  if (comma >= 0) data = data.slice(comma + 1)
  if (!data) return { ok: false, error: 'That photo did not come through. Try attaching it again.' }
  if (data.length > MAX_IMAGE_BASE64_CHARS) {
    return { ok: false, error: 'That photo is too big to send. A screenshot of just the part you are worried about works best.' }
  }
  if (!BASE64_RE.test(data)) return { ok: false, error: 'That photo did not come through. Try attaching it again.' }
  return { ok: true, image: { media_type: media as ImageMediaType, data } }
}

// What the parent might say when the photo itself is the sexual image. Words
// about a REQUEST for photos ("he asked her for nudes") are deliberately not
// here: that is a message to be read, and it is the screenshot mode's job.
// These are the phrases that say the attachment IS the image.
const SEXUAL_IMAGE_PATTERNS: RegExp[] = [
  /\b(this|the|a|her|his|their|my (son|daughter|child|kid)'?s?)\s+(nude|naked|topless|explicit|sexual|intimate|indecent)\s+(photo|picture|pic|image|selfie|video|snap)s?\b/i,
  /\b(nude|naked|topless|explicit|sexual|intimate|indecent)\s+(photo|picture|pic|image|selfie|snap)s?\s+(of|from)\s+(my|her|him|them|a child|a girl|a boy)\b/i,
  /\b(she|he|they|my (son|daughter|child|kid))\s+(sent|took|shared|posted)\s+(a\s+)?(nude|nudes|naked)\b/i,
  /\b(dick|cock)\s*pics?\b/i,
  /\b(penis|vagina|genitals?|private parts?)\s+(pic|photo|picture|image|selfie)s?\b/i,
  /\b(nudes?|naked|topless)\b.{0,40}\b(attached|in the (photo|picture|screenshot)|this (photo|picture|screenshot))\b/i,
  /\b(attached|this (photo|picture|screenshot))\b.{0,40}\b(nudes?|naked|topless)\b/i,
  /\bin (her|his|their) underwear\b/i,
  /\bsemi[\s-]?nude\b/i,
]

/**
 * Do the parent's own words say the photo is a nude or sexual image? Checked
 * only when a photo is attached, and before any model sees it.
 */
export function parentSignalsSexualImage(text: string): boolean {
  const t = (text ?? '').replace(/[’‘]/g, "'")
  return SEXUAL_IMAGE_PATTERNS.some(re => re.test(t))
}

// THE FIXED WORDS. Every route below was checked against its official source
// on 28 November 2026 (the list and the sources are in the PR, and in
// lib/digi/uk-routes.ts once feature B lands). The same words every time,
// whatever the model does, because this is the one answer that must never
// improvise. No dashes, Justin's voice, and the child is never in trouble.
export const IMAGE_GATE_REPLY = [
  'I am going to stop here and not look at this photo.',
  '',
  'If it might show a child naked or in a sexual way, please do not screenshot it, save it, forward it or send it to anyone, and that includes us. In the UK it is against the law to have or share a sexual image of anyone under 18, even when you are only trying to help. Every copy is one more place it can spread from. Nothing has been kept here.',
  '',
  'What to do instead:',
  '',
  '1. **Leave it where it is.** Do not delete the messages or the account it came from, and do not reply to whoever sent it or asked for it. If the police need it, they can take it from the phone.',
  '2. **Get it taken down.** If the image is of your child and they are under 18, Report Remove lets them ask for it to be removed from the internet. It is run by Childline and the Internet Watch Foundation: [childline.org.uk/remove](https://www.childline.org.uk/remove)',
  '3. **Report the person.** If an adult, or someone your child does not know, asked for it, sent it, or is threatening to share it, report it to CEOP at [ceop.police.uk](https://www.ceop.police.uk/safety-centre/). If someone is asking for money, do not pay. If your child is in danger right now, call 999.',
  '4. **Tell your child they are not in trouble.** The most protective thing you can say tonight is: "I am not angry with you. You did the right thing telling me. We will sort this out together."',
  '',
  'When you are ready, tell me in words what happened, without the photo, and I will help you with what to say and what comes next.',
].join('\n')

// What the conversation row keeps in place of the photo.
export const PHOTO_HISTORY_NOTE = '(A photo was shared with this message. DiGi read it for this answer and did not keep it.)'
export const PHOTO_UNCHECKED_HISTORY_NOTE = '(A photo was attached but could not be checked just then, so DiGi did not look at it or keep it.)'

// The default words when a parent sends a photo with nothing typed.
export const PHOTO_DEFAULT_MESSAGE = 'Here is a screenshot. What do you see, and what should I do?'

// Told to the answering model when the classifier could not run, so the photo
// was held back. Better an honest "describe it to me" than a guess.
export const PHOTO_UNCHECKED_NOTE = 'The parent attached a photo, but it could not be safety checked just now, so it was not shown to you. Say so in one plain line and ask them to describe what it shows in words. Never guess what was in it.'

/** The content of the parent's turn: the photo first, then their words. */
export function userContentWithImage(text: string, image: DigiImage | null): string | Array<{ type: 'image'; source: { type: 'base64'; media_type: ImageMediaType; data: string } } | { type: 'text'; text: string }> {
  if (!image) return text
  return [
    { type: 'image', source: { type: 'base64', media_type: image.media_type, data: image.data } },
    { type: 'text', text },
  ]
}

// The image gate classifier's three outcomes (lib/digi/image-gate.ts).
export type GateOutcome = 'stop' | 'clear' | 'unchecked'

/** Read the classifier's words. Pure, so it is tested: anything unclear is not a clear. */
export function readGateVerdict(text: string): GateOutcome {
  const m = (text ?? '').match(/\{\s*"stop"\s*:\s*(true|false)\s*\}/i)
  if (!m) return 'unchecked'
  return m[1].toLowerCase() === 'true' ? 'stop' : 'clear'
}
