/**
 * Dashboard Page
 * Main landing page with overview and quick access
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, GitBranch, Network, Calculator, 
  BookOpen, CheckCircle, Zap, Clock, ArrowRight,
  TrendingUp, Target, Brain
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    id: 'sorting',
    title: 'Algorithm Lab',
    description: 'Visualize sorting algorithms step by step',
    icon: BarChart3,
    color: 'from-blue-500 to-cyan-500',
    path: '/algorithms',
  },
  {
    id: 'graph',
    title: 'Graph Playground',
    description: 'Build and traverse interactive graphs',
    icon: GitBranch,
    color: 'from-green-500 to-emerald-500',
    path: '/graph',
  },
  {
    id: 'structures',
    title: 'Data Structures',
    description: 'Build BST, AVL, Heap, and more',
    icon: Network,
    color: 'from-purple-500 to-pink-500',
    path: '/structures',
  },
  {
    id: 'dp',
    title: 'DP Visualizer',
    description: 'Understand dynamic programming',
    icon: Calculator,
    color: 'from-orange-500 to-amber-500',
    path: '/dp',
  },
  {
    id: 'benchmark',
    title: 'Benchmark Lab',
    description: 'Compare algorithm performance',
    icon: TrendingUp,
    color: 'from-red-500 to-rose-500',
    path: '/benchmark',
  },
  {
    id: 'patterns',
    title: 'Pattern Library',
    description: 'Learn algorithmic patterns',
    icon: BookOpen,
    color: 'from-indigo-500 to-violet-500',
    path: '/patterns',
  },
  {
    id: 'tracker',
    title: 'Problem Tracker',
    description: 'Track your practice progress',
    icon: CheckCircle,
    color: 'from-teal-500 to-cyan-500',
    path: '/tracker',
  },
  {
    id: 'detector',
    title: 'Pattern Detector',
    description: 'Detect patterns from problem text',
    icon: Zap,
    color: 'from-yellow-500 to-orange-500',
    path: '/detector',
  },
];

const Dashboard = () => {
  const [stats, setStats] = useState({
    problemsSolved: 0,
    hoursPracticed: 0,
    patternsLearned: 0,
    algorithmsMastered: 0,
  });

  useEffect(() => {
    // Load stats from localStorage
    const problems = JSON.parse(localStorage.getItem('structify-problems') || '[]');
    setStats({
      problemsSolved: problems.length,
      hoursPracticed: Math.floor(problems.length * 0.5),
      patternsLearned: 0,
      algorithmsMastered: 0,
    });
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero section */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Welcome to Structify
            </h1>
            <p className="text-xl text-dark-muted max-w-2xl mx-auto">
              Advanced Data Structures & Algorithms Learning Platform
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Problems Tracked', value: stats.problemsSolved, icon: Target },
              { label: 'Hours Practiced', value: stats.hoursPracticed, icon: Clock },
              { label: 'Patterns Learned', value: stats.patternsLearned, icon: Brain },
              { label: 'Algorithms', value: stats.algorithmsMastered, icon: TrendingUp },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-dark-card rounded-lg p-4 text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary-500" />
                <div className="text-2xl font-bold text-primary-400">{stat.value}</div>
                <div className="text-sm text-dark-muted">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Features grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Explore Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, idx) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  to={feature.path}
                  className="block bg-dark-card rounded-lg p-6 hover:transform hover:-translate-y-2 transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-dark-muted">
                    {feature.description}
                  </p>
                  <div className="mt-4 flex items-center text-primary-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick start guide */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-dark-card rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-3">Getting Started</h3>
            <ol className="space-y-3 text-dark-muted text-sm">
              <li className="flex items-start gap-2">
                <span className="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center text-xs flex-shrink-0">1</span>
                Start with Algorithm Lab to understand sorting
              </li>
              <li className="flex items-start gap-2">
                <span className="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center text-xs flex-shrink-0">2</span>
                Explore Graph Playground for pathfinding
              </li>
              <li className="flex items-start gap-2">
                <span className="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center text-xs flex-shrink-0">3</span>
                Learn patterns in Pattern Library
              </li>
            </ol>
          </div>

          <div className="bg-dark-card rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-3">Why Structify?</h3>
            <ul className="space-y-2 text-dark-muted text-sm">
              <li>• Step-by-step algorithm visualization</li>
              <li>• Interactive graph builder</li>
              <li>• Performance benchmarking</li>
              <li>• Pattern detection engine</li>
              <li>• Problem tracking system</li>
            </ul>
          </div>

          <div className="bg-dark-card rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-3">Practice Tips</h3>
            <ul className="space-y-2 text-dark-muted text-sm">
              <li>• Start with easy problems</li>
              <li>• Focus on understanding patterns</li>
              <li>• Track your progress regularly</li>
              <li>• Compare different algorithms</li>
              <li>• Take notes while practicing</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;