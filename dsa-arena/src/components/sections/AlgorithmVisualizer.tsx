'use client';

import React, { useState, useEffect } from 'react';
import { generateMinMaxSteps } from '@/lib/algorithms/minmax';
import { generateReverseSteps } from '@/lib/algorithms/reverse';
import { generateRunningSumSteps } from '@/lib/algorithms/runningSum';
import { StepController } from '@/components/visualizer/StepController';
import { Stickman } from '@/components/stickman/Stickman';
import { VisualizerStep } from '@/types';
import {
  Activity,
  Shuffle,
  Code2,
  Info,
  HelpCircle,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const AlgorithmVisualizer: React.FC = () => {
  const [algoTab, setAlgoTab] = useState<'reverse' | 'minmax' | 'runningSum'>('reverse');
  const [inputArrayStr, setInputArrayStr] = useState<string>('10, 20, 30, 40, 50');
  const [parsedArray, setParsedArray] = useState<number[]>([10, 20, 30, 40, 50]);

  const [steps, setSteps] = useState<VisualizerStep[]>([]);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  // Predict-Before-Reveal State
  const [predictionMode, setPredictionMode] = useState<boolean>(true);
  const [predictionAnswered, setPredictionAnswered] = useState<boolean>(false);
  const [userPrediction, setUserPrediction] = useState<string | null>(null);
  const [predictionFeedback, setPredictionFeedback] = useState<string | null>(null);

  // Generate steps whenever algoTab or parsedArray changes
  useEffect(() => {
    let generated: VisualizerStep[] = [];
    if (algoTab === 'minmax') {
      generated = generateMinMaxSteps(parsedArray);
    } else if (algoTab === 'reverse') {
      generated = generateReverseSteps(parsedArray);
    } else if (algoTab === 'runningSum') {
      generated = generateRunningSumSteps(parsedArray);
    }
    setSteps(generated);
    setCurrentStepIdx(0);
    setIsPlaying(false);
    setPredictionAnswered(false);
    setUserPrediction(null);
    setPredictionFeedback(null);
  }, [algoTab, parsedArray]);

  // Handle Playback auto-step
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isPlaying && currentStepIdx < steps.length - 1) {
      // If prediction mode is active and current step requires prediction before swap
      const nextStep = steps[currentStepIdx + 1];
      if (predictionMode && nextStep?.swappedIndices && !predictionAnswered) {
        setIsPlaying(false);
        return;
      }

      const intervalMs = Math.round(1100 / playbackSpeed);
      timer = setTimeout(() => {
        setCurrentStepIdx(prev => prev + 1);
        setPredictionAnswered(false);
        setUserPrediction(null);
        setPredictionFeedback(null);
      }, intervalMs);
    } else if (currentStepIdx >= steps.length - 1) {
      setIsPlaying(false);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isPlaying, currentStepIdx, steps.length, playbackSpeed, predictionMode, predictionAnswered]);

  const handleApplyInput = () => {
    const nums = inputArrayStr
      .split(/[, \t]+/)
      .map(s => s.trim())
      .filter(Boolean)
      .map(s => parseInt(s, 10))
      .filter(n => !isNaN(n));

    if (nums.length === 0) return;
    setParsedArray(nums);
  };

  const handlePreset = (preset: number[]) => {
    setParsedArray(preset);
    setInputArrayStr(preset.join(', '));
  };

  const handleRandomize = () => {
    const r = Array.from({ length: 5 }, () => Math.floor(Math.random() * 80) + 10);
    setParsedArray(r);
    setInputArrayStr(r.join(', '));
  };

  const currentStep = steps[currentStepIdx] || null;

  // Predict options generator for next step
  const getPredictionOptions = () => {
    if (!currentStep?.pointers || currentStep.pointers.left === undefined || currentStep.pointers.right === undefined) {
      return [];
    }
    const l = Number(currentStep.pointers.left);
    const r = Number(currentStep.pointers.right);
    const correct = `Swap arr[${l}] and arr[${r}]`;
    const wrong1 = `Swap arr[${Math.max(0, l - 1)}] and arr[${r}]`;
    const wrong2 = `Stop algorithm (pointers met)`;
    return [
      { text: correct, isCorrect: true },
      { text: wrong1, isCorrect: false },
      { text: wrong2, isCorrect: false }
    ].sort(() => 0.5 - Math.random());
  };

  const handleSelectPrediction = (isCorrect: boolean, text: string) => {
    setUserPrediction(text);
    setPredictionAnswered(true);
    if (isCorrect) {
      setPredictionFeedback(`✓ Spot on! The pointers point at arr[${currentStep?.pointers?.left}] and arr[${currentStep?.pointers?.right}]. Let's execute the swap!`);
    } else {
      setPredictionFeedback(`Not quite — observe the two pointers 'left' and 'right'. They identify which two indices will exchange values next.`);
    }
  };

  // Determine stickman pose based on algorithm step
  const getStickmanPose = () => {
    if (currentStep?.swappedIndices) return 'swapping';
    if (currentStep?.pointers?.left !== undefined && currentStep?.pointers?.right !== undefined) return 'usingPointers';
    if (algoTab === 'minmax') return 'pointing';
    if (algoTab === 'runningSum') return 'walking';
    return 'teaching';
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Workspace Breadcrumb & Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE4DA] pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#647084] mb-1">
            <span>Day 3</span>
            <span>/</span>
            <span>Arrays</span>
            <span>/</span>
            <span className="text-[#25282B] font-semibold">
              {algoTab === 'reverse'
                ? 'Two-Pointer Reversal'
                : algoTab === 'minmax'
                ? 'Minimum & Maximum'
                : 'Running Sum'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#25282B] tracking-tight">
            Algorithm Laboratory
          </h1>
          <p className="text-sm font-editorial text-[#647084]">
            Watch the algorithm unfold step by step. Hand-drawn pointers physically demonstrate index manipulation.
          </p>
        </div>

        {/* Algorithm Tabs in Reference Style */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-full border border-[#DFE4DA] text-xs font-mono shadow-2xs">
          <button
            onClick={() => {
              setAlgoTab('reverse');
              handlePreset([10, 20, 30, 40, 50]);
            }}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              algoTab === 'reverse'
                ? 'bg-[#F26B5B] text-white font-bold shadow-xs'
                : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            Two Pointers (Reverse)
          </button>
          <button
            onClick={() => {
              setAlgoTab('minmax');
              handlePreset([12, 5, 27, 3, 18]);
            }}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              algoTab === 'minmax'
                ? 'bg-[#0799BD] text-white font-bold shadow-xs'
                : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            Min &amp; Max
          </button>
          <button
            onClick={() => {
              setAlgoTab('runningSum');
              handlePreset([2, 4, 1, 5]);
            }}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              algoTab === 'runningSum'
                ? 'bg-[#495F9F] text-white font-bold shadow-xs'
                : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            Running Sum
          </button>
        </div>
      </div>

      {/* Input Configuration Strip */}
      <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[#647084] font-medium">Input Array:</span>
          <input
            type="text"
            value={inputArrayStr}
            onChange={(e) => setInputArrayStr(e.target.value)}
            className="bg-[#F6F8F3] border border-[#DFE4DA] px-3 py-1.5 rounded-lg text-[#25282B] w-48 sm:w-60 focus:border-[#25282B] outline-none"
            placeholder="e.g. 10, 20, 30, 40, 50"
          />
          <button
            onClick={handleApplyInput}
            className="px-3 py-1.5 rounded-lg bg-[#25282B] text-white font-semibold hover:bg-[#3f4347] transition cursor-pointer"
          >
            Apply
          </button>
          <button
            onClick={handleRandomize}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#DFE4DA] text-[#647084] hover:text-[#25282B] hover:border-[#CBD2C4] transition cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Random</span>
          </button>
        </div>

        {/* Prediction Mode Toggle */}
        {algoTab === 'reverse' && (
          <div className="flex items-center gap-2">
            <span className="text-[#647084]">Predict Next Step:</span>
            <button
              onClick={() => setPredictionMode(!predictionMode)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                predictionMode
                  ? 'bg-[#FCEBE8] text-[#F26B5B] border-[#F26B5B]/30'
                  : 'bg-white text-[#647084] border-[#DFE4DA]'
              }`}
            >
              {predictionMode ? 'Active (Predict Mode)' : 'Direct Play'}
            </button>
          </div>
        )}
      </div>

      {/* Main Algorithm Stage Card */}
      <div className="card-surface p-6 sm:p-8 space-y-8">
        {/* Step Playback Controls */}
        <div className="bg-[#F6F8F3] border border-[#DFE4DA] rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setCurrentStepIdx(0);
                setIsPlaying(false);
              }}
              className="p-1.5 rounded hover:bg-white text-[#647084] hover:text-[#25282B] transition"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentStepIdx(p => Math.max(0, p - 1))}
              disabled={currentStepIdx <= 0}
              className="px-2.5 py-1 rounded border border-[#DFE4DA] bg-white disabled:opacity-40 text-[#25282B] hover:border-[#CBD2C4] transition cursor-pointer"
            >
              Previous
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-1.5 rounded-lg font-bold bg-[#25282B] hover:bg-[#3f4347] text-white transition cursor-pointer"
            >
              {isPlaying ? 'PAUSE' : 'PLAY'}
            </button>
            <button
              onClick={() => setCurrentStepIdx(p => Math.min(steps.length - 1, p + 1))}
              disabled={currentStepIdx >= steps.length - 1}
              className="px-2.5 py-1 rounded border border-[#DFE4DA] bg-white disabled:opacity-40 text-[#25282B] hover:border-[#CBD2C4] transition cursor-pointer"
            >
              Next Step
            </button>
          </div>

          <div className="flex items-center gap-2 flex-1 max-w-xs">
            <input
              type="range"
              min={0}
              max={Math.max(0, steps.length - 1)}
              value={currentStepIdx}
              onChange={(e) => setCurrentStepIdx(Number(e.target.value))}
              className="w-full accent-[#25282B] cursor-pointer"
            />
            <span className="text-[#647084] text-[11px] whitespace-nowrap">
              {currentStepIdx + 1} / {steps.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[#647084] text-[10px]">SPEED:</span>
            {[0.5, 1, 2].map((s) => (
              <button
                key={s}
                onClick={() => setPlaybackSpeed(s)}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition cursor-pointer ${
                  playbackSpeed === s
                    ? 'bg-[#25282B] text-white font-bold'
                    : 'text-[#647084] hover:text-[#25282B]'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Visual Stage: Stickman + Array Cells */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 py-6">
          {/* Active Teaching Stickman */}
          <div className="flex flex-col items-center">
            <Stickman
              pose={getStickmanPose()}
              accentColor={algoTab === 'reverse' ? '#F26B5B' : algoTab === 'minmax' ? '#0799BD' : '#495F9F'}
              width={100}
              height={120}
            />
            <span className="text-[11px] font-mono text-[#647084] mt-1">
              {currentStep?.swappedIndices ? 'Swapping!' : isPlaying ? 'Walking...' : 'Observing'}
            </span>
          </div>

          {/* Array Cells Row */}
          <div className="overflow-x-auto pb-4">
            <div className="flex items-center justify-center gap-3 min-w-max px-2">
              {currentStep?.arrayState?.map((val, idx) => {
                const isLeftPtr = currentStep.pointers?.left === idx;
                const isRightPtr = currentStep.pointers?.right === idx;
                const isLoopPtr = currentStep.pointers?.i === idx;
                const isSwapped = currentStep.swappedIndices?.includes(idx);
                const isComparing = currentStep.comparedIndices?.includes(idx);

                return (
                  <div key={idx} className="flex flex-col items-center">
                    {/* Top Pointer Indicator */}
                    <div className="h-7 flex items-center justify-center mb-1 font-mono text-xs">
                      {isLeftPtr && isRightPtr ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#25282B] text-white">
                          L &amp; R
                        </span>
                      ) : isLeftPtr ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E4F3F7] text-[#0799BD] border border-[#0799BD]/30">
                          left (0)
                        </span>
                      ) : isRightPtr ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FCEBE8] text-[#F26B5B] border border-[#F26B5B]/30">
                          right ({idx})
                        </span>
                      ) : isLoopPtr ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E9ECF6] text-[#495F9F] border border-[#495F9F]/30">
                          i = {idx}
                        </span>
                      ) : null}
                    </div>

                    {/* Array Cell */}
                    <div
                      className={`w-16 h-20 rounded-2xl border-2 flex flex-col items-center justify-between p-2 select-none transition-all duration-300 ${
                        isSwapped
                          ? 'bg-[#FCEBE8] border-[#F26B5B] scale-105 shadow-sm'
                          : isComparing
                          ? 'bg-[#E4F3F7] border-[#0799BD] scale-105 shadow-sm'
                          : isLeftPtr || isRightPtr
                          ? 'bg-white border-[#25282B] shadow-2xs'
                          : 'bg-[#F6F8F3] border-[#DFE4DA]'
                      }`}
                    >
                      <span className="text-[10px] font-mono text-[#647084]">[{idx}]</span>
                      <span className="text-xl font-bold font-mono text-[#25282B]">{val}</span>
                      <span className="text-[9px] font-mono text-[#647084]">
                        {isSwapped ? 'swapped' : isComparing ? 'comparing' : 'arr[i]'}
                      </span>
                    </div>

                    {/* Bottom Index Label */}
                    <span className="mt-2 text-xs font-mono font-semibold text-[#647084]">
                      Index {idx}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* PREDICT-BEFORE-REVEAL QUESTION BANNER (When applicable) */}
        {predictionMode && algoTab === 'reverse' && !predictionAnswered && currentStepIdx < steps.length - 1 && steps[currentStepIdx + 1]?.swappedIndices && (
          <div className="bg-[#FCEBE8] border border-[#F26B5B]/30 rounded-2xl p-5 space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#F26B5B] font-bold uppercase tracking-wider text-xs">
              <HelpCircle className="w-4 h-4" />
              <span>Predict Before Reveal Challenge</span>
            </div>
            <p className="text-[#25282B] text-sm font-sans font-medium">
              Look at the current positions of the <strong>left</strong> and <strong>right</strong> pointers. Which operation will happen next?
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {getPredictionOptions().map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectPrediction(opt.isCorrect, opt.text)}
                  className="px-4 py-2 rounded-xl bg-white border border-[#DFE4DA] hover:border-[#F26B5B] text-[#25282B] font-semibold text-xs transition cursor-pointer shadow-2xs"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Prediction Feedback */}
        {predictionFeedback && (
          <div className="bg-[#E4F3F7] border border-[#0799BD]/30 rounded-2xl p-4 text-xs font-mono text-[#0799BD] flex items-center justify-between">
            <span>{predictionFeedback}</span>
            <button
              onClick={() => {
                setCurrentStepIdx(p => Math.min(steps.length - 1, p + 1));
                setPredictionAnswered(false);
                setPredictionFeedback(null);
              }}
              className="px-3 py-1 rounded-lg bg-[#0799BD] text-white font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span>See Action</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Plain English Explanation & Trace Variables */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
          {/* Operation Description */}
          <div className="md:col-span-2 bg-[#F6F8F3] border border-[#DFE4DA] rounded-2xl p-5 space-y-2">
            <span className="text-[#647084] font-semibold uppercase tracking-wider block text-[10px]">
              Step {currentStepIdx + 1} Operation Detail
            </span>
            <p className="text-[#25282B] text-sm leading-relaxed font-sans font-medium">
              {currentStep?.description}
            </p>
            {currentStep?.log && (
              <div className="text-[11px] text-[#647084] pt-1">
                Log: <strong className="text-[#25282B]">{currentStep.log}</strong>
              </div>
            )}
          </div>

          {/* Active Variable Watcher */}
          <div className="bg-[#F6F8F3] border border-[#DFE4DA] rounded-2xl p-5 space-y-3">
            <span className="text-[#647084] font-semibold uppercase tracking-wider block text-[10px]">
              Variables in Scope
            </span>

            {algoTab === 'reverse' && (
              <div className="space-y-2 text-xs">
                <div className="flex justify-between border-b border-[#DFE4DA] pb-1">
                  <span className="text-[#647084]">left pointer:</span>
                  <span className="text-[#0799BD] font-bold">
                    {String(currentStep?.pointers?.left ?? 'complete')}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#DFE4DA] pb-1">
                  <span className="text-[#647084]">right pointer:</span>
                  <span className="text-[#F26B5B] font-bold">
                    {String(currentStep?.pointers?.right ?? 'complete')}
                  </span>
                </div>
                <div className="text-[10px] text-[#647084]">
                  Space: <strong>O(1) auxiliary</strong> (in-place)
                </div>
              </div>
            )}

            {algoTab === 'minmax' && (
              <div className="space-y-2 text-xs">
                <div className="flex justify-between border-b border-[#DFE4DA] pb-1">
                  <span className="text-[#647084]">Current min:</span>
                  <span className="text-[#0799BD] font-bold">{currentStep?.minVal ?? 'null'}</span>
                </div>
                <div className="flex justify-between border-b border-[#DFE4DA] pb-1">
                  <span className="text-[#647084]">Current max:</span>
                  <span className="text-[#F26B5B] font-bold">{currentStep?.maxVal ?? 'null'}</span>
                </div>
                <div className="text-[10px] text-[#647084]">
                  Initialized with arr[0], never 0!
                </div>
              </div>
            )}

            {algoTab === 'runningSum' && (
              <div className="space-y-2 text-xs">
                <div className="flex justify-between border-b border-[#DFE4DA] pb-1">
                  <span className="text-[#647084]">Accumulated Total:</span>
                  <span className="text-[#495F9F] font-bold text-sm">
                    {currentStep?.accumulatedValue ?? 0}
                  </span>
                </div>
                <div className="text-[10px] text-[#647084]">
                  runningSum[i] = runningSum[i-1] + arr[i]
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Java Algorithm Code Snippet */}
        <div className="bg-[#F6F8F3] border border-[#DFE4DA] rounded-2xl p-5 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between text-[#647084] pb-2 border-b border-[#DFE4DA]">
            <span className="flex items-center gap-1.5 font-bold text-[#25282B]">
              <Code2 className="w-4 h-4 text-[#0799BD]" />
              Java Implementation
            </span>
            <span>Time: O(n) | Auxiliary Space: O(1)</span>
          </div>

          <pre className="text-[#25282B] leading-relaxed overflow-x-auto py-1">
{algoTab === 'reverse' && (
`int left = 0;
int right = arr.length - 1;

while (left < right) {
    int temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    left++;
    right--;
}`
)}
{algoTab === 'minmax' && (
`if (arr == null || arr.length == 0) return;

int min = arr[0];
int max = arr[0];

for (int i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
    if (arr[i] > max) max = arr[i];
}`
)}
{algoTab === 'runningSum' && (
`int[] runningSum = new int[arr.length];
runningSum[0] = arr[0];

for (int i = 1; i < arr.length; i++) {
    runningSum[i] = runningSum[i - 1] + arr[i];
}`
)}
          </pre>
        </div>
      </div>
    </div>
  );
};
