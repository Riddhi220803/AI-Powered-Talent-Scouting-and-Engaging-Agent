import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bot, Home, FileText, Users, MessageSquare, List, Layers, LogIn, UserPlus, LogOut, Briefcase, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const location = useLocation()
  const { isAuthenticated, logout } = useAuth()

  const publicNavItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/architecture', label: 'Architecture', icon: Layers },
    { path: '/login', label: 'Login', icon: LogIn },
    { path: '/register', label: 'Register', icon: UserPlus },
  ]

  const privateNavItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/parse-jd', label: 'Parse JD', icon: FileText },
    { path: '/discover', label: 'Discover', icon: Users },
    { path: '/outreach', label: 'Outreach', icon: MessageSquare },
    { path: '/shortlist', label: 'Shortlist', icon: List },
    { path: '/new-job', label: 'New Job', icon: Briefcase },
  ]

  const navItems = isAuthenticated ? privateNavItems : publicNavItems

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 mt-4"
      style={{ borderRadius: '16px' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center"
          >
            <Bot className="w-6 h-6 text-white" />
          </motion.div>
          <span className="text-xl font-bold gradient-text">TalentScout AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 nav-active rounded-xl"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{item.label}</span>
              </Link>
            )
          })}
          {isAuthenticated && (
            <button
              onClick={logout}
              className="relative px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-all duration-300 text-slate-400 hover:text-white"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          )}
        </nav>
      </div>
    </motion.header>
  )
}

export default Header
