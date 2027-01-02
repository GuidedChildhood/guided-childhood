// THE FAMILY PHONE PLAN, AS A PRINTABLE (2 January 2027).
//
// Rendered server side with @react-pdf/renderer (MIT, github.com/diegomura/react-pdf):
// real vector text in our own fonts, no headless browser, no artwork that could
// misspell a word. Chosen over the pdf-lib sheets in app/api/magnet because a
// designed two page plan is layout work, and react-pdf does layout (flexbox)
// where pdf-lib places every line by hand.
//
// TWO PAGES, TWO READERS (Justin, 2 January: "super impressive, comparable to
// the best designed PDF ever seen").
//
//   Page 1, the fridge sheet. What the family agrees, signed by the grown up
//   AND the child: the child is a participant (THE-STORY, commitment 4), and a
//   plan they put their name to is theirs rather than a rule handed down. The
//   stage's Planet Friend, and the road to 16 with their stage lit.
//   Page 2, for the grown up. The words to say tonight and the ones not to,
//   what to notice, and what comes next.
//
// Print first: white paper (a cream field empties a home printer), lines at
// print weight, colour only in the stage panel and small gold details.
//
// Fonts: Nunito (400, 600, 800, 900) and IBM Plex Mono (500, 700), static latin
// TTFs in assets/fonts converted from the @fontsource packages (SIL OFL, the
// licences sit beside them). Art: the approved Planet Friend cutouts in
// public/digi-squad/friends and DiGi from public/digi-squad/DiGi-star.svg,
// rasterised once to assets/pdf/digi-star.png (brand/GDC_SOCIAL_VISUAL_SYSTEM.md:
// never a regenerated character). Colours are shared/tokens.css values; a PDF
// cannot read CSS variables, so each names the token it copies.

import path from 'path'
import { create as makeQr } from 'qrcode'
import { Document, Page, View, Text, Font, Svg, Rect, Circle, Line, Path, Image, Link, TextInput, Checkbox, renderToBuffer } from '@react-pdf/renderer'
import { BRAND_NAME, BRAND_DOMAIN, LOGO_BARS } from '@gc/shared/brand'
import { STAGES } from '@/lib/content/stages'
import { SITE_URL } from '@/lib/config/site'
import { STAGE_CHECK_HOOK } from '@/lib/content/guides'
import { splitGaps, type PhonePlan } from './content'

