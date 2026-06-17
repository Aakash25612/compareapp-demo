import { Link } from 'react-router-dom'
import { WireButton, WireCard } from '../components/Wireframe'
import { useApp } from '../context/AppContext'

export default function Welcome() {
  const { ratingsCount, minRatingsForCompare, getTier, completeOnboarding } = useApp()
  const tier = getTier(ratingsCount)
  const remaining = Math.max(0, minRatingsForCompare - ratingsCount)

  if (remaining === 0) {
    return (
      <div className="screen centered">
        <h1 className="wire-h2">You're ready!</h1>
        <p className="wire-p">You've rated enough images to start comparing with other users.</p>
        <Link to="/app/home" onClick={completeOnboarding}><WireButton primary full>Go to Home</WireButton></Link>
      </div>
    )
  }

  return (
    <div className="screen">
        <h1 className="wire-h2">Welcome</h1>
        <p className="wire-p">Rate {minRatingsForCompare} images to unlock user comparisons and build confidence tiers.</p>

        <WireCard title="Your progress">
          <div className="progress-row">
            <strong>{ratingsCount}</strong>
            <span className="muted">/ {minRatingsForCompare} ratings</span>
          </div>
          <div className="wire-progress">
            <div className="wire-progress-fill" style={{ width: `${(ratingsCount / minRatingsForCompare) * 100}%` }} />
          </div>
          <p className="wire-small muted">Current tier: {tier.name} · Confidence building...</p>
        </WireCard>

        <WireCard title="How it works">
          <ol className="wire-list">
            <li>Rate images on a 0–10 sliding scale</li>
            <li>Reach rating tiers for higher confidence</li>
            <li>Compare profiles with other user IDs</li>
            <li>Each comparison uses 1 token</li>
          </ol>
        </WireCard>

        <Link to="/app/rate"><WireButton primary full>Start rating</WireButton></Link>
      </div>
  )
}
