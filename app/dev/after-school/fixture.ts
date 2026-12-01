// Justin's own family example (30 November 2026) as fixture data for the dev
// pages and their screenshots. Not a live account.
type Q = { id: string; title: string; emoji: string; child_id: string; band: string | null; blocks_screens: boolean; schedule: string; schedule_days?: number[] | null; created_at: string; stars: number; active: boolean }

let n = 0
const q = (child_id: string, title: string, emoji: string, opts: Partial<Q> = {}): Q => ({
  id: `q${++n}`, title, emoji, child_id, band: 'after_school', blocks_screens: true, schedule: 'weekdays',
  created_at: String(n).padStart(3, '0'), stars: 1, active: true, ...opts,
})
const other = (child_id: string, title: string, emoji: string, schedule = 'daily'): Q =>
  q(child_id, title, emoji, { band: null, blocks_screens: false, schedule })

export const FAMILY_FIXTURE = {
  kids: [{ id: 'teo', name: 'Teo' }, { id: 'alma', name: 'Alma' }, { id: 'olga', name: 'Olga' }],
  quests: [
    q('teo', 'Shoes, coat and bag away', '👟'), q('teo', 'Water bottle by the sink', '💧'), q('teo', 'Phonics', '🗣️'),
    q('teo', 'Reading record', '📖'), q('teo', 'Handwriting', '✍️'), q('teo', 'Bedroom tidy', '🛏️', { blocks_screens: false }),
    q('teo', 'Brush teeth, night', '🦷', { band: 'evening', blocks_screens: false, schedule: 'daily' }), other('teo', 'Feed the dog', '🐶'), other('teo', 'Washing in the basket', '🧺', 'weekend'),
    { ...other('teo', 'An hour outside', '🌳'), is_bonus: true },
    q('alma', 'Shoes, coat and bag away', '👟'), q('alma', 'Help a brother or sister', '💛'), q('alma', 'Check homework', '✅'),
    q('alma', 'Check Google Classroom', '💻'), q('alma', 'Bag tidy', '🎒'), other('alma', 'Table laid for dinner', '🍽️'),
    q('olga', 'Shoes, coat and bag away', '👟'), q('olga', 'Reading record', '📖'), q('olga', 'Times Tables Rock Stars', '🎸'),
    q('olga', 'Spelling', '🔤'), q('olga', 'Bedroom tidy', '🛏️'), other('olga', 'Device on charge downstairs', '🔌'),
  ],
}