const ROOT = process.cwd()
const FONT_DIR = path.join(ROOT, 'assets', 'fonts')
let registered = false
export function registerFonts() {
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

export const C = {
  white: '#FFFFFF', // --white
  ink: '#1A1A2E', // --ink
  inkSoft: '#52526A', // --ink-soft
  rule: '#D4D4DE', // --border, one step darker so it survives a home printer
  butter: '#EDC35F', // --butter
  label: '#713F12', // --stage-1-text: gold type that passes contrast on white and butter
  butterLt: '#FEF7E0', // --butter-lt
  danger: '#991B1B', // --danger
}

// --stage-N-bold and --stage-N-text
export const STAGE: Record<number, { bold: string; text: string }> = {
  1: { bold: '#FEF08A', text: '#713F12' },
  2: { bold: '#BAE6FD', text: '#0C4A6E' },
  3: { bold: '#FECDD3', text: '#881337' },
  4: { bold: '#FBCFE8', text: '#831843' },
  5: { bold: '#DDD6FE', text: '#3B0764' },
}

export const M = 34 // page margin, inside every home printer's unprintable edge

export const s = {
  page: { backgroundColor: C.white, paddingTop: M, paddingBottom: 48, paddingHorizontal: M, fontFamily: 'Nunito', fontSize: 10.5, color: C.ink, lineHeight: 1.42 },
  mono: { fontFamily: 'Plex', fontWeight: 700, fontSize: 8.5, letterSpacing: 0.9, textTransform: 'uppercase' as const },
  h1: { fontWeight: 900, fontSize: 36, lineHeight: 1.02, letterSpacing: -1 },
  h2: { fontWeight: 900, fontSize: 14, letterSpacing: -0.2, lineHeight: 1.2 },
  body: { fontSize: 10.5, color: C.ink },
  soft: { fontSize: 10, color: C.inkSoft },
  foot: { position: 'absolute' as const, left: M, right: M, top: 806, flexDirection: 'row' as const, justifyContent: 'space-between' as const, fontFamily: 'Plex', fontWeight: 500, fontSize: 8, color: C.inkSoft },
}

// ── Small drawn parts ──────────────────────────────────────────────────────

export function Logo({ size = 15, onGold }: { size?: number; onGold?: boolean }) {
  // The gold square with four rising bars, as the app header draws it.
  const S = 16
  const barW = 1.7
  const gap = 1.3
  const stack = 8
  const x0 = (S - (4 * barW + 3 * gap)) / 2
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${S} ${S}`}>
      <Rect x={0} y={0} width={S} height={S} rx={4.5} ry={4.5} fill={onGold ? C.white : C.butter} />
      {LOGO_BARS.map((h, i) => {
        const bh = (h / 14) * stack
        return <Rect key={i} x={x0 + i * (barW + gap)} y={(S + stack) / 2 - bh} width={barW} height={bh} fill={onGold ? C.butter : C.white} />
      })}
    </Svg>
  )
}

export function Masthead({ right, ink = C.inkSoft, onGold }: { right: string; ink?: string; onGold?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Logo onGold={onGold} />
        <Text style={{ fontWeight: 900, fontSize: 11, marginLeft: 6 }}>{BRAND_NAME}</Text>
      </View>
      <Text style={{ fontWeight: 800, fontSize: 10, color: ink }}>{right}</Text>
    </View>
  )
}

/** A field to type into on a phone. Invisible on paper, where the line is. */
export const FIELD = { height: 17, fontSize: 12, color: C.ink } as const

export function Tickbox({ size = 15 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Rect x={1} y={1} width={14} height={14} rx={3.5} ry={3.5} stroke={C.ink} strokeWidth={1.4} fill={C.white} />
    </Svg>
  )
}

export function Cross() {
  return (
    <Svg width={13} height={13} viewBox="0 0 16 16">
      <Circle cx={8} cy={8} r={7.2} stroke={C.danger} strokeWidth={1.3} fill={C.white} />
      <Line x1={5.4} y1={5.4} x2={10.6} y2={10.6} stroke={C.danger} strokeWidth={1.4} />
      <Line x1={10.6} y1={5.4} x2={5.4} y2={10.6} stroke={C.danger} strokeWidth={1.4} />
    </Svg>
  )
}

function Check() {
  return (
    <Svg width={12} height={12} viewBox="0 0 16 16">
      <Circle cx={8} cy={8} r={8} fill={C.butter} />
      <Path d="M4.6 8.3 L7 10.6 L11.5 5.8" stroke={C.ink} strokeWidth={1.7} fill="none" />
    </Svg>
  )
}

/**
 * The top of the page: the stage's colour to the paper's edge, a hill along the
 * bottom, the road to 16 walking along it with this child's stop lit, and their
 * Planet Friend standing on the hill and out of the colour. Drawn after laying
 * the plan beside Sesame Workshop's family guide (2 January 2027): their colour
 * runs off the page and their character is bigger than its box. Ours was a card.
 */
export const PW = 595.28
const HERO = 302
function Hero({ stageId, tone, friendSrc }: { stageId: number; tone: { bold: string; text: string }; friendSrc: string }) {
  // The road's stops, rising and falling with the hill under them.
  const at = [[58, 244], [132, 236], [206, 240], [280, 250], [354, 254]]
  const walk = (n: number) => at.slice(1, n).reduce((d, [x, y], i) => {
    const [px, py] = at[i]
    const mid = (px + x) / 2
    return `${d} C${mid} ${py} ${mid} ${y} ${x} ${y}`
  }, `M${at[0][0]} ${at[0][1]}`)
  return (
    <View style={{ position: 'absolute', left: 0, top: 0, width: PW, height: HERO + 20 }}>
      <Svg width={PW} height={HERO + 20} viewBox={`0 0 ${PW} ${HERO + 20}`}>
        <Path d={`M0 0 H${PW} V266 C520 316 430 308 330 294 C210 276 110 270 0 292 Z`} fill={tone.bold} />
        <Circle cx={468} cy={160} r={106} fill={C.white} fillOpacity={0.45} />
        <Path d={walk(5)} stroke={tone.text} strokeWidth={1.4} strokeDasharray="2 3.4" fill="none" />
        {stageId > 1 && <Path d={walk(stageId)} stroke={tone.text} strokeWidth={2.6} fill="none" />}
        {at.map(([x, y], i) => i + 1 === stageId
          ? <Circle key={i} cx={x} cy={y} r={12.5} fill={C.ink} />
          : <Circle key={i} cx={x} cy={y} r={5.5} fill={i + 1 < stageId ? tone.text : C.white} stroke={tone.text} strokeWidth={1.5} />)}
      </Svg>
      {/* The number on the lit stop is real type, not a drawing. */}
      <Text style={{ position: 'absolute', left: at[stageId - 1][0] - 12, top: at[stageId - 1][1] - 8.4, width: 24, textAlign: 'center', color: C.white, fontWeight: 900, fontSize: 12 }}>{stageId}</Text>
      {STAGES.map((st, i) => (
        <Text key={st.id} style={{ position: 'absolute', left: at[i][0] - 37, top: at[i][1] + 14, width: 74, textAlign: 'center', fontSize: 8.5, fontWeight: st.id === stageId ? 900 : 600, color: tone.text }}>{st.name}</Text>
      ))}
      <Image src={friendSrc} style={{ position: 'absolute', left: 345, top: 60, width: 246, height: 246 }} />
    </View>
  )
}

/** A script with its [gap] left as a line to write on; the hint goes under. */
export function Quote({ text, size, weight = 800 }: { text: string; size: number; weight?: 600 | 800 | 900 }) {
  const parts = splitGaps(text)
  return (
    <View>
      <Text style={{ fontWeight: weight, fontSize: size, lineHeight: 1.38, color: C.ink }}>
        {parts.map((p, i) => p.gap
          ? <Text key={i} style={{ fontWeight: 400 }}>{'\u00a0________________'}</Text>
          : <Text key={i}>{p.text}</Text>)}
      </Text>
      {parts.filter(p => p.gap).map((p, i) => (
        <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
          <Text style={[s.mono, { color: C.label, marginRight: 6 }]}>Fill the gap</Text>
          <Text style={[s.soft, { fontSize: 10.5 }]}>{p.text.charAt(0).toUpperCase() + p.text.slice(1)}</Text>
        </View>
      ))}
    </View>
  )
}

/** One promise on the fridge, sized to be read standing up. */
function FamilyPromise({ n, title, line, last, writeIn, tone }: { n: string; tone: string; title: string; line: string; last?: boolean; writeIn?: string }) {
  return (
    <View style={{ flexDirection: 'row', paddingVertical: 18, borderBottomWidth: last ? 0 : 0.8, borderColor: C.rule }} wrap={false}>
      <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: tone, marginRight: 14, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontWeight: 900, fontSize: 19, lineHeight: 1 }}>{n}</Text>
      </View>
      <View style={{ flex: 1, paddingRight: 16 }}>
        <Text style={{ fontWeight: 900, fontSize: 19.5, letterSpacing: -0.4, lineHeight: 1.2 }}>{title}</Text>
        <Text style={{ fontSize: 14.5, lineHeight: 1.35, marginTop: 3 }}>{line}</Text>
        {writeIn && (
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 8 }}>
            <Text style={[s.mono, { color: C.label, marginRight: 8 }]}>{writeIn}</Text>
            <View style={{ flex: 1, borderBottomWidth: 1.1, borderColor: C.ink, height: 18 }}><TextInput name="our-spot" style={FIELD} /></View>
          </View>
        )}
      </View>
      <View style={{ paddingTop: 2 }}><Tickbox size={24} /><Checkbox name={`agreed-${n}`} style={{ position: 'absolute', left: 3, top: 5, width: 18, height: 18 }} /></View>
    </View>
  )
}

/** Where the sheet leads back to: the stage check, tagged as the printed plan. */
const BACK = `${SITE_URL}/starter-pack?utm_source=plan&utm_medium=print`

export function Qr({ url, size }: { url: string; size: number }) {
  const { modules } = makeQr(url, { errorCorrectionLevel: 'M' })
  const n = modules.size
  let d = ''
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (modules.get(y, x)) d += `M${x} ${y}h1v1h-1z`
  return <Svg width={size} height={size} viewBox={`0 0 ${n} ${n}`}><Path d={d} fill={C.ink} /></Svg>
}

/** A label over a line or two, for page two. */
function Note({ label, children, tone = C.label }: { label: string; children: string; tone?: string }) {
  return (
    <View>
      <Text style={[s.mono, { color: tone, marginBottom: 3 }]}>{label}</Text>
      <Text style={{ fontSize: 11 }}>{children}</Text>
    </View>
  )
}

function SignLine({ label, field, last }: { label: string; field: string; last?: boolean }) {
  return (
    <View style={{ flex: 1, marginRight: last ? 0 : 14 }}>
      <View style={{ borderBottomWidth: 1.1, borderColor: C.ink, height: 30, justifyContent: 'flex-end' }}><TextInput name={field} style={FIELD} /></View>
      <Text style={[s.mono, { color: C.inkSoft, marginTop: 5 }]}>{label}</Text>
    </View>
  )
}

// ── The document ───────────────────────────────────────────────────────────

export function PhonePlanDocument({ plan }: { plan: PhonePlan }) {
  registerFonts()
  const tone = STAGE[plan.stageId]
  const stage = STAGES.find(x => x.id === plan.stageId)!
  const child = plan.childName
  const friendSrc = path.join(ROOT, 'public', plan.friend.cutout)
  const digiSrc = path.join(ROOT, 'assets', 'pdf', 'digi-star.png')
  const long = !!child && child.length > 9

  const footer = (
    <View style={s.foot} fixed>
      <Text>{`${BRAND_DOMAIN}, made for ${stage.ages.toLowerCase()}`}</Text>
      <Text render={({ pageNumber, totalPages }) => `${pageNumber} of ${totalPages}`} />
    </View>
  )

  return (
    <Document title={plan.title} author={BRAND_NAME} subject="A family phone plan from the Guided Childhood stage check" creator={BRAND_NAME} producer={BRAND_NAME} language="en-GB">
      {/* ── PAGE 1, THE FRIDGE SHEET ─────────────────────────────────── */}
      <Page size="A4" style={s.page}>
        <Hero stageId={plan.stageId} tone={tone} friendSrc={friendSrc} />
        {footer}
        <Masthead right="The family phone plan" ink={tone.text} />
        <View style={{ height: 250 }}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: C.white, borderRadius: 20, paddingVertical: 4, paddingHorizontal: 11 }}>
            <Text style={{ fontWeight: 800, fontSize: 10.5, color: tone.text }}>{`${stage.name}, ${stage.ages.toLowerCase()}`}</Text>
          </View>
          {/* Set in two lines by hand, so "plan" is never left on its own. A long
              name gets its own line and the words stay together under it. */}
          <Text style={[s.h1, { marginTop: 14, width: 350, fontSize: long ? (child!.length > 15 ? 30 : 35) : 47 }]}>{long ? `${child}\u2019s` : plan.title.replace(/ phone plan$/, '')}</Text>
          <Text style={[s.h1, { fontSize: long ? 35 : 47 }]}>{long ? 'family phone plan' : 'phone plan'}</Text>
        </View>

        {/* What the family promises each other, in "we". */}
        <Text style={{ fontWeight: 900, fontSize: 17, letterSpacing: -0.3 }}>What we agree</Text>
        <View>
          {plan.promises.map((p, i) => <FamilyPromise key={p.title} tone={tone.bold} n={String(i + 1)} {...p} last={i === plan.promises.length - 1} />)}
        </View>

        {/* Signed by both: the child is a participant, not the subject. */}
        <View style={{ position: 'absolute', left: M, right: M, bottom: 50, borderWidth: 1.4, borderColor: C.ink, borderRadius: 18, paddingTop: 12, paddingHorizontal: 18, paddingBottom: 14 }} wrap={false}>
          <Text style={s.h2}>Agreed together</Text>
          <View style={{ flexDirection: 'row', marginTop: 6 }}>
            <SignLine field="grown-up" label="Grown up" />
            <SignLine field="child" label={child ?? (plan.stageId >= 4 ? 'Young person' : 'Child')} />
            <SignLine field="date" label="Date" last />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 14 }}>
            <Text style={[s.soft, { marginRight: 8 }]}>We will look at this again in two weeks, on</Text>
            <View style={{ flex: 1, borderBottomWidth: 1.1, borderColor: C.ink, height: 14 }}><TextInput name="review-date" style={FIELD} /></View>
          </View>
        </View>
      </Page>

      {/* ── PAGE 2, FOR THE GROWN UP ─────────────────────────────────── */}
      <Page size="A4" style={s.page}>
        {footer}
        {/* The words, as something said out loud: DiGi, and a speech bubble. */}
        <View style={{ marginHorizontal: -M, marginTop: -M, paddingHorizontal: M, paddingTop: M, backgroundColor: C.butter }} wrap={false}>
          <Masthead right="For the grown up" ink={C.ink} onGold />
          <Text style={{ fontWeight: 900, fontSize: long ? 22 : 30, letterSpacing: -0.8, lineHeight: 1.05, width: 430 }}>{child ? `What to say to ${child} tonight` : 'What to say tonight'}</Text>
          <Text style={{ fontSize: 11.5, fontWeight: 600, marginTop: 3 }}>{plan.agree.title}</Text>
          <View style={{ marginTop: 16, backgroundColor: C.white, borderRadius: 22, paddingVertical: 12, paddingHorizontal: 20 }}>
            <Svg width={26} height={16} viewBox="0 0 26 16" style={{ position: 'absolute', top: -14, right: 84 }}><Path d="M0 16 L26 0 L22 16 Z" fill={C.white} /></Svg>
            <Quote text={`\u201c${plan.agree.sayThis}\u201d`} size={15.5} />
            {plan.agree.theirReason && (
              <View style={{ marginTop: 9, paddingTop: 8, borderTopWidth: 0.8, borderColor: C.rule }}>
                <Text style={[s.mono, { color: C.label, marginBottom: 4 }]}>Then make the reason theirs</Text>
                <Quote text={plan.agree.theirReason} size={12} weight={600} />
              </View>
            )}
          </View>
          <Svg width={84} height={84} viewBox="0 0 84 84" style={{ position: 'absolute', right: 22, top: 42 }}><Circle cx={42} cy={42} r={40} fill={C.white} fillOpacity={0.5} /></Svg>
          <Image src={digiSrc} style={{ position: 'absolute', right: 33, top: 49, width: 62, height: 67 }} />
        </View>
        <View style={{ marginHorizontal: -M, height: 22, marginTop: -1 }}>
          <Svg width={PW} height={22} viewBox={`0 0 ${PW} 22`}><Path d={`M0 0 H${PW} V6 C460 26 330 20 210 13 C120 8 50 9 0 18 Z`} fill={C.butter} /></Svg>
        </View>

        <View style={{ flexDirection: 'row', marginTop: 2, paddingHorizontal: 4 }} wrap={false}>
          <View style={{ marginTop: 1, marginRight: 8 }}><Cross /></View>
          <Text style={{ flex: 1, fontSize: 10.5 }}><Text style={{ fontWeight: 800, color: C.danger }}>Not this: </Text>{plan.agree.notThis}</Text>
        </View>

        {/* The grown up's own part, and the hard bit: when it is broken. */}
        <View style={{ marginTop: 10, backgroundColor: tone.bold, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 16 }} wrap={false}>
          <View style={{ flexDirection: 'row' }}>
            <View style={{ flex: 1, marginRight: 18 }}><Note label="When it slips" tone={tone.text}>{plan.slips}</Note></View>
            <View style={{ flex: 1.25 }}><Note label="Your own phone" tone={tone.text}>{plan.yourPhone}</Note></View>
          </View>
          <View style={{ marginTop: 7 }}><Note label="This week" tone={tone.text}>{plan.agree.tonight}</Note></View>
        </View>

        {plan.bedtime && (
          <View style={{ marginTop: 9, borderWidth: 1, borderColor: C.rule, borderRadius: 16, paddingVertical: 7, paddingHorizontal: 16 }} wrap={false}>
            <Text style={[s.mono, { color: C.label, marginBottom: 4 }]}>And when phones go to bed, say</Text>
            <Quote text={plan.bedtime} size={11} weight={600} />
          </View>
        )}

        {/* Two columns: what to notice, what they learn. */}
        <View style={{ flexDirection: 'row', marginTop: 11 }} wrap={false}>
          <View style={{ flex: 1, marginRight: 18 }}>
            <Text style={[s.mono, { color: C.ink, paddingBottom: 4, borderBottomWidth: 1.4, borderColor: C.ink }]}>Worth noticing</Text>
            {plan.notice.map(line => (
              <View key={line} style={{ flexDirection: 'row', marginTop: 4 }}>
                <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: C.ink, marginTop: 6, marginRight: 7 }} />
                <Text style={{ flex: 1, fontSize: 10.5 }}>{line}</Text>
              </View>
            ))}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.mono, { color: C.ink, paddingBottom: 4, borderBottomWidth: 1.4, borderColor: C.ink }]}>{child ? `What ${child} learns now` : 'What they learn now'}</Text>
            {plan.next.lessons.map(l => (
              <View key={l.moduleId} style={{ flexDirection: 'row', marginTop: 5 }}>
                <View style={{ marginTop: 1.5, marginRight: 7 }}><Check /></View>
                <Text style={{ flex: 1, fontSize: 10.5 }}>{l.outcome}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={{ fontSize: 10.5, marginTop: 7 }}>{plan.noticeNote}</Text>

        {plan.why && (
          <View style={{ marginTop: 9 }} wrap={false}>
            <Text style={[s.mono, { color: C.label, marginBottom: 2 }]}>Why this works</Text>
            <Text style={s.soft}>{plan.why}</Text>
          </View>
        )}

        {/* The way back. A link on a screen, a code on a fridge. */}
        <Link src={BACK} style={{ position: 'absolute', left: M, right: M, top: 724, textDecoration: 'none', color: C.ink }}>
          <View style={{ borderWidth: 1.4, borderColor: C.ink, borderRadius: 16, paddingVertical: 6, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ flex: 1, paddingRight: 14 }}>
              <Text style={s.h2}>Keep the plan going</Text>
              <Text style={{ fontSize: 11, marginTop: 2 }}>{plan.next.stage ? `Next comes ${plan.next.stage.name}, ${plan.next.stage.ages.toLowerCase()}. See what to do before then.` : STAGE_CHECK_HOOK}</Text>
              <Text style={{ fontSize: 11, fontWeight: 800, marginTop: 1 }}>{`${BRAND_DOMAIN}/starter-pack`}<Text style={{ fontWeight: 400 }}>{plan.next.stage ? '  Three questions, no sign up.' : ''}</Text></Text>
            </View>
            <Qr url={BACK} size={54} />
          </View>
        </Link>
      </Page>
    </Document>
  )
}

export async function renderPhonePlan(plan: PhonePlan): Promise<Buffer> {
  return renderToBuffer(<PhonePlanDocument plan={plan} />)
}
