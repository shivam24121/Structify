/**
 * Complexity Analyzer
 * Analyzes pseudocode and estimates time/space complexity
 */

const COMPLEXITY_PATTERNS = {
  // O(1) patterns
  constant: {
    patterns: [
      /array\[0\]/i,
      /array\.length/i,
      /Math\.abs/i,
      /Math\.max/i,
      /Math\.min/i,
    ],
    complexity: 'O(1)',
    name: 'Constant Time',
  },
  // O(log n) patterns
  logarithmic: {
    patterns: [
      /while.*>.*0.*\/2/i,
      /while.*>=.*2/i,
      /binary.*search/i,
      /mid.*=.*left.*\+.*right/i,
      /Math\.log/i,
      /Math\.floor.*\/2/i,
    ],
    complexity: 'O(log n)',
    name: 'Logarithmic Time',
  },
  // O(n) patterns
  linear: {
    patterns: [
      /for.*of/i,
      /for.*in/i,
      /\.forEach/i,
      /\.map/i,
      /\.filter/i,
      /while.*length.*>.*0/i,
    ],
    complexity: 'O(n)',
    name: 'Linear Time',
  },
  // O(n log n) patterns
  linearithmic: {
    patterns: [
      /sort\(\)/i,
      /\.sort\(/i,
      /merge.*sort/i,
      /quick.*sort/i,
      /heap.*sort/i,
    ],
    complexity: 'O(n log n)',
    name: 'Linearithmic Time',
  },
  // O(n²) patterns
  quadratic: {
    patterns: [
      /for.*for/i,
      /nested.*loop/i,
      /i\+\+.*j\+\+/i,
      /\.forEach.*\.forEach/i,
    ],
    complexity: 'O(n²)',
    name: 'Quadratic Time',
  },
  // O(n³) patterns
  cubic: {
    patterns: [
      /for.*for.*for/i,
      /triple.*nested/i,
    ],
    complexity: 'O(n³)',
    name: 'Cubic Time',
  },
  // O(2^n) patterns
  exponential: {
    patterns: [
      /subset/i,
      /power.*set/i,
      /fibonacci.*recursive/i,
    ],
    complexity: 'O(2^n)',
    name: 'Exponential Time',
  },
  // O(n!) patterns
  factorial: {
    patterns: [
      /permutation/i,
      /all.*arrangements/i,
    ],
    complexity: 'O(n!)',
    name: 'Factorial Time',
  },
};

// Space complexity patterns
const SPACE_PATTERNS = {
  'O(1)': [
    /let.*=.*\d+/i,
    /const.*=.*\d+/i,
    /no.*new.*array/i,
  ],
  'O(n)': [
    /new.*Array/i,
    /\[.*\.push/i,
    /\.slice\(/i,
    /\.map\(/i,
  ],
  'O(n²)': [
    /new.*Array.*Array/i,
    /matrix/i,
  ],
};

// Analyze code complexity
export const analyzeComplexity = (code) => {
  const lines = code.split('\n').filter(line => line.trim());
  const results = {
    timeComplexity: null,
    spaceComplexity: null,
    reasoning: [],
    confidence: 0,
  };

  // Analyze time complexity
  let bestMatch = { complexity: 'O(1)', name: 'Constant', confidence: 0 };
  
  for (const [key, value] of Object.entries(COMPLEXITY_PATTERNS)) {
    for (const pattern of value.patterns) {
      if (pattern.test(code)) {
        const confidence = calculateConfidence(code, pattern);
        if (confidence > bestMatch.confidence) {
          bestMatch = {
            complexity: value.complexity,
            name: value.name,
            confidence,
          };
        }
      }
    }
  }

  results.timeComplexity = bestMatch.complexity;
  results.confidence = bestMatch.confidence;

  // Analyze nested loops for more accurate complexity
  const nestedLoopCount = countNestedLoops(code);
  if (nestedLoopCount > 0) {
    if (nestedLoopCount === 1) {
      results.timeComplexity = 'O(n)';
    } else if (nestedLoopCount === 2) {
      results.timeComplexity = 'O(n²)';
    } else if (nestedLoopCount === 3) {
      results.timeComplexity = 'O(n³)';
    }
    results.reasoning.push(`Detected ${nestedLoopCount} nested loop(s)`);
  }

  // Analyze space complexity
  let spaceMatch = 'O(1)';
  for (const [complexity, patterns] of Object.entries(SPACE_PATTERNS)) {
    for (const pattern of patterns) {
      if (pattern.test(code)) {
        spaceMatch = complexity;
        break;
      }
    }
  }
  results.spaceComplexity = spaceMatch;

  // Add reasoning
  if (results.timeComplexity === 'O(n²)' && nestedLoopCount >= 2) {
    results.reasoning.push('Multiple nested loops detected');
  }

  return results;
};

// Calculate confidence score
const calculateConfidence = (code, pattern) => {
  const matches = code.match(pattern);
  return matches ? Math.min(matches.length * 0.3, 0.9) : 0.1;
};

// Count nested loops
const countNestedLoops = (code) => {
  let maxDepth = 0;
  let currentDepth = 0;
  
  const forPattern = /for\s*\(/g;
  const whilePattern = /while\s*\(/g;
  
  let match;
  while ((match = forPattern.exec(code)) || (match = whilePattern.exec(code))) {
    // Simple heuristic: count indentation changes
    currentDepth++;
    maxDepth = Math.max(maxDepth, currentDepth);
  }
  
  return maxDepth;
};

// Get complexity description
export const getComplexityDescription = (complexity) => {
  const descriptions = {
    'O(1)': {
      description: 'Constant Time',
      performance: 'Excellent',
      color: '#22c55e',
    },
    'O(log n)': {
      description: 'Logarithmic Time',
      performance: 'Very Good',
      color: '#22c55e',
    },
    'O(n)': {
      description: 'Linear Time',
      performance: 'Good',
      color: '#0ea5e9',
    },
    'O(n log n)': {
      description: 'Linearithmic Time',
      performance: 'Good',
      color: '#0ea5e9',
    },
    'O(n²)': {
      description: 'Quadratic Time',
      performance: 'Fair',
      color: '#f59e0b',
    },
    'O(n³)': {
      description: 'Cubic Time',
      performance: 'Poor',
      color: '#ef4444',
    },
    'O(2^n)': {
      description: 'Exponential Time',
      performance: 'Very Poor',
      color: '#ef4444',
    },
    'O(n!)': {
      description: 'Factorial Time',
      performance: 'Extremely Poor',
      color: '#dc2626',
    },
  };
  
  return descriptions[complexity] || { description: 'Unknown', performance: 'Unknown', color: '#94a3b8' };
};

export default { analyzeComplexity, getComplexityDescription };