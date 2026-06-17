import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { WireButton, WireCard, WireInput } from '../components/Wireframe'
import { adminStats } from '../data/mockData'
import { useApp } from '../context/AppContext'

export function AdminLogin() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@compare.app')
  const [password, setPassword] = useState('admin123')
  const [code, setCode] = useState('')
  const [step, setStep] = useState(1)

  const handleLogin = (e) => {
    e.preventDefault()
    const result = login(email, password)
    if (result.ok && result.admin) setStep(2)
  }

  const handle2FA = (e) => {
    e.preventDefault()
    if (code.length >= 4) navigate('/admin')
  }

  return (
    <div className="admin-auth">
      <h1>Control Panel</h1>
      {step === 1 ? (
        <form onSubmit={handleLogin}>
          <WireInput label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <WireInput label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <WireButton primary full type="submit">Continue</WireButton>
        </form>
      ) : (
        <form onSubmit={handle2FA}>
          <p className="wire-p">Enter 2FA code (demo: any 4+ digits)</p>
          <WireInput label="2FA Code" value={code} onChange={(e) => setCode(e.target.value)} />
          <WireButton primary full type="submit">Verify</WireButton>
        </form>
      )}
      <Link to="/" className="wire-link">← Back to app</Link>
    </div>
  )
}

export default function AdminPanel() {
  const users = [
    { id: 'USR-2847', email: 'user@compare.app', plan: 'Pro', tokens: 7, ratings: 23 },
    { id: 'USR-1092', email: 'sam@mail.com', plan: 'Basic', tokens: 2, ratings: 67 },
    { id: 'USR-3301', email: 'jordan@co.com', plan: 'Premium', tokens: 18, ratings: 142 },
  ]

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>Control Panel</h1>
        <span className="wire-badge">2FA secured</span>
        <Link to="/">Exit</Link>
      </header>

      <div className="admin-stats">
        {Object.entries(adminStats).map(([k, v]) => (
          <WireCard key={k}>
            <strong>{v}</strong>
            <span className="wire-small muted">{k.replace(/([A-Z])/g, ' $1')}</span>
          </WireCard>
        ))}
      </div>

      <WireCard title="Subscribers by tier">
        <div className="tier-bars">
          {['Basic', 'Pro', 'Premium'].map((t, i) => (
            <div key={t} className="tier-bar-row">
              <span>{t}</span>
              <div className="wire-progress"><div className="wire-progress-fill" style={{ width: `${[40, 45, 15][i]}%` }} /></div>
              <strong>{[498, 562, 187][i]}</strong>
            </div>
          ))}
        </div>
      </WireCard>

      <WireCard title="Users">
        <table className="wire-table">
          <thead><tr><th>ID</th><th>Email</th><th>Plan</th><th>Tokens</th><th>Ratings</th><th></th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td><td>{u.email}</td><td>{u.plan}</td><td>{u.tokens}</td><td>{u.ratings}</td>
                <td><button type="button" className="text-btn">+ Tokens</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </WireCard>
    </div>
  )
}
