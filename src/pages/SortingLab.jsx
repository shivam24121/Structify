/**
 * Sorting Algorithm Lab Page
 * Main visualization page for sorting algorithms
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { Shuffle, RefreshCw, Plus, Minus, Settings } from 'lucide-react';
import ArrayVisualizer from '../components/visualizers/ArrayVisualizer';
import TimelineControls from '../components/visualizers/TimelineControls';
import AlgorithmInfoPanel from '../components/visualizers/AlgorithmInfoPanel';
import { bubbleSort, bubbleSortInfo } from '../algorithms/sorting/bubbleSort';
import { selectionSort, selectionSortInfo } from '../algorithms/sorting/selectionSort';
import { insertionSort, insertionSortInfo } from '../algorithms/sorting/insertionSort';
import { mergeSort, mergeSortInfo } from '../algorithms/sorting/mergeSort';
import { quickSort, quickSortInfo } from '../algorithms/sorting/quickSort';
import { heapSort, heapSortInfo } from '../algorithms/sorting/heapSort';

const ALGORITHMS = {
  bubble: { fn: bubbleSort, info: bubbleSortInfo },
  selection: { fn: selectionSort, info: selectionSortInfo },
  insertion: { fn: insertionSort, info: insertionSortInfo },
  merge: { fn: mergeSort, info: mergeSortInfo },
  quick: { fn: quickSort, info: quickSortInfo },
  heap: { fn: heapSort, info: heapSortInfo },
};

const SortingLab = () => {
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(20);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubble');
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0 });
  const playIntervalRef = useRef(null);

  // Generate random array
  const generateArray = useCallback((size) => {
    const newArray = Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 5);
    setArray(newArray);
  }, []);

  // Initialize array
  useEffect(() => {
    generateArray(arraySize);
  }, []);

  // Run algorithm when array or algorithm changes
  useEffect(() => {
    if (array.length > 0) {
      const algorithm = ALGORITHMS[selectedAlgorithm];
      const generatedSteps = algorithm.fn(array);
      setSteps(generatedSteps);
      setCurrentStepIndex(0);
      setIsPlaying(false);
      setStats({ comparisons: 0, swaps: 0 });
    }
  }, [array, selectedAlgorithm]);

  // Update stats when step changes
  useEffect(() => {
    if (steps[currentStepIndex]) {
      const stepData = steps[currentStepIndex].data;
      setStats({
        comparisons: stepData.comparisons || 0,
        swaps: stepData.swaps || 0,
        step: currentStepIndex,
      });
    }
  }, [currentStepIndex, steps]);

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      playIntervalRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / speed);
    } else {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    }

    return () => {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    };
  }, [isPlaying, speed, steps.length]);

  // Get current step data for visualization
  const getCurrentArray = () => {
    if (steps[currentStepIndex]?.data?.array) {
      return steps[currentStepIndex].data.array;
    }
    return array;
  };

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);
  const handleStepForward = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };
  const handleStepBackward = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };
  const handleGoToStart = () => setCurrentStepIndex(0);
  const handleGoToEnd = () => setCurrentStepIndex(steps.length - 1);
  const handleSeek = (step) => setCurrentStepIndex(step);
  const handleSpeedChange = (newSpeed) => setSpeed(newSpeed);

  const handleRegenerate = () => generateArray(arraySize);
  const handleSizeChange = (newSize) => {
    setArraySize(newSize);
    generateArray(newSize);
  };

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Algorithm Visualization Lab
          </h1>
          <p className="text-dark-muted">
            Visualize and understand sorting algorithms step by step
          </p>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          {/* Algorithm selector */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Algorithm</h3>
            <select
              value={selectedAlgorithm}
              onChange={(e) => setSelectedAlgorithm(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg"
            >
              {Object.entries(ALGORITHMS).map(([key, { info }]) => (
                <option key={key} value={key}>
                  {info.name}
                </option>
              ))}
            </select>
          </div>

          {/* Array size */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Array Size: {arraySize}</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSizeChange(Math.max(5, arraySize - 5))}
                className="p-2 rounded-lg hover:bg-dark-border transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                type="range"
                min={5}
                max={50}
                value={arraySize}
                onChange={(e) => handleSizeChange(Number(e.target.value))}
                className="flex-1"
              />
              <button
                onClick={() => handleSizeChange(Math.min(50, arraySize + 5))}
                className="p-2 rounded-lg hover:bg-dark-border transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Generate button */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Actions</h3>
            <div className="flex gap-2">
              <button
                onClick={handleRegenerate}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors"
              >
                <Shuffle className="w-4 h-4" />
                Generate
              </button>
            </div>
          </div>

          {/* Info panel */}
          <div className="bg-dark-card rounded-lg p-4">
            <h3 className="text-sm font-medium mb-3">Status</h3>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-400">{steps.length}</div>
                <div className="text-xs text-dark-muted">Total Steps</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success-400">
                  {Math.round((currentStepIndex / Math.max(steps.length - 1, 1)) * 100)}%
                </div>
                <div className="text-xs text-dark-muted">Complete</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main visualization area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Array visualization */}
          <div className="lg:col-span-3 bg-dark-card rounded-lg p-6">
            <ArrayVisualizer
              array={getCurrentArray()}
              currentStep={steps[currentStepIndex]}
              speed={speed}
              showValues={arraySize <= 25}
              height={350}
            />
          </div>

          {/* Info panel */}
          <div>
            <AlgorithmInfoPanel
              algorithmInfo={ALGORITHMS[selectedAlgorithm].info}
              currentStats={stats}
            />
          </div>
        </div>

        {/* Timeline controls */}
        <div className="mt-6">
          <TimelineControls
            currentStep={currentStepIndex}
            totalSteps={steps.length}
            isPlaying={isPlaying}
            speed={speed}
            onPlay={handlePlay}
            onPause={handlePause}
            onStepForward={handleStepForward}
            onStepBackward={handleStepBackward}
            onGoToStart={handleGoToStart}
            onGoToEnd={handleGoToEnd}
            onSpeedChange={handleSpeedChange}
            onSeek={handleSeek}
          />
        </div>

        {/* Step description */}
        {steps[currentStepIndex]?.data?.description && (
          <div className="mt-4 p-4 bg-dark-card rounded-lg">
            <h4 className="text-sm font-medium mb-2">Current Step</h4>
            <p className="text-dark-muted">
              {steps[currentStepIndex].data.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SortingLab;