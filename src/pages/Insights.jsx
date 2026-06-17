import { WireButton, WireCard } from '../components/Wireframe'
import { aiInsight } from '../data/mockData'

export default function InsightsPage() {
  return (
    <div className="screen">
      <h1 className="wire-h2">Insights</h1>
      <WireCard title="Analytics score">
        <div className="insight-score"><strong>72%</strong><span>Overall alignment</span></div>
        <div className="wire-progress"><div className="wire-progress-fill" style={{ width: '72%' }} /></div>
        <div className="stat-list compact">
          <div><span>Landscape</span><strong>89%</strong></div>
          <div><span>Urban</span><strong>41%</strong></div>
          <div><span>Nature</span><strong>78%</strong></div>
        </div>
      </WireCard>
      <WireCard title="AI-generated insights">
        <p className="insight-text">{aiInsight}</p>
        <div className="share-row">
          <WireButton onClick={() => alert('Demo share')}>Share via text</WireButton>
          <WireButton onClick={() => alert('Demo share')}>Share social</WireButton>
        </div>
      </WireCard>
    </div>
  )
}
