/**
 * Problem Tracker Page
 * Track problems solved during practice
 */

import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Trash2, Edit2, CheckCircle, BookOpen, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TOPICS = [
  'Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs',
  'Dynamic Programming', 'Sorting', 'Searching', 'Hash Tables',
  'Stacks & Queues', 'Recursion', 'Math', 'Bit Manipulation'
];

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const PLATFORMS = ['LeetCode', 'Codeforces', 'HackerRank', 'GeeksForGeeks', 'InterviewBit'];

const ProblemTracker = () => {
  const [problems, setProblems] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);
  const [filterTopic, setFilterTopic] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('structify-problems');
    if (saved) {
      setProblems(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('structify-problems', JSON.stringify(problems));
  }, [problems]);

  const [newProblem, setNewProblem] = useState({
    name: '',
    platform: 'LeetCode',
    topic: 'Arrays',
    difficulty: 'Easy',
    notes: '',
    status: 'solved',
  });

  const handleAddProblem = () => {
    if (!newProblem.name.trim()) return;
    
    const problem = {
      ...newProblem,
      id: Date.now(),
      dateAdded: new Date().toISOString(),
    };
    
    setProblems([problem, ...problems]);
    setNewProblem({
      name: '',
      platform: 'LeetCode',
      topic: 'Arrays',
      difficulty: 'Easy',
      notes: '',
      status: 'solved',
    });
    setShowAddModal(false);
  };

  const handleDeleteProblem = (id) => {
    setProblems(problems.filter(p => p.id !== id));
  };

  const handleEditProblem = (problem) => {
    setEditingProblem(problem);
    setNewProblem(problem);
    setShowAddModal(true);
  };

  const handleUpdateProblem = () => {
    setProblems(problems.map(p => 
      p.id === editingProblem.id ? { ...newProblem, id: p.id, dateAdded: p.dateAdded } : p
    ));
    setEditingProblem(null);
    setShowAddModal(false);
  };

  // Filter problems
  const filteredProblems = problems.filter(problem => {
    const matchesTopic = filterTopic === 'all' || problem.topic === filterTopic;
    const matchesDifficulty = filterDifficulty === 'all' || problem.difficulty === filterDifficulty;
    const matchesSearch = problem.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesDifficulty && matchesSearch;
  });

  // Stats
  const stats = {
    total: problems.length,
    easy: problems.filter(p => p.difficulty === 'Easy').length,
    medium: problems.filter(p => p.difficulty === 'Medium').length,
    hard: problems.filter(p => p.difficulty === 'Hard').length,
    byTopic: TOPICS.map(topic => ({
      topic,
      count: problems.filter(p => p.topic === topic).length,
    })).filter(t => t.count > 0),
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-success-400 bg-success-400/10';
      case 'Medium': return 'text-warning-400 bg-warning-400/10';
      case 'Hard': return 'text-error-400 bg-error-400/10';
      default: return 'text-dark-muted';
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Problem Tracker
          </h1>
          <p className="text-dark-muted">
            Track your practice problems and monitor progress
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-dark-card rounded-lg p-4">
            <div className="text-2xl font-bold text-primary-400">{stats.total}</div>
            <div className="text-sm text-dark-muted">Total Problems</div>
          </div>
          <div className="bg-dark-card rounded-lg p-4">
            <div className="text-2xl font-bold text-success-400">{stats.easy}</div>
            <div className="text-sm text-dark-muted">Easy</div>
          </div>
          <div className="bg-dark-card rounded-lg p-4">
            <div className="text-2xl font-bold text-warning-400">{stats.medium}</div>
            <div className="text-sm text-dark-muted">Medium</div>
          </div>
          <div className="bg-dark-card rounded-lg p-4">
            <div className="text-2xl font-bold text-error-400">{stats.hard}</div>
            <div className="text-sm text-dark-muted">Hard</div>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-muted" />
            <input
              type="text"
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg"
            />
          </div>
          <select
            value={filterTopic}
            onChange={(e) => setFilterTopic(e.target.value)}
            className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg"
          >
            <option value="all">All Topics</option>
            {TOPICS.map(topic => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>
          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg"
          >
            <option value="all">All Difficulties</option>
            {DIFFICULTIES.map(diff => (
              <option key={diff} value={diff}>{diff}</option>
            ))}
          </select>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Problem
          </button>
        </div>

        {/* Problems list */}
        <div className="bg-dark-card rounded-lg overflow-hidden">
          {filteredProblems.length === 0 ? (
            <div className="p-12 text-center">
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-dark-muted" />
              <h3 className="text-xl font-semibold mb-2">No Problems Found</h3>
              <p className="text-dark-muted">
                {problems.length === 0 
                  ? 'Add your first problem to start tracking your progress'
                  : 'Try adjusting your filters'
                }
              </p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-dark-bg">
                <tr>
                  <th className="p-4 text-left text-dark-muted">Problem</th>
                  <th className="p-4 text-left text-dark-muted">Platform</th>
                  <th className="p-4 text-left text-dark-muted">Topic</th>
                  <th className="p-4 text-left text-dark-muted">Difficulty</th>
                  <th className="p-4 text-right text-dark-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProblems.map((problem, idx) => (
                  <motion.tr
                    key={problem.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-t border-dark-border"
                  >
                    <td className="p-4">
                      <div className="font-medium">{problem.name}</div>
                      {problem.notes && (
                        <div className="text-sm text-dark-muted mt-1 truncate max-w-xs">
                          {problem.notes}
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-dark-muted">{problem.platform}</td>
                    <td className="p-4 text-dark-muted">{problem.topic}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs ${getDifficultyColor(problem.difficulty)}`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleEditProblem(problem)}
                        className="p-2 hover:bg-dark-border rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProblem(problem.id)}
                        className="p-2 hover:bg-dark-border rounded-lg transition-colors text-error-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Add/Edit Modal */}
        <AnimatePresence>
          {showAddModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
              onClick={() => {
                setShowAddModal(false);
                setEditingProblem(null);
              }}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-dark-card rounded-lg p-6 w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-xl font-semibold mb-4">
                  {editingProblem ? 'Edit Problem' : 'Add New Problem'}
                </h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Problem name"
                    value={newProblem.name}
                    onChange={(e) => setNewProblem({ ...newProblem, name: e.target.value })}
                    className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg"
                  />
                  <select
                    value={newProblem.platform}
                    onChange={(e) => setNewProblem({ ...newProblem, platform: e.target.value })}
                    className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg"
                  >
                    {PLATFORMS.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  <select
                    value={newProblem.topic}
                    onChange={(e) => setNewProblem({ ...newProblem, topic: e.target.value })}
                    className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg"
                  >
                    {TOPICS.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <select
                    value={newProblem.difficulty}
                    onChange={(e) => setNewProblem({ ...newProblem, difficulty: e.target.value })}
                    className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg"
                  >
                    {DIFFICULTIES.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <textarea
                    placeholder="Notes (optional)"
                    value={newProblem.notes}
                    onChange={(e) => setNewProblem({ ...newProblem, notes: e.target.value })}
                    className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg h-24 resize-none"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={editingProblem ? handleUpdateProblem : handleAddProblem}
                      className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors"
                    >
                      {editingProblem ? 'Update' : 'Add Problem'}
                    </button>
                    <button
                      onClick={() => {
                        setShowAddModal(false);
                        setEditingProblem(null);
                      }}
                      className="px-4 py-2 bg-dark-bg border border-dark-border rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProblemTracker;