import QRCode from 'qrcode'
import AfterSchoolSheets from '@/components/quests/AfterSchoolSheets'
import { chartWeekStart } from '@/lib/quests/star-week'
import { chartSectionsFor } from '@/lib/quests/after-school'
import { FAMILY_FIXTURE } from '@/app/dev/after-school/fixture'

// The fridge sheets with fixture data, for the A4 screenshot. Justin's own
// example from 30 November 2026, plus a few everyday jobs so the chart shows
// every section. ?print=1 asks for the dialog, as the real page does.
export default async function DevAfterSchoolPrint({ searchParams }: { searchParams: Promise<{ print?: string; stars?: string }> }) {
  const { print, stars } = await searchParams
  const sheets = await Promise.all(FAMILY_FIXTURE.kids.map(async k => ({
    id: k.id,
    name: k.name,
    sections: chartSectionsFor(FAMILY_FIXTURE.quests, k.id),
    qr: await QRCode.toString(`https://www.guidedchildhood.com/dashboard/quests/after-school?child=${k.id}#photo`, {
      type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1A1A2E', light: '#FFFFFF' }, // hex-ok: QR code SVG string, a custom property cannot reach inside it
    }),
  })))
  return <AfterSchoolSheets sheets={sheets} week={chartWeekStart()} back="/dev/after-school" autoPrint={print === '1'} stars={stars !== '0'} />
}
