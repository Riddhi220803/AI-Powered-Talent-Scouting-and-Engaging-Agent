import { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Bot, User, ArrowRight, Clock, ThumbsUp, ThumbsDown, Minus, Users } from 'lucide-react';
import { getInterestScore } from '../data/sampleData';
import { requestJson } from '../utils/api';

const OutreachSimulator = () => {
  const location = useLocation();
  const selectedJD = location.state?.selectedJD || null;
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [conversation, setConversation] = useState([]);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [draft, setDraft] = useState(null);
  const [isGeneratingDraft, setIsGeneratingDraft] = useState(false);
  const [draftError, setDraftError] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (location.state?.candidates) {
      setCandidates(location.state.candidates);
      if (location.state.candidates.length > 0) {
        setSelectedCandidate(location.state.candidates[0]);
        setConversation(location.state.candidates[0].conversations || []);
      }
    }
  }, [location.state]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleStartSimulation = () => {
    if (!selectedCandidate) return;
    const baseConversation = selectedCandidate.conversations || [];
    const nextConversation = draft?.message
      ? baseConversation.map((item, index) =>
          index === 0 && item.sender === 'ai'
            ? { ...item, message: draft.message }
            : item
        )
      : baseConversation;

    setConversation(nextConversation);
    setIsSimulating(true);
    setMessages([]);
    setCurrentMessageIndex(0);
    setCompleted(false);
  };

  const handleGenerateDraft = async () => {
    if (!selectedCandidate || !selectedJD) return;

    setIsGeneratingDraft(true);
    setDraftError('');
    setDraft(null);

    try {
      const data = await requestJson('/ai/generate-outreach', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          candidate: selectedCandidate,
          job: selectedJD,
        }),
      });
      setDraft(data);
    } catch (err) {
      setDraftError(err.message || 'Unable to generate outreach draft');
    } finally {
      setIsGeneratingDraft(false);
    }
  };

  useEffect(() => {
    if (isSimulating && selectedCandidate) {
      const currentConversation = conversation;
      
      if (currentMessageIndex < currentConversation.length) {
        setIsTyping(true);
        const delay = currentConversation[currentMessageIndex].sender === 'ai' ? 1500 : 2000;
        
        const timer = setTimeout(() => {
          setMessages((prev) => [...prev, currentConversation[currentMessageIndex]]);
          setCurrentMessageIndex((prev) => prev + 1);
          setIsTyping(false);
        }, delay);

        return () => clearTimeout(timer);
      } else {
        setIsSimulating(false);
        setCompleted(true);
      }
    }
  }, [isSimulating, currentMessageIndex, selectedCandidate, conversation]);

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'very-positive': return <ThumbsUp className="w-4 h-4 text-green-400" />;
      case 'positive': return <ThumbsUp className="w-4 h-4 text-blue-400" />;
      case 'neutral': return <Minus className="w-4 h-4 text-yellow-400" />;
      default: return <ThumbsDown className="w-4 h-4 text-red-400" />;
    }
  };

  const getInterestLabel = (score) => {
    if (score >= 80) return { text: 'High Interest', color: 'text-green-400', bg: 'bg-green-500/10' };
    if (score >= 60) return { text: 'Moderate Interest', color: 'text-blue-400', bg: 'bg-blue-500/10' };
    if (score >= 40) return { text: 'Low Interest', color: 'text-yellow-400', bg: 'bg-yellow-500/10' };
    return { text: 'Not Interested', color: 'text-red-400', bg: 'bg-red-500/10' };
  };

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Conversational Outreach</h1>
          <p className="text-slate-400">Simulate AI-powered candidate engagement conversations</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Candidate Selection */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-1"
          >
            <div className="glass-card p-4">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-400" />
                Candidates
              </h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {candidates.map((candidate) => {
                  const interestScore = getInterestScore(candidate);
                  const interestLabel = getInterestLabel(interestScore);
                  
                  return (
                    <motion.div
                      key={candidate.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedCandidate(candidate);
                        setConversation(candidate.conversations || []);
                        setMessages([]);
                        setCompleted(false);
                        setIsSimulating(false);
                        setCurrentMessageIndex(0);
                        setDraft(null);
                        setDraftError('');
                      }}
                      className={`p-3 rounded-xl cursor-pointer transition-all ${
                        selectedCandidate?.id === candidate.id
                          ? 'bg-indigo-500/20 border border-indigo-500/30'
                          : 'bg-slate-800/50 hover:bg-slate-700/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                          style={{ backgroundColor: candidate.color }}
                        >
                          {candidate.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">{candidate.name}</div>
                          <div className="text-xs text-slate-400">{candidate.title}</div>
                        </div>
                        {completed && selectedCandidate?.id === candidate.id && (
                          <div className={`px-2 py-0.5 rounded-full text-xs ${interestLabel.bg} ${interestLabel.color}`}>
                            {interestScore}%
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Interest Score Panel */}
            <AnimatePresence>
              {completed && selectedCandidate && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card p-4 mt-4"
                >
                  <h3 className="text-sm font-semibold mb-3 text-slate-300">Interest Analysis</h3>
                  {(() => {
                    const score = getInterestScore(selectedCandidate);
                    const label = getInterestLabel(score);
                    return (
                      <>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-400">Interest Score</span>
                          <span className={`font-bold ${label.color}`}>{score}/100</span>
                        </div>
                        <div className="progress-bar mb-4">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${score}%` }}
                            transition={{ duration: 1 }}
                            className={`progress-fill ${
                              score >= 80
                                ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                                : score >= 60
                                ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                                : score >= 40
                                ? 'bg-gradient-to-r from-yellow-500 to-amber-500'
                                : 'bg-gradient-to-r from-red-500 to-rose-500'
                            }`}
                          />
                        </div>
                        <div className={`text-center py-2 rounded-lg ${label.bg}`}>
                          <span className={`text-sm font-semibold ${label.color}`}>
                            {getSentimentIcon(selectedCandidate.sentiment)}
                            <span className="ml-2">{label.text}</span>
                          </span>
                        </div>
                        <div className="mt-3 space-y-2 text-xs text-slate-400">
                          <div className="flex justify-between">
                            <span>Sentiment</span>
                            <span className="capitalize">{selectedCandidate.sentiment}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Response Time</span>
                            <span className="capitalize">{selectedCandidate.responseTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Messages Exchanged</span>
                            <span>{selectedCandidate.conversations.length}</span>
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2"
          >
            <div className="glass-card flex flex-col h-[600px]">
              {/* Chat Header */}
              <div className="p-4 border-b border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {selectedCandidate ? (
                    <>
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
                        style={{ backgroundColor: selectedCandidate.color }}
                      >
                        {selectedCandidate.avatar}
                      </div>
                      <div>
                        <div className="font-semibold">{selectedCandidate.name}</div>
                        <div className="text-xs text-slate-400">{selectedCandidate.title}</div>
                      </div>
                    </>
                  ) : (
                    <div className="text-slate-400">Select a candidate to start</div>
                  )}
                </div>
                {selectedCandidate && !isSimulating && messages.length === 0 && (
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleGenerateDraft}
                      disabled={isGeneratingDraft || !selectedJD}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm transition-all disabled:opacity-50"
                    >
                      {isGeneratingDraft ? 'Generating...' : 'Generate AI Intro'}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleStartSimulation}
                      className="btn-primary text-sm flex items-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Start Conversation
                    </motion.button>
                  </div>
                )}
                {isSimulating && (
                  <div className="flex items-center gap-2 text-sm text-indigo-400">
                    <Clock className="w-4 h-4 animate-pulse" />
                    Simulating...
                  </div>
                )}
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence>
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className={`flex ${message.sender === 'ai' ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`flex items-start gap-3 max-w-[80%] ${
                        message.sender === 'ai' ? 'flex-row' : 'flex-row-reverse'
                      }`}>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          message.sender === 'ai'
                            ? 'bg-gradient-to-br from-indigo-500 to-purple-500'
                            : 'bg-gradient-to-br from-cyan-500 to-blue-500'
                        }`}>
                          {message.sender === 'ai' ? (
                            <Bot className="w-4 h-4 text-white" />
                          ) : (
                            <User className="w-4 h-4 text-white" />
                          )}
                        </div>
                        <div className={`text-sm ${
                          message.sender === 'ai'
                            ? 'chat-bubble-ai'
                            : 'chat-bubble-user'
                        }`}>
                          {message.message}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Typing Indicator */}
                <AnimatePresence>
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="chat-bubble-ai px-4 py-3">
                        <div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              animate={{ y: [0, -5, 0] }}
                              transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }}
                              className="w-2 h-2 rounded-full bg-indigo-400"
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-slate-700">
                {draft && (
                  <div className="mb-3 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
                    {draft.subject && (
                      <p className="text-xs text-indigo-300 mb-1">Subject: {draft.subject}</p>
                    )}
                    <p className="text-sm text-slate-200">{draft.message}</p>
                  </div>
                )}
                {draftError && (
                  <div className="mb-3 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-sm text-rose-300">
                    {draftError}
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    disabled
                    className="input-field disabled:opacity-50"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center disabled:opacity-50"
                  >
                    <Send className="w-5 h-5 text-white" />
                  </motion.button>
                </div>
                <p className="text-xs text-slate-500 mt-2 text-center">
                  This is a simulation. Generate an AI intro, then run the conversation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Proceed to Shortlist */}
        <AnimatePresence>
          {completed && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-end mt-8 mb-20"
            >
              <Link to="/shortlist" state={{ candidates }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary flex items-center gap-2"
                >
                  View Ranked Shortlist
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OutreachSimulator;

