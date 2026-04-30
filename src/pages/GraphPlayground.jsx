/**
 * Graph Playground Page
 * Interactive graph building and algorithm visualization
 */

import { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Play, Square, Plus, Trash2, GitBranch, Search, Route } from 'lucide-react';
import { bfs, dfs, dijkstra, graphAlgorithms } from '../algorithms/graph/graphAlgorithms';

const GraphPlayground = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bfs');
  const [isRunning, setIsRunning] = useState(false);
  const [traversalOrder, setTraversalOrder] = useState([]);
  const [currentNode, setCurrentNode] = useState(null);
  const [visitedNodes, setVisitedNodes] = useState(new Set());
  const [shortestPath, setShortestPath] = useState([]);
  const nodeIdRef = useRef(0);

  // Build graph from nodes and edges
  const buildGraph = useCallback(() => {
    const graph = {};
    nodes.forEach(node => {
      graph[node.id] = [];
    });
    edges.forEach(edge => {
      if (graph[edge.source]) {
        graph[edge.source].push(edge.target);
      }
    });
    return graph;
  }, [nodes, edges]);

  // Add new node
  const addNode = () => {
    const id = `${nodeIdRef.current++}`;
    const newNode = {
      id,
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
      data: { label: `Node ${id}` },
      style: {
        background: '#1e293b',
        border: '2px solid #0ea5e9',
        borderRadius: '50%',
        width: 50,
        height: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#f1f5f9',
        fontSize: 14,
        fontWeight: 600,
      },
    };
    setNodes(nds => [...nds, newNode]);
  };

  // Add edge between nodes
  const onConnect = useCallback((params) => {
    const newEdge = {
      ...params,
      type: 'default',
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#0ea5e9',
      },
      style: { stroke: '#0ea5e9' },
      animated: false,
    };
    setEdges(eds => addEdge(newEdge, eds));
  }, [setEdges]);

  // Run selected algorithm
  const runAlgorithm = () => {
    if (nodes.length === 0) return;
    
    setIsRunning(true);
    const graph = buildGraph();
    const startNode = nodes[0].id;
    
    let steps = [];
    
    switch (selectedAlgorithm) {
      case 'bfs':
        steps = bfs(graph, startNode);
        break;
      case 'dfs':
        steps = dfs(graph, startNode);
        break;
      case 'dijkstra':
        // Build weights object
        const weights = {};
        edges.forEach(edge => {
          weights[`${edge.source}-${edge.target}`] = edge.weight || 1;
        });
        steps = dijkstra(graph, startNode, weights);
        break;
      default:
        steps = bfs(graph, startNode);
    }

    // Animate through steps
    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex >= steps.length) {
        clearInterval(interval);
        setIsRunning(false);
        return;
      }

      const step = steps[stepIndex];
      const data = step.data;

      if (data.node) {
        setCurrentNode(data.node);
        setVisitedNodes(prev => new Set([...prev, data.node]));
      }

      if (data.traversalOrder) {
        setTraversalOrder(data.traversalOrder);
      }

      // Update node colors
      setNodes(nds => nds.map(node => ({
        ...node,
        style: {
          ...node.style,
          background: data.visited?.includes(node.id) 
            ? '#22c55e' 
            : data.node === node.id 
              ? '#f59e0b' 
              : '#1e293b',
        },
      })));

      stepIndex++;
    }, 500);
  };

  // Stop algorithm
  const stopAlgorithm = () => {
    setIsRunning(false);
    setCurrentNode(null);
    setTraversalOrder([]);
    setVisitedNodes(new Set());
    
    // Reset node colors
    setNodes(nds => nds.map(node => ({
      ...node,
      style: {
        ...node.style,
        background: '#1e293b',
      },
    })));
  };

  // Clear graph
  const clearGraph = () => {
    setNodes([]);
    setEdges([]);
    setTraversalOrder([]);
    setVisitedNodes(new Set());
    setCurrentNode(null);
    nodeIdRef.current = 0;
  };

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Graph Algorithm Playground
          </h1>
          <p className="text-dark-muted">
            Build interactive graphs and visualize graph algorithms
          </p>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
          {/* Algorithm selector */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Algorithm</h3>
            <select
              value={selectedAlgorithm}
              onChange={(e) => setSelectedAlgorithm(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg"
              disabled={isRunning}
            >
              {Object.entries(graphAlgorithms).map(([key, info]) => (
                <option key={key} value={key}>
                  {info.name}
                </option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Actions</h3>
            <div className="flex gap-2">
              <button
                onClick={addNode}
                disabled={isRunning}
                className="flex items-center gap-2 px-3 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                Add Node
              </button>
              <button
                onClick={clearGraph}
                disabled={isRunning}
                className="flex items-center gap-2 px-3 py-2 bg-error-600 hover:bg-error-500 rounded-lg transition-colors disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Run controls */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Execution</h3>
            <div className="flex gap-2">
              {!isRunning ? (
                <button
                  onClick={runAlgorithm}
                  disabled={nodes.length === 0}
                  className="flex items-center gap-2 px-4 py-2 bg-success-600 hover:bg-success-500 rounded-lg transition-colors disabled:opacity-50"
                >
                  <Play className="w-4 h-4" />
                  Run
                </button>
              ) : (
                <button
                  onClick={stopAlgorithm}
                  className="flex items-center gap-2 px-4 py-2 bg-error-600 hover:bg-error-500 rounded-lg transition-colors"
                >
                  <Square className="w-4 h-4" />
                  Stop
                </button>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Statistics</h3>
            <div className="flex gap-4 text-sm">
              <div>
                <span className="text-dark-muted">Nodes: </span>
                <span className="font-mono text-primary-400">{nodes.length}</span>
              </div>
              <div>
                <span className="text-dark-muted">Edges: </span>
                <span className="font-mono text-primary-400">{edges.length}</span>
              </div>
            </div>
          </div>

          {/* Traversal order */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Traversal Order</h3>
            <div className="flex flex-wrap gap-1">
              {traversalOrder.slice(-10).map((node, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 text-xs bg-primary-600 rounded"
                >
                  {node}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Graph visualization */}
        <div className="bg-dark-card rounded-lg overflow-hidden" style={{ height: '500px' }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
          >
            <Background color="#334155" gap={20} />
            <Controls />
            <MiniMap
              nodeColor={(node) => {
                if (visitedNodes.has(node.id)) return '#22c55e';
                if (currentNode === node.id) return '#f59e0b';
                return '#1e293b';
              }}
            />
          </ReactFlow>
        </div>

        {/* Algorithm info */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">
              {graphAlgorithms[selectedAlgorithm].name}
            </h3>
            <p className="text-dark-muted text-sm mb-4">
              {graphAlgorithms[selectedAlgorithm].description}
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-dark-muted">Time: </span>
                <span className="font-mono text-primary-400">
                  {graphAlgorithms[selectedAlgorithm].timeComplexity}
                </span>
              </div>
              <div>
                <span className="text-dark-muted">Space: </span>
                <span className="font-mono text-primary-400">
                  {graphAlgorithms[selectedAlgorithm].spaceComplexity}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">How to Use</h3>
            <ul className="text-sm text-dark-muted space-y-2">
              <li>• Click "Add Node" to create new nodes</li>
              <li>• Drag from one node to another to create edges</li>
              <li>• Select an algorithm and click "Run"</li>
              <li>• Watch the visualization highlight visited nodes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraphPlayground;