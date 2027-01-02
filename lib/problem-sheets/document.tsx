// The tonight sheet, as a PDF (2 January 2027): one parent problem on two
// pages. Page one is for tonight: the words, then the steps in order. Page two
// is what is going on, what the research found and did not find, what changes
// with age, and seven nights to see if it is getting easier.
//
// The words are the guide's (lib/content/guides.ts) and its script (the scripts
// table), so a fix to either reaches the sheet. The look is the family phone
// plan's (lib/phone-plan/document.tsx): same fonts, colours and fillable lines.

import path from 'path'
import { Document, Page, View, Text, Svg, Rect, Circle, Path, Image, Link, TextInput, Checkbox, renderToBuffer } from '@react-pdf/renderer'
import { BRAND_NAME, BRAND_DOMAIN } from '@gc/shared/brand'
import { SITE_URL } from '@/lib/config/site'
import { STAGE_CHECK_HOOK } from '@/lib/content/guides'
import { registerFonts, C, STAGE, M, PW, s, FIELD, Masthead, Cross, Qr } from '@/lib/phone-plan/document'
import { Prop } from './props'
import type { ProblemSheet, SheetFigure } from './sheets'

const ROOT = process.cwd()

/** Children in a row, some of them lit: a share a parent can see. */
function People({ lit, of, tone }: { lit: number; of: number; tone: string }) {
  // Few people are drawn bigger, so "one in two" is not lost in the card.
  const h = of <= 4 ? 58 : of <= 5 ? 52 : of <= 8 ? 44 : 38
  const w = h * 22 / 40
  return (
    <View style={{ flexDirection: 'row' }}>
      {Array.from({ length: of }, (_, i) => (
        <Svg key={i} width={w} height={h} viewBox="0 0 22 40">
          <Circle cx={11} cy={9} r={6.4} fill={i < lit ? tone : C.white} stroke={tone} strokeWidth={1.3} />
          <Path d="M3 37 V27 C3 21 6 18 11 18 C16 18 19 21 19 27 V37 Z" fill={i < lit ? tone : C.white} stroke={tone} strokeWidth={1.3} />
        </Svg>
      ))}
    </View>
  )
}

/** Two or three bars with their number on the end. */
function Bars({ rows, tone }: { rows: { label: string; value: number; shown: string }[]; tone: string }) {
  return (
    <View style={{ width: 230 }}>
      {rows.map((r, i) => (
        <View key={r.label} style={{ marginBottom: 5 }}>
          <Text style={{ fontSize: 9.5, fontWeight: 600 }}>{r.label}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Svg width={170} height={13} viewBox="0 0 170 13"><Rect x={0} y={1} width={170} height={11} rx={5.5} ry={5.5} fill={tone} fillOpacity={0.14} /><Rect x={0} y={1} width={170 * r.value / 100} height={11} rx={5.5} ry={5.5} fill={tone} fillOpacity={i === 0 ? 1 : 0.55} /></Svg>
            <Text style={{ fontWeight: 900, fontSize: 12, marginLeft: 6 }}>{r.shown}</Text>
          </View>
        </View>
      ))}
    </View>
  )
}

function Figure({ figure, tone }: { figure: SheetFigure; tone: string }) {
  return figure.kind === 'people'
    ? <People lit={figure.lit} of={figure.of} tone={tone} />
    : <Bars rows={figure.rows} tone={tone} />
}

/** The size the script can be set at and still leave the steps their room. */
const sayFont = (t: string) => t.length < 190 ? 17 : t.length < 260 ? 15.5 : t.length < 330 ? 14 : t.length < 430 ? 13.3 : 11.6

// On a screen, every address and number in the red box is one tap away.
const REACH = /(ceop\.police\.uk|childline\.org\.uk\/remove|iwf\.org\.uk|0800[ \u00a0]1111|0808[ \u00a0]808[ \u00a0]8000|\b999\b|\b111\b)/
const tappable = (t: string) => t.split(REACH).map((bit, i) => i % 2
  ? <Link key={i} src={/[a-z]/.test(bit) ? `https://www.${bit}` : `tel:${bit.replace(/\D/g, '')}`} style={{ color: C.ink, fontWeight: 800, textDecoration: 'none' }}>{bit}</Link>
  : bit)
const NIGHTS = [1, 2, 3, 4, 5, 6, 7]

