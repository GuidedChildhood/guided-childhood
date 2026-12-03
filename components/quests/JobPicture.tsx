import HappyIcon, { type HappyIconName } from '@/components/kid/HappyIcon'
import { HAPPY, CRAYON } from '@gc/shared/happy-news'

// THE BIGGER JOB PICTURES, FOR THE DAY SHEET (Justin, 3 December 2026).
//
// He asked whether an image generator could make a better looking chart. The
// honest answer was that a generated picture would sit beside our line art
// like a sticker from another book, and he chose the other road: "go with
// your pick", which was to draw them ourselves.
//
// The small job icons (shared/components/HappyIcon.tsx) are drawn to read at
// 27 pixels, so each is one object and nothing else: the toothbrush was taken
// off the tooth because at that size it looked like a pin. On the day sheet a
// job's picture prints about two centimetres wide, and a five year old is
// finding his job by it. So here each job gets its small scene back: the
// tooth has a face and its brush, the shoes sit by the bag and the coat on
// its hook, the bottle stands by the tap.
//
// Same hand as everything else: one ink line, crayon fills from the Happy
// News palette, a smile where a thing can have one. Drawn in code, so it
// prints sharp at any size and is the same on every device. A job with no
// scene here falls back to its small icon, so nothing is ever missing.

const INK = HAPPY.ink
const WHITE = 'var(--white)'

const line = { fill: 'none', stroke: INK, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
/** A sparkle: the squeak of clean, the shine of done. */
const Sparkle = ({ x, y, s = 1, fill = CRAYON.butter }: { x: number; y: number; s?: number; fill?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-8l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill={fill} strokeWidth={2.2 / s} />
)
/** Two eyes, a smile and two pink cheeks, centred on x, y. */
const Face = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x - 9} cy={y + 6} r="3.4" fill={HAPPY.pink} stroke="none" />
    <circle cx={x + 9} cy={y + 6} r="3.4" fill={HAPPY.pink} stroke="none" />
    <circle cx={x - 6} cy={y} r="2" fill={INK} stroke="none" />
    <circle cx={x + 6} cy={y} r="2" fill={INK} stroke="none" />
    <path d={`M${x - 5} ${y + 6}q5 5 10 0`} strokeWidth="2.4" />
  </g>
)

