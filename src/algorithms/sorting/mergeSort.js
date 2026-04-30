/**
 * Merge Sort Algorithm with Step Generation
 */

import { createStep, StepType } from '../../engine/stepEngine.js';

export const mergeSort = (array) => {
  const steps = [];
  const arr = [...array];
  
  // Initial state
  steps.push(createStep(StepType.SET, { 
    array: [...arr], 
    description: 'Starting Merge Sort' 
  }));

  let comparisons = 0;
  let swaps = 0;

  // Merge sort implementation with steps
  const merge = (left, mid, right) => {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    
    let i = 0, j = 0, k = left;
    
    // Highlight merge range
    steps.push(createStep(StepType.HIGHLIGHT, {
      indices: Array.from({ length: right - left + 1 }, (_, idx) => left + idx),
      array: [...arr],
      comparisons,
      swaps,
      description: `Merging subarrays [${left}...${mid}] and [${mid + 1}...${right}]`,
    }));

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++;
      
      steps.push(createStep(StepType.COMPARE, {
        indices: [left + i, mid + 1 + j],
        values: [leftArr[i], rightArr[j]],
        array: [...arr],
        comparisons,
        swaps,
        description: `Comparing ${leftArr[i]} and ${rightArr[j]}`,
      }));

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      
      steps.push(createStep(StepType.SET, {
        index: k,
        value: arr[k],
        array: [...arr],
        comparisons,
        swaps,
        description: `Placing ${arr[k]} at position ${k}`,
      }));
      
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      steps.push(createStep(StepType.SET, {
        index: k,
        value: arr[k],
        array: [...arr],
        comparisons,
        swaps,
        description: `Copying remaining ${arr[k]} from left`,
      }));
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      steps.push(createStep(StepType.SET, {
        index: k,
        value: arr[k],
        array: [...arr],
        comparisons,
        swaps,
        description: `Copying remaining ${arr[k]} from right`,
      }));
      j++;
      k++;
    }
  };

  const mergeSortRecursive = (left, right) => {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      
      // Highlight division
      steps.push(createStep(StepType.PUSH_STACK, {
        range: [left, right],
        array: [...arr],
        comparisons,
        swaps,
        description: `Dividing array from ${left} to ${right}`,
      }));

      mergeSortRecursive(left, mid);
      mergeSortRecursive(mid + 1, right);
      merge(left, mid, right);
      
      steps.push(createStep(StepType.POP_STACK, {
        range: [left, right],
        array: [...arr],
        comparisons,
        swaps,
        description: `Merged subarray [${left}...${right}]`,
      }));
    }
  };

  mergeSortRecursive(0, arr.length - 1);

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
export const mergeSortInfo = {
  name: 'Merge Sort',
  category: 'sorting',
  timeComplexity: 'O(n log n)',
  spaceComplexity: 'O(n)',
  stable: true,
  description: 'Divides the array into halves, recursively sorts them, and then merges the sorted halves.',
  bestCase: 'O(n log n)',
  averageCase: 'O(n log n)',
  worstCase: 'O(n log n)',
};

export default mergeSort;