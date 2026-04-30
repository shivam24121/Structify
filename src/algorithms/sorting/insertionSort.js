/**
 * Insertion Sort Algorithm with Step Generation
 */

import { createStep, StepType } from '../../engine/stepEngine.js';

export const insertionSort = (array) => {
  const steps = [];
  const arr = [...array];
  const n = arr.length;

  // Initial state
  steps.push(createStep(StepType.SET, { 
    array: [...arr], 
    description: 'Starting Insertion Sort' 
  }));

  let comparisons = 0;
  let swaps = 0;

  // First element is already sorted
  steps.push(createStep(StepType.MARK_SORTED, {
    index: 0,
    array: [...arr],
    comparisons,
    swaps,
    description: 'First element is already sorted',
  }));

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    // Highlight key element
    steps.push(createStep(StepType.HIGHLIGHT, {
      index: i,
      array: [...arr],
      comparisons,
      swaps,
      description: `Selecting key element: ${key}`,
    }));

    // Find position and shift
    while (j >= 0) {
      comparisons++;
      
      steps.push(createStep(StepType.COMPARE, {
        indices: [j, i],
        values: [arr[j], key],
        array: [...arr],
        comparisons,
        swaps,
        description: `Comparing ${arr[j]} with key ${key}`,
      }));

      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        swaps++;
        
        steps.push(createStep(StepType.SET, {
          index: j + 1,
          value: arr[j],
          array: [...arr],
          comparisons,
          swaps,
          description: `Shifting ${arr[j]} to position ${j + 1}`,
        }));
        
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    
    steps.push(createStep(StepType.SET, {
      index: j + 1,
      value: key,
      array: [...arr],
      comparisons,
      swaps,
      description: `Placing key ${key} at position ${j + 1}`,
    }));

    // Mark sorted up to i
    steps.push(createStep(StepType.MARK_SORTED, {
      index: i,
      array: [...arr],
      comparisons,
      swaps,
      description: `Elements 0 to ${i} are now sorted`,
    }));
  }

  return steps;
};

// Algorithm metadata
export const insertionSortInfo = {
  name: 'Insertion Sort',
  category: 'sorting',
  timeComplexity: 'O(n²)',
  spaceComplexity: 'O(1)',
  stable: true,
  description: 'Builds the sorted array one item at a time by comparing each new element with the already-sorted elements.',
  bestCase: 'O(n)',
  averageCase: 'O(n²)',
  worstCase: 'O(n²)',
};

export default insertionSort;