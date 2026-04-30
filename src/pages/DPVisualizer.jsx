/**
 * Dynamic Programming Visualizer Page
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { lcs, knapsack, editDistance } from '../algorithms/dp/dpAlgorithms';

const DPVisualizer = () => {
  const [algorithm, setAlgorithm] = useState('lcs');
  const [input1, setInput1] = useState('AGGTAB');
  const [input2, setInput2] = useState('GXTXAYB');
  const [dpTable, setDpTable] = useState([]);
  const [result, setResult] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState([]);

  const runAlgorithm = () => {
    let data;
    switch (algorithm) {
      case 'lcs':
        data = lcs(input1, input2);
        break;
      case 'knapsack':
        const weights = [2, 3, 4, 5];
        const values = [3, 4, 5, 6];
        data = knapsack(weights, values, parseInt(input1) || 5);
        break;
      case 'editDistance':
        data = editDistance(input1, input2);
        break;
      default:
        return;
    }
    setSteps(data.steps);
    setDpTable(data.dp);
    setResult(data.lcs || data.maxValue || data.distance);
    setCurrentStep(0);
  };

  useEffect(() => {
    runAlgorithm();
  }, []);

  const getCellColor = (i, j) => {
    if (currentStep >= steps.length) return 'bg-dark-card';
    
    const step = steps[currentStep];
    if (!step?.data) return 'bg-dark-card';
    
    const { i: stepI, j: stepJ } = step.data;
    if (stepI === i && stepJ === j) {
      return 'bg-primary-500';
    }
    return 'bg-dark-card';
  };

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Dynamic Programming Visualizer
          </h1>
          <p className="text-dark-muted">
            Visualize how DP tables are filled step by step
          </p>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          {/* Algorithm selector */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Algorithm</h3>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg"
            >
              <option value="lcs">Longest Common Subsequence</option>
              <option value="knapsack">0/1 Knapsack</option>
              <option value="editDistance">Edit Distance</option>
            </select>
          </div>

          {/* Input 1 */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">
              {algorithm === 'knapsack' ? 'Capacity' : 'String 1'}
            </h3>
            <input
              type="text"
              value={input1}
              onChange={(e) => setInput1(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg"
            />
          </div>

          {/* Input 2 */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">String 2</h3>
            <input
              type="text"
              value={input2}
              onChange={(e) => setInput2(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg"
              disabled={algorithm === 'knapsack'}
            />
          </div>

          {/* Run button */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Actions</h3>
            <button
              onClick={runAlgorithm}
              className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors"
            >
              Run Algorithm
            </button>
          </div>
        </div>

        {/* Result */}
        {result !== null && (
          <div className="mb-6 p-4 bg-dark-card rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Result</h3>
            <div className="text-3xl font-bold text-primary-400">
              {algorithm === 'lcs' && `LCS: "${result}"`}
              {algorithm === 'knapsack' && `Max Value: ${result}`}
              {algorithm === 'editDistance' && `Edit Distance: ${result}`}
            </div>
          </div>
        )}

        {/* DP Table */}
        {dpTable.length > 0 && (
          <div className="bg-dark-card rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">DP Table</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="p-2"></th>
                    <th className="p-2 text-dark-muted">∅</th>
                    {algorithm === 'knapsack' 
                      ? Array.from({ length: dpTable[0]?.length || 0 }, (_, i) => (
                          <th key={i} className="p-2 text-dark-muted">{i}</th>
                        ))
                      : input2.split('').map((char, i) => (
                          <th key={i} className="p-2 text-dark-muted">{char}</th>
                        ))
                    }
                  </tr>
                </thead>
                <tbody>
                  {dpTable.map((row, i) => (
                    <tr key={i}>
                      <td className="p-2 text-dark-muted">
                        {algorithm === 'knapsack' ? `Item ${i}` : (i === 0 ? '∅' : input1[i - 1] || '')}
                      </td>
                      {row.map((cell, j) => (
                        <td key={j} className="p-1">
                          <motion.div
                            className={`w-12 h-12 flex items-center justify-center rounded ${getCellColor(i, j)}`}
                            animate={{ scale: currentStep >= 0 ? 1 : 0.9 }}
                            transition={{ duration: 0.2 }}
                          >
                            {cell}
                          </motion.div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Step controls */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            className="px-4 py-2 bg-dark-card rounded-lg hover:bg-dark-border"
            disabled={currentStep === 0}
          >
            Previous
          </button>
          <span className="text-dark-muted">
            Step {currentStep + 1} of {steps.length}
          </span>
          <button
            onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
            className="px-4 py-2 bg-dark-card rounded-lg hover:bg-dark-border"
            disabled={currentStep >= steps.length - 1}
          >
            Next
          </button>
        </div>

        {/* Step description */}
        {steps[currentStep]?.data?.description && (
          <div className="p-4 bg-dark-card rounded-lg">
            <h4 className="text-sm font-medium mb-2">Current Step</h4>
            <p className="text-dark-muted">
              {steps[currentStep].data.description}
            </p>
          </div>
        )}

        {/* Algorithm info */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">LCS</h3>
            <p className="text-sm text-dark-muted">
              Finds the longest subsequence common to two sequences.
            </p>
            <div className="mt-2 text-sm text-primary-400">O(mn) time, O(mn) space</div>
          </div>

          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">0/1 Knapsack</h3>
            <p className="text-sm text-dark-muted">
              Maximizes value while respecting weight capacity.
            </p>
            <div className="mt-2 text-sm text-primary-400">O(nW) time, O(nW) space</div>
          </div>

          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">Edit Distance</h3>
            <p className="text-sm text-dark-muted">
              Minimum operations to transform one string to another.
            </p>
            <div className="mt-2 text-sm text-primary-400">O(mn) time, O(mn) space</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DPVisualizer;