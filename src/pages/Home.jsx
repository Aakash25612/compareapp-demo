import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WireButton, WireCard, WireInput } from '../components/Wireframe'
import { useApp } from '../context/AppContext'

export default function Home() {
  const { currentUser, ratingsCount, tokens, getTier, useToken, minRatingsForCompare } = useApp()
  const [compareId, setCompareId] = useState('')
  const [compareResult, setCompareResult] = useState(null)
  const tierInfo = getTier(ratingsCount)

  const handleCompare = () => {
    if (!compareId.trim() || tokens < 1 || ratingsCount < minRatingsForCompare) return
    useToken()
    setCompareResult({ userId: compareId, score: 7.2, confidence: 64 })
  }

  return (
    <div className="screen">
      <h1 className="wire-h2">Home</h1>
      <WireCard title="Your profile">
        <div className="stat-list">
          <div><span>User ID</span><strong>{currentUser?.userId || 'USR-2847'}</strong></div>
          <div><span>Ratings</span><strong>{ratingsCount}</strong></div>
          <div><span>Tier</span><strong>{tierInfo.name}</strong></div>
          <div><span>Tokens left</span><strong>{tokens} / 10</strong></div>
        </div>
      </WireCard>
      <WireCard title="Compare with user">
        <p className="wire-small muted">Enter another user ID. Costs 1 token.</p>
        <WireInput label="User ID" placeholder="USR-XXXX" value={compareId} onChange={(e) => setCompareId(e.target.value)} />
        <WireButton primary full onClick={handleCompare} disabled={tokens < 1 || ratingsCount < minRatingsForCompare}>Compare (1 token)</WireButton>
        {ratingsCount < minRatingsForCompare && <p className="wire-small wire-error">Rate {minRatingsForCompare - ratingsCount} more images to unlock</p>}
      </WireCard>
      {compareResult && (
        <WireCard title="Comparison result">
          <div className="stat-list">
            <div><span>User</span><strong>{compareResult.userId}</strong></div>
            <div><span>Match score</span><strong>{compareResult.score}/10</strong></div>
            <div><span>Confidence</span><strong>{compareResult.confidence}%</strong></div>
          </div>
        </WireCard>
      )}
      <div className="link-row">
        <Link to="/app/history" className="wire-link">View history →</Link>
        <Link to="/app/subscription" className="wire-link">Get more tokens →</Link>
      </div>
    </div>
  )
}
