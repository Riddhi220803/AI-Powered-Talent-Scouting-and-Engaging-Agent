import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Users, UserPlus, TrendingUp } from 'lucide-react'
import { requestJson } from '../utils/api'
import { sampleCandidates } from '../data/sampleData'

const AdminDashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadStats = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await requestJson('/stats/overview')
      setStats(data)
    } catch (err) {
      setError(err.message || 'Unable to load dashboard metrics')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStats()
  }, [])

  const cards = useMemo(
    () => [
      {
        title: 'Total Jobs',
        value: stats?.totalJobs ?? 0,
        icon: Briefcase,
        color: 'text-indigo-400'
      },
      {
        title: 'Total Candidates',
        value: sampleCandidates.length,
        icon: Users,
        color: 'text-cyan-400'
      },
      {
        title: 'Total Registrations',
        value: stats?.totalUsers ?? 0,
        icon: UserPlus,
        color: 'text-green-400'
      },
      {
        title: 'New Registrations (7d)',
        value: stats?.recentUsers7d ?? 0,
        icon: TrendingUp,
        color: 'text-amber-400'
      },
      {
        title: 'New Job Openings (7d)',
        value: stats?.recentJobs7d ?? 0,
        icon: TrendingUp,
        color: 'text-fuchsia-400'
      }
    ],
    [stats]
  )

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-slate-400">Live hiring and registration metrics from your system.</p>
        </motion.div>

        {loading && (
          <div className="glass-card p-6 text-slate-300 mb-6">Loading metrics...</div>
        )}

        {!loading && error && (
          <div className="glass-card p-4 mb-6 flex items-center justify-between gap-4">
            <p className="text-rose-300 text-sm">{error}</p>
            <button onClick={loadStats} className="btn-primary text-sm px-3 py-1.5">
              Retry
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card, idx) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className="glass-card p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm text-slate-400">{card.title}</h2>
                  <Icon className={`w-5 h-5 ${card.color}`} />
                </div>
                <div className="text-3xl font-bold">{card.value}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
