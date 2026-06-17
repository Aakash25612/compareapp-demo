import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import MobileShell from './components/MobileShell'
import Index from './pages/Index'
import Onboarding from './pages/Onboarding'
import Login, { Signup } from './pages/Login'
import Welcome from './pages/Welcome'
import Rating from './pages/Rating'
import Home from './pages/Home'
import HistoryPage from './pages/History'
import AlertsPage from './pages/Alerts'
import InsightsPage from './pages/Insights'
import SettingsPage from './pages/Settings'
import SubscriptionPage from './pages/Subscription'
import AdminPanel, { AdminLogin } from './pages/Admin'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route index element={<Index />} />
          <Route path="onboarding" element={<Onboarding />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="admin" element={<AdminPanel />} />
          <Route path="app" element={<MobileShell />}>
            <Route path="welcome" element={<Welcome />} />
            <Route path="rate" element={<Rating />} />
            <Route path="home" element={<Home />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="alerts" element={<AlertsPage />} />
            <Route path="insights" element={<InsightsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="subscription" element={<SubscriptionPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
