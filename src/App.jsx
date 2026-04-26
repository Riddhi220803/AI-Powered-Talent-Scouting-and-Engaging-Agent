import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import HomePage from './components/HomePage'
import Login from './components/Login'
import Register from './components/Register'
import JDParser from './components/JDParser'
import CandidateDiscovery from './components/CandidateDiscovery'
import OutreachSimulator from './components/OutreachSimulator'
import RankedShortlist from './components/RankedShortlist'
import ArchitectureDiagram from './components/ArchitectureDiagram'
import ProtectedRoute from './components/ProtectedRoute'
import NetworkBackground from './components/NetworkBackground'
import NewJob from './components/NewJob'
import AdminDashboard from './components/AdminDashboard'
import Magic from "./pages/Magic";
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './context/AuthContext'
import { JobsProvider } from './context/JobsContext'

const AppShell = () => {
  const location = useLocation()
  const { isAuthenticated } = useAuth()

  return (
    <div className="relative min-h-screen app-surface">
      <NetworkBackground />
      <div className="grid-bg" />
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <Header />
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={isAuthenticated ? <Navigate to="/discover" replace /> : <HomePage />}
              />
              <Route path="/magic" element={<Magic />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/architecture"
                element={isAuthenticated ? <Navigate to="/discover" replace /> : <ArchitectureDiagram />}
              />
              <Route
                path="/parse-jd"
                element={
                  <ProtectedRoute>
                    <JDParser />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/discover"
                element={
                  <ProtectedRoute>
                    <CandidateDiscovery />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/outreach"
                element={
                  <ProtectedRoute>
                    <OutreachSimulator />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/shortlist"
                element={
                  <ProtectedRoute>
                    <RankedShortlist />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/new-job"
                element={
                  <ProtectedRoute>
                    <NewJob />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <JobsProvider>
        <Router>
          <AppShell />
        </Router>
      </JobsProvider>
    </AuthProvider>
  )
}

export default App
