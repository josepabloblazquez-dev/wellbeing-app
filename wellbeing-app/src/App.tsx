import { type ReactNode } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { TopNav, Footer, DevBar, ctxForPath } from './nav'
import { Toaster } from './toast'
import { PublicHome, PublicHow, PublicHelp } from './screens/Public'
import { Login, Register, Verify, AcceptInvite } from './screens/Auth'
import { AdminOnboarding, AdminDashboard, AdminReviews, AdminCreate, AdminUsers, AdminSettings } from './screens/Admin'
import { UserDashboard, UserSets, UserAnswer, UserSubmit } from './screens/User'
import { Reports } from './screens/Reports'
import { SuperAdmin } from './screens/SuperAdmin'

function Shell({ children }: { children: ReactNode }) {
  const loc = useLocation()
  const ctx = ctxForPath(loc.pathname)
  const signedIn = ctx === 'admin' || ctx === 'user' || ctx === 'sa'
  return (
    <div className="app">
      <DevBar />
      <TopNav />
      <main className={signedIn ? 'appmain' : 'page'} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {children}
      </main>
      <Footer slim={signedIn || ctx === 'auth'} />
      <Toaster />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<PublicHome />} />
          <Route path="/how-it-works" element={<PublicHow />} />
          <Route path="/help" element={<PublicHelp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/accept" element={<AcceptInvite />} />
          <Route path="/app/onboarding" element={<AdminOnboarding />} />
          <Route path="/app/dashboard" element={<AdminDashboard />} />
          <Route path="/app/reviews" element={<AdminReviews />} />
          <Route path="/app/reviews/new" element={<AdminCreate />} />
          <Route path="/app/users" element={<AdminUsers />} />
          <Route path="/app/results" element={<Reports />} />
          <Route path="/app/settings" element={<AdminSettings />} />
          <Route path="/me" element={<UserDashboard />} />
          <Route path="/me/sets" element={<UserSets />} />
          <Route path="/me/answer" element={<UserAnswer />} />
          <Route path="/me/submit" element={<UserSubmit />} />
          <Route path="/superadmin" element={<SuperAdmin />} />
          <Route path="/admin" element={<Navigate to="/app/dashboard" replace />} />
          <Route path="*" element={<div className="appwrap"><h1 className="ttl">Page not found</h1></div>} />
        </Routes>
      </Shell>
    </BrowserRouter>
  )
}
