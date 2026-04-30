/**
 * Benchmark Engine
 * Measures and compares algorithm performance
 */

export class BenchmarkEngine {
  constructor() {
    this.results = [];
    this.isRunning = false;
  }

  // Run benchmark for multiple algorithms
  async runBenchmark(algorithms, inputSizes, options = {}) {
    this.isRunning = true;
    const results = [];

    for (const inputSize of inputSizes) {
      // Generate test data
      const testData = this.generateTestData(inputSize, options.dataType || 'random');
      
      for (const algo of algorithms) {
        const result = await this.measureAlgorithm(algo, testData, options);
        results.push({
          algorithm: algo.name,
          inputSize,
          ...result,
        });
      }
    }

    this.isRunning = false;
    this.results = results;
    return results;
  }

  // Generate test data
  generateTestData(size, type) {
    switch (type) {
      case 'random':
        return Array.from({ length: size }, () => Math.floor(Math.random() * 10000));
      case 'sorted':
        return Array.from({ length: size }, (_, i) => i);
      case 'reversed':
        return Array.from({ length: size }, (_, i) => size - i - 1);
      case 'nearlySorted':
        const arr = Array.from({ length: size }, (_, i) => i);
        // Swap ~10% of elements
        for (let i = 0; i < size * 0.1; i++) {
          const idx1 = Math.floor(Math.random() * size);
          const idx2 = Math.floor(Math.random() * size);
          [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
        }
        return arr;
      case 'graph':
        // Generate random graph
        return this.generateGraph(size);
      default:
        return Array.from({ length: size }, () => Math.floor(Math.random() * 10000));
    }
  }

  // Generate random graph
  generateGraph(nodeCount) {
    const nodes = Array.from({ length: nodeCount }, (_, i) => i);
    const edges = [];
    
    // Create connected graph
    for (let i = 0; i < nodeCount - 1; i++) {
      edges.push({
        from: i,
        to: i + 1,
        weight: Math.floor(Math.random() * 100) + 1,
      });
    }
    
    // Add random edges
    const extraEdges = Math.floor(nodeCount * 0.5);
    for (let i = 0; i < extraEdges; i++) {
      const from = Math.floor(Math.random() * nodeCount);
      const to = Math.floor(Math.random() * nodeCount);
      if (from !== to) {
        edges.push({
          from,
          to,
          weight: Math.floor(Math.random() * 100) + 1,
        });
      }
    }
    
    return { nodes, edges };
  }

  // Measure algorithm performance
  async measureAlgorithm(algorithm, data, options) {
    const runs = options.runs || 10;
    const times = [];
    let memoryUsage = 0;

    // Warm up
    try {
      algorithm.fn(data.slice());
    } catch (e) {
      // Ignore warm-up errors
    }

    // Measure
    for (let i = 0; i < runs; i++) {
      const startMemory = performance.memory?.usedJSHeapSize || 0;
      const startTime = performance.now();
      
      try {
        algorithm.fn(data.slice());
      } catch (e) {
        console.error(`Algorithm ${algorithm.name} failed:`, e);
      }
      
      const endTime = performance.now();
      const endMemory = performance.memory?.usedJSHeapSize || 0;
      
      times.push(endTime - startTime);
      memoryUsage = Math.max(memoryUsage, endMemory - startMemory);
    }

    // Calculate statistics
    times.sort((a, b) => a - b);
    const median = times[Math.floor(times.length / 2)];
    const mean = times.reduce((a, b) => a + b, 0) / times.length;
    const p95 = times[Math.floor(times.length * 0.95)];
    const p99 = times[Math.floor(times.length * 0.99)];

    return {
      time: {
        mean: parseFloat(mean.toFixed(2)),
        median: parseFloat(median.toFixed(2)),
        p95: parseFloat(p95.toFixed(2)),
        p99: parseFloat(p99.toFixed(2)),
        min: parseFloat(Math.min(...times).toFixed(2)),
        max: parseFloat(Math.max(...times).toFixed(2)),
      },
      memory: parseFloat((memoryUsage / 1024 / 1024).toFixed(2)), // MB
      runs,
    };
  }

  // Get results
  getResults() {
    return this.results;
  }

  // Clear results
  clearResults() {
    this.results = [];
  }

  // Export results as CSV
  exportAsCSV() {
    if (this.results.length === 0) return '';
    
    const headers = Object.keys(this.results[0]);
    const rows = this.results.map(r => 
      headers.map(h => r[h]).join(',')
    );
    
    return [headers.join(','), ...rows].join('\n');
  }
}

// Singleton instance
export const benchmarkEngine = new BenchmarkEngine();

export default BenchmarkEngine;