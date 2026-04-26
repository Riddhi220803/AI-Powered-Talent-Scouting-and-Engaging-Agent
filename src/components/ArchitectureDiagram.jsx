import { motion } from 'framer-motion';
import { FileText, Search, MessageSquare, BarChart3, Database, Brain, Users, CheckCircle, ArrowRight } from 'lucide-react';

const ArchitectureDiagram = () => {
  const steps = [
    {
      id: 1,
      title: 'JD Input',
      description: 'Recruiter submits job description via UI or API',
      icon: FileText,
      color: 'from-blue-500 to-cyan-500',
      details: ['Text input or file upload', 'Multi-format support (PDF, DOCX, TXT)', 'Template-based JD creation']
    },
    {
      id: 2,
      title: 'AI Parsing Engine',
      description: 'NLP models extract structured requirements',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      details: ['Named Entity Recognition for skills', 'Experience level extraction', 'Location & remote preference detection', 'Keyword and semantic analysis']
    },
    {
      id: 3,
      title: 'Candidate Database',
      description: 'Indexed talent pool with vector embeddings',
      icon: Database,
      color: 'from-indigo-500 to-purple-500',
      details: ['Vector embeddings for semantic search', 'Real-time profile updates', 'Multi-source aggregation (LinkedIn, GitHub, etc.)', 'Privacy-compliant data handling']
    },
    {
      id: 4,
      title: 'Matching Engine',
      description: 'Multi-dimensional scoring algorithm',
      icon: Search,
      color: 'from-emerald-500 to-teal-500',
      details: ['Skills overlap analysis (50% weight)', 'Experience alignment (30% weight)', 'Location compatibility (20% weight)', 'Explainable match reasoning']
    },
    {
      id: 5,
      title: 'Outreach Agent',
      description: 'Conversational AI engages candidates',
      icon: MessageSquare,
      color: 'from-orange-500 to-amber-500',
      details: ['Personalized message generation', 'Multi-turn conversation handling', 'Sentiment analysis & intent detection', 'Response time tracking']
    },
    {
      id: 6,
      title: 'Interest Scoring',
      description: 'Evaluate candidate engagement & intent',
      icon: Users,
      color: 'from-rose-500 to-red-500',
      details: ['Sentiment classification', 'Engagement depth measurement', 'Response speed analysis', 'Commitment signals detection']
    },
    {
      id: 7,
      title: 'Ranked Shortlist',
      description: 'Dual-scored, ranked candidate list',
      icon: BarChart3,
      color: 'from-green-500 to-emerald-500',
      details: ['Match Score (0-100): Skills, Exp, Location', 'Interest Score (0-100): Sentiment, Engagement, Speed', 'Combined Score: 60% Match + 40% Interest', 'Actionable recruiter dashboard']
    },
    {
      id: 8,
      title: 'Recruiter Action',
      description: 'Review, schedule, and hire',
      icon: CheckCircle,
      color: 'from-sky-500 to-blue-500',
      details: ['One-click interview scheduling', 'ATS integration', 'Feedback loop for model improvement', 'Pipeline analytics']
    }
  ];

  const scoringFormula = `Combined Score = (Match Score x 0.6) + (Interest Score x 0.4)

Where:
- Match Score = (Skill Overlap x 0.5) + (Experience Fit x 0.3) + (Location Match x 0.2)
- Interest Score = (Sentiment x 0.5) + (Response Time x 0.3) + (Engagement Length x 0.2)`;

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">System Architecture</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive view of the AI-Powered Talent Scouting & Engagement Agent pipeline
          </p>
        </motion.div>

        {/* Architecture Flow */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-cyan-500 to-purple-500 md:-translate-x-px hidden md:block" />

          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-start gap-6 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div
                    className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} items-center justify-center z-10 shadow-lg shadow-indigo-500/20`}
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Mobile Node */}
                  <div className="md:hidden w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'md:pr-20 md:text-right' : 'md:pl-20'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass-card p-6"
                    >
                      <div className={`flex items-center gap-3 mb-3 ${isEven ? 'md:justify-end' : ''}`}>
                        <span className="text-sm font-mono text-indigo-400">0{step.id}</span>
                        <h3 className="text-xl font-semibold">{step.title}</h3>
                      </div>
                      <p className="text-slate-400 mb-4">{step.description}</p>
                      <ul className={`space-y-2 ${isEven ? 'md:text-right' : ''}`}>
                        {step.details.map((detail, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            className={`flex items-center gap-2 text-sm text-slate-300 ${
                              isEven ? 'md:flex-row-reverse' : ''
                            }`}
                          >
                            <ArrowRight className="w-3 h-3 text-indigo-400 flex-shrink-0" />
                            {detail}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Scoring Logic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 glass-card p-8"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <BarChart3 className="w-7 h-7 text-indigo-400" />
            Scoring Logic & Algorithms
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-indigo-300">Formula</h3>
              <div className="bg-slate-900/70 rounded-xl p-6 font-mono text-sm text-slate-300 whitespace-pre-line">
                {scoringFormula}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4 text-indigo-300">Score Dimensions</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 text-right font-semibold text-green-400">0-100</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium mb-1">Match Score</div>
                    <div className="text-xs text-slate-400">Skills overlap + Experience fit + Location match</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-16 text-right font-semibold text-cyan-400">0-100</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium mb-1">Interest Score</div>
                    <div className="text-xs text-slate-400">Sentiment + Response speed + Engagement depth</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-16 text-right font-semibold text-purple-400">0-100</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium mb-1">Combined Score</div>
                    <div className="text-xs text-slate-400">Weighted: 60% Match + 40% Interest</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8 glass-card p-8 mb-20"
        >
          <h2 className="text-2xl font-bold mb-6">Technology Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { category: 'Frontend', techs: ['React 18', 'Framer Motion', 'Recharts', 'Tailwind CSS'] },
              { category: 'Backend', techs: ['Node.js', 'Python', 'FastAPI', 'GraphQL'] },
              { category: 'AI/ML', techs: ['OpenAI GPT-4', 'Hugging Face', 'LangChain', 'scikit-learn'] },
              { category: 'Infrastructure', techs: ['AWS/GCP', 'Docker', 'Kubernetes', 'PostgreSQL'] }
            ].map((stack) => (
              <div key={stack.category} className="bg-slate-900/50 rounded-xl p-4">
                <h3 className="font-semibold text-indigo-300 mb-3">{stack.category}</h3>
                <ul className="space-y-2">
                  {stack.techs.map((tech) => (
                    <li key={tech} className="text-sm text-slate-400">{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;

