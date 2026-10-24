'use client';

import React, { useState, useEffect } from 'react';
import { generatePrefixSumBuildSteps, computeRangeSum, RangeQueryExplanation } from '@/lib/algorithms/prefixSum';
import { StepController } from '@/components/visualizer/StepController';
import { Stickman } from '@/components/stickman/Stickman';
import { VisualizerStep } from '@/types';
import {
  Layers,
  ArrowRight,
  Calculator,
  Shuffle,
  Code2,
  Clock,
  Sparkles,
  HelpCircle
} from 'lucide-react';

export const PrefixSumLab: React.FC = () => {
  const [arrayStr, setArrayStr] = useState<string>('2, 4, 1, 5, 3');
  const [arr, setArr] = useState<number[]>([2, 4, 1, 5, 3]);

  // Preprocessing Build Visualizer
  const [buildSteps, setBuildSteps] = useState<VisualizerStep[]>([]);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);

  // Range Query Interactive State
  const [L, setL] = useState<number>(1);
  const [R, setR] = useState<number>(3);
  const [queryResult, setQueryResult] = useState<RangeQueryExplanation | null>(null);

  const prefixArray: number[] = [];
  if (arr.length > 0) {
    prefixArray[0] = arr[0];
    for (let i = 1; i < arr.length; i++) {
      prefixArray[i] = prefixArray[i - 1] + arr[i];
    }
  }

  useEffect(() => {
    const steps = generatePrefixSumBuildSteps(arr);
    setBuildSteps(steps);
    setStepIdx(0);
    setIsPlaying(false);
  }, [arr]);

  useEffect(() => {
    if (arr.length > 0) {
      const safeL = Math.max(0, Math.min(L, arr.length - 1));
      const safeR = Math.max(safeL, Math.min(R, arr.length - 1));
      setQueryResult(computeRangeSum(arr, prefixArray, safeL, safeR));
    }
  }, [L, R, arr]);

  const handleApplyInput = () => {
    const nums = arrayStr
      .split(/[, \t]+/)
      .map(s => parseInt(s.trim(), 10))
      .filter(n => !isNaN(n));
    if (nums.length === 0) return;
    setArr(nums);
    setL(0);
    setR(Math.min(2, nums.length - 1));
  };

  const handleRandomize = () => {
    const r = Array.from({ length: 5 }, () => Math.floor(Math.random() * 9) + 1);
    setArr(r);
    setArrayStr(r.join(', '));
    setL(1);
    setR(3);
  };

  const currentStep = buildSteps[stepIdx] || null;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE4DA] pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#647084] mb-1">
            <span>Day 3</span>
            <span>/</span>
            <span>Arrays</span>
            <span>/</span>
            <span className="text-[#25282B] font-semibold">Prefix Sum &amp; Range Queries</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#25282B] tracking-tight">
            Prefix Sum Laboratory
          </h1>
          <p className="text-sm font-editorial text-[#647084]">
            Precomputing an O(n) table turns repeated range-sum queries from slow O(q × n) into instantaneous O(q) constant time.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-[#647084]">Input Array:</span>
          <input
            type="text"
            value={arrayStr}
            onChange={(e) => setArrayStr(e.target.value)}
            className="bg-[#F6F8F3] border border-[#DFE4DA] px-3 py-1.5 rounded-lg text-[#25282B] w-40 focus:border-[#25282B] outline-none"
          />
          <button
            onClick={handleApplyInput}
            className="px-3 py-1.5 rounded-lg bg-[#25282B] text-white font-semibold hover:bg-[#3f4347] transition cursor-pointer"
          >
            Apply
          </button>
          <button
            onClick={handleRandomize}
            className="p-1.5 rounded-lg bg-white border border-[#DFE4DA] text-[#647084] hover:text-[#25282B] hover:border-[#CBD2C4] transition cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Part 1: Preprocessing Build Table */}
      <div className="card-surface p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#E4F3F7] text-[#0799BD]">
              PHASE 1
            </span>
            <h3 className="font-bold text-[#25282B] text-base">
              Precomputing Table Construction (O(n) Time, O(n) Space)
            </h3>
          </div>
          <span className="text-xs font-mono text-[#647084]">
            prefix[i] = prefix[i-1] + arr[i]
          </span>
        </div>

        {/* Arrays Comparison with Stickman */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-3 flex flex-col items-center justify-center p-4 bg-[#F6F8F3] rounded-2xl border border-[#DFE4DA]">
            <Stickman pose="walking" accentColor="#0799BD" width={90} height={110} />
            <span className="text-[11px] font-mono text-[#647084] mt-2 text-center">
              Accumulating running totals
            </span>
          </div>

          <div className="lg:col-span-9 space-y-4">
            {/* Original Array */}
            <div className="bg-[#F6F8F3] p-4 rounded-xl border border-[#DFE4DA]">
              <span className="text-xs font-mono text-[#647084] block mb-2 font-semibold">
                Original Array (arr):
              </span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {arr.map((val, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="w-13 h-14 rounded-xl bg-white border border-[#DFE4DA] flex flex-col items-center justify-center shadow-2xs">
                      <span className="text-base font-bold font-mono text-[#25282B]">{val}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#647084] mt-1">[{idx}]</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prefix Array */}
            <div className="bg-[#E4F3F7] p-4 rounded-xl border border-[#0799BD]/30">
              <span className="text-xs font-mono text-[#0799BD] block mb-2 font-semibold">
                Prefix Sum Array (prefix):
              </span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {prefixArray.map((val, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="w-13 h-14 rounded-xl bg-white border-2 border-[#0799BD] flex flex-col items-center justify-center shadow-2xs">
                      <span className="text-base font-bold font-mono text-[#0799BD]">{val}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#647084] mt-1">[{idx}]</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Interactive Range-Sum Query Subtraction Visualizer */}
      <div className="card-surface p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#FCEBE8] text-[#F26B5B]">
              PHASE 2
            </span>
            <h3 className="text-base font-bold text-[#25282B]">
              Instant O(1) Range Query [L, R]
            </h3>
          </div>
          <span className="text-xs font-mono font-semibold text-[#F26B5B]">
            Query Time: O(1) Instantaneous
          </span>
        </div>

        {/* Sliders for L and R */}
        <div className="bg-[#F6F8F3] border border-[#DFE4DA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-6 font-mono text-xs">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <span className="text-[#647084] font-semibold">Left (L):</span>
              <input
                type="range"
                min="0"
                max={Math.max(0, arr.length - 1)}
                value={L}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setL(val);
                  if (val > R) setR(val);
                }}
                className="accent-[#0799BD] cursor-pointer"
              />
              <span className="w-6 text-center font-bold text-[#0799BD] text-sm">{L}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-[#647084] font-semibold">Right (R):</span>
              <input
                type="range"
                min={L}
                max={Math.max(0, arr.length - 1)}
                value={R}
                onChange={(e) => setR(Number(e.target.value))}
                className="accent-[#F26B5B] cursor-pointer"
              />
              <span className="w-6 text-center font-bold text-[#F26B5B] text-sm">{R}</span>
            </div>
          </div>

          <div className="text-xs text-[#25282B]">
            Target Window: <strong>arr[{L}...{R}]</strong> ({R - L + 1} elements)
          </div>
        </div>

        {/* Visual Subtraction Bar Diagram */}
        <div className="bg-[#F6F8F3] border border-[#DFE4DA] rounded-2xl p-6 space-y-4">
          <span className="text-xs font-mono text-[#647084] font-semibold uppercase block">
            Visual Subtraction Breakdown:
          </span>

          <div className="flex items-center gap-2 overflow-x-auto py-2">
            {arr.map((val, idx) => {
              const inRange = idx >= L && idx <= R;
              const isExcludedBeforeL = idx < L;

              return (
                <div key={idx} className="flex flex-col items-center">
                  <div
                    className={`w-14 h-16 rounded-xl border-2 flex flex-col items-center justify-between p-1.5 transition select-none ${
                      inRange
                        ? 'bg-[#E4F3F7] border-[#0799BD] scale-105 shadow-2xs'
                        : isExcludedBeforeL
                        ? 'bg-[#FCEBE8] border-[#F26B5B]/50 opacity-70'
                        : 'bg-white border-[#DFE4DA] opacity-40'
                    }`}
                  >
                    <span className="text-[9px] font-mono text-[#647084]">arr[{idx}]</span>
                    <span className="text-lg font-bold font-mono text-[#25282B]">{val}</span>
                    <span className="text-[8px] font-mono text-[#647084]">
                      {inRange ? 'INCLUDED' : isExcludedBeforeL ? 'SUBTRACT' : 'OUT'}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#647084] mt-1">{idx}</span>
                </div>
              );
            })}
          </div>

          {/* Subtraction Formula Box */}
          {queryResult && (
            <div className="p-4 rounded-xl bg-white border border-[#DFE4DA] space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#25282B] font-bold text-sm">{queryResult.formula}</span>
                <span className="text-[#0799BD] font-bold text-base bg-[#E4F3F7] px-3 py-1 rounded-full">
                  Result = {queryResult.result}
                </span>
              </div>

              <div className="space-y-1 text-[#647084] text-[11px] pt-1">
                {queryResult.calcSteps.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="text-[#0799BD]">→</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
