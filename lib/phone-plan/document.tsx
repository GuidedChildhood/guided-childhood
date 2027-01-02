// THE FAMILY PHONE PLAN, AS A PRINTABLE (2 January 2027).
//
// Rendered server side with @react-pdf/renderer (MIT, github.com/diegomura/react-pdf):
// real vector text in our own fonts, no headless browser, no artwork that could
// misspell a word. Chosen over the pdf-lib sheets in app/api/magnet because a
// plan that flows over two pages with cards, gaps to write in and our type
// scale is layout work, and react-pdf does layout (flexbox) where pdf-lib makes
// us place every line by hand.
//
// Fonts: Nunito (400, 600, 800, 900) and IBM Plex Mono (500, 700), static latin
// TTFs in assets/fonts converted from the @fontsource packages (SIL OFL, the
// licences sit beside them). Colours are the values of shared/tokens.css; a PDF
// cannot read CSS variables, so each one names the token it copies.

import path from 'path'
import { Document, Page, View, Text, Font, Svg, Rect, renderToBuffer } from '@react-pdf/renderer'
import { BRAND_NAME, BRAND_DOMAIN, LOGO_BARS } from '@gc/shared/brand'
import { splitGaps, type PhonePlan } from './content'

const FONT_DIR = path.join(process.cwd(), 'assets', 'fonts')
let registered = false
function registerFonts() {
  if (registered) return
  Font.register({
    family: 'Nunito',
    fonts: [
      { src: path.join(FONT_DIR, 'Nunito-400.ttf'), fontWeight: 400 },
      { src: path.join(FONT_DIR, 'Nunito-600.ttf'), fontWeight: 600 },
      { src: path.join(FONT_DIR, 'Nunito-800.ttf'), fontWeight: 800 },
      { src: path.join(FONT_DIR, 'Nunito-900.ttf'), fontWeight: 900 },
    ],
  })
  Font.register({
    family: 'Plex',
    fonts: [
      { src: path.join(FONT_DIR, 'IBMPlexMono-500.ttf'), fontWeight: 500 },
      { src: path.join(FONT_DIR, 'IBMPlexMono-700.ttf'), fontWeight: 700 },
    ],
  })
  // Words are never broken with a hyphen: no dashes in anything we print.
  Font.registerHyphenationCallback(word => [word])
  registered = true
}

const C = {
  cream: '#F9F8F6', // --cream
  white: '#FFFFFF', // --white
  ink: '#1A1A2E', // --ink
  inkSoft: '#52526A', // --ink-soft
  border: '#EAEAF0', // --border
  butter: '#EDC35F', // --butter (--terracotta)
  butterDark: '#C99A28', // --butter-dark
}

// --stage-N-bold and --stage-N-text
const STAGE: Record<number, { bold: string; text: string }> = {
  1: { bold: '#FEF08A', text: '#713F12' },
  2: { bold: '#BAE6FD', text: '#0C4A6E' },
  3: { bold: '#FECDD3', text: '#881337' },
  4: { bold: '#FBCFE8', text: '#831843' },
  5: { bold: '#DDD6FE', text: '#3B0764' },
}

const s = {
  page: { backgroundColor: C.cream, paddingTop: 34, paddingBottom: 46, paddingHorizontal: 40, fontFamily: 'Nunito', fontSize: 10.5, color: C.ink, lineHeight: 1.45 },
  brandRow: { flexDirection: 'row' as const, alignItems: 'center' as const, marginBottom: 18 },
  brandName: { fontWeight: 900, fontSize: 11, marginLeft: 6 },
  eyebrow: { fontFamily: 'Plex', fontWeight: 700, fontSize: 7.5, letterSpacing: 1.4, textTransform: 'uppercase' as const },
  h1: { fontWeight: 900, fontSize: 28, lineHeight: 1.08, letterSpacing: -0.6, marginTop: 8, marginBottom: 8 },
  lead: { fontSize: 11.5, color: C.inkSoft, lineHeight: 1.5 },
  card: { backgroundColor: C.white, borderWidth: 1.5, borderColor: C.border, borderRadius: 14, padding: 16, marginTop: 14 },
  num: { width: 22, height: 22, borderRadius: 11, backgroundColor: C.butter, alignItems: 'center' as const, justifyContent: 'center' as const, marginRight: 9 },
  numText: { fontWeight: 900, fontSize: 11 },
  h2: { fontWeight: 900, fontSize: 15.5, letterSpacing: -0.2 },
  label: { fontFamily: 'Plex', fontWeight: 700, fontSize: 7, letterSpacing: 1.2, textTransform: 'uppercase' as const, color: C.butterDark, marginTop: 10, marginBottom: 3 },
  say: { fontWeight: 800, fontSize: 12.5, lineHeight: 1.45 },
  body: { fontSize: 10.5, color: C.ink },
  soft: { fontSize: 10, color: C.inkSoft },
  tick: { flexDirection: 'row' as const, marginTop: 4 },
  box: { width: 9, height: 9, borderWidth: 1.2, borderColor: C.ink, borderRadius: 2, marginTop: 3, marginRight: 7 },
  foot: { position: 'absolute' as const, left: 40, right: 40, top: 812, flexDirection: 'row' as const, justifyContent: 'space-between' as const, fontFamily: 'Plex', fontWeight: 500, fontSize: 7, color: C.inkSoft },
}

function Logo() {
  // The gold square with four rising bars, as the app header draws it.
  const S = 16
  const barW = 1.7
  const gap = 1.3
  const stack = 8
  const x0 = (S - (4 * barW + 3 * gap)) / 2
  return (
    <Svg width={S} height={S} viewBox={`0 0 ${S} ${S}`}>
      <Rect x={0} y={0} width={S} height={S} rx={4.5} ry={4.5} fill={C.butter} />
      {LOGO_BARS.map((h, i) => {
        const bh = (h / 14) * stack
        return <Rect key={i} x={x0 + i * (barW + gap)} y={(S + stack) / 2 - bh} width={barW} height={bh} fill={C.white} />
      })}
    </Svg>
  )
}

/** A script with its [gap] drawn as a line to write on, the hint beside it. */
function Script({ text, style }: { text: string; style: typeof s.say | typeof s.body }) {
  return (
    <Text style={style}>
      {splitGaps(text).map((part, i) =>
        part.gap
          ? <Text key={i} style={{ fontWeight: 600, color: C.inkSoft, textDecoration: 'underline' }}>{'    '}{part.text}{'    '}</Text>
          : <Text key={i}>{part.text}</Text>,
      )}
    </Text>
  )
}

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <View style={s.card} wrap={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={s.num}><Text style={s.numText}>{n}</Text></View>
        <Text style={s.h2}>{title}</Text>
      </View>
      {children}
    </View>
  )
}

function Tick({ children }: { children: string }) {
  return (
    <View style={s.tick}>
      <View style={s.box} />
      <Text style={[s.body, { flex: 1 }]}>{children}</Text>
    </View>
  )
}

export function PhonePlanDocument({ plan }: { plan: PhonePlan }) {
  registerFonts()
  const tone = STAGE[plan.stageId]
  const they = plan.childName ?? 'your child'
  return (
    <Document title={plan.title} author={BRAND_NAME} subject="A family phone plan from the Guided Childhood stage check" creator={BRAND_NAME} producer={BRAND_NAME}>
      <Page size="A4" style={s.page}>
        {/* The foot first: react-pdf lays fixed, absolute children out more
            reliably before the flowing content than after it. */}
        <View style={s.foot} fixed>
          <Text>{`Made from your stage check \u00b7 ${BRAND_DOMAIN}/starter-pack`}</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} of ${totalPages}`} />
        </View>
        <View style={s.brandRow}>
          <Logo />
          <Text style={s.brandName}>{BRAND_NAME}</Text>
        </View>

        <View style={{ alignSelf: 'flex-start', backgroundColor: tone.bold, borderRadius: 8, paddingVertical: 4, paddingHorizontal: 8 }}>
          <Text style={[s.eyebrow, { color: tone.text }]}>{plan.eyebrow}</Text>
        </View>
        <Text style={s.h1}>{plan.title}</Text>
        <Text style={s.lead}>{plan.focus}. What fits now: {plan.device.charAt(0).toLowerCase() + plan.device.slice(1)}.</Text>

        <Section n={1} title={`What to agree now: ${plan.agree.title}`}>
          <Text style={s.label}>Say this</Text>
          <Script text={plan.agree.sayThis} style={s.say} />
          {plan.agree.theirReason && (
            <>
              <Text style={s.label}>Then give a reason that is theirs</Text>
              <Script text={plan.agree.theirReason} style={s.body} />
            </>
          )}
          <Text style={s.label}>Not this</Text>
          <Text style={s.soft}>{plan.agree.notThis}</Text>
          <Text style={s.label}>Tonight</Text>
          <Tick>{plan.agree.tonight}</Tick>
        </Section>

        <Section n={2} title="Where phones sleep">
          {plan.sleep.doThis && <Tick>{plan.sleep.doThis}</Tick>}
          {plan.sleep.sayThis && (
            <>
              <Text style={s.label}>Say this</Text>
              <Script text={plan.sleep.sayThis} style={s.say} />
            </>
          )}
          <Text style={s.label}>Your phone too</Text>
          <Tick>{plan.sleep.yourPhone}</Tick>
        </Section>

        <Section n={3} title="Worth noticing">
          <Text style={[s.soft, { marginTop: 6 }]}>Signs at this stage that it is time for a calm conversation, not a confiscation.</Text>
          {plan.notice.map(line => <Tick key={line}>{line}</Tick>)}
        </Section>

        <Section n={4} title="What comes next">
          {plan.next.stage ? (
            <>
              <Text style={s.label}>{`${plan.next.stage.name} \u00b7 ${plan.next.stage.ages}`}</Text>
              <Text style={s.body}>{plan.next.stage.focus}. The conversation waiting there: {plan.next.stage.scriptTitle}.</Text>
            </>
          ) : (
            <Text style={[s.body, { marginTop: 6 }]}>This is the last stage on the road. The aim now is a young person who no longer needs the plan.</Text>
          )}
          <Text style={s.label}>{`What the lessons teach ${they} at this stage`}</Text>
          {plan.next.lessons.map(l => (
            <View key={l.moduleId} style={{ marginTop: 4 }}>
              <Text style={[s.body, { fontWeight: 800 }]}>{l.title}</Text>
              <Text style={s.soft}>{l.outcome}</Text>
            </View>
          ))}
        </Section>

        <View style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center' }} wrap={false}>
          <Text style={[s.soft, { flex: 1 }]}>Agreed by us, on</Text>
          <View style={{ flex: 2, borderBottomWidth: 1, borderColor: C.ink, height: 14 }} />
        </View>

      </Page>
    </Document>
  )
}

export async function renderPhonePlan(plan: PhonePlan): Promise<Buffer> {
  return renderToBuffer(<PhonePlanDocument plan={plan} />)
}
