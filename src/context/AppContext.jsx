import { createContext, useContext, useMemo, useState } from 'react'
import { demoUser, tiers } from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [onboarded, setOnboarded] = useState(false)
  const [ratingsCount, setRatingsCount] = useState(23)
  const [tier, setTier] = useState(2)
  const [tokens, setTokens] = useState(7)
  const [plan, setPlan] = useState('pro')
  const [showCongrats, setShowCongrats] = useState(false)
  const [newTierName, setNewTierName] = useState('')
  const [pushEnabled, setPushEnabled] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  const getTier = (count) => tiers.find((t) => count >= t.min && (t.max === null || count <= t.max)) || tiers[0]

  const login = (email, password) => {
    if (email === demoUser.email && password === demoUser.password) {
      setCurrentUser(demoUser)
      return { ok: true }
    }
    if (email === 'admin@compare.app' && password === 'admin123') {
      setIsAdmin(true)
      return { ok: true, admin: true }
    }
    return { ok: false, error: 'Invalid credentials' }
  }

  const signup = ({ email, name }) => {
    setCurrentUser({ ...demoUser, email, name, ratingsCount: 0 })
    setRatingsCount(0)
    setTier(1)
    setOnboarded(false)
    return { ok: true }
  }

  const logout = () => {
    setCurrentUser(null)
    setIsAdmin(false)
    setOnboarded(false)
  }

  const completeOnboarding = () => setOnboarded(true)

  const submitRating = (score) => {
    const next = ratingsCount + 1
    const prevTier = getTier(ratingsCount)
    const nextTierObj = getTier(next)
    setRatingsCount(next)
    if (nextTierObj.level > prevTier.level) {
      setTier(nextTierObj.level)
      setNewTierName(nextTierObj.name)
      setShowCongrats(true)
    }
    return next
  }

  const useToken = () => {
    if (tokens > 0) setTokens((t) => t - 1)
  }

  const value = useMemo(
    () => ({
      currentUser,
      onboarded,
      ratingsCount,
      tier,
      tokens,
      plan,
      showCongrats,
      newTierName,
      pushEnabled,
      isAdmin,
      login,
      signup,
      logout,
      completeOnboarding,
      submitRating,
      useToken,
      setShowCongrats,
      setPushEnabled,
      setPlan,
      getTier,
      minRatingsForCompare: 25,
    }),
    [currentUser, onboarded, ratingsCount, tier, tokens, plan, showCongrats, newTierName, pushEnabled, isAdmin],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must use AppProvider')
  return ctx
}
