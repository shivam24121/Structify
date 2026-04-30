/**
 * Data Structure Builder Page
 * Interactive creation and manipulation of data structures
 */

import { useState, useCallback } from 'react';
import { Plus, Minus, Search, Trash2, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Tree Node class
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

// AVL Tree implementation
class AVLTree {
  constructor() {
    this.root = null;
  }

  getHeight(node) {
    return node ? node.height : 0;
  }

  getBalance(node) {
    return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
  }

  rightRotate(y) {
    const x = y.left;
    const T2 = x.right;
    x.right = y;
    y.left = T2;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
    return x;
  }

  leftRotate(x) {
    const y = x.right;
    const T2 = y.left;
    y.left = x;
    x.right = T2;
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
    return y;
  }

  insert(node, value) {
    if (!node) return new TreeNode(value);

    if (value < node.value) {
      node.left = this.insert(node.left, value);
    } else if (value > node.value) {
      node.right = this.insert(node.right, value);
    } else {
      return node;
    }

    node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    const balance = this.getBalance(node);

    // Left Left Case
    if (balance > 1 && value < node.left.value) {
      return this.rightRotate(node);
    }
    // Right Right Case
    if (balance < -1 && value > node.right.value) {
      return this.leftRotate(node);
    }
    // Left Right Case
    if (balance > 1 && value > node.left.value) {
      node.left = this.leftRotate(node.left);
      return this.rightRotate(node);
    }
    // Right Left Case
    if (balance < -1 && value < node.right.value) {
      node.right = this.rightRotate(node.right);
      return this.leftRotate(node);
    }

    return node;
  }

  insertValue(value) {
    this.root = this.insert(this.root, value);
  }

  // Get tree structure for visualization
  getStructure(node = this.root, level = 0, position = 0) {
    if (!node) return [];
    
    const result = [{
      value: node.value,
      x: position,
      y: level * 80,
      balance: this.getBalance(node),
    }];

    const leftChild = this.getStructure(node.left, level + 1, position - 100 / (level + 1));
    const rightChild = this.getStructure(node.right, level + 1, position + 100 / (level + 1));

    return [...result, ...leftChild, ...rightChild];
  }
}

// Binary Search Tree implementation
class BST {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const node = new TreeNode(value);
    if (!this.root) {
      this.root = node;
      return;
    }
    
    let current = this.root;
    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = node;
          break;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = node;
          break;
        }
        current = current.right;
      }
    }
  }

  search(value) {
    let current = this.root;
    while (current) {
      if (value === current.value) return current;
      if (value < current.value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    return null;
  }

  getStructure(node = this.root, level = 0, position = 0) {
    if (!node) return [];
    
    const result = [{
      value: node.value,
      x: position,
      y: level * 80,
    }];

    const leftChild = this.getStructure(node.left, level + 1, position - 120 / (level + 1));
    const rightChild = this.getStructure(node.right, level + 1, position + 120 / (level + 1));

    return [...result, ...leftChild, ...rightChild];
  }
}

// Heap implementation
class Heap {
  constructor(isMin = true) {
    this.heap = [];
    this.isMin = isMin;
  }

  compare(a, b) {
    return this.isMin ? a < b : a > b;
  }

  insert(value) {
    this.heap.push(value);
    this.bubbleUp(this.heap.length - 1);
  }

  bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.compare(this.heap[index], this.heap[parentIndex])) {
        [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  extract() {
    if (this.heap.length === 0) return null;
    const min = this.heap[0];
    const end = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = end;
      this.bubbleDown(0);
    }
    return min;
  }

  bubbleDown(index) {
    while (true) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < this.heap.length && this.compare(this.heap[left], this.heap[smallest])) {
        smallest = left;
      }
      if (right < this.heap.length && this.compare(this.heap[right], this.heap[smallest])) {
        smallest = right;
      }

      if (smallest !== index) {
        [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
        index = smallest;
      } else {
        break;
      }
    }
  }
}

