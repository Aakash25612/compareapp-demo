import { Outlet } from 'react-router-dom'

export default function PhoneFrame({ children, label }) {
  return (
    <div className="frame-wrap">
      {label && <span className="frame-label">{label}</span>}
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-screen">{children}</div>
        <div className="phone-bar" />
      </div>
    </div>
  )
}

export function WireButton({ children, primary, full, onClick, disabled, type = 'button' }) {
  return (
    <button type={type} className={`wire-btn ${primary ? 'primary' : ''} ${full ? 'full' : ''}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

export function WireInput({ label, type = 'text', ...props }) {
  return (
    <label className="wire-field">
      <span>{label}</span>
      <input type={type} className="wire-input" {...props} />
    </label>
  )
}

export function WireCard({ title, children, className = '' }) {
  return (
    <div className={`wire-card ${className}`}>
      {title && <div className="wire-card-title">{title}</div>}
      {children}
    </div>
  )
}

export function Placeholder({ h = 120, label }) {
  return (
    <div className="placeholder" style={{ height: h }}>
      {label && <span>{label}</span>}
    </div>
  )
}

export function ScreenLayout({ children }) {
  return <div className="screen">{children}</div>
}

export function AppShell({ children }) {
  return (
    <div className="app-shell">
      <Outlet />
    </div>
  )
}
