import { notFound } from 'next/navigation'
import DigiChat from '@/app/(dashboard)/dashboard/digi/DigiChat'

// Dev fixture: the real DiGi chat with made up data, for the photo and safety
// features of 28 November 2026. Never on the live site. The chat posts to
// /api/digi as normal, so a screenshot run intercepts that call and answers
// with a made up reply (scripts/digi-safety-shots.mjs); opened by hand it needs
// a signed in session like the real page.
export default function DigiPhotoFixture() {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === 'production') notFound()
  return (
    <DigiChat
      initialMessages={[]}
      initialCount={0}
      dailyLimit={null}
      stagePrompts={['My child wants Roblox', 'Is this message OK?', 'Something happened tonight']}
      stageId={3}
      stageName="Explorer"
      childName="Alma"
      knownNames={['Alma']}
    />
  )
}
