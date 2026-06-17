import { WireButton, WireCard } from '../components/Wireframe'
import { plans } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function SubscriptionPage() {
  const { plan, setPlan, tokens } = useApp()

  return (
    <div className="screen">
      <h1 className="wire-h2">Subscription</h1>
      <p className="wire-small muted">1 comparison = 1 token. Tokens reset each billing cycle.</p>
      <WireCard title="Token balance">
        <div className="token-display"><strong>{tokens}</strong><span>tokens remaining this month</span></div>
        <p className="wire-small muted">Resets Jul 15, 2026 · Does not carry over</p>
      </WireCard>
      {plans.map((p) => (
        <WireCard key={p.id} className={plan === p.id ? 'selected-plan' : ''}>
          <div className="plan-head"><strong>{p.name}</strong><span>${p.price}/mo · {p.tokens} tokens</span></div>
          <ul className="wire-list">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <WireButton primary={plan !== p.id} full onClick={() => setPlan(p.id)} disabled={plan === p.id}>{plan === p.id ? 'Current plan' : 'Subscribe'}</WireButton>
        </WireCard>
      ))}
      <WireCard title="Payment methods">
        <div className="pay-option">Credit card</div>
        <div className="pay-option">Apple Pay</div>
        <div className="pay-option">Google Pay</div>
        <p className="wire-small muted">External billing available outside App Store / Play Store</p>
      </WireCard>
    </div>
  )
}
