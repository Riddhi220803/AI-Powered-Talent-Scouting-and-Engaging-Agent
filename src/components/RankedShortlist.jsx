import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, ArrowUpDown, Filter, Download, Star, TrendingUp, Target, Heart, MapPin, Briefcase, Mail, Calendar, Users } from 'lucide-react';
import { sampleCandidates, getMatchScore, getInterestScore, getCombinedScore } from '../data/sampleData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useJobs } from '../context/JobsContext';

const RankedShortlist = () => {
  const location = useLocation();
  const { jobs } = useJobs();
  const [candidates, setCandidates] = useState([]);
  const [selectedJD, setSelectedJD] = useState(null);
  const [sortBy, setSortBy] = useState('combined');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterMinScore, setFilterMinScore] = useState(0);

  useEffect(() => {
    let initialCandidates = [];
    let jd = jobs[0] || null;

    if (location.state?.candidates) {
      initialCandidates = location.state.candidates;
      if (location.state.selectedJD) {
        jd = location.state.selectedJD;
      }
    } else {
      jd = jobs[0] || null;
      if (!jd) {
        setSelectedJD(null);
        setCandidates([]);
        return;
      }
      initialCandidates = sampleCandidates.map((c) => ({
        ...c,
        matchScore: getMatchScore(c, jd),
      }));
    }

    setSelectedJD(jd);

    const enriched = initialCandidates.map((c) => {
      const interestScore = getInterestScore(c);
      const combinedScore = getCombinedScore(c.matchScore, interestScore);
      return { ...c, interestScore, combinedScore };
    });

    setCandidates(enriched);
  }, [location.state, jobs]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const sortedCandidates = [...candidates]
    .filter((c) => c.combinedScore >= filterMinScore)
    .sort((a, b) => {
      const multiplier = sortOrder === 'asc' ? 1 : -1;
      return (a[sortBy] - b[sortBy]) * multiplier;
    });



  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#06b6d4';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const chartData = sortedCandidates.slice(0, 8).map((c, i) => ({
    name: c.name.split(' ')[0],
    Match: c.matchScore,
    Interest: c.interestScore,
    Combined: c.combinedScore,
    rank: i + 1,
  }));

  const exportData = () => {
    const data = sortedCandidates.map((c) => ({
      Name: c.name,
      Title: c.title,
      Location: c.location,
      'Years Experience': c.yearsExperience,
      'Match Score': c.matchScore,
      'Interest Score': c.interestScore,
      'Combined Score': c.combinedScore,
      Skills: c.skills.join(', '),
      Sentiment: c.sentiment,
    }));

    const csv = [
      Object.keys(data[0]).join(','),
      ...data.map((row) => Object.values(row).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'talent-shortlist.csv';
    a.click();
  };

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Ranked Shortlist</h1>
          <p className="text-slate-400">
            {selectedJD ? `Top candidates for ${selectedJD.title}` : 'Dual-scored candidate rankings'}
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Total Candidates', value: candidates.length, icon: Users, color: 'text-indigo-400' },
            { label: 'Avg Match Score', value: Math.round(candidates.reduce((a, c) => a + c.matchScore, 0) / candidates.length) || 0, icon: Target, color: 'text-green-400' },
            { label: 'Avg Interest Score', value: Math.round(candidates.reduce((a, c) => a + c.interestScore, 0) / candidates.length) || 0, icon: Heart, color: 'text-cyan-400' },
            { label: 'Top Combined Score', value: Math.max(...candidates.map((c) => c.combinedScore), 0), icon: Trophy, color: 'text-yellow-400' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card p-4 text-center">
                <Icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-slate-400">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 mb-8"
        >
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
            Score Comparison
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '12px',
                  color: '#f1f5f9',
                }}
              />
              <Bar dataKey="Match" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Interest" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Combined" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-400">Min Score:</span>
              <input
                type="range"
                min="0"
                max="100"
                value={filterMinScore}
                onChange={(e) => setFilterMinScore(parseInt(e.target.value))}
                className="w-32 accent-indigo-500"
              />
              <span className="text-sm font-semibold w-8">{filterMinScore}</span>
            </div>
            <div className="h-6 w-px bg-slate-700 hidden md:block" />
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-400">Sort:</span>
              {['combined', 'matchScore', 'interestScore'].map((field) => (
                <button
                  key={field}
                  onClick={() => handleSort(field)}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    sortBy === field
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {field === 'matchScore' ? 'Match' : field === 'interestScore' ? 'Interest' : 'Combined'}
                  {sortBy === field && (
                    <span className="ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={exportData}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm transition-all"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </motion.button>
        </motion.div>

        {/* Candidate Rankings */}
        <div className="space-y-4 mb-20">
          {sortedCandidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.01 }}
              className="glass-card p-6"
            >
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                {/* Rank */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${index < 3 ? `rank-${index + 1}` : 'bg-gradient-to-br from-indigo-500 to-cyan-500'} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {index + 1}
                  </div>
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg lg:hidden"
                    style={{ backgroundColor: candidate.color }}
                  >
                    {candidate.avatar}
                  </div>
                </div>

                {/* Avatar & Info */}
                <div className="hidden lg:block">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                    style={{ backgroundColor: candidate.color }}
                  >
                    {candidate.avatar}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-semibold">{candidate.name}</h3>
                    <span className="skill-tag">
                      #{index + 1} Ranked
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm mb-2">{candidate.title}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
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

                {/* Scores */}
                <div className="flex flex-col sm:flex-row gap-4 min-w-[300px]">
                  {/* Match Score */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Target className="w-3 h-3" />
                        Match
                      </span>
                      <span className="text-sm font-semibold" style={{ color: getScoreColor(candidate.matchScore) }}>
                        {candidate.matchScore}%
                      </span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${candidate.matchScore}%` }}
                        transition={{ duration: 1, delay: index * 0.05 }}
                        className="progress-fill bg-gradient-to-r from-indigo-500 to-blue-500"
                      />
                    </div>
                  </div>

                  {/* Interest Score */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        Interest
                      </span>
                      <span className="text-sm font-semibold" style={{ color: getScoreColor(candidate.interestScore) }}>
                        {candidate.interestScore}%
                      </span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${candidate.interestScore}%` }}
                        transition={{ duration: 1, delay: index * 0.05 }}
                        className="progress-fill bg-gradient-to-r from-cyan-500 to-teal-500"
                      />
                    </div>
                  </div>

                  {/* Combined Score */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Trophy className="w-3 h-3" />
                        Combined
                      </span>
                      <span className="text-sm font-bold" style={{ color: getScoreColor(candidate.combinedScore) }}>
                        {candidate.combinedScore}%
                      </span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${candidate.combinedScore}%` }}
                        transition={{ duration: 1, delay: index * 0.05 }}
                        className="progress-fill bg-gradient-to-r from-purple-500 to-pink-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-indigo-500/20 transition-colors"
                    title="Send Email"
                  >
                    <Mail className="w-4 h-4 text-slate-400" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-indigo-500/20 transition-colors"
                    title="Schedule Interview"
                  >
                    <Calendar className="w-4 h-4 text-slate-400" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RankedShortlist;

