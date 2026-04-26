import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { requestJson } from '../utils/api'

const Login = () => {
  const { isAuthenticated, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/discover" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return

    setLoading(true)
    setMessage('')

    try {
      const data = await requestJson('/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      localStorage.setItem('token', data.token)
      login(data.user?.email || email, data.user?.name)
      setMessage(data.message || 'Login successful')
    } catch (err) {
      const fallback = 'Unable to reach auth server. Ensure backend is running on port 5000.'
      setMessage(err.message || fallback)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-28 px-4">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8"
        >
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 mx-auto flex items-center justify-center mb-4">
              <LogIn className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
            <p className="text-slate-400">
              Enter your account credentials
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              required
            />

            <button
              type="submit"
              className="btn-primary w-full"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>

          {message && (
            <p className="text-sm text-center text-slate-400 mt-4">
              {message}
            </p>
          )}

          <p className="text-sm text-slate-400 text-center mt-6">
            New here?{' '}
            <Link to="/register" className="text-indigo-300 hover:text-indigo-200">
              Create account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Login
