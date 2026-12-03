'use client'

import KidJobsScreen from '@/app/k/[token]/jobs/KidJobsScreen'

// Dev harness for the child's Jobs tab (3 December 2026). The real page reads
// the family from a kid link, so it cannot be drawn without one. This gives
// it the shape that clashed with the chart: one morning job, five after
// school jobs that gate screens, and two for the evening, in the order the
// database returns them rather than the order of the day.
const q = (id: string, title: string, emoji: string, band: string | null, blocks: boolean, sort: number | null) =>
  ({ id, title, emoji, stars: 1, blocks_screens: blocks, band, sort_order: sort, created_at: id, is_bonus: false })

export default function KidJobsHarness() {
  return (
    <KidJobsScreen
      token="fixture" childName="Alma" buddy={null} stageId={2} ageBand="8-10"
      quests={[
        q('1', 'Shoes, coat and bag away', '👟', 'after_school', true, 0), // design-ok: fixture data, the emoji a family stored as the job's key
        q('2', 'Water bottle by the sink', '💧', 'after_school', true, 1), // design-ok: fixture data
        q('3', 'Homework', '📚', 'after_school', true, 2), // design-ok: fixture data
        q('4', 'Check Google Classroom', '💻', 'after_school', true, 3), // design-ok: fixture data
        q('5', 'Help a brother or sister', '💛', 'after_school', true, 4), // design-ok: fixture data
        q('6', 'Bedroom tidy', '🛏️', 'evening', false, null), // design-ok: fixture data
        q('7', 'Brush teeth, morning', '⭐', 'morning', false, null), // design-ok: fixture data
        q('8', 'Brush teeth, night', '🦷', 'evening', false, null), // design-ok: fixture data
      ]}
      todayTicks={[]} giftStarsOwed={0} waiting={[]}
    />
  )
}
