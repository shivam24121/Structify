/**
 * Timeline Controls Component
 * Playback controls for algorithm visualization
 */

import { Play, Pause, SkipBack, SkipForward, ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

const TimelineControls = ({
  currentStep,
  totalSteps,
  isPlaying,
  speed,
  onPlay,
  onPause,
  onStepForward,
  onStepBackward,
  onGoToStart,
  onGoToEnd,
  onSpeedChange,
  onSeek,
}) => {
  const progress = totalSteps > 0 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <div className="flex flex-col gap-4 p-4 bg-dark-card rounded-lg">
      {/* Progress bar */}
      <div className="relative">
        <input
          type="range"
          min={0}
          max={totalSteps - 1}
          value={currentStep}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="w-full h-2 bg-dark-border rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #0ea5e9 ${progress}%, #334155 ${progress}%)`,
          }}
        />
        <div className="flex justify-between mt-2 text-xs text-dark-muted">
          <span>Step {currentStep + 1}</span>
          <span>of {totalSteps}</span>
        </div>
      </div>

      {/* Playback controls */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={onGoToStart}
          className="p-2 rounded-lg hover:bg-dark-border transition-colors"
          title="Go to start"
        >
          <SkipBack className="w-5 h-5" />
        </button>
        
        <button
          onClick={onStepBackward}
          className="p-2 rounded-lg hover:bg-dark-border transition-colors"
          title="Previous step"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <button
          onClick={isPlaying ? onPause : onPlay}
          className="p-3 rounded-full bg-primary-600 hover:bg-primary-500 transition-colors"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6" />
          )}
        </button>
        
        <button
          onClick={onStepForward}
          className="p-2 rounded-lg hover:bg-dark-border transition-colors"
          title="Next step"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        
        <button
          onClick={onGoToEnd}
          className="p-2 rounded-lg hover:bg-dark-border transition-colors"
          title="Go to end"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      {/* Speed control */}
      <div className="flex items-center justify-center gap-2">
        <span className="text-sm text-dark-muted">Speed:</span>
        <select
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="px-3 py-1 bg-dark-bg border border-dark-border rounded-lg text-sm"
        >
          <option value={0.5}>0.5x</option>
          <option value={1}>1x</option>
          <option value={2}>2x</option>
          <option value={4}>4x</option>
          <option value={8}>8x</option>
        </select>
      </div>
    </div>
  );
};

export default TimelineControls;