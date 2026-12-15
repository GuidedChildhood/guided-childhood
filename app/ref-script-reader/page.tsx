'use client'
import ScriptReader from '@/components/scripts/ScriptReader'
import { SayLines } from '@/components/scripts/ScriptLines'

// Fixture page for the script reader and the moment card's script lines: the
// real components with script 9671's words, no database. Not linked from
// anywhere, and the middleware 404s every ref- page in production.

const S = {
  say_this: "(Not at the screen. At the weekend, or on the walk home.) The hard bit is always the stopping, so let's decide the stopping before we start. When you put it on after school, what ends it? The end of the episode, the kitchen timer, or tea on the table? You pick, and then that is the deal and I will not add a warning.",
  not_this: 'Two minutes! One minute! Right, that is it, off, now. Or: fine, one more, but that is the last one.',
  why_it_works: 'A diary study of how screen time ends in families (28 families with children aged 1 to 5, and 380 endings) found two things. Children were less upset when the screen itself ended things, the episode or the game finishing, than when a parent decided on the spot.\n\nWhat did help was the ending being routine rather than a surprise, and the child knowing it before the screen went on.',
  tonight: 'Tonight, name the ending for tomorrow together: episode, timer or tea. Write it on the fridge in their words. Tomorrow, when it ends, say only "That was the deal. Well done." Nothing else.',
}

export default function RefScriptReader() {
  return (
    <main style={{ maxWidth: 680, margin: '0 auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <ScriptReader sayThis={S.say_this} notThis={S.not_this} whyItWorks={S.why_it_works} tonight={S.tonight} stageId="builder" />
      <div data-moment style={{ background: 'var(--white)', borderRadius: 24, padding: 20 }}>
        <SayLines
          text="I can see stopping is hard tonight. The deal was the end of the episode. Shall we pick tomorrow's one together?"
          label={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}
          line={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-lg)', fontWeight: 700, lineHeight: 1.35, background: 'var(--cream)', border: 'var(--edge)', color: 'var(--ink)', borderRadius: 18, borderBottomLeftRadius: 6, padding: '12px 16px', alignSelf: 'flex-start' }}
        />
      </div>
    </main>
  )
}
