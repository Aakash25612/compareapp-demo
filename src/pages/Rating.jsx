import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { WireButton, WireCard } from '../components/Wireframe'
import { sampleImages } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function Rating() {
  const { submitRating, showCongrats, setShowCongrats, newTierName } = useApp()
  const navigate = useNavigate()
  const [score, setScore] = useState(5.0)
  const img = sampleImages[0]

  if (showCongrats) {
    return (
      <div className="screen centered congrats">
        <div className="congrats-icon">★</div>
        <h1 className="wire-h1">Congratulations!</h1>
        <p className="wire-p">You've reached <strong>{newTierName}</strong> tier. Your confidence level has increased.</p>
        <WireButton primary full onClick={() => { setShowCongrats(false); navigate('/app/home') }}>Continue</WireButton>
      </div>
    )
  }

  return (
    <div className="screen">
      <h1 className="wire-h2">Rate this image</h1>
      <p className="wire-small muted">Slide between 0.0 and 10.0</p>
      <div className="rating-image"><img src={img.url} alt="Rate" /></div>
      <WireCard title="Metadata">
        <div className="meta-grid">
          <div><span>Category</span><strong>{img.meta.category}</strong></div>
          <div><span>Source</span><strong>{img.meta.source}</strong></div>
          <div><span>Resolution</span><strong>{img.meta.resolution}</strong></div>
        </div>
      </WireCard>
      <div className="slider-block">
        <div className="score-display">{score.toFixed(1)}</div>
        <input type="range" min="0" max="100" value={score * 10} onChange={(e) => setScore(Number(e.target.value) / 10)} className="wire-slider" />
        <div className="slider-labels"><span>0.0</span><span>10.0</span></div>
      </div>
      <WireButton primary full onClick={() => submitRating(score)}>Submit rating</WireButton>
    </div>
  )
}
