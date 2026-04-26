import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, Users, MessageSquare, Trophy, Lock } from 'lucide-react'

const stages = [
  {
    title: 'JD Parsing',
    description: 'Extract required skills, location, and experience from a JD.',
    icon: FileText,
    path: '/parse-jd',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    title: 'Candidate Discovery',
    description: 'Match profiles with explainable AI scoring and filters.',
    icon: Users,
    path: '/discover',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    title: 'Outreach Simulator',
    description: 'Run AI conversation simulations and compute interest scores.',
    icon: MessageSquare,
    path: '/outreach',
    color: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'Ranked Shortlist',
    description: 'See final ranked candidates by match and interest.',
    icon: Trophy,
    path: '/shortlist',
    color: 'from-emerald-500 to-green-500',
  },
]

const LandingWorkflow = ({ isAuthenticated }) => {
  return (
    <section id="workflow" className="pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Recruitment Workflow on One Page</h2>
          <p className="text-slate-400">
            JD parsing, discovery, outreach, and ranking are all accessible from here.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage, index) => {
            const Icon = stage.icon

            return (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="glass-card p-6 h-full"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stage.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{stage.title}</h3>
                <p className="text-sm text-slate-400 mb-5">{stage.description}</p>

                {isAuthenticated ? (
                  <Link to={stage.path} className="btn-secondary inline-flex w-full justify-center">
                    Open
                  </Link>
                ) : (
                  <div className="rounded-xl border border-slate-700/70 bg-slate-900/40 px-3 py-2 text-xs text-slate-400 flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Login or register to unlock
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default LandingWorkflow
