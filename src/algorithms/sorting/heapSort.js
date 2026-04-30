/**
 * Heap Sort Algorithm with Step Generation
 */

import { createStep, StepType } from '../../engine/stepEngine.js';

export const heapSort = (array) => {
  const steps = [];
  const arr = [...array];
  const n = arr.length;

  // Initial state
  steps.push(createStep(StepType.SET, { 
    array: [...arr], 
    description: 'Starting Heap Sort' 
  }));

  let comparisons = 0;
  let swaps = 0;

  // Heapify function
  const heapify = (size, root) => {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    // Highlight current root
    steps.push(createStep(StepType.HIGHLIGHT, {
      index: root,
      array: [...arr],
      comparisons,
      swaps,
      description: `Heapifying at index ${root}, value ${arr[root]}`,
    }));

    if (left < size) {
      comparisons++;
      steps.push(createStep(StepType.COMPARE, {
        indices: [largest, left],
        values: [arr[largest], arr[left]],
        array: [...arr],
        comparisons,
        swaps,
        description: `Comparing ${arr[largest]} with left child ${arr[left]}`,
      }));
      
      if (arr[left] > arr[largest]) {
        largest = left;
      }
    }

    if (right < size) {
      comparisons++;
      steps.push(createStep(StepType.COMPARE, {
        indices: [largest, right],
        values: [arr[largest], arr[right]],
        array: [...arr],
        comparisons,
        swaps,
        description: `Comparing ${arr[largest]} with right child ${arr[right]}`,
      }));
      
      if (arr[right] > arr[largest]) {
        largest = right;
      }
    }

    if (largest !== root) {
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      swaps++;
      
      steps.push(createStep(StepType.SWAP, {
        indices: [root, largest],
        values: [arr[root], arr[largest]],
        array: [...arr],
        comparisons,
        swaps,
        description: `Swapping ${arr[largest]} with ${arr[root]}`,
      }));

      heapify(size, largest);
    }
  };

  // Build max heap
  steps.push(createStep(StepType.SET, { 
    array: [...arr], 
    description: 'Building max heap' 
  }));

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  // Extract elements from heap
  for (let i = n - 1; i > 0; i--) {
    // Move current root to end
    [arr[0], arr[i]] = [arr[i], arr[0]];
    swaps++;
    
    steps.push(createStep(StepType.SWAP, {
      indices: [0, i],
      values: [arr[0], arr[i]],
      array: [...arr],
      comparisons,
      swaps,
      description: `Moving ${arr[i]} to its final position`,
    }));

    // Mark as sorted
    steps.push(createStep(StepType.MARK_SORTED, {
      index: i,
      array: [...arr],
      comparisons,
      swaps,
      description: `Element ${arr[i]} is now in its final position`,
    }));

    // Heapify reduced heap
    heapify(i, 0);
  }

  // Mark first element as sorted
  steps.push(createStep(StepType.MARK_SORTED, {
    index: 0,
    array: [...arr],
    comparisons,
    swaps,
    description: 'Array is fully sorted',
  }));

  return steps;
};

// Algorithm metadata
export const heapSortInfo = {
  name: 'Heap Sort',
  category: 'sorting',
  timeComplexity: 'O(n log n)',
  spaceComplexity: 'O(1)',
  stable: false,
  description: 'Uses a binary heap data structure to sort elements. It divides the input into sorted and unsorted regions.',
  bestCase: 'O(n log n)',
  averageCase: 'O(n log n)',
  worstCase: 'O(n log n)',
};

export default heapSort;