// When the money moves, said right above the plan buttons (2 January 2027).
// Both lines come from freeDaysOwed, the number checkout sends Stripe.

export default function ChargeNote({ days, date, limited }: {
  /** Whole free days still owed. 0 means the card is charged today. */
  days: number
  /** The first payment date, from firstChargeDate. */
  date: string
  /** True while the free days carry limits, so nobody expects them to lift early. */
  limited: boolean
}) {
  return (
    <div data-charge-note style={{
      background: 'var(--stage-1)', border: 'var(--edge)', boxShadow: 'var(--lift)',
      borderRadius: 'var(--radius-btn)', padding: '16px 18px',
    }}>
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.25, margin: '0 0 6px' }}>
        {days > 0 ? `Nothing to pay until ${date}` : 'Your first payment is taken today'}
      </p>
      <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.5, margin: 0 }}>
        {days > 0
          ? `You keep your free ${days === 1 ? 'day' : 'days'} on any plan. Cancel before then and you pay nothing.${limited ? ' Until then DiGi keeps its daily limit and the starter scripts are open. The rest opens with your first payment.' : ''}`
          : 'Your free days are over, so everything opens as soon as you join.'}
      </p>
    </div>
  )
}
