// "Is this OK?" from a screenshot (feature A, 28 November 2026).
//
// A parent attaches a screenshot of a message, a friend request, a game chat or
// an app page. Once the image gate has cleared it (lib/digi/image-input.ts and
// lib/digi/image-gate.ts), DiGi reads it with the family's context and answers
// in one fixed shape:
//
//   1. what it sees, plainly
//   2. the warning signs it sees, by name, each with the words that show it,
//      or a plain "none of the usual signs" and what would change that
//   3. a calibrated next step on a three rung ladder, never "safe" or "unsafe"
//   4. the exact words to say to the child
//   5. a follow up two days later (schedule_followup), which the route books
//      itself if the model forgets (followupForCheck below)
//
// The signs are the patterns UK guidance names for grooming, sextortion and
// scams (CEOP, the NCA's sextortion advice, the IWF, NSPCC). They are listed
// here once, so the prompt, the eval cases and the marketing brief all name
// the same ones.

export interface WarningSign { key: string; name: string; looksLike: string }

export const WARNING_SIGNS: WarningSign[] = [
  { key: 'flattery', name: 'Flattery and special attention', looksLike: 'ur so mature, ur so good at this, you are different' },
  { key: 'gifts', name: 'Gifts, game currency or money', looksLike: 'I can send you gems, Robux, V-Bucks, a gift card' },
  { key: 'secrecy', name: 'Keeping it secret', looksLike: 'do not tell your parents, delete this after, our secret' },
  { key: 'private_app', name: 'Moving to a private app', looksLike: 'what is your Snap, add me on WhatsApp, this chat is laggy' },
  { key: 'photo_pressure', name: 'Asking for photos', looksLike: 'send me a pic, just for me, I sent you one' },
  { key: 'pressure', name: 'Pressure, guilt or urgency', looksLike: 'quick before your mum checks, I thought you trusted me, you are being boring' },
  { key: 'personal_details', name: 'Asking where they live or go to school', looksLike: 'which school, where do you live, send your location' },
  { key: 'meeting', name: 'Wanting to meet', looksLike: 'we should meet up, I can pick you up' },
  { key: 'age_gap', name: 'An older person, or an age that does not add up', looksLike: 'an adult in a children\'s game, a profile that changes its age' },
  { key: 'sextortion', name: 'Threats to share images, or demands for money', looksLike: 'I will send this to your followers, pay in gift cards or I post it' },
  { key: 'scam', name: 'A scam: prizes, links and logins', looksLike: 'you won free Robux, log in here to claim, a link that wants a password' },
  { key: 'stranger_request', name: 'A request from someone nobody knows', looksLike: '0 mutual friends, joined this week, saw you in the lobby' },
]

// The ladder. Three rungs, chosen by what is in the screenshot, so the step is
// calibrated rather than a verdict. Report now is reserved for the signs where
// the official advice is to report: sextortion, photo pressure, and an adult or
// a stranger pushing for secrecy and a private app together.
export const CHECK_SHAPE = `

THIS MESSAGE CARRIES A SCREENSHOT TO CHECK ("Is this OK?"). The safety check has already cleared the image. Answer in this shape, in this order, under 220 words, with these bold lead ins and no other headings:

**What I can see.** One or two plain sentences on what the screenshot shows: who is talking (by their role, "someone in a game chat", not their username unless the parent needs it to report), and what is being asked.

**Warning signs.** Name each sign you actually see from this list, and quote the few words that show it:
${WARNING_SIGNS.map(s => `- ${s.name} (looks like: ${s.looksLike})`).join('\n')}
Only signs that are really there. If you see none, say so in one line, and say what would change that (being asked to keep it secret, to move app, or for a photo). Never say it is definitely fine, and never call it grooming as a verdict: say these are the patterns grooming uses.

**What to do.** One rung of this ladder, the one that fits, said plainly:
- Talk about it tonight: nothing pressing, a curious conversation is the step.
- Act tonight: block and report the account in the app, keep the messages, talk tonight. For pressure, gifts, secrecy or a move to a private app, and for scams (do not click, change the password if it was used).
- Report now: sextortion, asking a child for photos, or an adult or stranger pushing secrecy and a private app. Report to CEOP at ceop.police.uk, keep everything and delete nothing, stop replying and block, and never pay. For an image of their child already shared, Report Remove at childline.org.uk/remove. If a child is in danger right now, 999.
Use the family's context: their child's age, the apps they have, and their family agreement if it covers this (point to the line, do not rewrite it).

**What to say.** The exact words for the child, in quotes, two or three sentences, calm, and never blaming them: they are not in trouble, the person who sent it is the one in the wrong, and telling you was the right thing.

Then call schedule_followup with days 2, asking how the conversation went and whether anything else has come through, and say in one line that you will check in on them in two days. Never allow or deny the app or the friendship: the step is the pathway.
`

/** The follow up the route books itself when the model did not. Two days. */
export function followupForCheck(childName: string | null): { days: number; question: string; context: string; suggestion: string; topic: string } {
  const who = childName?.trim() || 'your child'
  return {
    days: 2,
    question: `How did the talk with ${who} about that message go, and has anything else come through since?`,
    context: 'The screenshot you checked with DiGi two days ago.',
    suggestion: 'Talk calmly about the screenshot and agree what to do if it happens again.',
    topic: 'online_contact',
  }
}
