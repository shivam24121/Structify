/**
 * Quick Sort Algorithm with Step Generation
 */

import { createStep, StepType } from '../../engine/stepEngine.js';

export const quickSort = (array) => {
  const steps = [];
  const arr = [...array];
  
  // Initial state
  steps.push(createStep(StepType.SET, { 
    array: [...arr], 
    description: 'Starting Quick Sort' 
  }));

  let comparisons = 0;
  let swaps = 0;

  const partition = (low, high) => {
    const pivot = arr[high];
    
    // Highlight pivot
    steps.push(createStep(StepType.HIGHLIGHT, {
      index: high,
      array: [...arr],
      comparisons,
      swaps,
      description: `Selected pivot: ${pivot}`,
    }));

    let i = low - 1;

    for (let j = low; j < high; j++) {
      comparisons++;
      
      steps.push(createStep(StepType.COMPARE, {
        indices: [j, high],
        values: [arr[j], pivot],
        array: [...arr],
        comparisons,
        swaps,
        description: `Comparing ${arr[j]} with pivot ${pivot}`,
      }));

      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
          
          steps.push(createStep(StepType.SWAP, {
            indices: [i, j],
            values: [arr[i], arr[j]],
            array: [...arr],
            comparisons,
            swaps,
            description: `Swapping ${arr[j]} and ${arr[i]}`,
          }));
        }
      }
    }

    // Place pivot in correct position
    if (i + 1 !== high) {
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      swaps++;
      
      steps.push(createStep(StepType.SWAP, {
        indices: [i + 1, high],
        values: [arr[i + 1], arr[high]],
        array: [...arr],
        comparisons,
        swaps,
        description: `Placing pivot ${pivot} at position ${i + 1}`,
      }));
    }

    // Mark pivot as sorted
    steps.push(createStep(StepType.MARK_SORTED, {
      index: i + 1,
      array: [...arr],
      comparisons,
      swaps,
      description: `Pivot ${arr[i + 1]} is in its final position`,
    }));

    return i + 1;
  };

  const quickSortRecursive = (low, high) => {
    if (low < high) {
      // Push to stack visualization
      steps.push(createStep(StepType.PUSH_STACK, {
        range: [low, high],
        array: [...arr],
        comparisons,
        swaps,
        description: `Sorting subarray [${low}...${high}]`,
      }));

      const pi = partition(low, high);
      
      quickSortRecursive(low, pi - 1);
      quickSortRecursive(pi + 1, high);
      
      steps.push(createStep(StepType.POP_STACK, {
        range: [low, high],
        array: [...arr],
        comparisons,
        swaps,
        description: `Completed sorting [${low}...${high}]`,
      }));
    }
  };

  quickSortRecursive(0, arr.length - 1);

  // Mark all as sorted
  steps.push(createStep(StepType.MARK_SORTED, {
    indices: Array.from({ length: arr.length }, (_, i) => i),
    array: [...arr],
    comparisons,
    swaps,
    description: 'Array is fully sorted',
  }));

  return steps;
};

// Algorithm metadata
export const quickSortInfo = {
  name: 'Quick Sort',
  category: 'sorting',
  timeComplexity: 'O(n log n)',
  spaceComplexity: 'O(log n)',
  stable: false,
  description: 'Selects a pivot element and partitions the array around the pivot, then recursively sorts the partitions.',
  bestCase: 'O(n log n)',
  averageCase: 'O(n log n)',
  worstCase: 'O(n²)',
};

export default quickSort;