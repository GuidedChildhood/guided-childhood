import QRCode from 'qrcode'
import AfterSchoolSheets from '@/components/quests/AfterSchoolSheets'
import { chartWeekStart } from '@/lib/quests/star-week'

// The fridge sheets with fixture data, for the A4 screenshot. Justin's own
// example from 30 November 2026.
const FAMILY = [
  { id: 'teo', name: 'Teo', jobs: ['Shoes, coat and bag away', 'Water bottle by the sink', 'Phonics', 'Reading record', 'Handwriting', 'Bedroom tidy'] },
  { id: 'alma', name: 'Alma', jobs: ['Shoes, coat and bag away', 'Water bottle by the sink', 'Help a brother or sister', 'Check homework', 'Check Google Classroom', 'Bag tidy'] },
  { id: 'olga', name: 'Olga', jobs: ['Shoes, coat and bag away', 'Water bottle by the sink', 'Reading record', 'Times Tables Rock Stars', 'Spelling', 'Bedroom tidy'] },
]
const EMOJI: Record<string, string> = { 'Shoes, coat and bag away': '👟', 'Water bottle by the sink': '💧', Phonics: '🗣️', 'Reading record': '📖', Handwriting: '✍️', 'Bedroom tidy': '🛏️', 'Help a brother or sister': '💛', 'Check homework': '✅', 'Check Google Classroom': '💻', 'Times Tables Rock Stars': '🎸', Spelling: '🔤' }

export default async function DevAfterSchoolPrint() {
  const sheets = await Promise.all(FAMILY.map(async f => ({
    id: f.id,
    name: f.name,
    list: f.jobs.map((t, i) => ({ id: `${f.id}-${i}`, title: t, emoji: EMOJI[t] ?? '⭐' })), // design-ok: fixture data, the emoji is the stored job value the icon is chosen from, never drawn
    qr: await QRCode.toString(`https://www.guidedchildhood.com/dashboard/quests/after-school?child=${f.id}#photo`, {
      type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1A1A2E', light: '#FFFFFF' }, // hex-ok: QR code SVG string, a custom property cannot reach inside it
    }),
  })))
  return <AfterSchoolSheets sheets={sheets} week={chartWeekStart()} back="/dev/after-school" />
}
