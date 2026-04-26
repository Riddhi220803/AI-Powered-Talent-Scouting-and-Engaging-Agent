import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Target, MessageCircle, BarChart3 } from 'lucide-react'

const HeroSection = ({ isAuthenticated }) => {
  const features = [
    {
      icon: Sparkles,
      title: 'Smart JD Parsing',
      description: 'AI automatically extracts skills, experience, and requirements from job descriptions.',
    },
    {
      icon: Target,
      title: 'Intelligent Matching',
      description: 'Discover top candidates with explainable matching scores and skill alignment.',
    },
    {
      icon: MessageCircle,
      title: 'Conversational Outreach',
      description: 'Engage candidates with AI-powered conversations to assess genuine interest.',
    },
    {
      icon: BarChart3,
      title: 'Ranked Shortlist',
      description: 'Get a dual-scored shortlist ranked by Match and Interest for immediate action.',
    },
  ]

  return (
    <div className="min-h-screen pt-24 px-4 relative overflow-hidden">
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-indigo-300">AI-Powered Recruitment</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Hire Smarter with <span className="gradient-text">AI Intelligence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto mb-12"
          >
            From job description to ranked shortlist - our AI agent discovers, engages,
            and scores candidates so you can focus on hiring the best talent.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to={isAuthenticated ? '/parse-jd' : '/login'}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2 text-lg"
              >
                {isAuthenticated ? 'Start Hiring' : 'Login to Start'}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
            <Link to={isAuthenticated ? '/architecture' : '/register'}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-xl border border-slate-600 text-slate-300 font-semibold hover:border-indigo-500 hover:text-white transition-all"
              >
                {isAuthenticated ? 'View Architecture' : 'Create Account'}
              </motion.button>
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 pb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              >
                <div className="glass-card p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="glass-card p-8 mb-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '85%', label: 'Time Saved' },
              { value: '3x', label: 'Faster Screening' },
              { value: '92%', label: 'Match Accuracy' },
              { value: '10K+', label: 'Candidates Engaged' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default HeroSection