const DataStructureBuilder = () => {
  const [structureType, setStructureType] = useState('bst');
  const [bst, setBst] = useState(new BST());
  const [avl, setAvl] = useState(new AVLTree());
  const [heap, setHeap] = useState(new Heap(true));
  const [inputValue, setInputValue] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [message, setMessage] = useState('');

  const getStructure = () => {
    switch (structureType) {
      case 'bst':
        return bst.getStructure();
      case 'avl':
        return avl.getStructure();
      case 'heap':
        return heap.heap.map((value, index) => ({
          value,
          x: 100 + (index % 4) * 120,
          y: Math.floor(index / 4) * 80,
        }));
      default:
        return [];
    }
  };

  const handleInsert = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      setMessage('Please enter a valid number');
      return;
    }

    switch (structureType) {
      case 'bst':
        bst.insertValue(value);
        setBst(new BST([...bst.root ? [bst.root.value] : []]));
        // Re-insert all values
        const newBst = new BST();
        const values = bst.getStructure().map(n => n.value);
        values.forEach(v => newBst.insert(v));
        setBst(newBst);
        break;
      case 'avl':
        avl.insertValue(value);
        setAvl(new AVLTree([...avl.getStructure().map(n => n.value)]));
        break;
      case 'heap':
        heap.insert(value);
        setHeap(new Heap(heap.isMin));
        break;
    }

    setInputValue('');
    setMessage(`Inserted ${value}`);
    setTimeout(() => setMessage(''), 2000);
  };

  const handleSearch = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      setMessage('Please enter a valid number');
      return;
    }

    const result = bst.search(value);
    setSearchResult(result ? `Found: ${result.value}` : 'Not found');
    setTimeout(() => setSearchResult(null), 2000);
  };

  const handleExtract = () => {
    if (structureType === 'heap' && heap.heap.length > 0) {
      const extracted = heap.extract();
      setHeap(new Heap(heap.isMin));
      setMessage(`Extracted: ${extracted}`);
      setTimeout(() => setMessage(''), 2000);
    }
  };

  const handleClear = () => {
    setBst(new BST());
    setAvl(new AVLTree());
    setHeap(new Heap(true));
    setMessage('Structure cleared');
    setTimeout(() => setMessage(''), 2000);
  };

  const structure = getStructure();

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Data Structure Builder
          </h1>
          <p className="text-dark-muted">
            Interactive creation and manipulation of data structures
          </p>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          {/* Structure type selector */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Structure Type</h3>
            <select
              value={structureType}
              onChange={(e) => setStructureType(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg"
            >
              <option value="bst">Binary Search Tree</option>
              <option value="avl">AVL Tree</option>
              <option value="heap">Min Heap</option>
            </select>
          </div>

          {/* Input */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Value</h3>
            <div className="flex gap-2">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleInsert()}
                placeholder="Enter value"
                className="flex-1 px-3 py-2 bg-dark-bg border border-dark-border rounded-lg"
              />
              <button
                onClick={handleInsert}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Actions</h3>
            <div className="flex gap-2">
              {structureType === 'heap' ? (
                <button
                  onClick={handleExtract}
                  className="flex items-center gap-2 px-3 py-2 bg-warning-600 hover:bg-warning-500 rounded-lg transition-colors"
                >
                  <Minus className="w-4 h-4" />
                  Extract
                </button>
              ) : (
                <button
                  onClick={handleSearch}
                  className="flex items-center gap-2 px-3 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors"
                >
                  <Search className="w-4 h-4" />
                  Search
                </button>
              )}
              <button
                onClick={handleClear}
                className="flex items-center gap-2 px-3 py-2 bg-error-600 hover:bg-error-500 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Message */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Status</h3>
            <div className="text-primary-400">
              {message || searchResult || 'Ready'}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-dark-card rounded-lg p-6" style={{ height: '400px' }}>
          <svg width="100%" height="100%" viewBox="0 0 800 400">
            {/* Draw connections */}
            {structure.map((node, idx) => {
              const parentIdx = structureType === 'heap' 
                ? Math.floor((idx - 1) / 2)
                : idx > 0 ? Math.floor((idx - 1) / 2) : -1;
              
              if (parentIdx >= 0 && structure[parentIdx]) {
                return (
                  <line
                    key={`edge-${idx}`}
                    x1={structure[parentIdx].x}
                    y1={structure[parentIdx].y + 25}
                    x2={node.x}
                    y2={node.y - 25}
                    stroke="#334155"
                    strokeWidth="2"
                  />
                );
              }
              return null;
            })}

            {/* Draw nodes */}
            {structure.map((node, idx) => (
              <g key={idx}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="25"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  fill="#1e293b"
                  stroke={node.balance !== undefined && Math.abs(node.balance) > 1 ? '#f59e0b' : '#0ea5e9'}
                  strokeWidth="2"
                />
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#f1f5f9"
                  fontSize="14"
                  fontWeight="600"
                >
                  {node.value}
                </text>
                {node.balance !== undefined && (
                  <text
                    x={node.x + 30}
                    y={node.y - 10}
                    fill="#94a3b8"
                    fontSize="10"
                  >
                    ({node.balance})
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* Info panel */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">Binary Search Tree</h3>
            <p className="text-sm text-dark-muted">
              A binary tree where each node has at most two children, with all left descendants less than the node and all right descendants greater.
            </p>
            <div className="mt-2 text-sm">
              <span className="text-dark-muted">Operations: </span>
              <span className="text-primary-400">O(log n) average, O(n) worst</span>
            </div>
          </div>

          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">AVL Tree</h3>
            <p className="text-sm text-dark-muted">
              A self-balancing BST where the heights of left and right subtrees differ by at most 1. Rotations are performed to maintain balance.
            </p>
            <div className="mt-2 text-sm">
              <span className="text-dark-muted">Operations: </span>
              <span className="text-primary-400">O(log n) guaranteed</span>
            </div>
          </div>

          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">Min Heap</h3>
            <p className="text-sm text-dark-muted">
              A complete binary tree where each parent node is smaller than or equal to its children. The root is always the minimum element.
            </p>
            <div className="mt-2 text-sm">
              <span className="text-dark-muted">Operations: </span>
              <span className="text-primary-400">O(log n)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataStructureBuilder;