import { Link, NavLink, Outlet } from 'react-router-dom'
import { Bell, Clock, Home, Lightbulb, Settings, Star } from 'lucide-react'
import PhoneFrame from './Wireframe'

const tabs = [
  { to: '/app/home', icon: Home, label: 'Home' },
  { to: '/app/rate', icon: Star, label: 'Rate' },
  { to: '/app/history', icon: Clock, label: 'History' },
  { to: '/app/alerts', icon: Bell, label: 'Alerts' },
  { to: '/app/insights', icon: Lightbulb, label: 'Insights' },
  { to: '/app/settings', icon: Settings, label: 'Settings' },
]

export default function MobileShell() {
  return (
    <PhoneFrame label="iOS / Android App">
      <div className="mobile-app">
        <div className="mobile-content">
          <Outlet />
        </div>
        <nav className="tab-bar">
          {tabs.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </PhoneFrame>
  )
}
