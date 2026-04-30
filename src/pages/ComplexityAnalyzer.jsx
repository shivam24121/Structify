/**
 * Complexity Analyzer Page
 */

import { useState } from 'react';
import { Code, Clock, HardDrive, Info, AlertTriangle } from 'lucide-react';
import { analyzeComplexity, getComplexityDescription } from '../engine/complexityAnalyzer';

const ComplexityAnalyzer = () => {
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = () => {
    if (!code.trim()) return;
    const analysis = analyzeComplexity(code);
    setResult(analysis);
  };

  const exampleCode = `// Example: Nested loop
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    console.log(i, j);
  }
}`;

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Complexity Analyzer
          </h1>
          <p className="text-dark-muted">
            Paste pseudocode or logic to estimate time and space complexity
          </p>
        </div>

        {/* Input area */}
        <div className="bg-dark-card rounded-lg p-6 mb-6">
          <label className="block text-sm font-medium mb-2">
            Code / Pseudocode
          </label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your code or pseudocode here..."
            className="w-full h-48 px-4 py-3 bg-dark-bg border border-dark-border rounded-lg font-mono text-sm resize-none"
          />
          <div className="flex justify-between items-center mt-4">
            <button
              onClick={handleAnalyze}
              disabled={!code.trim()}
              className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors disabled:opacity-50"
            >
              <Code className="w-4 h-4" />
              Analyze
            </button>
            <button
              onClick={() => setCode(exampleCode)}
              className="text-sm text-primary-400 hover:text-primary-300"
            >
              Load Example
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Time complexity */}
            <div className="bg-dark-card rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-500" />
                Time Complexity
              </h3>
              <div className="text-4xl font-bold font-mono text-primary-400 mb-2">
                {result.timeComplexity}
              </div>
              <p className="text-dark-muted">
                {getComplexityDescription(result.timeComplexity).description}
              </p>
              <div className="mt-4">
                <span className="text-sm text-dark-muted">Performance: </span>
                <span 
                  className="text-sm font-medium"
                  style={{ color: getComplexityDescription(result.timeComplexity).color }}
                >
                  {getComplexityDescription(result.timeComplexity).performance}
                </span>
              </div>
            </div>

            {/* Space complexity */}
            <div className="bg-dark-card rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <HardDrive className="w-5 h-5 text-primary-500" />
                Space Complexity
              </h3>
              <div className="text-4xl font-bold font-mono text-purple-400 mb-2">
                {result.spaceComplexity}
              </div>
              <p className="text-dark-muted">
                Memory usage relative to input size
              </p>
            </div>
          </div>
        )}

        {/* Reasoning */}
        {result && result.reasoning.length > 0 && (
          <div className="bg-dark-card rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-primary-500" />
              Analysis
            </h3>
            <ul className="space-y-2">
              {result.reasoning.map((reason, idx) => (
                <li key={idx} className="flex items-center gap-2 text-dark-muted">
                  <ArrowRight className="w-4 h-4 text-primary-500" />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Complexity reference */}
        <div className="bg-dark-card rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Complexity Reference</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="p-2 text-left text-dark-muted">Complexity</th>
                  <th className="p-2 text-left text-dark-muted">Name</th>
                  <th className="p-2 text-left text-dark-muted">Example</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { c: 'O(1)', name: 'Constant', example: 'Array access, hash lookup' },
                  { c: 'O(log n)', name: 'Logarithmic', example: 'Binary search' },
                  { c: 'O(n)', name: 'Linear', example: 'Simple loop' },
                  { c: 'O(n log n)', name: 'Linearithmic', example: 'Merge sort, heap sort' },
                  { c: 'O(n²)', name: 'Quadratic', example: 'Nested loops' },
                  { c: 'O(2^n)', name: 'Exponential', example: 'Recursive Fibonacci' },
                  { c: 'O(n!)', name: 'Factorial', example: 'Permutations' },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-dark-border">
                    <td className="p-2 font-mono text-primary-400">{row.c}</td>
                    <td className="p-2 text-dark-muted">{row.name}</td>
                    <td className="p-2 text-dark-muted">{row.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplexityAnalyzer;