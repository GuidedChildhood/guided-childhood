import Link from 'next/link'
import PrintButton from '@/components/agreement/PrintButton'
import SafetyPlanView from './SafetyPlanView'
import type { PlanInput } from '@/lib/safety-plan/plan'

// The plan for the fridge: the same view in its print outfit, one A4 sheet,
// black and white safe, no buttons on the paper.
export default function PlanPrintSheet({ plan, back }: { plan: PlanInput; back: string }) {
  return (
    <div className="sp-page">
      <style>{`
        .sp-page { max-width: 720px; margin: 0 auto; padding: 20px; }
        .sp-sheet { background: var(--white); border: var(--edge); border-radius: var(--radius-btn); padding: 24px 26px; }
        @media print {
          @page { size: A4 portrait; margin: 12mm; }
          header, .bottom-tab-bar, .no-print { display: none !important; }
          main { padding: 0 !important; }
          html, body { background: var(--white) !important; }
          .sp-page { max-width: none; padding: 0; }
          .sp-sheet { border: none; padding: 0; }
        }
      `}</style>
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 12 }}>
        <Link href={back} style={{ fontWeight: 800, color: 'var(--ink)', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>‹ Back to the plan</Link>
        <PrintButton />
      </div>
      <div className="sp-sheet"><SafetyPlanView plan={plan} print /></div>
    </div>
  )
}
