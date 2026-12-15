import { notFound } from 'next/navigation'
import DigiChat from '@/app/(dashboard)/dashboard/digi/DigiChat'

// Dev fixture: the real DiGi chat with made up data, for the photo and safety
// features of 28 November 2026. Never on the live site. The chat posts to
// /api/digi as normal, so a screenshot run intercepts that call and answers
// with a made up reply (scripts/digi-safety-shots.mjs); opened by hand it needs
// a signed in session like the real page.
// ?limit=1 opens it with the day's chats used up, to check the bad night
// steps stay reachable there (lib/digi/safety-floor.ts).
export default async function DigiPhotoFixture({ searchParams }: { searchParams: Promise<{ limit?: string }> }) {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === 'production') notFound()
  const capped = (await searchParams).limit === '1'
  return (
    <DigiChat
      initialMessages={capped ? [
        { role: 'user', content: 'How much screen time is right for an eleven year old?' },
        { role: 'assistant', content: 'For Alma, start from what the day needs first: sleep, school, moving about and time with you. What is left is the screen time, and it is yours to agree together.' },
      ] : []}
      initialCount={capped ? 3 : 0}
      dailyLimit={capped ? 3 : null}
      stagePrompts={['My child wants Roblox', 'Is this message OK?', 'Something happened tonight']}
      stageId={3}
      stageName="Explorer"
      childName="Alma"
      knownNames={['Alma']}
    />
  )
}
