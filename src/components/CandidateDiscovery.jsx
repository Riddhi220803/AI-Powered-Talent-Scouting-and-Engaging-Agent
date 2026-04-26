import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, MapPin, Briefcase, Star, ArrowRight, Search, Filter, CheckCircle, XCircle, MinusCircle } from 'lucide-react';
import { sampleCandidates, getMatchScore } from '../data/sampleData';
import { useJobs } from '../context/JobsContext';

const CandidateDiscovery = () => {
  const location = useLocation();
  const { jobs } = useJobs();
  const [selectedJD, setSelectedJD] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [minScore, setMinScore] = useState(0);
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [discovered, setDiscovered] = useState(false);

  useEffect(() => {
    if (location.state?.selectedJD) {
      setSelectedJD(location.state.selectedJD);
    } else {
      setSelectedJD(jobs[0] || null);
    }
  }, [location.state, jobs]);

  const handleDiscover = () => {
    if (!selectedJD) return;
    setIsDiscovering(true);
    setDiscovered(false);

    setTimeout(() => {
      const scored = sampleCandidates.map((candidate) => ({
        ...candidate,
        matchScore: getMatchScore(candidate, selectedJD),
      })).sort((a, b) => b.matchScore - a.matchScore);

      setCandidates(scored);
      setIsDiscovering(false);
      setDiscovered(true);
    }, 2000);
  };

  const filteredCandidates = candidates.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesScore = c.matchScore >= minScore;
    return matchesSearch && matchesScore;
  });

  const getScoreBadge = (score) => {
    if (score >= 80) return { class: 'score-high', icon: CheckCircle };
    if (score >= 60) return { class: 'score-medium', icon: MinusCircle };
    return { class: 'score-low', icon: XCircle };
  };

  const getMatchReasons = (candidate, jd) => {
    const reasons = [];
    const candidateSkills = candidate.skills.map((s) => s.toLowerCase());
    const jobSkills = jd.extractedSkills.map((s) => s.toLowerCase());
    const matchingSkills = jobSkills.filter((skill) =>
      candidateSkills.some((cs) => cs.includes(skill) || skill.includes(cs))
    );

    if (matchingSkills.length > 0) {
      reasons.push(`${matchingSkills.length}/${jobSkills.length} skills match`);
    }
    if (candidate.yearsExperience >= jd.requiredYears) {
      reasons.push(`${candidate.yearsExperience}+ years experience`);
    }
    if (candidate.location.includes(jd.preferredLocation.split(',')[0])) {
      reasons.push('Location match');
    } else if (jd.remote) {
      reasons.push('Remote eligible');
    }
    return reasons;
  };

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Candidate Discovery</h1>
          <p className="text-slate-400">AI-powered matching with explainable scores</p>
        </motion.div>

        {/* Job Selection & Discover */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex-1">
              <label className="text-sm text-slate-400 mb-2 block">Selected Position</label>
              <select
                value={selectedJD?.id || ''}
                onChange={(e) => {
                  const jd = jobs.find((j) => String(j.id) === e.target.value);
                  setSelectedJD(jd);
                  setDiscovered(false);
                }}
                className="input-field max-w-md"
              >
                {jobs.map((jd) => (
                  <option key={jd.id} value={String(jd.id)}>
                    {jd.title} - {jd.company}
                  </option>
                ))}
              </select>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDiscover}
              disabled={isDiscovering}
              className="btn-primary flex items-center gap-2 disabled:opacity-50"
            >
              {isDiscovering ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Search className="w-5 h-5" />
                </motion.div>
              ) : (
                <Search className="w-5 h-5" />
              )}
              {isDiscovering ? 'Discovering...' : 'Discover Candidates'}
            </motion.button>
          </div>
        </motion.div>

        {/* Discovery Animation */}
        <AnimatePresence>
          {isDiscovering && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass-card p-12 mb-8 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center"
              >
                <Search className="w-10 h-10 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">Searching Talent Pool...</h3>
              <p className="text-slate-400">Analyzing skills, experience, and location matches</p>
              <div className="mt-6 flex justify-center gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                    className="w-3 h-3 rounded-full bg-indigo-500"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters & Results */}
        <AnimatePresence>
          {discovered && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Filters */}
              <div className="glass-card p-4 mb-6 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search by name or skill..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <Filter className="w-5 h-5 text-slate-400" />
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-400">Min Score:</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={minScore}
                      onChange={(e) => setMinScore(parseInt(e.target.value))}
                      className="w-32 accent-indigo-500"
                    />
                    <span className="text-sm font-semibold w-10">{minScore}</span>
                  </div>
                </div>
              </div>

              {/* Results Count */}
              <div className="mb-4 text-slate-400">
                Found {filteredCandidates.length} matching candidates
              </div>

              {/* Candidate Cards */}
              <div className="space-y-4 mb-8">
                {filteredCandidates.map((candidate, index) => {
                  const badge = getScoreBadge(candidate.matchScore);
                  const BadgeIcon = badge.icon;
                  const reasons = getMatchReasons(candidate, selectedJD);

                  return (
                      <motion.div
                      key={candidate.id}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.01 }}
                      className="glass-card spotlight-card p-6"
                    >
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        {/* Avatar */}
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                          style={{ backgroundColor: candidate.color }}
                        >
                          {candidate.avatar}
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-lg font-semibold">{candidate.name}</h3>
                            <span className={`score-badge ${badge.class}`}>
                              <BadgeIcon className="w-3 h-3" />
                              {candidate.matchScore}%
                            </span>
                          </div>
                          <p className="text-slate-400 text-sm mb-2">{candidate.title}</p>
                          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {candidate.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-3 h-3" />
                              {candidate.yearsExperience} years
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="w-3 h-3" />
                              {candidate.skills.length} skills
                            </span>
                          </div>
                        </div>

                        {/* Match Reasons */}
                        <div className="flex flex-wrap gap-2">
                          {reasons.map((reason, i) => (
                            <span
                              key={i}
                              className="skill-tag skill-tag-match"
                            >
                              {reason}
                            </span>
                          ))}
                        </div>

                        {/* Skills */}
                        <div className="hidden lg:flex flex-wrap gap-1 max-w-xs">
                          {candidate.skills.slice(0, 5).map((skill) => {
                            const isMatch = selectedJD?.extractedSkills.some(
                              (s) => s.toLowerCase() === skill.toLowerCase() ||
                                skill.toLowerCase().includes(s.toLowerCase()) ||
                                s.toLowerCase().includes(skill.toLowerCase())
                            );
                            return (
                              <span
                                key={skill}
                                className={`${isMatch ? 'skill-tag skill-tag-match' : 'skill-tag'}`}
                              >
                                {skill}
                              </span>
                            );
                          })}
                          {candidate.skills.length > 5 && (
                            <span className="px-2 py-0.5 rounded text-xs text-slate-500">
                              +{candidate.skills.length - 5}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-4">
                        <div className="progress-bar">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${candidate.matchScore}%` }}
                            transition={{ duration: 1, delay: index * 0.05 }}
                            className={`progress-fill ${
                              candidate.matchScore >= 80
                                ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                                : candidate.matchScore >= 60
                                ? 'bg-gradient-to-r from-yellow-500 to-amber-500'
                                : 'bg-gradient-to-r from-red-500 to-rose-500'
                            }`}
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Proceed Button */}
              <div className="flex justify-end mb-20">
                <Link
                  to="/outreach"
                  state={{ selectedJD, candidates: filteredCandidates }}
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary flex items-center gap-2"
                  >
                    Start Outreach
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CandidateDiscovery;