export function ProblemSheetDocument({ sheet }: { sheet: ProblemSheet }) {
  registerFonts()
  const tone = STAGE[sheet.tone]
  const url = `${SITE_URL}/guides/${sheet.slug}?utm_source=sheet&utm_medium=print`
  const stageUrl = `${SITE_URL}/starter-pack?utm_source=sheet&utm_medium=print&utm_campaign=${sheet.slug}`
  const footer = (next = false) => (
    <View style={s.foot} fixed>
      {next
        ? <Link src={stageUrl} style={{ fontFamily: 'Nunito', fontSize: 10, fontWeight: 800, color: C.ink, textDecoration: 'none' }}>{`${STAGE_CHECK_HOOK} ${BRAND_DOMAIN}/starter-pack`}</Link>
        : <Text style={{ fontSize: 9 }}>{`${BRAND_DOMAIN}, for ${sheet.ages.toLowerCase()}`}</Text>}
      <Text render={({ pageNumber, totalPages }) => `${pageNumber} of ${totalPages}`} />
    </View>
  )
  // Short words leave room on page one, and the steps take it.
  const roomy = sheet.script.say.length + sheet.steps.reduce((n, x) => n + x.body.length, 0) < 1010
  const friend = path.join(ROOT, 'public', sheet.friend)
  const digi = path.join(ROOT, 'assets', 'pdf', 'digi-star.png')

  return (
    <Document title={sheet.title} author={BRAND_NAME} subject={sheet.question} creator={BRAND_NAME} producer={BRAND_NAME} language="en-GB">
      {/* ── PAGE 1, TONIGHT ─────────────────────────────────────────── */}
      <Page size="A4" style={s.page}>
        <View style={{ position: 'absolute', left: 0, top: 0, width: PW, height: 330 }}>
          <Svg width={PW} height={330} viewBox={`0 0 ${PW} 330`}>
            <Path d={`M0 0 H${PW} V270 C500 312 400 306 300 292 C200 278 100 272 0 290 Z`} fill={tone.bold} />
            <Circle cx={480} cy={150} r={86} fill={C.white} fillOpacity={0.45} />
          </Svg>
          <Image src={friend} style={{ position: 'absolute', left: 384, top: 48, width: 200, height: 200 }} />
          <View style={{ position: 'absolute', left: 364, top: 116, width: 76, height: 76, borderRadius: 38, backgroundColor: C.white, borderWidth: 1.8, borderColor: C.ink, alignItems: 'center', justifyContent: 'center', transform: 'rotate(-7deg)' }}>
            <Prop slug={sheet.slug} size={48} />
          </View>
        </View>
        {footer()}
        <View style={{ height: 782 - M }}>
        <Masthead right={sheet.ages} ink={tone.text} />
        <View style={{ height: 132, justifyContent: 'center' }}>
          <Text style={{ fontWeight: 900, fontSize: 33, lineHeight: 1.04, letterSpacing: -1.1, width: 325 }}>{sheet.title}</Text>
          <Text style={{ fontSize: 12, fontWeight: 600, color: tone.text, marginTop: 11, width: 315, lineHeight: 1.35 }}>{sheet.promise}</Text>
        </View>

        {/* The words, in DiGi's speech bubble, over the edge of the colour. */}
        <View style={{ marginTop: 8, backgroundColor: C.white, borderRadius: 22, borderWidth: 1.6, borderColor: C.ink, paddingTop: 14, paddingBottom: 14, paddingHorizontal: 19 }} wrap={false}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
            <Image src={digi} style={{ width: 24, height: 26, marginRight: 7 }} />
            <Text style={{ fontWeight: 900, fontSize: 13, flex: 1 }}>Say this tonight</Text>
            {sheet.science.help && <Text style={{ fontSize: 9.5, fontWeight: 600, color: C.inkSoft }}>For you to read, not for the fridge</Text>}
          </View>
          <Text style={{ fontWeight: 800, fontSize: sayFont(sheet.script.say), lineHeight: 1.36 }}>{`\u201c${sheet.script.say}\u201d`}</Text>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 9, paddingHorizontal: 6 }} wrap={false}>
          <View style={{ marginTop: 1, marginRight: 7 }}><Cross /></View>
          <Text style={{ flex: 1, fontSize: 10.5 }}><Text style={{ fontWeight: 800, color: C.danger }}>Not this: </Text>{`\u201c${sheet.script.not}\u201d`}</Text>
        </View>

        <Text style={{ fontWeight: 900, fontSize: 17, letterSpacing: -0.3, marginTop: roomy ? 16 : 13, marginBottom: 5 }}>Then, in this order</Text>
        <View style={{ flexGrow: 1, justifyContent: 'space-between' }}>
          {sheet.steps.map((st, i) => (
            <View key={st.title} style={{ flexDirection: 'row', paddingVertical: roomy ? 9.5 : 7.5, borderBottomWidth: i === sheet.steps.length - 1 ? 0 : 0.8, borderColor: C.rule }} wrap={false}>
              <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: tone.bold, marginRight: 12, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontWeight: 900, fontSize: 15, lineHeight: 1 }}>{String(i + 1)}</Text>
              </View>
              <View style={{ flex: 1, paddingRight: 14 }}>
                <Text style={{ fontWeight: 900, fontSize: roomy ? 14.5 : 13.5, letterSpacing: -0.2, lineHeight: 1.2 }}>{st.title}</Text>
                <Text style={{ fontSize: roomy ? 11.5 : 11, lineHeight: 1.36, marginTop: 1.5 }}>{st.body}</Text>
              </View>
              <View style={{ paddingTop: 3 }}>
                <View style={{ width: 20, height: 20, borderRadius: 5, borderWidth: 1.5, borderColor: C.ink }} />
                <Checkbox name={`step-${i + 1}`} style={{ position: 'absolute', left: 2, top: 5, width: 16, height: 16 }} />
              </View>
            </View>
          ))}
        </View>
        </View>
      </Page>

      {/* ── PAGE 2, WHAT IS GOING ON ─────────────────────────────────── */}
      <Page size="A4" style={s.page}>
        {footer(true)}
        {/* Whatever a sheet has to say, its blocks share out the page evenly. */}
        <View style={{ height: 672 - M }}>
        <View style={{ marginHorizontal: -M, marginTop: -M, paddingHorizontal: M, paddingTop: M, backgroundColor: C.butter }} wrap={false}>
          <Masthead right="For the grown up" ink={C.ink} onGold />
          <Text style={{ fontWeight: 900, fontSize: 29, letterSpacing: -0.8, lineHeight: 1.05 }}>What is going on</Text>
          <Text style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.42, marginTop: 10 }}>{sheet.science.why}</Text>
          <Text style={{ fontSize: 9, marginTop: 4 }}>{sheet.science.whySource}</Text>
          <View style={{ marginTop: 12, backgroundColor: C.white, borderRadius: 20, paddingVertical: 14, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: sheet.science.figure.kind === 'bars' ? 236 : undefined, marginRight: 6 }}><Figure figure={sheet.science.figure} tone={tone.text} /></View>
            <View style={{ flex: 1, paddingLeft: 12 }}>
              <Text style={{ fontWeight: 800, fontSize: 13, lineHeight: 1.34 }}>{sheet.science.figureLine}</Text>
              <Text style={{ fontSize: 9, color: C.inkSoft, marginTop: 3 }}>{sheet.science.figureSource}</Text>
            </View>
          </View>
        </View>
        <View style={{ marginHorizontal: -M, height: 22, marginTop: -1, flexShrink: 0 }}>
          <Svg width={PW} height={22} viewBox={`0 0 ${PW} 22`}><Path d={`M0 0 H${PW} V6 C460 26 330 20 210 13 C120 8 50 9 0 18 Z`} fill={C.butter} /></Svg>
        </View>

        <View style={{ flexGrow: 1, justifyContent: 'space-between', paddingTop: 4, paddingBottom: 6 }}>
        <View wrap={false}>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1, marginRight: 20 }}>
            <Text style={s.h2}>What the research supports</Text>
            <Text style={{ fontSize: 10.5, marginTop: 3 }}>{sheet.science.works}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.h2}>What it does not show</Text>
            <Text style={{ fontSize: 10.5, marginTop: 3 }}>{sheet.science.limit}</Text>
          </View>
        </View>
        <Text style={{ fontSize: 9, color: C.inkSoft, marginTop: 3 }}>{sheet.science.worksSource}</Text>
        </View>

        <View>
        <Text style={[s.h2, { marginBottom: 5 }]}>What changes with age</Text>
        <View style={{ backgroundColor: tone.bold, borderRadius: 18, paddingVertical: 10, paddingHorizontal: 16, flexDirection: 'row' }} wrap={false}>
          {sheet.byAge.map((a, i) => (
            <View key={a.age} style={{ flex: 1, marginRight: i === sheet.byAge.length - 1 ? 0 : 14 }}>
              <Text style={{ fontWeight: 900, fontSize: 12.5, color: tone.text }}>{a.age}</Text>
              <Text style={{ fontSize: 10, lineHeight: 1.38, marginTop: 2 }}>{a.body}</Text>
            </View>
          ))}
        </View>
        </View>

        <View>
        <Text style={s.h2}>What makes it worse</Text>
        {sheet.avoid.map(a => (
          <View key={a.title} style={{ flexDirection: 'row', marginTop: 5 }} wrap={false}>
            <View style={{ marginTop: 1, marginRight: 7 }}><Cross /></View>
            <Text style={{ flex: 1, fontSize: 10.5, lineHeight: 1.36 }}><Text style={{ fontWeight: 800 }}>{`${a.title}. `}</Text>{a.body}</Text>
          </View>
        ))}

        </View>
        </View>
        </View>

        {/* The check in, on paper: is it getting easier? */}
        <View style={{ position: 'absolute', left: M, right: M, top: 683, flexDirection: 'row' }}>
          <View style={{ flex: 1, borderWidth: sheet.science.help ? 2 : 1.4, borderColor: sheet.science.help ? C.danger : C.ink, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 16, marginRight: 10 }}>
            {sheet.science.help ? (
              <>
                <Text style={s.h2}>If it is more serious</Text>
                {sheet.science.help.map(h => (
                  <Text key={h.when} style={{ fontSize: 10, lineHeight: 1.34, marginTop: 3.5 }}><Text style={{ fontWeight: 800, color: C.danger }}>{`${h.when}: `}</Text>{tappable(h.go)}</Text>
                ))}
              </>
            ) : sheet.follow === 'nights' ? (
              <>
                <Text style={s.h2}>Is it getting easier?</Text>
                <Text style={{ fontSize: 10 }}>Tick each time it went better than the last.</Text>
                <View style={{ flexDirection: 'row', marginTop: 7 }}>
                  {NIGHTS.map(n => (
                    <View key={n} style={{ width: 34, marginRight: 3, alignItems: 'center' }}>
                      <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 1.4, borderColor: C.ink, backgroundColor: C.white }} />
                      <Checkbox name={`night-${n}`} style={{ position: 'absolute', left: 9, top: 6, width: 16, height: 16 }} />
                      <Text style={{ fontSize: 9, fontWeight: 600, marginTop: 2 }}>{String(n)}</Text>
                    </View>
                  ))}
                </View>
              </>
            ) : (
              <>
                <Text style={s.h2}>Look again together</Text>
                {(['We will look again on', 'What we will change'] as const).map(l => (
                  <View key={l} style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 12 }}>
                    <Text style={{ fontSize: 10, marginRight: 7 }}>{l}</Text>
                    <View style={{ flex: 1, borderBottomWidth: 1.1, borderColor: C.ink, height: 15 }}><TextInput name={l.replace(/ /g, '-').toLowerCase()} style={FIELD} /></View>
                  </View>
                ))}
              </>
            )}
          </View>
          <Link src={url} style={{ width: 190, textDecoration: 'none', color: C.ink }}>
            <View style={{ borderWidth: 1.4, borderColor: C.ink, borderRadius: 16, padding: 11, flexDirection: 'row', flexGrow: 1, alignItems: 'center' }}>
              <View style={{ flex: 1, paddingRight: 8 }}>
                <Text style={{ fontWeight: 900, fontSize: 12.5, lineHeight: 1.2 }}>{'The full\nanswer, free'}</Text>
                <Text style={{ fontSize: 9.5, marginTop: 4, lineHeight: 1.35 }}>Scan it, or tap it on your phone.</Text>
              </View>
              <Qr url={url} size={74} />
            </View>
          </Link>
        </View>
      </Page>
    </Document>
  )
}

export function renderProblemSheet(sheet: ProblemSheet): Promise<Buffer> {
  return renderToBuffer(<ProblemSheetDocument sheet={sheet} />)
}
