import { WireCard } from '../components/Wireframe'
import { history } from '../data/mockData'

export default function HistoryPage() {
  return (
    <div className="screen">
      <h1 className="wire-h2">History</h1>
      <p className="wire-small muted">Past comparisons</p>
      {history.map((h) => (
        <WireCard key={h.id}>
          <div className="history-row">
            <div><strong>{h.userId}</strong><span className="wire-small muted">{h.date}</span></div>
            <div className="history-scores"><span className="score-pill">{h.score}</span><span className="wire-small">{h.confidence}% conf.</span></div>
          </div>
          <div className="history-detail"><span>You: {h.yourRating}</span><span>Them: {h.theirRating}</span></div>
        </WireCard>
      ))}
    </div>
  )
}
