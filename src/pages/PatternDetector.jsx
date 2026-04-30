/**
 * Pattern Detection Engine
 * Detect algorithmic patterns from problem descriptions
 */

import { useState } from 'react';
import { Search, Lightbulb, ArrowRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

// Pattern keywords mapping
const PATTERN_KEYWORDS = {
  'Sliding Window': {
    keywords: ['subarray', 'substring', 'consecutive', 'window', 'k consecutive', 'maximum sum', 'minimum average', 'longest substring with', 'at most k distinct', 'at least k'],
    weight: 1,
  },
  'Two Pointers': {
    keywords: ['sorted array', 'pair sum', 'two sum', 'two sum in sorted', 'remove duplicates', 'merge sorted', 'squared sorted', '3 sum', '4 sum', 'triplet'],
    weight: 1,
  },
  'Binary Search': {
    keywords: ['search', 'find', 'minimum', 'maximum', 'peak', 'mountain', 'rotated array', 'find element', 'first last', 'search insert', 'sqrt', 'divide', 'power'],
    weight: 1,
  },
  'Prefix Sum': {
    keywords: ['subarray sum', 'range sum', 'continuous subarray', 'sum equals k', 'modulo', 'subarray divisible', 'average', 'sum range'],
    weight: 1,
  },
  'Dynamic Programming': {
    keywords: ['maximum', 'minimum', 'longest', 'shortest', 'optimal', 'ways', 'count', 'distinct ways', 'unique paths', 'knapsack', 'edit distance', 'lcs', 'dp'],
    weight: 1,
  },
  'Graph - BFS/DFS': {
    keywords: ['connected', 'components', 'island', 'flood fill', 'traverse', 'path', 'reachable', 'connected region', 'number of islands', 'max area'],
    weight: 1,
  },
  'Graph - Shortest Path': {
    keywords: ['shortest path', 'minimum distance', 'shortest distance', 'weighted', 'dijkstra', 'bellman', 'floyd', 'network delay', 'cheapest flight'],
    weight: 1,
  },
  'Tree - DFS': {
    keywords: ['tree', 'binary tree', 'root', 'leaf', 'path sum', 'max depth', 'inorder', 'preorder', 'postorder', 'traverse tree', 'validate bst'],
    weight: 1,
  },
  'Tree - BFS': {
    keywords: ['level order', 'binary tree', 'zigzag', 'vertical order', 'right side view', 'average level', 'connect'],
    weight: 1,
  },
  'Linked List': {
    keywords: ['linked list', 'list node', 'cycle', 'detect cycle', 'reverse list', 'merge list', 'intersection', 'palindrome list'],
    weight: 1,
  },
  'Backtracking': {
    keywords: ['permutation', 'combination', 'subset', 'generate', 'all possible', 'n queens', 'sudoku', 'solve', 'restore'],
    weight: 1,
  },
  'Greedy': {
    keywords: ['interval', 'schedule', 'activity', 'meeting', 'maximum meetings', 'minimum platforms', 'jump', 'gas station', 'fractional'],
    weight: 1,
  },
  'Stack': {
    keywords: ['stack', 'parentheses', 'balanced', 'valid', 'nested', 'expression', 'infix', 'postfix', 'evaluate'],
    weight: 1,
  },
  'Hash Table': {
    keywords: ['hash', 'map', 'dictionary', 'frequency', 'count', 'anagram', 'duplicate', 'unique', 'first repeating'],
    weight: 1,
  },
  'Sorting': {
    keywords: ['sort', 'order', 'sorted', 'kth largest', 'kth smallest', 'top k', 'frequency sort', 'relative rank'],
    weight: 1,
  },
};

// Detect patterns from problem description
const detectPatterns = (description) => {
  const lowerDesc = description.toLowerCase();
  const scores = [];

  for (const [pattern, data] of Object.entries(PATTERN_KEYWORDS)) {
    let score = 0;
    const matchedKeywords = [];

    for (const keyword of data.keywords) {
      if (lowerDesc.includes(keyword.toLowerCase())) {
        score += data.weight;
        matchedKeywords.push(keyword);
      }
    }

    if (score > 0) {
      scores.push({
        pattern,
        score,
        matchedKeywords,
        confidence: Math.min(score * 20, 100),
      });
    }
  }

  // Sort by score
  scores.sort((a, b) => b.score - a.score);

  return scores.slice(0, 5);
};

const PatternDetector = () => {
  const [problem, setProblem] = useState('');
  const [detectedPatterns, setDetectedPatterns] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!problem.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate analysis delay
    setTimeout(() => {
      const patterns = detectPatterns(problem);
      setDetectedPatterns(patterns);
      setIsAnalyzing(false);
    }, 500);
  };

  const exampleProblems = [
    'Find the maximum sum of k consecutive elements in an array',
    'Given a sorted array, find if there exists a pair with sum equal to target',
    'Find the longest substring without repeating characters',
    'Count the number of islands in a 2D grid',
    'Find the minimum number of intervals to remove to make the rest non-overlapping',
  ];

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Pattern Detection Engine
          </h1>
          <p className="text-dark-muted">
            Paste a problem description to detect possible algorithmic patterns
          </p>
        </div>

        {/* Input area */}
        <div className="bg-dark-card rounded-lg p-6 mb-6">
          <label className="block text-sm font-medium mb-2">
            Problem Description
          </label>
          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Paste your problem description here..."
            className="w-full h-32 px-4 py-3 bg-dark-bg border border-dark-border rounded-lg resize-none"
          />
          <div className="flex justify-between items-center mt-4">
            <button
              onClick={handleAnalyze}
              disabled={!problem.trim() || isAnalyzing}
              className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>Analyzing...</>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Detect Patterns
                </>
              )}
            </button>
            <span className="text-sm text-dark-muted">
              {problem.length} characters
            </span>
          </div>
        </div>

        {/* Example problems */}
        <div className="bg-dark-card rounded-lg p-6 mb-6">
          <h3 className="text-sm font-medium mb-3">Try an example:</h3>
          <div className="flex flex-wrap gap-2">
            {exampleProblems.map((example, idx) => (
              <button
                key={idx}
                onClick={() => setProblem(example)}
                className="px-3 py-2 text-sm bg-dark-bg hover:bg-dark-border rounded-lg transition-colors text-dark-muted"
              >
                {example.slice(0, 40)}...
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {detectedPatterns.length > 0 && (
          <div className="bg-dark-card rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-warning-500" />
              Detected Patterns
            </h3>
            <div className="space-y-4">
              {detectedPatterns.map((result, idx) => (
                <motion.div
                  key={result.pattern}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 bg-dark-bg rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-semibold">{result.pattern}</span>
                      <span className="text-xs text-dark-muted">#{idx + 1}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-dark-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-500 rounded-full"
                          style={{ width: `${result.confidence}%` }}
                        />
                      </div>
                      <span className="text-sm text-primary-400">{result.confidence}%</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.matchedKeywords.map((keyword, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs bg-primary-600/20 text-primary-400 rounded"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {detectedPatterns.length === 0 && !isAnalyzing && problem && (
          <div className="bg-dark-card rounded-lg p-6 text-center">
            <Search className="w-12 h-12 mx-auto mb-4 text-dark-muted" />
            <p className="text-dark-muted">
              No patterns detected. Try a more detailed problem description.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatternDetector;