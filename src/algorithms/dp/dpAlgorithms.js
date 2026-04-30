/**
 * Dynamic Programming Visualizer
 * Visualize how DP tables are filled
 */

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { createStep, StepType } from '../../engine/stepEngine.js';

// LCS Algorithm with steps
export const lcs = (str1, str2) => {
  const steps = [];
  const m = str1.length;
  const n = str2.length;
  const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));

  // Initial state
  steps.push(createStep(StepType.SET, {
    str1,
    str2,
    dp: [...dp.map(row => [...row])],
    description: `Starting LCS for "${str1}" and "${str2}"`,
  }));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        
        steps.push(createStep(StepType.FILL_CELL, {
          i,
          j,
          value: dp[i][j],
          dp: [...dp.map(row => [...row])],
          match: `${str1[i - 1]} matches`,
          description: `Match found! LCS[${i}][${j}] = ${dp[i][j]}`,
        }));
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        
        steps.push(createStep(StepType.FILL_CELL, {
          i,
          j,
          value: dp[i][j],
          dp: [...dp.map(row => [...row])],
          description: `No match. Taking max of LCS[${i-1}][${j}] and LCS[${i}][${j-1}]`,
        }));
      }
    }
  }

  // Backtrack to find the actual sequence
  let i = m, j = n;
  let lcsStr = '';
  
  while (i > 0 && j > 0) {
    if (str1[i - 1] === str2[j - 1]) {
      lcsStr = str1[i - 1] + lcsStr;
      i--; j--;
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }

  steps.push(createStep(StepType.PATH_FOUND, {
    lcs: lcsStr,
    dp: [...dp.map(row => [...row])],
    description: `LCS: "${lcsStr}"`,
  }));

  return { steps, dp, lcs: lcsStr };
};

// Knapsack Algorithm with steps
export const knapsack = (weights, values, capacity) => {
  const steps = [];
  const n = weights.length;
  const dp = Array(n + 1).fill(null).map(() => Array(capacity + 1).fill(0));

  // Initial state
  steps.push(createStep(StepType.SET, {
    weights,
    values,
    capacity,
    dp: [...dp.map(row => [...row])],
    description: `Starting Knapsack with capacity ${capacity}`,
  }));

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(
          values[i - 1] + dp[i - 1][w - weights[i - 1]],
          dp[i - 1][w]
        );
        
        steps.push(createStep(StepType.FILL_CELL, {
          i,
          w,
          value: dp[i][w],
          dp: [...dp.map(row => [...row])],
          include: values[i - 1] + dp[i - 1][w - weights[i - 1]] > dp[i - 1][w],
          description: `Item ${i}: max(${values[i - 1]} + dp[${i-1}][${w - weights[i - 1]}], dp[${i-1}][${w}]) = ${dp[i][w]}`,
        }));
      } else {
        dp[i][w] = dp[i - 1][w];
        
        steps.push(createStep(StepType.FILL_CELL, {
          i,
          w,
          value: dp[i][w],
          dp: [...dp.map(row => [...row])],
          include: false,
          description: `Item ${i} too heavy, carrying forward ${dp[i][w]}`,
        }));
      }
    }
  }

  return { steps, dp, maxValue: dp[n][capacity] };
};

// Edit Distance Algorithm
export const editDistance = (str1, str2) => {
  const steps = [];
  const m = str1.length;
  const n = str2.length;
  const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));

  // Initialize base cases
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  steps.push(createStep(StepType.SET, {
    str1,
    str2,
    dp: [...dp.map(row => [...row])],
    description: `Starting Edit Distance between "${str1}" and "${str2}"`,
  }));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
        
        steps.push(createStep(StepType.FILL_CELL, {
          i,
          j,
          value: dp[i][j],
          dp: [...dp.map(row => [...row])],
          operation: 'match',
          description: `Characters match: ${str1[i - 1]}`,
        }));
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j],     // delete
          dp[i][j - 1],     // insert
          dp[i - 1][j - 1]  // replace
        );
        
        steps.push(createStep(StepType.FILL_CELL, {
          i,
          j,
          value: dp[i][j],
          dp: [...dp.map(row => [...row])],
          operation: 'min',
          description: `Edit distance: 1 + min(${dp[i-1][j]}, ${dp[i][j-1]}, ${dp[i-1][j-1]}) = ${dp[i][j]}`,
        }));
      }
    }
  }

  return { steps, dp, distance: dp[m][n] };
};

export default { lcs, knapsack, editDistance };