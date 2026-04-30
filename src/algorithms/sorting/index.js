/**
 * Sorting Algorithms Index
 */

export { bubbleSort, bubbleSortInfo } from './bubbleSort.js';
export { selectionSort, selectionSortInfo } from './selectionSort.js';
export { insertionSort, insertionSortInfo } from './insertionSort.js';
export { mergeSort, mergeSortInfo } from './mergeSort.js';
export { quickSort, quickSortInfo } from './quickSort.js';
export { heapSort, heapSortInfo } from './heapSort.js';

// Export all sorting algorithms as a map
export const sortingAlgorithms = {
  bubble: {
    fn: (arr) => {
      const a = [...arr];
      for (let i = 0; i < a.length - 1; i++) {
        for (let j = 0; j < a.length - i - 1; j++) {
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
          }
        }
      }
      return a;
    },
    name: 'Bubble Sort',
    info: 'bubbleSortInfo',
  },
  selection: {
    fn: (arr) => {
      const a = [...arr];
      for (let i = 0; i < a.length - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < a.length; j++) {
          if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) [a[i], a[minIdx]] = [a[minIdx], a[i]];
      }
      return a;
    },
    name: 'Selection Sort',
    info: 'selectionSortInfo',
  },
  insertion: {
    fn: (arr) => {
      const a = [...arr];
      for (let i = 1; i < a.length; i++) {
        const key = a[i];
        let j = i - 1;
        while (j >= 0 && a[j] > key) {
          a[j + 1] = a[j];
          j--;
        }
        a[j + 1] = key;
      }
      return a;
    },
    name: 'Insertion Sort',
    info: 'insertionSortInfo',
  },
  merge: {
    fn: (arr) => {
      const a = [...arr];
      const merge = (l, m, r) => {
        const left = a.slice(l, m + 1);
        const right = a.slice(m + 1, r + 1);
        let i = 0, j = 0, k = l;
        while (i < left.length && j < right.length) {
          a[k++] = left[i] <= right[j] ? left[i++] : right[j++];
        }
        while (i < left.length) a[k++] = left[i++];
        while (j < right.length) a[k++] = right[j++];
      };
      const mergeSort = (l, r) => {
        if (l < r) {
          const m = Math.floor((l + r) / 2);
          mergeSort(l, m);
          mergeSort(m + 1, r);
          merge(l, m, r);
        }
      };
      mergeSort(0, a.length - 1);
      return a;
    },
    name: 'Merge Sort',
    info: 'mergeSortInfo',
  },
  quick: {
    fn: (arr) => {
      const a = [...arr];
      const partition = (low, high) => {
        const pivot = a[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
          if (a[j] < pivot) {
            i++;
            [a[i], a[j]] = [a[j], a[i]];
          }
        }
        [a[i + 1], a[high]] = [a[high], a[i + 1]];
        return i + 1;
      };
      const quickSort = (low, high) => {
        if (low < high) {
          const pi = partition(low, high);
          quickSort(low, pi - 1);
          quickSort(pi + 1, high);
        }
      };
      quickSort(0, a.length - 1);
      return a;
    },
    name: 'Quick Sort',
    info: 'quickSortInfo',
  },
  heap: {
    fn: (arr) => {
      const a = [...arr];
      const heapify = (n, i) => {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        if (left < n && a[left] > a[largest]) largest = left;
        if (right < n && a[right] > a[largest]) largest = right;
        if (largest !== i) {
          [a[i], a[largest]] = [a[largest], a[i]];
          heapify(n, largest);
        }
      };
      for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) heapify(a.length, i);
      for (let i = a.length - 1; i > 0; i--) {
        [a[0], a[i]] = [a[i], a[0]];
        heapify(i, 0);
      }
      return a;
    },
    name: 'Heap Sort',
    info: 'heapSortInfo',
  },
};

export default sortingAlgorithms;