/**
 * Bubble Sort Algorithm with Step Generation
 */

import { createStep, StepType } from '../../engine/stepEngine.js';

export const bubbleSort = (array) => {
  const steps = [];
  const arr = [...array];
  const n = arr.length;

  // Initial state
  steps.push(createStep(StepType.SET, { 
    array: [...arr], 
    description: 'Starting Bubble Sort' 
  }));

  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Compare step
      steps.push(createStep(StepType.COMPARE, {
        indices: [j, j + 1],
        values: [arr[j], arr[j + 1]],
        array: [...arr],
        comparisons: ++comparisons,
        swaps,
        description: `Comparing ${arr[j]} and ${arr[j + 1]}`,
      }));

      if (arr[j] > arr[j + 1]) {
        // Swap step
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        
        steps.push(createStep(StepType.SWAP, {
          indices: [j, j + 1],
          values: [arr[j], arr[j + 1]],
          array: [...arr],
          comparisons,
          swaps,
          description: `Swapping ${arr[j + 1]} and ${arr[j]}`,
        }));
      }
    }
    
    // Mark sorted
    steps.push(createStep(StepType.MARK_SORTED, {
      index: n - i - 1,
      array: [...arr],
      comparisons,
      swaps,
      description: `Element ${arr[n - i - 1]} is now in its final position`,
    }));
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
export const bubbleSortInfo = {
  name: 'Bubble Sort',
  category: 'sorting',
  timeComplexity: 'O(n²)',
  spaceComplexity: 'O(1)',
  stable: true,
  description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
  bestCase: 'O(n)',
  averageCase: 'O(n²)',
  worstCase: 'O(n²)',
};

export default bubbleSort;