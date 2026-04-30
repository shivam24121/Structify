/**
 * Benchmark Lab Page
 * Compare algorithm performance
 */

import { useState, useCallback } from 'react';
import { Play, BarChart3, Clock, HardDrive } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line 
} from 'recharts';
import { sortingAlgorithms } from '../algorithms/sorting';
import { BenchmarkEngine } from '../engine/benchmarkEngine';

const BenchmarkLab = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState([]);
  const [inputSize, setInputSize] = useState(1000);
  const [selectedAlgorithms, setSelectedAlgorithms] = useState(['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap']);
  const [dataType, setDataType] = useState('random');

  const runBenchmark = async () => {
    setIsRunning(true);
    setResults([]);

    const engine = new BenchmarkEngine();
    const algorithms = selectedAlgorithms.map(key => ({
      ...sortingAlgorithms[key],
      key,
    }));

    const benchmarkResults = await engine.runBenchmark(
      algorithms,
      [inputSize],
      { dataType, runs: 5 }
    );

    setResults(benchmarkResults);
    setIsRunning(false);
  };

  const chartData = results.map(r => ({
    name: r.algorithm,
    time: r.time.mean,
    memory: r.memory,
    comparisons: r.comparisons || 0,
    swaps: r.swaps || 0,
  }));

  const toggleAlgorithm = (key) => {
    setSelectedAlgorithms(prev => 
      prev.includes(key) 
        ? prev.filter(k => k !== key)
        : [...prev, key]
    );
  };

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Algorithm Benchmark Lab
          </h1>
          <p className="text-dark-muted">
            Compare algorithm performance and analyze time complexity
          </p>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          {/* Input size */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Input Size</h3>
            <input
              type="range"
              min={100}
              max={10000}
              step={100}
              value={inputSize}
              onChange={(e) => setInputSize(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-center mt-2 text-primary-400">{inputSize}</div>
          </div>

          {/* Data type */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Data Type</h3>
            <select
              value={dataType}
              onChange={(e) => setDataType(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg"
            >
              <option value="random">Random</option>
              <option value="sorted">Sorted</option>
              <option value="reversed">Reversed</option>
              <option value="nearlySorted">Nearly Sorted</option>
            </select>
          </div>

          {/* Algorithm selection */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Algorithms</h3>
            <div className="flex flex-wrap gap-2">
              {Object.keys(sortingAlgorithms).map(key => (
                <button
                  key={key}
                  onClick={() => toggleAlgorithm(key)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    selectedAlgorithms.includes(key)
                      ? 'bg-primary-600 text-white'
                      : 'bg-dark-bg text-dark-muted'
                  }`}
                >
                  {sortingAlgorithms[key].name}
                </button>
              ))}
            </div>
          </div>

          {/* Run button */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Actions</h3>
            <button
              onClick={runBenchmark}
              disabled={isRunning || selectedAlgorithms.length === 0}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors disabled:opacity-50"
            >
              <Play className="w-4 h-4" />
              {isRunning ? 'Running...' : 'Run Benchmark'}
            </button>
          </div>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <>
            {/* Time comparison chart */}
            <div className="bg-dark-card rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-500" />
                Execution Time (ms)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                    labelStyle={{ color: '#f1f5f9' }}
                  />
                  <Legend />
                  <Bar dataKey="time" fill="#0ea5e9" name="Time (ms)" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Memory comparison chart */}
            <div className="bg-dark-card rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <HardDrive className="w-5 h-5 text-primary-500" />
                Memory Usage (MB)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                    labelStyle={{ color: '#f1f5f9' }}
                  />
                  <Legend />
                  <Bar dataKey="memory" fill="#8b5cf6" name="Memory (MB)" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Results table */}
            <div className="bg-dark-card rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Detailed Results</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-dark-border">
                      <th className="p-3 text-left text-dark-muted">Algorithm</th>
                      <th className="p-3 text-right text-dark-muted">Mean (ms)</th>
                      <th className="p-3 text-right text-dark-muted">Median (ms)</th>
                      <th className="p-3 text-right text-dark-muted">P95 (ms)</th>
                      <th className="p-3 text-right text-dark-muted">Min (ms)</th>
                      <th className="p-3 text-right text-dark-muted">Max (ms)</th>
                      <th className="p-3 text-right text-dark-muted">Memory (MB)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((result, idx) => (
                      <tr key={idx} className="border-b border-dark-border">
                        <td className="p-3 font-medium">{result.algorithm}</td>
                        <td className="p-3 text-right font-mono text-primary-400">{result.time.mean}</td>
                        <td className="p-3 text-right font-mono">{result.time.median}</td>
                        <td className="p-3 text-right font-mono">{result.time.p95}</td>
                        <td className="p-3 text-right font-mono text-success-400">{result.time.min}</td>
                        <td className="p-3 text-right font-mono text-error-400">{result.time.max}</td>
                        <td className="p-3 text-right font-mono text-purple-400">{result.memory}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Empty state */}
        {results.length === 0 && !isRunning && (
          <div className="bg-dark-card rounded-lg p-12 text-center">
            <BarChart3 className="w-16 h-16 mx-auto mb-4 text-dark-muted" />
            <h3 className="text-xl font-semibold mb-2">No Benchmark Results</h3>
            <p className="text-dark-muted mb-4">
              Select algorithms and click "Run Benchmark" to compare performance
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BenchmarkLab;