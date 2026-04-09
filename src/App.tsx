import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Header from './pages/layout/Header'
import Hero from './pages/hero/Hero'
import Services from './pages/sections/services/Services'
import Vaccines from './pages/sections/vaccines/Vaccines'
import Schedule from './pages/sections/schedule/Schedule'
import Booking from './pages/booking/Booking'
import Testimonials from './pages/sections/testimonials/Testimonials'
import FAQ from './pages/sections/faq/FAQ'
import Contact from './pages/sections/contact/Contact'
import Footer from './pages/layout/Footer'
import Login from './pages/admin/Login'
import AdminDashboard from './pages/admin/dashboard/AdminDashboard'
import HealthcareWorkerDashboard from './pages/healthcare-worker-dashboard/HealthcareWorkerDashboard'
import { getDashboardPathByRole } from './utils/authNavigation'
import styles from './App.module.css'

// Landing Page Component
function LandingPage() {
  const [showBooking, setShowBooking] = useState(false)

  return (
    <div className={styles.app}>
      <Header onBookingClick={() => setShowBooking(!showBooking)} />
      <Hero onBookingClick={() => setShowBooking(!showBooking)} />
      <Services />
      <Vaccines />
      <Schedule />
      {showBooking && <Booking onClose={() => setShowBooking(false)} />}
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Đang tải...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  return <>{children}</>
}

function RoleDashboardRedirect() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Đang tải...</div>
  }

  return <Navigate to={getDashboardPathByRole(user?.vaitro)} replace />
}

function AppContent() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<Login />} />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guardian/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/healthcare-worker/dashboard"
        element={
          <ProtectedRoute>
            <HealthcareWorkerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <RoleDashboardRedirect />
          </ProtectedRoute>
        }
      />

      {/* Redirect undefined routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  )
}