const SCENES: Partial<Record<HappyIconName, React.ReactNode>> = {
  // A smiling tooth, its brush with a blob of paste, and bubbles.
  teeth: (
    <>
      <path d="M12 30q12-12 24-2 12-10 24 2 4 14-4 28-4 9-6 22-4 7-8 0l-6-20-6 20q-4 7-8 0-2-13-6-22-8-14-4-28z" fill={WHITE} />
      <Face x={36} y={42} />
      <g transform="translate(-7 3) rotate(16 80 60)">
        <rect x="75" y="40" width="10" height="48" rx="5" fill={CRAYON.sky} />
        <rect x="72" y="22" width="16" height="20" rx="4" fill={WHITE} />
        <path d="M76 26v12M80 26v12M84 26v12" strokeWidth="2" />
        <path d="M71 22q2-8 9-6 7-3 9 6z" fill={CRAYON.teal} />
      </g>
      <Sparkle x={62} y={14} />
      <circle cx="10" cy="16" r="4.5" fill={WHITE} strokeWidth="2.2" />
      <circle cx="20" cy="7" r="2.6" fill={WHITE} strokeWidth="2.2" />
    </>
  ),
  // Home from school: the bag down, the coat on its hook, the shoes side by side.
  shoes: (
    <>
      <path d="M22 26v-6q8-9 16 0v6" />
      <rect x="8" y="26" width="44" height="46" rx="11" fill={CRAYON.sky} />
      <path d="M8 44h44" />
      <rect x="18" y="50" width="24" height="14" rx="5" fill={CRAYON.butter} />
      <path d="M74 4v8M60 12h28" />
      <path d="M62 14l-8 10 6 6v32h28V30l6-6-8-10q-12 6-24 0z" fill={CRAYON.green} />
      <path d="M74 20v42" strokeWidth="2.2" />
      <circle cx="79" cy="32" r="1.8" fill={INK} stroke="none" />
      <circle cx="79" cy="44" r="1.8" fill={INK} stroke="none" />
      <g>
        <path d="M24 92h30q5 0 5-5 0-6-10-8l-8-6q-4-2-6 2l-2 4h-9q-3 0-3 4v5q0 4 3 4z" fill={CRAYON.coral} />
        <path d="M21 86h38" strokeWidth="2.2" stroke={WHITE} />
        <path d="M21 86h38" strokeWidth="1" />
        <path d="M41 75l4 4" strokeWidth="2.2" />
      </g>
      <g transform="translate(34 0)">
        <path d="M24 92h30q5 0 5-5 0-6-10-8l-8-6q-4-2-6 2l-2 4h-9q-3 0-3 4v5q0 4 3 4z" fill={CRAYON.coral} />
        <path d="M21 86h38" strokeWidth="2.2" stroke={WHITE} />
        <path d="M21 86h38" strokeWidth="1" />
        <path d="M41 75l4 4" strokeWidth="2.2" />
      </g>
    </>
  ),
  // The bottle standing by the tap, a drop still falling.
  bottle: (
    <>
      <path d="M4 22h20q12 0 12 12v6" strokeWidth="7" stroke={CRAYON.sky} />
      <path d="M4 17h20q17 0 17 17v6h-10v-6q0-7-7-7H4" />
      <path d="M14 17v-8M8 9h12" />
      <path d="M36 50q5 7 5 11a5 5 0 0 1-10 0q0-4 5-11z" fill={CRAYON.sky} />
      <path d="M4 88h88" />
      <path d="M4 78h34v10" />
      <rect x="60" y="14" width="18" height="10" rx="3.5" fill={CRAYON.coral} />
      <path d="M62 24h14v8H62z" fill={WHITE} />
      <rect x="54" y="32" width="30" height="56" rx="9" fill={CRAYON.teal} />
      <path d="M54 50h30M54 70h30" />
      <path d="M61 38v6" stroke={WHITE} strokeWidth="3.4" />
      <Face x={69} y={58} />
    </>
  ),
  // A page with joined up loops on its lines, and the pencil that made them.
  homework: (
    <>
      <g transform="rotate(-6 40 48)">
        <rect x="10" y="10" width="58" height="76" rx="7" fill={WHITE} />
        <path d="M18 36h42M18 54h42M18 72h42" stroke={CRAYON.sky} strokeWidth="2" />
        <path d="M19 33q4-12 8 0t8 0 8 0 8 0 8 0" strokeWidth="2.6" />
        <path d="M19 51q4-12 8 0t8 0 8 0 8 0" strokeWidth="2.6" />
        <path d="M19 69q4-12 8 0t8 0" strokeWidth="2.6" />
      </g>
      <g transform="rotate(34 74 54)">
        <rect x="68" y="20" width="13" height="10" rx="3" fill={CRAYON.coral} />
        <rect x="68" y="30" width="13" height="42" fill={CRAYON.butter} />
        <path d="M68 72l6.5 14 6.5-14z" fill={WHITE} />
        <path d="M72.5 82l2 4.5 2-4.5z" fill={INK} strokeWidth="1" />
      </g>
      <Sparkle x={84} y={14} s={0.8} />
    </>
  ),
  // An open book with a ribbon, and the story floating up out of it.
  read: (
    <>
      <path d="M6 42q22-9 42 4v42q-20-11-42-4z" fill={WHITE} />
      <path d="M90 42q-22-9-42 4v42q20-11 42-4z" fill={CRAYON.paper} />
      <path d="M14 54q12-4 26 2M14 64q12-4 26 2M14 74q12-4 26 2" strokeWidth="2.2" />
      <path d="M82 54q-12-4-26 2M82 74q-12-4-26 2" strokeWidth="2.2" />
      <path d="M66 39v24l6-6 6 6V38" fill={CRAYON.coral} />
      <path d="M48 40q-8-9-2-18" strokeWidth="2.2" strokeDasharray="1 6" />
      <path d="M28 6l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill={CRAYON.butter} strokeWidth="2.4" />
      <path d="M64 24q-9-6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3q0 6-9 12z" fill={CRAYON.pink} strokeWidth="2.4" />
      <Sparkle x={84} y={20} s={0.7} fill={CRAYON.sky} />
    </>
  ),
  // The wash basket, full, and one more sock on its way in.
  laundry: (
    <>
      <path d="M22 46q2-18 16-12 6-12 18-3 12-5 16 15z" fill={CRAYON.pink} />
      <path d="M40 34q4 6 2 12" strokeWidth="2.2" />
      <path d="M16 52h64l-6 34q-1 5-6 5H28q-5 0-6-5z" fill={CRAYON.teal} />
      <rect x="10" y="44" width="76" height="11" rx="5.5" fill={WHITE} />
      <path d="M32 56l2 34M48 56v35M64 56l-2 34" strokeWidth="2.4" />
      <Face x={48} y={70} />
      <path d="M72 4v12q0 4-4 5l-5 2q-5 2-3 7 2 4 7 3l12-4q4-2 4-6V4z" fill={CRAYON.butter} />
      <path d="M72 9h11" strokeWidth="2.2" />
      <path d="M56 8q-4 6-2 12M48 14q-2 4-1 8" strokeWidth="2.2" stroke={CRAYON.coral} />
    </>
  ),
  // Tomorrow's uniform on its hanger, tie and all.
  clothes: (
    <>
      <path d="M48 20q-6-3-6-8a6 6 0 0 1 12 0" />
      <path d="M48 20L22 34M48 20l26 14" />
      <path d="M32 28L12 42l9 15 9-6v38h36V51l9 6 9-15-20-14q-16 12-32 0z" fill={WHITE} />
      <path d="M38 31l10 9 10-9" />
      <path d="M48 40l-5 8 5 30 5-30z" fill={CRAYON.coral} />
      <path d="M30 60h8v8h-8z" fill={CRAYON.sky} strokeWidth="2.2" />
      <Sparkle x={82} y={18} s={0.8} />
      <Sparkle x={12} y={24} s={0.6} fill={CRAYON.sky} />
    </>
  ),
  // Play with no screens: blocks stacked up and a ball rolling off.
  teddy: (
    <>
      <rect x="10" y="56" width="30" height="30" rx="5" fill={CRAYON.coral} />
      <rect x="40" y="56" width="30" height="30" rx="5" fill={CRAYON.sky} />
      <rect x="24" y="26" width="30" height="30" rx="5" fill={CRAYON.butter} />
      <circle cx="25" cy="71" r="6" fill={WHITE} strokeWidth="2.4" />
      <path d="M55 64l7 13H48z" fill={WHITE} strokeWidth="2.4" />
      <path d="M39 33l2.4 5 5.4.8-4 3.8 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.8 5.4-.8z" fill={WHITE} strokeWidth="2.2" />
      <circle cx="80" cy="76" r="11" fill={CRAYON.green} />
      <path d="M71 70q9 4 18-1M74 85q5-9 3-20" strokeWidth="2.2" />
      <path d="M62 14q6-8 12-2M70 26q7-5 12 1" strokeWidth="2.4" stroke={CRAYON.coral} />
      <Sparkle x={14} y={18} s={0.8} />
    </>
  ),
  // An hour outside: a happy tree, the sun up, a flower in the grass.
  tree: (
    <>
      <circle cx="16" cy="18" r="8" fill={CRAYON.butter} />
      <path d="M16 3v4M3 18h3M6 8l3 3M27 8l-3 3M6 28l3-3" strokeWidth="2.4" />
      <path d="M52 64h10v24H52z" fill={HAPPY.butterDark} />
      <path d="M57 16q14-4 18 9 13 3 10 16 4 14-10 18-9 8-18 1-10 7-19-2-13-3-10-17-4-13 10-17 5-11 19-8z" fill={CRAYON.green} />
      <Face x={57} y={38} />
      <path d="M4 90h88" stroke={HAPPY.green} strokeWidth="4" />
      <path d="M22 90v-12" stroke={HAPPY.green} />
      <circle cx="22" cy="74" r="5" fill={CRAYON.coral} />
      <circle cx="22" cy="74" r="1.6" fill={CRAYON.butter} stroke="none" />
      <path d="M80 12q4-5 8 0 4-5 8 0" strokeWidth="2.2" />
    </>
  ),
}

/** Does this job have a scene of its own? (For the dev page and the tests.) */
export const JOB_PICTURE_NAMES = Object.keys(SCENES) as HappyIconName[]

export default function JobPicture({ name }: { name: HappyIconName }) {
  const scene = SCENES[name]
  if (!scene) return <HappyIcon name={name} size={96} />
  return (
    <svg viewBox="0 0 96 96" width={96} height={96} aria-hidden {...line}>
      {scene}
    </svg>
  )
}
