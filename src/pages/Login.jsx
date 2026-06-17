import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PhoneFrame, { WireButton, WireInput } from '../components/Wireframe'
import { useApp } from '../context/AppContext'

export default function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('user@compare.app')
  const [password, setPassword] = useState('demo123')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = login(email, password)
    if (result.ok) {
      if (result.admin) navigate('/admin')
      else navigate('/app/welcome')
    } else setError(result.error)
  }

  return (
    <PhoneFrame label="Login">
      <div className="screen">
        <div className="wire-logo sm">Compare</div>
        <h1 className="wire-h2">Log in</h1>
        <form onSubmit={handleSubmit} className="form-stack">
          {error && <p className="wire-error">{error}</p>}
          <WireInput label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <WireInput label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <WireButton primary full type="submit">Log in</WireButton>
        </form>
        <p className="wire-link">Don't have an account? <Link to="/signup">Sign up</Link></p>
        <p className="wire-hint">Demo: user@compare.app / demo123</p>
        <p className="wire-hint"><Link to="/admin/login">Admin panel →</Link></p>
      </div>
    </PhoneFrame>
  )
}

export function Signup() {
  const { signup } = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    signup({ name, email })
    navigate('/app/welcome')
  }

  return (
    <PhoneFrame label="Sign up">
      <div className="screen">
        <div className="wire-logo sm">Compare</div>
        <h1 className="wire-h2">Create account</h1>
        <form onSubmit={handleSubmit} className="form-stack">
          <WireInput label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <WireInput label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <WireInput label="Password" type="password" placeholder="••••••••" required />
          <WireButton primary full type="submit">Sign up</WireButton>
        </form>
        <p className="wire-link">Have an account? <Link to="/login">Log in</Link></p>
      </div>
    </PhoneFrame>
  )
}
