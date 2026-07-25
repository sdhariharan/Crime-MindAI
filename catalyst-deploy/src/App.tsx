import { Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import Investigation from '@/pages/Investigation'
import Dashboard from '@/pages/Dashboard'
import Analytics from '@/pages/Analytics'
import Hotspots from '@/pages/Hotspots'
import NetworkPage from '@/pages/Network'
import Reports from '@/pages/Reports'
import Saved from '@/pages/Saved'
import Settings from '@/pages/Settings'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Investigation />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/hotspots" element={<Hotspots />} />
        <Route path="/network" element={<NetworkPage />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}
