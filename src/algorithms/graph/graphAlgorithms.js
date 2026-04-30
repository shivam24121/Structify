/**
 * Graph Algorithms with Step Generation
 */

import { createStep, StepType } from '../../engine/stepEngine.js';

// BFS Algorithm
export const bfs = (graph, startNode) => {
  const steps = [];
  const visited = new Set();
  const queue = [startNode];
  const traversalOrder = [];

  // Initial state
  steps.push(createStep(StepType.SET, {
    graph,
    queue: [...queue],
    visited: [...visited],
    description: `Starting BFS from node ${startNode}`,
  }));

  visited.add(startNode);

  while (queue.length > 0) {
    const node = queue.shift();
    traversalOrder.push(node);

    // Visit node
    steps.push(createStep(StepType.VISIT, {
      node,
      queue: [...queue],
      visited: [...visited],
      traversalOrder: [...traversalOrder],
      description: `Visiting node ${node}`,
    }));

    // Get neighbors
    const neighbors = graph[node] || [];
    
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);

        steps.push(createStep(StepType.SET, {
          node,
          neighbor,
          queue: [...queue],
          visited: [...visited],
          traversalOrder: [...traversalOrder],
          description: `Adding neighbor ${neighbor} to queue`,
        }));
      }
    }
  }

  return steps;
};

// DFS Algorithm
export const dfs = (graph, startNode) => {
  const steps = [];
  const visited = new Set();
  const stack = [startNode];
  const traversalOrder = [];

  // Initial state
  steps.push(createStep(StepType.SET, {
    graph,
    stack: [...stack],
    visited: [...visited],
    description: `Starting DFS from node ${startNode}`,
  }));

  while (stack.length > 0) {
    const node = stack.pop();
    
    if (!visited.has(node)) {
      visited.add(node);
      traversalOrder.push(node);

      // Visit node
      steps.push(createStep(StepType.VISIT, {
        node,
        stack: [...stack],
        visited: [...visited],
        traversalOrder: [...traversalOrder],
        description: `Visiting node ${node}`,
      }));

      // Get neighbors in reverse order for DFS
      const neighbors = (graph[node] || []).slice().reverse();
      
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          stack.push(neighbor);

          steps.push(createStep(StepType.PUSH_STACK, {
            node,
            neighbor,
            stack: [...stack],
            visited: [...visited],
            traversalOrder: [...traversalOrder],
            description: `Pushing ${neighbor} to stack`,
          }));
        }
      }
    }
  }

  return steps;
};

// Dijkstra's Algorithm
export const dijkstra = (graph, startNode, weights = {}) => {
  const steps = [];
  const distances = {};
  const visited = new Set();
  const pq = [[0, startNode]]; // Priority queue: [distance, node]
  
  // Initialize distances
  for (const node in graph) {
    distances[node] = Infinity;
  }
  distances[startNode] = 0;

  // Initial state
  steps.push(createStep(StepType.SET, {
    graph,
    distances: { ...distances },
    visited: [...visited],
    pq: pq.map(([d, n]) => ({ distance: d, node: n })),
    description: `Starting Dijkstra from node ${startNode}`,
  }));

  while (pq.length > 0) {
    // Sort priority queue
    pq.sort((a, b) => a[0] - b[0]);
    const [dist, node] = pq.shift();

    if (visited.has(node)) continue;
    visited.add(node);

    // Mark as visited
    steps.push(createStep(StepType.VISIT, {
      node,
      distance: dist,
      distances: { ...distances },
      visited: [...visited],
      pq: pq.map(([d, n]) => ({ distance: d, node: n })),
      description: `Visiting node ${node} with distance ${dist}`,
    }));

    // Check neighbors
    const neighbors = graph[node] || [];
    for (const neighbor of neighbors) {
      if (visited.has(neighbor)) continue;

      const edgeWeight = weights[`${node}-${neighbor}`] || 1;
      const newDist = dist + edgeWeight;

      if (newDist < distances[neighbor]) {
        distances[neighbor] = newDist;
        pq.push([newDist, neighbor]);

        steps.push(createStep(StepType.UPDATE, {
          node,
          neighbor,
          distance: newDist,
          distances: { ...distances },
          visited: [...visited],
          pq: pq.map(([d, n]) => ({ distance: d, node: n })),
          description: `Updated distance to ${neighbor}: ${newDist}`,
        }));
      }
    }
  }

  return steps;
};

// Bellman-Ford Algorithm
export const bellmanFord = (graph, startNode, edges) => {
  const steps = [];
  const distances = {};
  const nodes = Object.keys(graph);
  
  // Initialize distances
  for (const node of nodes) {
    distances[node] = Infinity;
  }
  distances[startNode] = 0;

  // Initial state
  steps.push(createStep(StepType.SET, {
    graph,
    distances: { ...distances },
    description: `Starting Bellman-Ford from node ${startNode}`,
  }));

  // Relax edges |V| - 1 times
  for (let i = 0; i < nodes.length - 1; i++) {
    let updated = false;
    
    for (const edge of edges) {
      const { from, to, weight } = edge;
      
      if (distances[from] !== Infinity && distances[from] + weight < distances[to]) {
        distances[to] = distances[from] + weight;
        updated = true;

        steps.push(createStep(StepType.UPDATE, {
          from,
          to,
          weight,
          distances: { ...distances },
          iteration: i + 1,
          description: `Relaxed edge ${from} -> ${to}: ${distances[from]} + ${weight} = ${distances[to]}`,
        }));
      }
    }
    
    if (!updated) break;
  }

  // Check for negative cycles
  for (const edge of edges) {
    const { from, to, weight } = edge;
    if (distances[from] !== Infinity && distances[from] + weight < distances[to]) {
      steps.push(createStep(StepType.HIGHLIGHT, {
        negativeCycle: true,
        description: 'Negative cycle detected!',
      }));
      break;
    }
  }

  return steps;
};

// Graph algorithm metadata
export const graphAlgorithms = {
  bfs: {
    name: 'Breadth-First Search',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    description: 'Explores all vertices at the present depth before moving to vertices at the next depth level.',
  },
  dfs: {
    name: 'Depth-First Search',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    description: 'Explores as far as possible along each branch before backtracking.',
  },
  dijkstra: {
    name: "Dijkstra's Algorithm",
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    description: 'Finds the shortest path between nodes in a weighted graph.',
  },
  bellmanFord: {
    name: 'Bellman-Ford Algorithm',
    timeComplexity: 'O(VE)',
    spaceComplexity: 'O(V)',
    description: 'Finds shortest paths from a single source vertex to all other vertices, handles negative weights.',
  },
};

export default { bfs, dfs, dijkstra, bellmanFord, graphAlgorithms };