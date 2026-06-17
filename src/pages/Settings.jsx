import { Link, useNavigate } from 'react-router-dom'
import { WireButton, WireCard } from '../components/Wireframe'
import { useApp } from '../context/AppContext'

export default function SettingsPage() {
  const { currentUser, pushEnabled, setPushEnabled, logout, plan } = useApp()
  const navigate = useNavigate()

  return (
    <div className="screen">
      <h1 className="wire-h2">Settings</h1>
      <WireCard title="Account">
        <div className="settings-row"><span>Email</span><strong>{currentUser?.email || 'user@compare.app'}</strong></div>
        <div className="settings-row"><button type="button" className="text-btn">Update password</button></div>
        <div className="settings-row toggle-row">
          <span>Push notifications</span>
          <label className="wire-toggle">
            <input type="checkbox" checked={pushEnabled} onChange={(e) => setPushEnabled(e.target.checked)} />
            <span className="toggle-track" />
          </label>
        </div>
      </WireCard>
      <WireCard title="Subscription">
        <div className="settings-row"><span>Current plan</span><strong className="cap">{plan}</strong></div>
        <Link to="/app/subscription"><WireButton full>Manage subscription</WireButton></Link>
      </WireCard>
      <WireCard title="Legal">
        <div className="settings-row"><button type="button" className="text-btn">Privacy Policy</button></div>
        <div className="settings-row"><button type="button" className="text-btn">Terms of Service</button></div>
        <div className="settings-row"><button type="button" className="text-btn">Contact</button></div>
        <div className="settings-row"><span>App version</span><strong>1.0.0 (demo)</strong></div>
      </WireCard>
      <WireButton full onClick={() => { logout(); navigate('/') }}>Sign out</WireButton>
      <button type="button" className="delete-btn">Delete account</button>
    </div>
  )
}
