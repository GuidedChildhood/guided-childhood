// The Duolingo tactic, in DiGi's voice: fun, personality led, never
// guilt, never shame (non-negotiable). A rotating bank so the same
// parent never gets the same line twice in a row, picked by day of
// year so it varies without needing randomness (which is unavailable
// in some contexts) and is stable across retries.

export const REENGAGE_MESSAGES: { title: string; body: string }[] = [
  { title: 'DiGi here, long time no see 👋', body: 'Still got your back. Two minutes today and you are caught up again.' },
  { title: 'Your star missed you ⭐', body: 'No lectures from me, just a nudge. Today\'s moment card is ready when you are.' },
  { title: 'Quick one from DiGi', body: 'Something is always happening with screens somewhere in your house. Come tell me about it.' },
  { title: 'Still here 🌟', body: 'Everything you set up is where you left it. One tap and you are back.' },
  { title: 'Two minutes, one thing to try', body: 'Pick the thing that went wrong this week and I will give you the words for it.' },
  { title: 'Checking in, not checking up', body: 'No pressure at all. If today has two minutes going spare, I am ready.' },
  { title: 'How did this week go?', body: 'One tap to tell me, and I will pick one thing for tonight.' },
]

export function reengageMessageForDay(dayIndex: number): { title: string; body: string } {
  return REENGAGE_MESSAGES[dayIndex % REENGAGE_MESSAGES.length]
}
