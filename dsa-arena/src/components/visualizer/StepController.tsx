'use client';

import React from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';

interface StepControllerProps {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  onStepChange: (step: number) => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
}

export const StepController: React.FC<StepControllerProps> = ({
  currentStep,
  totalSteps,
  isPlaying,
  onPlay,
  onPause,
  onNext,
  onPrev,
  onReset,
  onStepChange,
  speed,
  onSpeedChange
}) => {
  const isFinished = currentStep >= totalSteps - 1;

  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
      {/* Playback Buttons */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onReset}
          className="p-1.5 rounded hover:bg-[#21262d] text-neutral-400 hover:text-white transition"
          title="Reset to step 0"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={onPrev}
          disabled={currentStep <= 0}
          className="p-1.5 rounded hover:bg-[#21262d] disabled:opacity-30 disabled:hover:bg-transparent text-neutral-300 transition"
          title="Previous Step"
        >
          <SkipBack className="w-4 h-4" />
        </button>

        <button
          onClick={isPlaying ? onPause : onPlay}
          className={`px-3 py-1.5 rounded font-semibold flex items-center gap-1.5 transition ${
            isPlaying
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
              : 'bg-amber-500 text-black hover:bg-amber-400'
          }`}
          title={isPlaying ? 'Pause' : 'Play animation'}
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4 fill-current" />
              <span>PAUSE</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>{isFinished ? 'REPLAY' : 'PLAY'}</span>
            </>
          )}
        </button>

        <button
          onClick={onNext}
          disabled={currentStep >= totalSteps - 1}
          className="p-1.5 rounded hover:bg-[#21262d] disabled:opacity-30 disabled:hover:bg-transparent text-neutral-300 transition"
          title="Next Step"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      {/* Scrub Slider & Counter */}
      <div className="flex-1 min-w-[160px] flex items-center gap-2">
        <input
          type="range"
          min={0}
          max={Math.max(0, totalSteps - 1)}
          value={currentStep}
          onChange={(e) => onStepChange(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer h-1.5 bg-[#30363d] rounded-lg"
        />
        <span className="whitespace-nowrap text-neutral-400 text-[11px]">
          <strong className="text-amber-400">{currentStep + 1}</strong> / {totalSteps}
        </span>
      </div>

      {/* Speed Selector */}
      <div className="flex items-center gap-1 bg-[#0d1117] p-1 rounded border border-[#30363d]">
        <span className="text-[10px] text-neutral-500 px-1">SPEED:</span>
        {[0.5, 1, 2].map((s) => (
          <button
            key={s}
            onClick={() => onSpeedChange(s)}
            className={`px-1.5 py-0.5 rounded text-[11px] font-medium transition ${
              speed === s
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {s}x
          </button>
        ))}
      </div>
    </div>
  );
};
