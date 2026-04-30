/**
 * Array Visualizer Component
 * Renders array elements as animated bars
 */

import { motion } from 'framer-motion';
import { clsx } from 'clsx';

const ArrayVisualizer = ({ 
  array, 
  currentStep, 
  speed = 1,
  showValues = true,
  height = 300,
  barWidth = 40,
}) => {
  const maxValue = Math.max(...array, 1);
  
  // Get bar color based on state
  const getBarColor = (index, stepData) => {
    if (!stepData) return 'bg-primary-500';
    
    const { type, data } = stepData;
    
    switch (type) {
      case 'compare':
        if (data.indices?.includes(index)) {
          return 'bg-warning-500';
        }
        break;
      case 'swap':
        if (data.indices?.includes(index)) {
          return 'bg-error-500';
        }
        break;
      case 'highlight':
        if (data.index === index || data.indices?.includes(index)) {
          return 'bg-primary-400';
        }
        break;
      case 'mark_sorted':
        if (data.index === index || data.indices?.includes(index)) {
          return 'bg-success-500';
        }
        break;
      case 'set':
        if (data.index === index) {
          return 'bg-primary-400';
        }
        break;
      default:
        break;
    }
    
    // Check if index is in sorted region
    if (data.array) {
      const sortedIndices = [];
      // Simple heuristic: check if element is likely sorted
      return 'bg-primary-500';
    }
    
    return 'bg-primary-500';
  };

  return (
    <div 
      className="flex items-end justify-center gap-2 p-4"
      style={{ height }}
    >
      {array.map((value, index) => {
        const barHeight = (value / maxValue) * (height - 60);
        const isCurrent = currentStep?.data?.indices?.includes(index);
        
        return (
          <motion.div
            key={index}
            className={clsx(
              'relative flex flex-col items-center',
              barWidth <= 20 ? 'w-4' : barWidth <= 30 ? 'w-6' : 'w-10'
            )}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02 }}
          >
            {/* Bar */}
            <motion.div
              className={clsx(
                'rounded-t-md transition-colors duration-200',
                getBarColor(index, currentStep)
              )}
              style={{ height: barHeight }}
              animate={{
                height: barHeight,
                backgroundColor: isCurrent ? '#f59e0b' : undefined,
              }}
              transition={{ duration: 0.3 / speed }}
            >
              {showValues && barHeight > 30 && (
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-dark-muted">
                  {value}
                </span>
              )}
            </motion.div>
            
            {/* Index label */}
            <span className="mt-2 text-xs text-dark-muted">
              {index}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ArrayVisualizer;