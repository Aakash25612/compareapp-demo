import { Link } from 'react-router-dom'
import PhoneFrame, { WireButton } from '../components/Wireframe'

const screens = [
  { path: '/onboarding', label: 'Onboarding' },
  { path: '/login', label: 'Login' },
  { path: '/signup', label: 'Sign up' },
  { path: '/app/welcome', label: 'Welcome' },
  { path: '/app/rate', label: 'Rating' },
  { path: '/app/home', label: 'Home' },
  { path: '/app/history', label: 'History' },
  { path: '/app/alerts', label: 'Alerts' },
  { path: '/app/insights', label: 'Insights' },
  { path: '/app/settings', label: 'Settings' },
  { path: '/app/subscription', label: 'Subscription' },
  { path: '/admin/login', label: 'Admin (2FA)' },
]

export default function Index() {
  return (
    <div className="index-page">
      <header className="index-header">
        <h1>Compare App</h1>
        <p>Wireframe prototype — iOS & Android image rating & comparison platform</p>
      </header>

      <section className="index-grid">
        {screens.map((s) => (
          <Link key={s.path} to={s.path} className="index-card">
            <PhoneFrame>
              <div className="index-thumb">
                <span>{s.label}</span>
              </div>
            </PhoneFrame>
            <strong>{s.label}</strong>
          </Link>
        ))}
      </section>

      <footer className="index-footer">
        <p>Demo login: user@compare.app / demo123 · Admin: admin@compare.app / admin123</p>
        <Link to="/onboarding"><WireButton primary>Start onboarding flow</WireButton></Link>
      </footer>
    </div>
  )
}
