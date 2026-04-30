/**
 * Selection Sort Algorithm with Step Generation
 */

import { createStep, StepType } from '../../engine/stepEngine.js';

export const selectionSort = (array) => {
  const steps = [];
  const arr = [...array];
  const n = arr.length;

  // Initial state
  steps.push(createStep(StepType.SET, { 
    array: [...arr], 
    description: 'Starting Selection Sort' 
  }));

  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    
    // Highlight current minimum
    steps.push(createStep(StepType.HIGHLIGHT, {
      index: minIdx,
      array: [...arr],
      comparisons,
      swaps,
      description: `Finding minimum from index ${i}`,
    }));

    for (let j = i + 1; j < n; j++) {
      // Compare step
      steps.push(createStep(StepType.COMPARE, {
        indices: [minIdx, j],
        values: [arr[minIdx], arr[j]],
        array: [...arr],
        comparisons: ++comparisons,
        swaps,
        description: `Comparing current minimum ${arr[minIdx]} with ${arr[j]}`,
      }));

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        
        // Update minimum
        steps.push(createStep(StepType.HIGHLIGHT, {
          index: minIdx,
          array: [...arr],
          comparisons,
          swaps,
          description: `New minimum found: ${arr[minIdx]}`,
        }));
      }
    }

    if (minIdx !== i) {
      // Swap step
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
      
      steps.push(createStep(StepType.SWAP, {
        indices: [i, minIdx],
        values: [arr[i], arr[minIdx]],
        array: [...arr],
        comparisons,
        swaps,
        description: `Swapping ${arr[minIdx]} to position ${i}`,
      }));
    }

    // Mark sorted
    steps.push(createStep(StepType.MARK_SORTED, {
      index: i,
      array: [...arr],
      comparisons,
      swaps,
      description: `Element ${arr[i]} is now in its final position`,
    }));
  }

  // Mark last element as sorted
  steps.push(createStep(StepType.MARK_SORTED, {
    index: n - 1,
    array: [...arr],
    comparisons,
    swaps,
    description: 'Array is fully sorted',
  }));

  return steps;
};

// Algorithm metadata
export const selectionSortInfo = {
  name: 'Selection Sort',
  category: 'sorting',
  timeComplexity: 'O(n²)',
  spaceComplexity: 'O(1)',
  stable: false,
  description: 'Divides the input into sorted and unsorted regions, repeatedly selecting the smallest element from the unsorted region.',
  bestCase: 'O(n²)',
  averageCase: 'O(n²)',
  worstCase: 'O(n²)',
};

export default selectionSort;