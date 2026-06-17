import { Link } from 'react-router-dom'
import PhoneFrame, { WireButton } from '../components/Wireframe'

export default function Onboarding() {
  return (
    <PhoneFrame label="Onboarding">
      <div className="screen centered">
        <div className="wire-logo">Compare</div>
        <PlaceholderBox h={160} text="App illustration" />
        <h1 className="wire-h1">Rate. Compare. Discover.</h1>
        <p className="wire-p">Rate images on a 0–10 scale, build confidence tiers, and compare your taste profile with other users.</p>
        <div className="wire-dots">
          <span className="active" />
          <span />
          <span />
        </div>
        <div className="btn-stack">
          <Link to="/login"><WireButton primary full>Log in</WireButton></Link>
          <Link to="/signup"><WireButton full>Sign up</WireButton></Link>
        </div>
      </div>
    </PhoneFrame>
  )
}

function PlaceholderBox({ h, text }) {
  return <div className="placeholder" style={{ height: h }}><span>{text}</span></div>
}
