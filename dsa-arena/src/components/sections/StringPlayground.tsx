'use client';

import React, { useState, useEffect } from 'react';
import { evaluateStringOperation, StringMethodResult } from '@/lib/algorithms/stringMethods';
import { generatePalindromeSteps } from '@/lib/algorithms/palindrome';
import { generateVowelCountSteps } from '@/lib/algorithms/vowelCount';
import { generateWordCountSteps, WordCountComparison } from '@/lib/algorithms/wordCount';
import { StepController } from '@/components/visualizer/StepController';
import { Stickman } from '@/components/stickman/Stickman';
import { VisualizerStep } from '@/types';
import {
  Type,
  Code2,
  Copy,
  Layers,
  ArrowRightLeft,
  Sparkles,
  Info,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

export const StringPlayground: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'methods' | 'palindrome' | 'vowels' | 'words'>('methods');

  // String Methods State
  const [sourceString, setSourceString] = useState<string>('HELLO');
  const [selectedOperation, setSelectedOperation] = useState<string>('substring2');
  const [paramIndex, setParamIndex] = useState<number>(1);
  const [paramStart, setParamStart] = useState<number>(1);
  const [paramEnd, setParamEnd] = useState<number>(4);
  const [paramOther, setParamOther] = useState<string>('HELLO');
  const [paramAppend, setParamAppend] = useState<string>(' WORLD');
  const [evalResult, setEvalResult] = useState<StringMethodResult | null>(null);

  // Palindrome State
  const [palInput, setPalInput] = useState<string>('madam');
  const [palSteps, setPalSteps] = useState<VisualizerStep[]>([]);
  const [palStepIdx, setPalStepIdx] = useState<number>(0);
  const [palPlaying, setPalPlaying] = useState<boolean>(false);

  // Vowel Count State
  const [vowelInput, setVowelInput] = useState<string>('Hello World');
  const [vowelSteps, setVowelSteps] = useState<VisualizerStep[]>([]);
  const [vowelStepIdx, setVowelStepIdx] = useState<number>(0);
  const [vowelPlaying, setVowelPlaying] = useState<boolean>(false);

  // Word Count State
  const [wordInput, setWordInput] = useState<string>('Java is fun to learn');
  const [wordSteps, setWordSteps] = useState<VisualizerStep[]>([]);
  const [wordStepIdx, setWordStepIdx] = useState<number>(0);
  const [wordPlaying, setWordPlaying] = useState<boolean>(false);
  const [wordComparison, setWordComparison] = useState<WordCountComparison | null>(null);

  useEffect(() => {
    const res = evaluateStringOperation(sourceString, selectedOperation, {
      index: paramIndex,
      start: paramStart,
      end: paramEnd,
      other: paramOther,
      appendText: paramAppend
    });
    setEvalResult(res);
  }, [sourceString, selectedOperation, paramIndex, paramStart, paramEnd, paramOther, paramAppend]);

  useEffect(() => {
    const s = generatePalindromeSteps(palInput);
    setPalSteps(s);
    setPalStepIdx(0);
    setPalPlaying(false);
  }, [palInput]);

  useEffect(() => {
    const s = generateVowelCountSteps(vowelInput);
    setVowelSteps(s);
    setVowelStepIdx(0);
    setVowelPlaying(false);
  }, [vowelInput]);

  useEffect(() => {
    const { steps, comparison } = generateWordCountSteps(wordInput);
    setWordSteps(steps);
    setWordComparison(comparison);
    setWordStepIdx(0);
    setWordPlaying(false);
  }, [wordInput]);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (palPlaying && palStepIdx < palSteps.length - 1) {
      timer = setTimeout(() => setPalStepIdx(p => p + 1), 900);
    } else if (palStepIdx >= palSteps.length - 1) {
      setPalPlaying(false);
    }
    return () => { if (timer) clearTimeout(timer); };
  }, [palPlaying, palStepIdx, palSteps.length]);

  const currentPalStep = palSteps[palStepIdx] || null;
  const currentVowelStep = vowelSteps[vowelStepIdx] || null;
  const currentWordStep = wordSteps[wordStepIdx] || null;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE4DA] pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#647084] mb-1">
            <span>Day 3</span>
            <span>/</span>
            <span>Strings</span>
            <span>/</span>
            <span className="text-[#25282B] font-semibold">Character Inspector &amp; Methods</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#25282B] tracking-tight">
            String Playground &amp; Algorithms
          </h1>
          <p className="text-sm font-editorial text-[#647084]">
            Character inspection, substring inclusive/exclusive boundary rules, immutability, and StringBuilder.
          </p>
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-full border border-[#DFE4DA] text-xs font-mono shadow-2xs">
          <button
            onClick={() => setActiveSubTab('methods')}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              activeSubTab === 'methods' ? 'bg-[#495F9F] text-white font-bold' : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            Methods &amp; Immutability
          </button>
          <button
            onClick={() => setActiveSubTab('palindrome')}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              activeSubTab === 'palindrome' ? 'bg-[#495F9F] text-white font-bold' : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            Palindrome
          </button>
          <button
            onClick={() => setActiveSubTab('vowels')}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              activeSubTab === 'vowels' ? 'bg-[#495F9F] text-white font-bold' : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            Count Vowels
          </button>
          <button
            onClick={() => setActiveSubTab('words')}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              activeSubTab === 'words' ? 'bg-[#495F9F] text-white font-bold' : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            Count Words
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: METHODS & IMMUTABILITY */}
      {activeSubTab === 'methods' && (
        <div className="space-y-6">
          <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-2.5">
              <span className="text-[#647084] font-medium">Source String s:</span>
              <input
                type="text"
                value={sourceString}
                onChange={(e) => setSourceString(e.target.value)}
                className="bg-[#F6F8F3] border border-[#DFE4DA] px-3 py-1.5 rounded-lg text-[#25282B] w-48 focus:border-[#25282B] outline-none"
              />
              <span className="text-[#647084] text-[11px]">
                (s.length() = {sourceString.length})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#647084]">Presets:</span>
              {['HELLO', 'Java', 'DataStructures'].map(p => (
                <button
                  key={p}
                  onClick={() => setSourceString(p)}
                  className="px-2.5 py-1 rounded-full bg-white border border-[#DFE4DA] hover:border-[#CBD2C4] text-[#25282B]"
                >
                  "{p}"
                </button>
              ))}
            </div>
          </div>

          {/* Character Cells with Magnifying Stickman */}
          <div className="card-surface p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 py-4">
              <div className="flex flex-col items-center">
                <Stickman pose="readingString" accentColor="#495F9F" width={90} height={110} />
                <span className="text-[11px] font-mono text-[#647084] mt-1">
                  Inspecting characters
                </span>
              </div>

              {/* Characters Row */}
              <div className="overflow-x-auto pb-4">
                <div className="flex items-center justify-center gap-2.5 min-w-max px-2">
                  {sourceString.split('').map((char, idx) => {
                    const isInSubRange =
                      evalResult?.visualSubstringRange &&
                      idx >= evalResult.visualSubstringRange[0] &&
                      idx < evalResult.visualSubstringRange[1];
                    const isTarget = evalResult?.visualIndices?.includes(idx);

                    return (
                      <div key={idx} className="flex flex-col items-center">
                        <div
                          onClick={() => {
                            setSelectedOperation('charAt');
                            setParamIndex(idx);
                          }}
                          className={`w-14 h-18 rounded-2xl border-2 flex flex-col items-center justify-between p-2 cursor-pointer transition select-none ${
                            isInSubRange
                              ? 'bg-[#E9ECF6] border-[#495F9F] scale-105 shadow-sm'
                              : isTarget
                              ? 'bg-[#E4F3F7] border-[#0799BD] scale-105 shadow-sm'
                              : 'bg-[#F6F8F3] border-[#DFE4DA] hover:border-[#CBD2C4]'
                          }`}
                        >
                          <span className="text-[9px] font-mono text-[#647084]">'{char}'</span>
                          <span className="text-2xl font-bold font-mono text-[#25282B]">{char}</span>
                          <span className="text-[8px] font-mono text-[#647084]">char</span>
                        </div>
                        <span className="mt-1.5 text-xs font-mono font-semibold text-[#647084]">
                          {idx}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Operations Selector Buttons */}
            <div className="space-y-4 pt-4 border-t border-[#DFE4DA] font-mono text-xs">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'length', label: 's.length()' },
                  { id: 'charAt', label: 's.charAt(i)' },
                  { id: 'substring1', label: 's.substring(start)' },
                  { id: 'substring2', label: 's.substring(start, end)' },
                  { id: 'equals', label: 's.equals(other)' },
                  { id: 'referenceVsContent', label: '== vs .equals()' },
                  { id: 'immutability', label: 'String Immutability' },
                  { id: 'stringBuilder', label: 'StringBuilder Demo' }
                ].map(op => (
                  <button
                    key={op.id}
                    onClick={() => setSelectedOperation(op.id)}
                    className={`px-3 py-1.5 rounded-full font-semibold border transition cursor-pointer ${
                      selectedOperation === op.id
                        ? 'bg-[#25282B] text-white border-[#25282B]'
                        : 'bg-white text-[#647084] border-[#DFE4DA] hover:border-[#CBD2C4] hover:text-[#25282B]'
                    }`}
                  >
                    {op.label}
                  </button>
                ))}
              </div>

              {/* Dynamic Param Inputs */}
              <div className="p-4 rounded-xl bg-[#F6F8F3] border border-[#DFE4DA] flex flex-wrap items-center gap-4">
                {selectedOperation === 'charAt' && (
                  <div className="flex items-center gap-2">
                    <span className="text-[#647084]">Index:</span>
                    <input
                      type="number"
                      value={paramIndex}
                      onChange={(e) => setParamIndex(Number(e.target.value))}
                      className="w-16 bg-white border border-[#DFE4DA] px-2 py-1 rounded-lg text-[#25282B]"
                    />
                  </div>
                )}
                {selectedOperation === 'substring2' && (
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[#647084]">Start (incl):</span>
                      <input
                        type="number"
                        value={paramStart}
                        onChange={(e) => setParamStart(Number(e.target.value))}
                        className="w-16 bg-white border border-[#DFE4DA] px-2 py-1 rounded-lg text-[#25282B]"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#647084]">End (excl):</span>
                      <input
                        type="number"
                        value={paramEnd}
                        onChange={(e) => setParamEnd(Number(e.target.value))}
                        className="w-16 bg-white border border-[#DFE4DA] px-2 py-1 rounded-lg text-[#25282B]"
                      />
                    </div>
                  </div>
                )}
                {selectedOperation === 'equals' && (
                  <div className="flex items-center gap-2">
                    <span className="text-[#647084]">Other String:</span>
                    <input
                      type="text"
                      value={paramOther}
                      onChange={(e) => setParamOther(e.target.value)}
                      className="bg-white border border-[#DFE4DA] px-3 py-1 rounded-lg text-[#25282B]"
                    />
                  </div>
                )}
                {(selectedOperation === 'immutability' || selectedOperation === 'stringBuilder') && (
                  <div className="flex items-center gap-2">
                    <span className="text-[#647084]">Append Text:</span>
                    <input
                      type="text"
                      value={paramAppend}
                      onChange={(e) => setParamAppend(e.target.value)}
                      className="bg-white border border-[#DFE4DA] px-3 py-1 rounded-lg text-[#25282B]"
                    />
                  </div>
                )}
              </div>

              {/* Result Card */}
              {evalResult && (
                <div className="p-5 rounded-2xl bg-[#F6F8F3] border border-[#DFE4DA] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFE4DA] pb-2">
                    <span className="text-[#25282B] font-bold text-sm">
                      {evalResult.expression}
                    </span>
                    <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-white border border-[#DFE4DA] text-[#495F9F]">
                      {evalResult.returnedValue}
                    </span>
                  </div>

                  <p className="text-[#647084] font-sans text-xs leading-relaxed">
                    {evalResult.explanation}
                  </p>

                  {evalResult.error && (
                    <div className="p-3 rounded-xl bg-[#FCEBE8] border border-[#F26B5B]/30 text-[#F26B5B] text-xs">
                      {evalResult.error}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: PALINDROME */}
      {activeSubTab === 'palindrome' && (
        <div className="space-y-6">
          <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-2.5">
              <span className="text-[#647084]">Palindrome Test String:</span>
              <input
                type="text"
                value={palInput}
                onChange={(e) => setPalInput(e.target.value)}
                className="bg-[#F6F8F3] border border-[#DFE4DA] px-3 py-1.5 rounded-lg text-[#25282B] w-48 focus:border-[#25282B] outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#647084]">Presets:</span>
              {['madam', 'level', 'hello', 'a'].map(w => (
                <button
                  key={w}
                  onClick={() => setPalInput(w)}
                  className="px-2.5 py-1 rounded-full bg-white border border-[#DFE4DA] text-[#25282B]"
                >
                  "{w}"
                </button>
              ))}
            </div>
          </div>

          <div className="card-surface p-6 sm:p-8 space-y-6">
            {/* Playback Controls */}
            <div className="bg-[#F6F8F3] border border-[#DFE4DA] rounded-xl p-3 flex items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <button onClick={() => setPalStepIdx(0)} className="p-1 rounded text-[#647084] hover:text-[#25282B]">
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button onClick={() => setPalStepIdx(p => Math.max(0, p - 1))} disabled={palStepIdx <= 0} className="px-2.5 py-1 rounded bg-white border border-[#DFE4DA] disabled:opacity-40">
                  Prev
                </button>
                <button onClick={() => setPalPlaying(!palPlaying)} className="px-4 py-1.5 rounded-lg bg-[#25282B] text-white font-bold cursor-pointer">
                  {palPlaying ? 'Pause' : 'Play'}
                </button>
                <button onClick={() => setPalStepIdx(p => Math.min(palSteps.length - 1, p + 1))} disabled={palStepIdx >= palSteps.length - 1} className="px-2.5 py-1 rounded bg-white border border-[#DFE4DA] disabled:opacity-40">
                  Next
                </button>
              </div>
              <span className="text-[#647084]">{palStepIdx + 1} / {palSteps.length}</span>
            </div>

            {/* Characters with Two Pointers */}
            <div className="flex items-center justify-center gap-3 py-6 overflow-x-auto">
              {palInput.split('').map((char, idx) => {
                const isLeft = currentPalStep?.pointers?.left === idx;
                const isRight = currentPalStep?.pointers?.right === idx;
                const isComparing = currentPalStep?.comparedIndices?.includes(idx);
                const isMatch = currentPalStep?.isMatch;

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-6 flex items-center justify-center mb-1 font-mono text-xs">
                      {isLeft && isRight ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#25282B] text-white">L &amp; R</span>
                      ) : isLeft ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E4F3F7] text-[#0799BD]">left</span>
                      ) : isRight ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FCEBE8] text-[#F26B5B]">right</span>
                      ) : null}
                    </div>

                    <div
                      className={`w-14 h-18 rounded-2xl border-2 flex flex-col items-center justify-center p-2 select-none transition ${
                        isComparing
                          ? isMatch
                            ? 'bg-[#E4F3F7] border-[#0799BD] scale-105'
                            : 'bg-[#FCEBE8] border-[#F26B5B] scale-105'
                          : 'bg-[#F6F8F3] border-[#DFE4DA]'
                      }`}
                    >
                      <span className="text-xl font-bold font-mono text-[#25282B]">{char}</span>
                      <span className="text-[9px] font-mono text-[#647084]">[{idx}]</span>
                    </div>

                    <span className="mt-1 text-xs font-mono font-semibold text-[#647084]">{idx}</span>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-[#F6F8F3] border border-[#DFE4DA] text-xs font-mono">
              <span className="text-[#647084] block mb-1">Step Detail:</span>
              <p className="text-[#25282B] font-sans font-medium text-xs">{currentPalStep?.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3 & 4: VOWELS & WORDS */}
      {(activeSubTab === 'vowels' || activeSubTab === 'words') && (
        <div className="card-surface p-6 sm:p-8 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-[#DFE4DA] pb-3">
            <span className="font-bold text-[#25282B]">
              {activeSubTab === 'vowels' ? 'Case-Insensitive Vowel Counter' : 'Robust Word Tokenizer'}
            </span>
            <span className="text-[#647084]">O(n) Linear Scan</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[#647084]">Input:</span>
            <input
              type="text"
              value={activeSubTab === 'vowels' ? vowelInput : wordInput}
              onChange={(e) => {
                if (activeSubTab === 'vowels') setVowelInput(e.target.value);
                else setWordInput(e.target.value);
              }}
              className="bg-[#F6F8F3] border border-[#DFE4DA] px-3 py-1.5 rounded-lg text-[#25282B] w-72 focus:border-[#25282B] outline-none"
            />
          </div>

          {activeSubTab === 'vowels' && (
            <div className="p-4 rounded-xl bg-[#F6F8F3] border border-[#DFE4DA] flex items-center justify-between">
              <div>
                <span className="text-[#647084] block">Total Vowels Found (a, e, i, o, u):</span>
                <span className="text-2xl font-bold text-[#495F9F]">{currentVowelStep?.vowelCount ?? 0}</span>
              </div>
              <Stickman pose="pointing" accentColor="#495F9F" width={70} height={90} />
            </div>
          )}

          {activeSubTab === 'words' && wordComparison && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#FCEBE8] border border-[#F26B5B]/30 space-y-1">
                <span className="text-[#F26B5B] font-bold block uppercase text-[10px]">Naive Space Counting</span>
                <div className="text-xl font-bold text-[#25282B]">{wordComparison.naiveCount} words</div>
                <p className="text-[11px] text-[#647084]">Fails on multiple spaces and empty strings.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#E4F3F7] border border-[#0799BD]/30 space-y-1">
                <span className="text-[#0799BD] font-bold block uppercase text-[10px]">Robust Regex (trim + \s+)</span>
                <div className="text-xl font-bold text-[#25282B]">{wordComparison.robustTrimSplitCount} words</div>
                <p className="text-[11px] text-[#647084]">Tokens: [{wordComparison.tokenList.map(t => `"${t}"`).join(', ')}]</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
