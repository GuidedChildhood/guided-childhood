import StarChartBuilder, { type YourJob } from '@/app/(dashboard)/dashboard/printables/star-chart/StarChartBuilder'

// Dev fixture: the parent builder with three children and real jobs already on
// the board, so the picker can be checked without signing in.
const JOBS: YourJob[] = [
  { emoji: '👟', text: 'Shoes, coat and bag away', stars: 1, childId: null },
  { emoji: '💧', text: 'Water bottle by the sink', stars: 1, childId: null },
  { emoji: '🔤', text: 'Phonics', stars: 2, childId: 't' },
  { emoji: '📖', text: 'Reading', stars: 2, childId: 't' },
  { emoji: '✍️', text: 'Handwriting', stars: 2, childId: 't' },
  { emoji: '🛏️', text: 'Bedroom tidy', stars: 1, childId: 't' },
  { emoji: '🍳', text: 'Cook one family meal a week', stars: 4, childId: 'a' },
  { emoji: '🧺', text: 'Own laundry, start to finish', stars: 3, childId: 'a' },
]

export default function Page() {
  return (
    <StarChartBuilder
      yourJobs={JOBS}
      childOptions={[{ id: 't', name: 'Teo' }, { id: 'a', name: 'Alma' }, { id: 'o', name: 'Olga' }]}
      defaultChildName="Teo"
      weeks={[{ start: '2026-11-30', label: '30 Nov', name: 'This week' }, { start: '2026-12-07', label: '7 Dec', name: 'Next week' }]}
    />
  )
}
