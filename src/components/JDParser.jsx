import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Upload, Sparkles, Check, ArrowRight, Briefcase, MapPin, Clock, Code } from 'lucide-react';
import { useJobs } from '../context/JobsContext';
import { requestJson } from '../utils/api';

const JDParser = () => {
  const { jobs } = useJobs();
  const [selectedJD, setSelectedJD] = useState(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parsed, setParsed] = useState(false);
  const [parsedData, setParsedData] = useState(null);
  const [parseError, setParseError] = useState('');

  const handleSelectJD = (jd) => {
    setSelectedJD(jd);
    setParsed(false);
    setParsedData(null);
    setParseError('');
  };

  const handleParse = async () => {
    if (!selectedJD) return;
    setIsParsing(true);
    setParseError('');

    try {
      const data = await requestJson('/ai/parse-jd', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: selectedJD.title,
          company: selectedJD.company,
          location: selectedJD.location,
          description: selectedJD.description,
        }),
      });

      const parsedJob = {
        ...selectedJD,
        title: data.title || selectedJD.title,
        company: data.company || selectedJD.company,
        location: data.location || selectedJD.location,
        preferredLocation: data.preferredLocation || selectedJD.preferredLocation,
        extractedSkills: Array.isArray(data.requiredSkills) && data.requiredSkills.length > 0
          ? data.requiredSkills
          : selectedJD.extractedSkills,
        requiredYears: Number.isFinite(Number(data.requiredYears))
          ? Number(data.requiredYears)
          : selectedJD.requiredYears,
        remote: typeof data.remote === 'boolean' ? data.remote : selectedJD.remote,
      };

      setSelectedJD(parsedJob);
      setParsed(true);
      setParsedData({
        title: parsedJob.title,
        company: parsedJob.company,
        location: parsedJob.location,
        requiredSkills: parsedJob.extractedSkills,
        experience: `${parsedJob.requiredYears}+ years`,
        remote: parsedJob.remote,
        keyRequirements: Array.isArray(data.keyRequirements) && data.keyRequirements.length > 0
          ? data.keyRequirements
          : [
              `${parsedJob.requiredYears}+ years of relevant experience`,
              `Proficiency in ${parsedJob.extractedSkills.slice(0, 3).join(', ')}`,
              parsedJob.remote ? 'Remote work available' : 'On-site position',
              `Location: ${parsedJob.preferredLocation}`,
            ],
      });
    } catch (err) {
      setParsed(false);
      setParsedData(null);
      setParseError(err.message || 'Unable to parse this JD right now');
    } finally {
      setIsParsing(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Job Description Parser</h1>
          <p className="text-slate-400">Select a job description and watch AI extract key requirements</p>
        </motion.div>

        {/* JD Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-indigo-400" />
            Select a Job Description
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {jobs.map((jd) => (
              <motion.div
                key={jd.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectJD(jd)}
                className={`glass-card spotlight-card p-5 cursor-pointer transition-all ${
                  selectedJD?.id === jd.id
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : ''
                }`}
              >
                <h3 className="font-semibold mb-2">{jd.title}</h3>
                <p className="text-sm text-slate-400 mb-3">{jd.company}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <MapPin className="w-3 h-3" />
                  {jd.location}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Selected JD Preview */}
        <AnimatePresence>
          {selectedJD && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
            >
              <div className="glass-card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedJD.title}</h3>
                    <p className="text-slate-400">{selectedJD.company}</p>
                  </div>
                  <button
                    onClick={handleParse}
                    disabled={isParsing || parsed}
                    className="btn-primary flex items-center gap-2 disabled:opacity-50"
                  >
                    {isParsing ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Sparkles className="w-5 h-5" />
                      </motion.div>
                    ) : parsed ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Sparkles className="w-5 h-5" />
                    )}
                    {isParsing ? 'Parsing...' : parsed ? 'Parsed!' : 'Parse with AI'}
                  </button>
                </div>
                <div className="bg-slate-900/50 rounded-xl p-4 max-h-64 overflow-y-auto">
                  <pre className="text-sm text-slate-300 whitespace-pre-wrap font-sans">
                    {selectedJD.description}
                  </pre>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {parseError && (
          <div className="mb-8">
            <div className="glass-card p-4 text-rose-300 text-sm">
              {parseError}
            </div>
          </div>
        )}

        {/* Parsed Results */}
        <AnimatePresence>
          {parsed && parsedData && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-400" />
                  </div>
                  <h2 className="text-xl font-semibold">Parsed Results</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Briefcase className="w-5 h-5 text-indigo-400 mt-0.5" />
                      <div>
                        <div className="text-sm text-slate-400">Position</div>
                        <div className="font-medium">{parsedData.title}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-indigo-400 mt-0.5" />
                      <div>
                        <div className="text-sm text-slate-400">Location</div>
                        <div className="font-medium">{parsedData.location}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-indigo-400 mt-0.5" />
                      <div>
                        <div className="text-sm text-slate-400">Experience Required</div>
                        <div className="font-medium">{parsedData.experience}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Code className="w-5 h-5 text-indigo-400" />
                      <span className="font-medium">Required Skills</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {parsedData.requiredSkills.map((skill, index) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="skill-tag animate-neon"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-700">
                  <h3 className="font-medium mb-3">Key Requirements</h3>
                  <ul className="space-y-2">
                    {parsedData.keyRequirements.map((req, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="flex items-center gap-2 text-slate-300"
                      >
                        <Check className="w-4 h-4 text-green-400" />
                        {req}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex justify-end">
                  <Link to="/discover" state={{ selectedJD }}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary flex items-center gap-2"
                    >
                      Discover Candidates
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default JDParser;

