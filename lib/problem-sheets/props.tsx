// One small drawing per problem, in the print kit's own line and colour, so ten
// sheets on a table can be told apart without reading. Drawn here, never
// generated: 64 by 64, ink outline, butter and white fills.

import { Svg, Rect, Circle, Path, Line, G } from '@react-pdf/renderer'
import { C } from '@/lib/phone-plan/document'

const o = { stroke: C.ink, strokeWidth: 2.6 } as const
const Phone = ({ x = 20, y = 8, fill = C.white }: { x?: number; y?: number; fill?: string }) => (
  <G>
    <Rect x={x} y={y} width={26} height={48} rx={6} ry={6} fill={fill} {...o} />
    <Line x1={x + 10} y1={y + 42} x2={x + 16} y2={y + 42} {...o} />
  </G>
)
const Bubble = ({ d, fill = C.white }: { d: string; fill?: string }) => <Path d={d} fill={fill} {...o} />
const dot = (x: number, y: number, r = 2.4) => <Circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={C.ink} />

const DRAW: Record<string, React.ReactNode> = {
  // a phone with a bow
  'when-should-my-child-get-a-phone': <G><Phone x={19} y={12} /><Path d="M32 12 C24 2 14 4 18 10 C20 13 27 13 32 12 C40 2 50 4 46 10 C44 13 37 13 32 12 Z" fill={C.butter} {...o} /></G>,
  // a controller
  'child-cannot-stop-gaming': <G><Path d="M18 20 H46 C58 20 61 48 53 50 C47 51 44 42 40 42 H24 C20 42 17 51 11 50 C3 48 6 20 18 20 Z" fill={C.butter} {...o} /><Line x1={19} y1={26} x2={19} y2={36} {...o} /><Line x1={14} y1={31} x2={24} y2={31} {...o} />{dot(42, 34, 2.8)}{dot(48, 28, 2.8)}</G>,
  // a tablet, its film at the end
  'meltdown-when-screen-time-ends': <G><Rect x={6} y={14} width={52} height={36} rx={6} ry={6} fill={C.white} {...o} /><Circle cx={32} cy={32} r={11} fill={C.butter} {...o} /><Rect x={28.5} y={27.5} width={7} height={9} rx={1} ry={1} fill={C.ink} /></G>,
  // a phone and the moon
  'phone-in-bedroom-at-night': <G><Phone x={10} y={10} /><Path d="M50 10 C40 13 38 28 50 32 C42 36 30 29 33 18 C35 10 43 7 50 10 Z" fill={C.butter} {...o} />{dot(54, 42, 1.8)}{dot(46, 48, 1.4)}</G>,
  // a message with a question in it
  'stranger-messaged-my-child': <G><Bubble d="M12 10 H52 C56 10 58 12 58 16 V38 C58 42 56 44 52 44 H30 L18 55 V44 H12 C8 44 6 42 6 38 V16 C6 12 8 10 12 10 Z" /><Path d="M26 22 C26 15 39 15 38 23 C37 28 32 27 32 32" fill="none" {...o} />{dot(32, 38)}</G>,
  // a chat going on, and one left outside it
  'group-chat-turned-nasty': <G><Bubble d="M10 8 H36 C40 8 42 10 42 14 V26 C42 30 40 32 36 32 H22 L14 39 V32 H10 C6 32 4 30 4 26 V14 C4 10 6 8 10 8 Z" fill={C.butter} />{[14, 23, 32].map(x => dot(x, 20))}<Circle cx={50} cy={42} r={6} fill={C.white} {...o} /><Path d="M39 60 C39 50 61 50 61 60" fill={C.white} {...o} /></G>,
  // a bubble with a machine's face
  'child-talks-to-ai-chatbot-like-a-friend': <G><Line x1={32} y1={6} x2={32} y2={14} {...o} />{dot(32, 6, 3)}<Bubble d="M14 14 H50 C55 14 57 17 57 21 V40 C57 44 55 47 50 47 H30 L18 57 V47 H14 C9 47 7 44 7 40 V21 C7 17 9 14 14 14 Z" fill={C.butter} />{dot(23, 28, 3)}{dot(41, 28, 3)}<Path d="M24 37 C28 41 36 41 40 37" fill="none" {...o} /></G>,
  // an eye, half covered by a cloud
  'child-saw-something-upsetting-online': <G><Path d="M5 26 C16 9 48 9 59 26 C48 43 16 43 5 26 Z" fill={C.white} {...o} /><Circle cx={32} cy={26} r={8} fill={C.butter} {...o} />{dot(32, 26, 3)}<Path d="M20 56 C12 56 12 46 20 46 C22 38 34 38 37 44 C47 41 52 56 42 56 Z" fill={C.white} {...o} /></G>,
  // a padlock, open
  'child-got-round-parental-controls': <G><Path d="M20 30 V19 C20 5 42 4 44 16" fill="none" {...o} /><Rect x={12} y={29} width={40} height={28} rx={6} ry={6} fill={C.butter} {...o} /><Circle cx={32} cy={41} r={3.4} fill={C.ink} /><Line x1={32} y1={42} x2={32} y2={49} {...o} /></G>,
  // two people talking
  'teenager-screen-time-battle': <G><Bubble d="M10 7 H34 C38 7 40 9 40 13 V24 C40 28 38 30 34 30 H20 L13 36 V30 H10 C6 30 4 28 4 24 V13 C4 9 6 7 10 7 Z" /><Bubble d="M30 27 H54 C58 27 60 29 60 33 V45 C60 49 58 51 54 51 H51 V58 L43 51 H30 C26 51 24 49 24 45 V33 C24 29 26 27 30 27 Z" fill={C.butter} />{[35, 42, 49].map(x => dot(x, 39))}</G>,
}

export function Prop({ slug, size }: { slug: string; size: number }) {
  return <Svg width={size} height={size} viewBox="0 0 64 64">{DRAW[slug]}</Svg>
}
