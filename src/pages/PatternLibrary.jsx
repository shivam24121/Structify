/**
 * Pattern Library Page
 * Learn common algorithmic patterns
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, BookOpen, Code, AlertTriangle, Lightbulb } from 'lucide-react';
import patterns from '../algorithms/patterns/patterns';

const PatternLibrary = () => {
  const [selectedPattern, setSelectedPattern] = useState('slidingWindow');
  const [activeTab, setActiveTab] = useState('explanation');

  const currentPattern = patterns[selectedPattern];

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Pattern Learning System
          </h1>
          <p className="text-dark-muted">
            Master common algorithmic patterns used in coding interviews
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Pattern list */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Patterns
            </h3>
            <div className="space-y-2">
              {Object.entries(patterns).map(([key, pattern]) => (
                <button
                  key={key}
                  onClick={() => setSelectedPattern(key)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    selectedPattern === key
                      ? 'bg-primary-600 text-white'
                      : 'hover:bg-dark-border text-dark-muted'
                  }`}
                >
                  {pattern.name}
                </button>
              ))}
            </div>
          </div>

          {/* Pattern content */}
          <div className="lg:col-span-3">
            <div className="bg-dark-card rounded-lg p-6">
              {/* Pattern header */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">{currentPattern.name}</h2>
                <p className="text-dark-muted">{currentPattern.description}</p>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setActiveTab('explanation')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'explanation'
                      ? 'bg-primary-600'
                      : 'bg-dark-bg hover:bg-dark-border'
                  }`}
                >
                  Explanation
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'code'
                      ? 'bg-primary-600'
                      : 'bg-dark-bg hover:bg-dark-border'
                  }`}
                >
                  Code
                </button>
                <button
                  onClick={() => setActiveTab('mistakes')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'mistakes'
                      ? 'bg-primary-600'
                      : 'bg-dark-bg hover:bg-dark-border'
                  }`}
                >
                  Common Mistakes
                </button>
              </div>

              {/* Tab content */}
              <AnimatePresence mode="wait">
                {activeTab === 'explanation' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    {/* When to use */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-warning-500" />
                        When to Use
                      </h3>
                      <ul className="space-y-2">
                        {currentPattern.whenToUse.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-dark-muted">
                            <ChevronRight className="w-4 h-4 text-primary-500 mt-1 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* How it works */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3">How It Works</h3>
                      <ol className="space-y-2">
                        {currentPattern.howItWorks.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center text-sm flex-shrink-0">
                              {idx + 1}
                            </span>
                            <span className="text-dark-muted">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Complexity */}
                    <div className="p-4 bg-dark-bg rounded-lg">
                      <span className="text-dark-muted">Complexity: </span>
                      <span className="text-primary-400 font-mono">
                        {currentPattern.complexity}
                      </span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'code' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    {currentPattern.example && (
                      <div>
                        <h3 className="text-lg font-semibold mb-3">
                          {currentPattern.example.problem}
                        </h3>
                        <pre className="code-block overflow-x-auto">
                          <code>{currentPattern.example.code}</code>
                        </pre>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'mistakes' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <ul className="space-y-3">
                      {currentPattern.commonMistakes.map((mistake, idx) => (
                        <li key={idx} className="flex items-start gap-3 p-3 bg-dark-bg rounded-lg">
                          <AlertTriangle className="w-5 h-5 text-error-500 flex-shrink-0 mt-0.5" />
                          <span className="text-dark-muted">{mistake}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatternLibrary;