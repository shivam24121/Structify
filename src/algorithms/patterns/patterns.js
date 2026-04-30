/**
 * Pattern Learning System
 * Common algorithmic patterns for coding interviews
 */

export const patterns = {
  slidingWindow: {
    name: 'Sliding Window',
    description: 'Use a window that slides through the data structure to compute something within the window.',
    whenToUse: [
      'Need to find a subarray/substring satisfying certain conditions',
      'Maximum/minimum sum of k consecutive elements',
      'Longest substring with k distinct characters',
      'String anagrams',
    ],
    howItWorks: [
      'Define a window size',
      'Slide the window by adding one element and removing one',
      'Update the answer based on the current window',
    ],
    complexity: 'O(n) time, O(1) or O(k) space',
    example: {
      problem: 'Find maximum sum of k consecutive elements',
      code: `function maxSum(arr, k) {
  let windowSum = 0;
  let maxSum = 0;
  
  // First window
  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
  }
  maxSum = windowSum;
  
  // Slide the window
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, windowSum);
  }
  
  return maxSum;
}`,
    },
    commonMistakes: [
      'Not handling edge cases (array length < k)',
      'Forgetting to update window when sliding',
      'Using wrong window boundaries',
    ],
  },

  twoPointers: {
    name: 'Two Pointers',
    description: 'Use two pointers moving in opposite directions or at different speeds to solve the problem.',
    whenToUse: [
      'Sorted array where you need to find pairs summing to target',
      'Removing duplicates in-place',
      'Merging sorted arrays',
      'Finding cycle in linked list (Floyd\'s algorithm)',
    ],
    howItWorks: [
      'Initialize two pointers at different positions',
      'Move pointers based on comparison results',
      'Continue until pointers meet or condition is met',
    ],
    complexity: 'O(n) time, O(1) space',
    example: {
      problem: 'Find pair summing to target in sorted array',
      code: `function twoSum(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left < right) {
    const sum = arr[left] + arr[right];
    
    if (sum === target) {
      return [left, right];
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  
  return [-1, -1];
}`,
    },
    commonMistakes: [
      'Not handling when no solution exists',
      'Moving wrong pointer',
      'Forgetting to sort first (if needed)',
    ],
  },

  binarySearch: {
    name: 'Binary Search on Answer',
    description: 'Use binary search to find the optimal value when the answer space is monotonic.',
    whenToUse: [
      'Finding minimum/maximum value that satisfies condition',
      'Search in rotated sorted array',
      'Finding square root',
      'Aggressive cows problem',
    ],
    howItWorks: [
      'Define search space (low, high)',
      'Check if mid satisfies condition',
      'Narrow down search space based on result',
      'Continue until search space is exhausted',
    ],
    complexity: 'O(log n) or O(log answer) time',
    example: {
      problem: 'Find minimum days to make m bouquets',
      code: `function minDays(bloomDay, m, k) {
  const canMake = (day) => {
    let bouquets = 0;
    let flowers = 0;
    
    for (const day of bloomDay) {
      if (day <= day) {
        flowers++;
        if (flowers === k) {
          bouquets++;
          flowers = 0;
        }
      } else {
        flowers = 0;
      }
      if (bouquets >= m) return true;
    }
    return false;
  };
  
  // Binary search...
}`,
    },
    commonMistakes: [
      'Not checking if solution is possible',
      'Off-by-one errors in boundary conditions',
      'Using wrong comparison for monotonic function',
    ],
  },

  prefixSum: {
    name: 'Prefix Sum',
    description: 'Precompute cumulative sums to answer range sum queries efficiently.',
    whenToUse: [
      'Range sum queries',
      'Subarray sum equals k',
      'Finding subarray with given sum',
      'Modular arithmetic problems',
    ],
    howItWorks: [
      'Build prefix sum array where prefix[i] = sum of arr[0..i-1]',
      'Range sum = prefix[right+1] - prefix[left]',
      'Use hash map for subarray sum problems',
    ],
    complexity: 'O(n) preprocessing, O(1) per query',
    example: {
      problem: 'Subarray sum equals k',
      code: `function subarraySum(nums, k) {
  const prefixSum = 0;
  const map = { 0: 1 };
  let count = 0;
  
  for (const num of nums) {
    prefixSum += num;
    count += map[prefixSum - k] || 0;
    map[prefixSum] = (map[prefixSum] || 0) + 1;
  }
  
  return count;
}`,
    },
    commonMistakes: [
      'Not initializing map with base case',
      'Wrong prefix sum index calculation',
      'Forgetting to handle negative numbers',
    ],
  },

  backtracking: {
    name: 'Backtracking',
    description: 'Explore all possible solutions by building candidates and abandoning those that cannot lead to valid solution.',
    whenToUse: [
      'Generate all permutations/combinations',
      'N-Queens problem',
      'Sudoku solver',
      'Subset sum problems',
    ],
    howItWorks: [
      'Choose a candidate',
      'Recursively explore',
      'Backtrack (undo choice) and try next',
      'Prune branches that cannot lead to solution',
    ],
    complexity: 'Varies based on problem, often exponential',
    example: {
      problem: 'Generate all permutations',
      code: `function permute(nums) {
  const result = [];
  
  function backtrack(path, used) {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    
    for (let i = 0; i < nums.length; i++) {
      if (!used[i]) {
        path.push(nums[i]);
        used[i] = true;
        backtrack(path, used);
        path.pop();
        used[i] = false;
      }
    }
  }
  
  backtrack([], []);
  return result;
}`,
    },
    commonMistakes: [
      'Not marking used elements',
      'Not backtracking properly',
      'Missing pruning optimization',
    ],
  },

  unionFind: {
    name: 'Union Find',
    description: 'Data structure that tracks elements partitioned into disjoint sets, supporting union and find operations.',
    whenToUse: [
      'Detecting cycles in graph',
      'Number of connected components',
      'Longest consecutive sequence',
      'Graph connectivity problems',
    ],
    howItWorks: [
      'Each element starts in its own set',
      'Union merges two sets',
      'Find returns the representative of set',
      'Path compression optimizes find',
    ],
    complexity: 'O(α(n)) time for both operations',
    example: {
      problem: 'Number of connected components',
      code: `class UnionFind {
  constructor(n) {
    this.parent = Array.from({length: n}, (_, i) => i);
    this.rank = new Array(n).fill(0);
  }
  
  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }
  
  union(x, y) {
    const px = this.find(x);
    const py = this.find(y);
    if (px === py) return;
    
    if (this.rank[px] < this.rank[py]) {
      this.parent[px] = py;
    } else if (this.rank[px] > this.rank[py]) {
      this.parent[py] = px;
    } else {
      this.parent[py] = px;
      this.rank[px]++;
    }
  }
}`,
    },
    commonMistakes: [
      'Not implementing path compression',
      'Forgetting to union after adding edge',
      'Wrong union by rank logic',
    ],
  },

  monotonicStack: {
    name: 'Monotonic Stack',
    description: 'Use a stack that maintains elements in monotonic (increasing or decreasing) order.',
    whenToUse: [
      'Next greater/smaller element',
      'Largest rectangle in histogram',
      'Trapping rain water',
      'Stock span problem',
    ],
    howItWorks: [
      'Maintain stack of indices with monotonic values',
      'When current element breaks monotonicity, pop and process',
      'Push current element index',
    ],
    complexity: 'O(n) time, O(n) space',
    example: {
      problem: 'Next greater element',
      code: `function nextGreaterElements(nums) {
  const result = new Array(nums.length).fill(-1);
  const stack = [];
  
  for (let i = 0; i < nums.length * 2; i++) {
    const num = nums[i % nums.length];
    
    while (stack.length && nums[stack[stack.length - 1]] < num) {
      const idx = stack.pop();
      result[idx] = num;
    }
    
    if (i < nums.length) {
      stack.push(i);
    }
  }
  
  return result;
}`,
    },
    commonMistakes: [
      'Not handling circular array',
      'Wrong comparison direction',
      'Not clearing stack properly',
    ],
  },

  greedy: {
    name: 'Greedy',
    description: 'Make locally optimal choice at each step, hoping for global optimum.',
    whenToUse: [
      'Activity selection problems',
      'Fractional knapsack',
      'Minimum number of intervals to remove',
      'Jump game problems',
    ],
    howItWorks: [
      'Sort based on some criteria',
      'Make greedy choice at each step',
      'Prove optimality (usually by exchange argument)',
    ],
    complexity: 'Varies, often O(n log n) due to sorting',
    example: {
      problem: 'Activity selection',
      code: `function maxActivities(activities) {
  // Sort by end time
  activities.sort((a, b) => a[1] - b[1]);
  
  const result = [activities[0]];
  let lastEnd = activities[0][1];
  
  for (let i = 1; i < activities.length; i++) {
    if (activities[i][0] >= lastEnd) {
      result.push(activities[i]);
      lastEnd = activities[i][1];
    }
  }
  
  return result;
}`,
    },
    commonMistakes: [
      'Not proving greedy choice is optimal',
      'Wrong sorting criteria',
      'Missing edge cases',
    ],
  },
};

export default patterns;