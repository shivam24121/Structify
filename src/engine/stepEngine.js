/**
 * Step Engine - Core algorithm execution engine
 * Converts pure algorithm functions into step-by-step visualizations
 */

// Step types for algorithm visualization
export const StepType = {
  COMPARE: 'compare',
  SWAP: 'swap',
  VISIT: 'visit',
  SET: 'set',
  MARK_SORTED: 'mark_sorted',
  PUSH_STACK: 'push_stack',
  POP_STACK: 'pop_stack',
  PUSH_QUEUE: 'push_queue',
  POP_QUEUE: 'pop_queue',
  HIGHLIGHT: 'highlight',
  UPDATE: 'update',
  ROTATE: 'rotate',
  REBALANCE: 'rebalance',
  FILL_CELL: 'fill_cell',
  PATH_FOUND: 'path_found',
};

// Create a step object
export const createStep = (type, data = {}) => ({
  type,
  data,
  timestamp: Date.now(),
});

// Generate steps for an array
export const createArraySteps = (array) => {
  return array.map((value, index) => 
    createStep(StepType.SET, { index, value })
  );
};

// Step execution engine
export class StepEngine {
  constructor() {
    this.steps = [];
    this.currentStep = 0;
    this.listeners = [];
  }

  // Load steps from an algorithm
  loadSteps(steps) {
    this.steps = steps;
    this.currentStep = 0;
    this.notifyListeners();
  }

  // Go to specific step
  goToStep(stepIndex) {
    if (stepIndex >= 0 && stepIndex < this.steps.length) {
      this.currentStep = stepIndex;
      this.notifyListeners();
    }
  }

  // Next step
  next() {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
      this.notifyListeners();
      return true;
    }
    return false;
  }

  // Previous step
  previous() {
    if (this.currentStep > 0) {
      this.currentStep--;
      this.notifyListeners();
      return true;
    }
    return false;
  }

  // Jump forward by count
  forward(count = 1) {
    const newStep = Math.min(this.currentStep + count, this.steps.length - 1);
    this.goToStep(newStep);
  }

  // Jump backward by count
  backward(count = 1) {
    const newStep = Math.max(this.currentStep - count, 0);
    this.goToStep(newStep);
  }

  // Get current state
  getCurrentState() {
    return {
      step: this.currentStep,
      totalSteps: this.steps.length,
      currentStepData: this.steps[this.currentStep],
      progress: this.steps.length > 0 
        ? (this.currentStep / (this.steps.length - 1)) * 100 
        : 0,
    };
  }

  // Get all steps
  getSteps() {
    return this.steps;
  }

  // Subscribe to step changes
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Notify all listeners
  notifyListeners() {
    const state = this.getCurrentState();
    this.listeners.forEach(listener => listener(state));
  }

  // Reset engine
  reset() {
    this.currentStep = 0;
    this.notifyListeners();
  }

  // Clear all steps
  clear() {
    this.steps = [];
    this.currentStep = 0;
    this.notifyListeners();
  }
}

// Singleton instance
export const stepEngine = new StepEngine();

export default StepEngine;