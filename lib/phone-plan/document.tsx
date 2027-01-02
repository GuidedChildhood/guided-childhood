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
import { Document, Page, View, Text, Font, Svg, Rect, Circle, Line, Path, Image, renderToBuffer } from '@react-pdf/renderer'
import { BRAND_NAME, BRAND_DOMAIN, LOGO_BARS } from '@gc/shared/brand'
import { STAGES } from '@/lib/content/stages'
import { splitGaps, type PhonePlan } from './content'

const ROOT = process.cwd()
const FONT_DIR = path.join(ROOT, 'assets', 'fonts')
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
  white: '#FFFFFF', // --white
  ink: '#1A1A2E', // --ink
  inkSoft: '#52526A', // --ink-soft
  rule: '#D4D4DE', // --border, one step darker so it survives a home printer
  butter: '#EDC35F', // --butter
  butterDark: '#C99A28', // --butter-dark
  butterLt: '#FEF7E0', // --butter-lt
  danger: '#991B1B', // --danger
}

// --stage-N-bold and --stage-N-text
const STAGE: Record<number, { bold: string; text: string }> = {
  1: { bold: '#FEF08A', text: '#713F12' },
  2: { bold: '#BAE6FD', text: '#0C4A6E' },
  3: { bold: '#FECDD3', text: '#881337' },
  4: { bold: '#FBCFE8', text: '#831843' },
  5: { bold: '#DDD6FE', text: '#3B0764' },
}

const M = 34 // page margin, inside every home printer's unprintable edge

const s = {
  page: { backgroundColor: C.white, paddingTop: M, paddingBottom: 48, paddingHorizontal: M, fontFamily: 'Nunito', fontSize: 10.5, color: C.ink, lineHeight: 1.42 },
  mono: { fontFamily: 'Plex', fontWeight: 700, fontSize: 7, letterSpacing: 1.5, textTransform: 'uppercase' as const },
  h1: { fontWeight: 900, fontSize: 36, lineHeight: 1.02, letterSpacing: -1 },
  h2: { fontWeight: 900, fontSize: 14, letterSpacing: -0.2, lineHeight: 1.2 },
  body: { fontSize: 10.5, color: C.ink },
  soft: { fontSize: 10, color: C.inkSoft },
  foot: { position: 'absolute' as const, left: M, right: M, top: 806, flexDirection: 'row' as const, justifyContent: 'space-between' as const, fontFamily: 'Plex', fontWeight: 500, fontSize: 6.8, color: C.inkSoft },
}

// ── Small drawn parts ──────────────────────────────────────────────────────

function Logo({ size = 15 }: { size?: number }) {
  // The gold square with four rising bars, as the app header draws it.
  const S = 16
  const barW = 1.7
  const gap = 1.3
  const stack = 8
  const x0 = (S - (4 * barW + 3 * gap)) / 2
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${S} ${S}`}>
      <Rect x={0} y={0} width={S} height={S} rx={4.5} ry={4.5} fill={C.butter} />
      {LOGO_BARS.map((h, i) => {
        const bh = (h / 14) * stack
        return <Rect key={i} x={x0 + i * (barW + gap)} y={(S + stack) / 2 - bh} width={barW} height={bh} fill={C.white} />
      })}
    </Svg>
  )
}

function Masthead({ right }: { right: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Logo />
        <Text style={{ fontWeight: 900, fontSize: 11, marginLeft: 6 }}>{BRAND_NAME}</Text>
      </View>
      <Text style={[s.mono, { color: C.inkSoft }]}>{right}</Text>
    </View>
  )
}

function Tickbox({ size = 15 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Rect x={1} y={1} width={14} height={14} rx={3.5} ry={3.5} stroke={C.ink} strokeWidth={1.4} fill={C.white} />
    </Svg>
  )
}

function Cross() {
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
 * The road to 16: the five stages on one line, this child's lit. The same
 * road the stage check result and the Passport draw, in the stage's colour.
 */
function Road({ stageId, tone }: { stageId: number; tone: { bold: string; text: string } }) {
  const W = 280
  const pad = 20
  const gap = W / (STAGES.length - 1)
  const cx = (i: number) => pad + gap * i
  return (
    <View style={{ width: W + pad * 2, height: 40 }}>
      <Svg width={W + pad * 2} height={26} viewBox={`0 0 ${W + pad * 2} 26`}>
        <Line x1={cx(0)} y1={13} x2={cx(4)} y2={13} stroke={tone.text} strokeWidth={1.2} strokeDasharray="2 3" />
        {stageId > 1 && <Line x1={cx(0)} y1={13} x2={cx(stageId - 1)} y2={13} stroke={tone.text} strokeWidth={2.2} />}
        {STAGES.map((st, i) => st.id === stageId
          ? <Circle key={st.id} cx={cx(i)} cy={13} r={10.5} fill={C.ink} />
          : <Circle key={st.id} cx={cx(i)} cy={13} r={5} fill={st.id < stageId ? tone.text : C.white} stroke={tone.text} strokeWidth={1.4} />)}
      </Svg>
      {/* The number on the lit stop is real type, not a drawing. */}
      <Text style={{ position: 'absolute', top: 6.4, left: cx(stageId - 1) - 10, width: 20, textAlign: 'center', color: C.white, fontWeight: 900, fontSize: 10 }}>{stageId}</Text>
      {STAGES.map((st, i) => (
        <Text key={st.id} style={[s.mono, { position: 'absolute', top: 29, left: cx(i) - 30, width: 60, textAlign: 'center', fontSize: 5.8, letterSpacing: 0.8, color: tone.text }]}>
          {st.name}
        </Text>
      ))}
    </View>
  )
}

/** A script with its [gap] left as a line to write on; the hint goes under. */
function Quote({ text, size, weight = 800 }: { text: string; size: number; weight?: 600 | 800 | 900 }) {
  const parts = splitGaps(text)
  return (
    <View>
      <Text style={{ fontWeight: weight, fontSize: size, lineHeight: 1.38, color: C.ink }}>
        {parts.map((p, i) => p.gap
          ? <Text key={i} style={{ color: C.butterDark }}>{'\u00a0________________'}</Text>
          : <Text key={i}>{p.text}</Text>)}
      </Text>
      {parts.filter(p => p.gap).map((p, i) => (
        <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
          <Text style={[s.mono, { color: C.butterDark, marginRight: 6 }]}>Fill the gap</Text>
          <Text style={[s.soft, { fontSize: 9.5 }]}>{p.text.charAt(0).toUpperCase() + p.text.slice(1)}</Text>
        </View>
      ))}
    </View>
  )
}

function Agreement({ n, title, line, last, writeIn }: { n: string; title: string; line: string; last?: boolean; writeIn?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', paddingVertical: 13, borderBottomWidth: last ? 0 : 0.8, borderColor: C.rule }} wrap={false}>
      <Text style={{ width: 52, fontWeight: 900, fontSize: 30, lineHeight: 1, color: C.butter, letterSpacing: -1 }}>{n}</Text>
      <View style={{ flex: 1, paddingRight: 16 }}>
        <Text style={s.h2}>{title}</Text>
        <Text style={[s.body, { marginTop: 3 }]}>{line}</Text>
        {writeIn && (
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 8 }}>
            <Text style={[s.mono, { color: C.butterDark, marginRight: 8 }]}>Our spot</Text>
            <View style={{ flex: 1, borderBottomWidth: 1.1, borderColor: C.ink, height: 14 }} />
          </View>
        )}
      </View>
      <View style={{ paddingTop: 2 }}><Tickbox size={18} /></View>
    </View>
  )
}

function SignLine({ label, last }: { label: string; last?: boolean }) {
  return (
    <View style={{ flex: 1, marginRight: last ? 0 : 14 }}>
      <View style={{ borderBottomWidth: 1.1, borderColor: C.ink, height: 26 }} />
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
  const fits = plan.device

  const footer = (
    <View style={s.foot} fixed>
      <Text>{`${BRAND_DOMAIN}  \u00b7  made from your stage check`}</Text>
      <Text render={({ pageNumber, totalPages }) => `${pageNumber} of ${totalPages}`} />
    </View>
  )

  return (
    <Document title={plan.title} author={BRAND_NAME} subject="A family phone plan from the Guided Childhood stage check" creator={BRAND_NAME} producer={BRAND_NAME} language="en-GB">
      {/* ── PAGE 1, THE FRIDGE SHEET ─────────────────────────────────── */}
      <Page size="A4" style={s.page}>
        {footer}
        <Masthead right="The family phone plan" />

        {/* The stage panel: who this is for, where they are on the road. */}
        <View style={{ backgroundColor: tone.bold, borderRadius: 22, paddingTop: 22, paddingHorizontal: 24, height: 268, position: 'relative' }}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: C.white, borderRadius: 20, paddingVertical: 4, paddingHorizontal: 10 }}>
            <Text style={[s.mono, { color: tone.text }]}>{`Stage ${stage.id} of 5  \u00b7  ${stage.name}  \u00b7  ${stage.ages}`}</Text>
          </View>
          {/* Set in two lines by hand, so "plan" is never left on its own. */}
          {/* Short names set "Ava’s family" over "phone plan". A long name gets
              its own line and the words stay together under it, smaller, so
              "family" is never left alone on a line. */}
          {plan.childName && plan.childName.length > 9 ? (
            <>
              <Text style={[s.h1, { marginTop: 16, width: 330, fontSize: 30 }]}>{`${plan.childName}\u2019s`}</Text>
              <Text style={[s.h1, { fontSize: 30 }]}>family phone plan</Text>
            </>
          ) : (
            <>
              <Text style={[s.h1, { marginTop: 16, width: 330 }]}>{plan.title.replace(/ phone plan$/, '')}</Text>
              <Text style={s.h1}>phone plan</Text>
            </>
          )}
          <Text style={{ fontSize: 12, fontWeight: 600, color: tone.text, marginTop: 10, width: 290, lineHeight: 1.4 }}>{plan.focus}.</Text>
          <View style={{ position: 'absolute', left: 14, bottom: 12 }}>
            <Road stageId={plan.stageId} tone={tone} />
          </View>
          <Image src={friendSrc} style={{ position: 'absolute', right: 4, bottom: 2, width: 180, height: 180 }} />
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
          <Text style={[s.mono, { color: C.butterDark, marginRight: 8 }]}>Fits now</Text>
          <Text style={[s.soft, { flex: 1 }]}>{fits}.</Text>
        </View>

        {/* What the family agrees. */}
        <Text style={[s.mono, { color: C.ink, marginTop: 18, marginBottom: 5 }]}>{child ? `What ${child} and we agree` : 'What we agree'}</Text>
        <View style={{ borderTopWidth: 1.6, borderColor: C.ink }}>
          <Agreement n="01" title="Where phones sleep" line={plan.sleep.rule} writeIn={plan.sleep.chooseTogether} />
          <Agreement n="02" title="Our phones too" line={plan.sleep.yourPhone} />
          <Agreement n="03" title="This week" line={plan.agree.tonight} last />
        </View>

        {/* Signed by both: the child is a participant, not the subject. */}
        <View style={{ marginTop: 14, borderWidth: 1.4, borderColor: C.ink, borderRadius: 16, paddingTop: 14, paddingHorizontal: 18, paddingBottom: 14 }} wrap={false}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Text style={s.h2}>Agreed together</Text>
            <Text style={[s.mono, { color: C.inkSoft }]}>{plan.next.stage ? `Next up  \u00b7  ${plan.next.stage.name}, ${plan.next.stage.ages.toLowerCase()}` : 'The last stage on the road'}</Text>
          </View>
          <View style={{ flexDirection: 'row', marginTop: 6 }}>
            <SignLine label="Grown up" />
            <SignLine label={child ?? 'Child'} />
            <SignLine label="Date" last />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 14 }}>
            <Text style={[s.soft, { marginRight: 8 }]}>We will look at this again on</Text>
            <View style={{ flex: 1, borderBottomWidth: 1.1, borderColor: C.ink, height: 12 }} />
          </View>
        </View>
      </Page>

      {/* ── PAGE 2, FOR THE GROWN UP ─────────────────────────────────── */}
      <Page size="A4" style={s.page}>
        {footer}
        <Masthead right="For the grown up" />

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image src={digiSrc} style={{ width: 52, height: 56, marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={[s.mono, { color: C.butterDark }]}>{`The words for tonight  \u00b7  ${plan.agree.title}`}</Text>
            <Text style={{ fontWeight: 900, fontSize: 24, letterSpacing: -0.6, lineHeight: 1.1, marginTop: 4 }}>{child ? `What to say to ${child}` : 'What to say'}</Text>
          </View>
        </View>

        {/* Say this: the script, big, with its gap to make it theirs. */}
        <View style={{ marginTop: 14, backgroundColor: C.butterLt, borderRadius: 20, paddingTop: 15, paddingHorizontal: 22, paddingBottom: 14, position: 'relative' }} wrap={false}>
          <Text style={{ position: 'absolute', top: -4, left: 14, fontWeight: 900, fontSize: 60, color: C.butter, lineHeight: 1 }}>{'\u201c'}</Text>
          <Text style={[s.mono, { color: C.butterDark, marginLeft: 28 }]}>Say this</Text>
          <View style={{ marginTop: 8 }}><Quote text={plan.agree.sayThis} size={14.5} /></View>
          {plan.agree.theirReason && (
            <View style={{ marginTop: 10, paddingTop: 8, borderTopWidth: 0.8, borderColor: C.butter }}>
              <Text style={[s.mono, { color: C.butterDark, marginBottom: 5 }]}>Then make the reason theirs</Text>
              <Quote text={plan.agree.theirReason} size={11.5} weight={600} />
            </View>
          )}
        </View>

        <View style={{ flexDirection: 'row', marginTop: 10, paddingHorizontal: 4 }} wrap={false}>
          <View style={{ marginTop: 1, marginRight: 8 }}><Cross /></View>
          <View style={{ flex: 1 }}>
            <Text style={[s.mono, { color: C.danger, marginBottom: 2 }]}>Not this</Text>
            <Text style={s.soft}>{plan.agree.notThis}</Text>
          </View>
        </View>

        {plan.sleep.sayThis && (
          <View style={{ marginTop: 10, borderWidth: 1, borderColor: C.rule, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 16 }} wrap={false}>
            <Text style={[s.mono, { color: C.butterDark, marginBottom: 5 }]}>And when phones go to bed, say</Text>
            <Quote text={plan.sleep.sayThis} size={11} weight={600} />
          </View>
        )}

        {/* Two columns: what to notice, what they learn. */}
        <View style={{ flexDirection: 'row', marginTop: 12 }} wrap={false}>
          <View style={{ flex: 1, marginRight: 18 }}>
            <Text style={[s.mono, { color: C.ink, paddingBottom: 5, borderBottomWidth: 1.4, borderColor: C.ink }]}>Worth noticing</Text>
            {plan.notice.map(line => (
              <View key={line} style={{ flexDirection: 'row', marginTop: 5 }}>
                <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: C.butterDark, marginTop: 5, marginRight: 7 }} />
                <Text style={[s.body, { flex: 1, fontSize: 9.8 }]}>{line}</Text>
              </View>
            ))}
            <Text style={[s.soft, { fontSize: 8.8, marginTop: 8 }]}>{plan.noticeNote}</Text>
          </View>
          <View style={{ flex: 1.15 }}>
            <Text style={[s.mono, { color: C.ink, paddingBottom: 5, borderBottomWidth: 1.4, borderColor: C.ink }]}>{child ? `What ${child} learns now` : 'What they learn now'}</Text>
            {plan.next.lessons.map(l => (
              <View key={l.moduleId} style={{ flexDirection: 'row', marginTop: 7 }}>
                <View style={{ marginTop: 1.5, marginRight: 7 }}><Check /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[s.body, { fontWeight: 800, fontSize: 9.8 }]}>{l.outcome}</Text>
                  <Text style={[s.soft, { fontSize: 8.8 }]}>{l.title}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {plan.why && (
          <View style={{ marginTop: 12, flexDirection: 'row' }} wrap={false}>
            <View style={{ width: 3, backgroundColor: C.butter, borderRadius: 2, marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={[s.mono, { color: C.butterDark, marginBottom: 3 }]}>Why this works</Text>
              <Text style={[s.soft, { fontSize: 9.4, lineHeight: 1.5 }]}>{plan.why}</Text>
            </View>
          </View>
        )}

        {/* What comes next, with the way to keep going beside it. */}
        <View style={{ marginTop: 12, backgroundColor: tone.bold, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center' }} wrap={false}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={[s.mono, { color: tone.text }]}>{plan.next.stage ? `What comes next  \u00b7  ${plan.next.stage.name}, ${plan.next.stage.ages.toLowerCase()}` : 'What this stage builds'}</Text>
            <Text style={[s.body, { fontSize: 9.8, marginTop: 3 }]}>
              {plan.next.stage
                ? `${plan.next.stage.focus}. The conversation waiting there: ${plan.next.stage.scriptTitle}.`
                : 'This is the last stage on the road. The aim now is a young person who no longer needs the plan.'}
            </Text>
          </View>
          <View style={{ backgroundColor: C.white, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 12, alignItems: 'center' }}>
            <Text style={[s.mono, { fontSize: 6.5, color: C.inkSoft }]}>Keep the plan going</Text>
            <Text style={{ fontWeight: 900, fontSize: 10, marginTop: 2 }}>{BRAND_DOMAIN}</Text>
          </View>
        </View>
      </Page>
    </Document>
  )
}

export async function renderPhonePlan(plan: PhonePlan): Promise<Buffer> {
  return renderToBuffer(<PhonePlanDocument plan={plan} />)
}
