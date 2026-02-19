import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, GitBranch, Activity, Clock, CheckCircle, XCircle, AlertTriangle, Sparkles } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const mockFixes = [
  {
    file: 'src/App.js',
    type: 'LINTING',
    line: 42,
    commit: '[AI-AGENT] Fix unused variable warning',
    status: 'SUCCESS'
  },
  {
    file: 'src/components/Header.js',
    type: 'SYNTAX',
    line: 18,
    commit: '[AI-AGENT] Fix missing semicolon',
    status: 'SUCCESS'
  },
  {
    file: 'src/api/client.js',
    type: 'LOGIC',
    line: 35,
    commit: '[AI-AGENT] Correct API endpoint timeout',
    status: 'SUCCESS'
  },
  {
    file: 'src/utils/helpers.js',
    type: 'LINTING',
    line: 67,
    commit: '[AI-AGENT] Remove console.log statement',
    status: 'SUCCESS'
  },
  {
    file: 'Dockerfile',
    type: 'SYNTAX',
    line: 8,
    commit: '[AI-AGENT] Fix CMD instruction format',
    status: 'FAILED'
  },
  {
    file: 'src/index.js',
    type: 'LINTING',
    line: 12,
    commit: '[AI-AGENT] Fix import order',
    status: 'SUCCESS'
  }
];

const mockTimeline = [
  { iteration: '1/5', status: 'PASSED', timestamp: '10:32:15 AM', time: '45s' },
  { iteration: '2/5', status: 'PASSED', timestamp: '10:33:02 AM', time: '47s' },
  { iteration: '3/5', status: 'FAILED', timestamp: '10:33:51 AM', time: '49s' },
  { iteration: '4/5', status: 'PASSED', timestamp: '10:34:42 AM', time: '51s' },
  { iteration: '5/5', status: 'PASSED', timestamp: '10:35:35 AM', time: '53s' }
];

export const Dashboard = () => {
  const [repoUrl, setRepoUrl] = useState('');
  const [teamName, setTeamName] = useState('');
  const [leaderName, setLeaderName] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  const totalScore = 88;
  const speedBonus = 10;
  const efficiencyPenalty = -2;
  const branchName = teamName && leaderName 
    ? `${teamName.toUpperCase().replace(/\s+/g, '_')}_${leaderName.toUpperCase().replace(/\s+/g, '_')}_AI_FIX`
    : 'TEAM_NAME_LEADER_NAME_AI_FIX';

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 radial-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1IiBoZWlnaHQ9IjUiPgo8cmVjdCB3aWR0aD0iNSIgaGVpZ2h0PSI1IiBmaWxsPSIjMDAwMDAwIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDVMNSAwWk02IDRMNCA2Wk0tMSAxTDEgLTFaIiBzdHJva2U9IiMxMTExMTEiIHN0cm9rZS13aWR0aD0iMSI+PC9wYXRoPgo8L3N2Zz4=')] opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-rajdhani tracking-tight mb-3 bg-gradient-to-r from-white via-[#00FF9D] to-white bg-clip-text text-transparent">
            AUTONOMOUS DEVOPS AI AGENT
          </h1>
          <p className="text-gray-400 text-base sm:text-lg font-inter">Intelligent code analysis and automated fixes powered by AI</p>
        </motion.div>

        {/* Central Octocat */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="flex justify-center mb-12"
        >
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 flex items-center justify-center rounded-full bg-black/50 border border-white/10 neon-border" data-testid="octocat-icon">
            {analyzing && (
              <div className="absolute inset-0 rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#00FF9D]/30 to-transparent animate-scan" />
              </div>
            )}
            <Github className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 text-white octocat-glow" />
            {analyzing && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#00FF9D]"
              />
            )}
          </div>
        </motion.div>

        {/* Input Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6 sm:p-8 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6">
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">GitHub Repository URL</label>
              <input
                type="text"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/user/repo"
                className="w-full px-4 py-3 rounded-lg glass-input font-mono text-sm"
                data-testid="repo-url-input"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">Team Name</label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Cyberdyne Systems"
                className="w-full px-4 py-3 rounded-lg glass-input font-mono text-sm"
                data-testid="team-name-input"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">Team Leader Name</label>
              <input
                type="text"
                value={leaderName}
                onChange={(e) => setLeaderName(e.target.value)}
                placeholder="Sarah Connor"
                className="w-full px-4 py-3 rounded-lg glass-input font-mono text-sm"
                data-testid="leader-name-input"
              />
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={analyzing || !repoUrl || !teamName || !leaderName}
            className="w-full py-4 bg-[#00FF9D]/10 hover:bg-[#00FF9D]/20 text-[#00FF9D] font-rajdhani font-bold text-lg border border-[#00FF9D]/50 neon-border rounded-lg uppercase tracking-widest transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            data-testid="analyze-button"
          >
            {analyzing ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5" />
                </motion.div>
                Analyzing Repository...
              </>
            ) : (
              <>
                <Activity className="w-5 h-5" />
                Analyze Repository
              </>
            )}
          </button>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {showResults && (
            <>
              {/* Run Summary & Score */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
              >
                {/* Run Summary Card */}
                <div className="glass-card rounded-2xl p-6">
                  <h2 className="text-2xl font-rajdhani font-semibold mb-4 flex items-center gap-2">
                    <GitBranch className="w-6 h-6 text-[#00FF9D]" />
                    Run Summary
                  </h2>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-mono uppercase text-gray-500 mb-1">Repository</p>
                      <p className="text-sm font-mono text-gray-300 break-all" data-testid="analyzed-repo">{repoUrl || 'https://github.com/tech-team/autonomous-devops'}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-mono uppercase text-gray-500 mb-1">Team</p>
                        <p className="text-sm font-mono text-gray-300" data-testid="analyzed-team">{teamName || 'Cyberdyne Systems'}</p>
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase text-gray-500 mb-1">Leader</p>
                        <p className="text-sm font-mono text-gray-300" data-testid="analyzed-leader">{leaderName || 'Sarah Connor'}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase text-gray-500 mb-1">Generated Branch</p>
                      <p className="text-sm font-mono text-[#00FF9D] font-bold" data-testid="generated-branch">{branchName}</p>
                    </div>
                  </div>
                </div>

                {/* Score Breakdown Panel */}
                <div className="glass-card rounded-2xl p-6">
                  <h2 className="text-2xl font-rajdhani font-semibold mb-4 flex items-center gap-2">
                    <Activity className="w-6 h-6 text-[#00F0FF]" />
                    Score Breakdown
                  </h2>
                  <div className="flex flex-col items-center justify-center mb-6">
                    <div className="text-6xl font-rajdhani font-bold text-[#00FF9D] mb-2" data-testid="total-score">{totalScore}</div>
                    <div className="text-gray-400 text-sm font-mono">out of 100+</div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm font-mono mb-2">
                        <span className="text-gray-400">Base Score</span>
                        <span className="text-white">80</span>
                      </div>
                      <Progress value={80} className="h-2" />
                    </div>
                    <div className="flex justify-between text-sm font-mono">
                      <span className="text-green-400">Speed Bonus (&lt;5 min)</span>
                      <span className="text-green-400">+{speedBonus}</span>
                    </div>
                    <div className="flex justify-between text-sm font-mono">
                      <span className="text-red-400">Efficiency Penalty</span>
                      <span className="text-red-400">{efficiencyPenalty}</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono uppercase text-gray-500">CI/CD Status</span>
                        <span className="status-badge-pass px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider" data-testid="cicd-status">PASSED</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-mono" data-testid="total-time">4m 05s</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Fixes Applied Table */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card rounded-2xl p-6 mb-8"
              >
                <h2 className="text-2xl font-rajdhani font-semibold mb-6 flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-[#00FF9D]" />
                  Fixes Applied
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full" data-testid="fixes-table">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left text-xs font-mono uppercase text-gray-500 tracking-wider pb-4 px-2">File</th>
                        <th className="text-left text-xs font-mono uppercase text-gray-500 tracking-wider pb-4 px-2">Bug Type</th>
                        <th className="text-left text-xs font-mono uppercase text-gray-500 tracking-wider pb-4 px-2">Line</th>
                        <th className="text-left text-xs font-mono uppercase text-gray-500 tracking-wider pb-4 px-2">Commit Message</th>
                        <th className="text-left text-xs font-mono uppercase text-gray-500 tracking-wider pb-4 px-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockFixes.map((fix, index) => (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * index }}
                          className="border-b border-white/5 hover:bg-white/5 transition-colors"
                        >
                          <td className="py-4 text-sm font-mono text-gray-300 px-2">{fix.file}</td>
                          <td className="py-4 px-2">
                            <span className="inline-block px-2 py-1 rounded text-xs font-mono bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20">
                              {fix.type}
                            </span>
                          </td>
                          <td className="py-4 text-sm font-mono text-gray-300 px-2">{fix.line}</td>
                          <td className="py-4 text-sm font-mono text-gray-300 px-2">{fix.commit}</td>
                          <td className="py-4 px-2">
                            {fix.status === 'SUCCESS' ? (
                              <div className="flex items-center gap-2 text-green-400">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-xs font-mono">SUCCESS</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 text-red-400">
                                <XCircle className="w-4 h-4" />
                                <span className="text-xs font-mono">FAILED</span>
                              </div>
                            )}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* CI/CD Status Timeline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card rounded-2xl p-6"
              >
                <h2 className="text-2xl font-rajdhani font-semibold mb-6 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-[#00F0FF]" />
                  CI/CD Status Timeline
                </h2>
                <div className="space-y-4" data-testid="cicd-timeline">
                  {mockTimeline.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center gap-4 p-4 rounded-lg bg-black/40 border border-white/5 hover:border-white/10 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        {item.status === 'PASSED' ? (
                          <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-green-400" />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                            <XCircle className="w-6 h-6 text-red-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-lg font-rajdhani font-semibold text-white">Iteration {item.iteration}</span>
                          <span className={item.status === 'PASSED' ? 'status-badge-pass px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider' : 'status-badge-fail px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider'}>
                            {item.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm font-mono text-gray-400">
                          <span>{item.timestamp}</span>
                          <span>•</span>
                          <span>{item.time}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};