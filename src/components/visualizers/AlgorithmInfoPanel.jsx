/**
 * Algorithm Info Panel Component
 * Shows algorithm details and current statistics
 */

import { Clock, RefreshCw, ArrowRightLeft, Info } from 'lucide-react';
import { clsx } from 'clsx';

const AlgorithmInfoPanel = ({ 
  algorithmInfo, 
  currentStats = {},
  className 
}) => {
  return (
    <div className={clsx('bg-dark-card rounded-lg p-4', className)}>
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Info className="w-5 h-5 text-primary-500" />
        {algorithmInfo?.name || 'Algorithm Info'}
      </h3>

      {/* Complexity */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-3 bg-dark-bg rounded-lg">
          <div className="text-xs text-dark-muted mb-1">Time</div>
          <div className="text-sm font-mono text-primary-400">
            {algorithmInfo?.timeComplexity || '-'}
          </div>
        </div>
        <div className="p-3 bg-dark-bg rounded-lg">
          <div className="text-xs text-dark-muted mb-1">Space</div>
          <div className="text-sm font-mono text-primary-400">
            {algorithmInfo?.spaceComplexity || '-'}
          </div>
        </div>
      </div>

      {/* Description */}
      {algorithmInfo?.description && (
        <p className="text-sm text-dark-muted mb-4">
          {algorithmInfo.description}
        </p>
      )}

      {/* Current stats */}
      <div className="border-t border-dark-border pt-4">
        <h4 className="text-sm font-medium mb-3">Current Execution</h4>
        <div className="grid grid-cols-3 gap-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-warning-500" />
            <div>
              <div className="text-xs text-dark-muted">Comparisons</div>
              <div className="text-lg font-mono">{currentStats.comparisons || 0}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-error-500" />
            <div>
              <div className="text-xs text-dark-muted">Swaps</div>
              <div className="text-lg font-mono">{currentStats.swaps || 0}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-success-500" />
            <div>
              <div className="text-xs text-dark-muted">Step</div>
              <div className="text-lg font-mono">{currentStats.step || 0}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Complexity cases */}
      {algorithmInfo?.bestCase && (
        <div className="border-t border-dark-border mt-4 pt-4">
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <span className="text-dark-muted">Best: </span>
              <span className="text-success-500 font-mono">{algorithmInfo.bestCase}</span>
            </div>
            <div>
              <span className="text-dark-muted">Avg: </span>
              <span className="text-warning-500 font-mono">{algorithmInfo.averageCase}</span>
            </div>
            <div>
              <span className="text-dark-muted">Worst: </span>
              <span className="text-error-500 font-mono">{algorithmInfo.worstCase}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlgorithmInfoPanel;