'use client';

import React, { useState, useEffect } from 'react';
import { generateScannerSteps, ScannerStep } from '@/lib/algorithms/scannerSim';
import { Stickman } from '@/components/stickman/Stickman';
import {
  Layers,
  Cpu,
  RefreshCw,
  Shuffle,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  RotateCcw,
  AlertCircle,
  HelpCircle,
  Code2,
  Terminal,
  ArrowRight
} from 'lucide-react';

export const ArrayMemoryLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'1d' | '2d' | 'scanner'>('1d');

  // 1D Array State
  const [array1D, setArray1D] = useState<number[]>([12, 7, 25, 4, 18]);
  const [selectedIndex1D, setSelectedIndex1D] = useState<number | null>(0);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState<string>('');
  const [newSizeInput, setNewSizeInput] = useState<string>('5');
  const [invalidIndexQuery, setInvalidIndexQuery] = useState<string>('5');
  const [invalidIndexError, setInvalidIndexError] = useState<string | null>(null);
  const [traversalIndex, setTraversalIndex] = useState<number | null>(null);
  const [isTraversing, setIsTraversing] = useState<boolean>(false);

  // 2D Matrix State
  const [matrix, setMatrix] = useState<number[][]>([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ]);
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number } | null>({ r: 1, c: 1 });
  const [isRagged, setIsRagged] = useState<boolean>(false);

  // Scanner Simulation State
  const [scannerRawInput, setScannerRawInput] = useState<string>('5\n10 20 30 40 50');
  const [scannerSteps, setScannerSteps] = useState<ScannerStep[]>([]);
  const [scannerStepIdx, setScannerStepIdx] = useState<number>(0);
  const [scannerPlaying, setScannerPlaying] = useState<boolean>(false);

  useEffect(() => {
    const res = generateScannerSteps(scannerRawInput);
    setScannerSteps(res.steps);
    setScannerStepIdx(0);
    setScannerPlaying(false);
  }, [scannerRawInput]);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (scannerPlaying && scannerStepIdx < scannerSteps.length - 1) {
      timer = setTimeout(() => {
        setScannerStepIdx(prev => prev + 1);
      }, 1200);
    } else if (scannerStepIdx >= scannerSteps.length - 1) {
      setScannerPlaying(false);
    }
    return () => { if (timer) clearTimeout(timer); };
  }, [scannerPlaying, scannerStepIdx, scannerSteps.length]);

  // 1D Traversal Step Timer
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isTraversing && traversalIndex !== null) {
      if (traversalIndex < array1D.length - 1) {
        timer = setTimeout(() => {
          setTraversalIndex(prev => (prev !== null ? prev + 1 : 0));
        }, 650);
      } else {
        setIsTraversing(false);
      }
    }
    return () => { if (timer) clearTimeout(timer); };
  }, [isTraversing, traversalIndex, array1D.length]);

  const handleCreateArray = () => {
    const sz = parseInt(newSizeInput, 10);
    if (isNaN(sz) || sz < 1 || sz > 12) {
      alert('Please enter a valid size between 1 and 12.');
      return;
    }
    setArray1D(new Array(sz).fill(0));
    setSelectedIndex1D(0);
    setInvalidIndexError(null);
  };

  const handleRandomize1D = () => {
    const randomized = array1D.map(() => Math.floor(Math.random() * 90) + 5);
    setArray1D(randomized);
    setInvalidIndexError(null);
  };

  const handleSaveEdit = (idx: number) => {
    const val = parseInt(editValue, 10);
    if (!isNaN(val)) {
      const nextArr = [...array1D];
      nextArr[idx] = val;
      setArray1D(nextArr);
    }
    setEditingIndex(null);
  };

  const testInvalidIndex = () => {
    const idx = parseInt(invalidIndexQuery, 10);
    if (isNaN(idx)) {
      setInvalidIndexError('Please enter an integer index.');
      return;
    }
    if (idx < 0) {
      setInvalidIndexError(
        `java.lang.ArrayIndexOutOfBoundsException: Index ${idx} out of bounds for length ${array1D.length}. In Java, array indices are strictly non-negative (>= 0).`
      );
    } else if (idx >= array1D.length) {
      setInvalidIndexError(
        `java.lang.ArrayIndexOutOfBoundsException: Index ${idx} out of bounds for length ${array1D.length}. Since array length is ${array1D.length}, valid indices stop at ${array1D.length - 1}.`
      );
    } else {
      setInvalidIndexError(null);
      setSelectedIndex1D(idx);
    }
  };

  const toggleRaggedMatrix = () => {
    if (!isRagged) {
      setMatrix([[1, 2], [3, 4, 5, 6], [7, 8, 9]]);
      setIsRagged(true);
      setSelectedCell({ r: 1, c: 2 });
    } else {
      setMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
      setIsRagged(false);
      setSelectedCell({ r: 1, c: 1 });
    }
  };

  const currentScannerStep = scannerSteps[scannerStepIdx] || null;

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
            <span className="text-[#25282B] font-semibold">Memory &amp; Storage Lab</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#25282B] tracking-tight">
            Array Memory Laboratory
          </h1>
          <p className="text-sm font-editorial text-[#647084]">
            Contiguous memory, zero-based indexing, reference pointers, and interactive Scanner stream I/O.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-full border border-[#DFE4DA] text-xs font-mono shadow-2xs">
          <button
            onClick={() => setActiveTab('1d')}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              activeTab === '1d' ? 'bg-[#0799BD] text-white font-bold' : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            1D Array
          </button>
          <button
            onClick={() => setActiveTab('2d')}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              activeTab === '2d' ? 'bg-[#0799BD] text-white font-bold' : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            2D Matrix
          </button>
          <button
            onClick={() => setActiveTab('scanner')}
            className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
              activeTab === 'scanner' ? 'bg-[#0799BD] text-white font-bold' : 'text-[#647084] hover:text-[#25282B]'
            }`}
          >
            Scanner Trace
          </button>
        </div>
      </div>

      {/* TAB 1: 1D ARRAY MEMORY LAB */}
      {activeTab === '1d' && (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[#647084]">Array Size n:</span>
              <input
                type="number"
                min="1"
                max="12"
                value={newSizeInput}
                onChange={(e) => setNewSizeInput(e.target.value)}
                className="w-14 bg-[#F6F8F3] border border-[#DFE4DA] px-2 py-1.5 rounded-lg text-center text-[#25282B] focus:border-[#25282B] outline-none"
              />
              <button
                onClick={handleCreateArray}
                className="px-3 py-1.5 rounded-lg bg-[#25282B] text-white font-semibold hover:bg-[#3f4347] transition cursor-pointer"
              >
                new int[n]
              </button>
              <button
                onClick={handleRandomize1D}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#DFE4DA] text-[#647084] hover:text-[#25282B] hover:border-[#CBD2C4] transition cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Randomize</span>
              </button>
              <button
                onClick={() => {
                  setTraversalIndex(0);
                  setIsTraversing(true);
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E4F3F7] text-[#0799BD] font-semibold border border-[#0799BD]/30 hover:bg-[#d6eef5] transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Traverse 0..n-1</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#647084]">Presets:</span>
              <button
                onClick={() => setArray1D([12, 7, 25, 4, 18])}
                className="px-2.5 py-1 rounded-full bg-white border border-[#DFE4DA] hover:border-[#CBD2C4] text-[#25282B]"
              >
                [12, 7, 25, 4, 18]
              </button>
              <button
                onClick={() => setArray1D([10, 20, 30, 40, 50])}
                className="px-2.5 py-1 rounded-full bg-white border border-[#DFE4DA] hover:border-[#CBD2C4] text-[#25282B]"
              >
                [10, 20, 30, 40, 50]
              </button>
            </div>
          </div>

          {/* 1D Cell Visualization Stage */}
          <div className="card-surface p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#25282B]">Contiguous Cells &amp; Index Pointer</h3>
                <p className="text-xs text-[#647084]">
                  Click any cell to inspect or edit. Observe that index starts strictly at 0.
                </p>
              </div>
              <div className="text-xs font-mono bg-[#F6F8F3] px-3 py-1.5 rounded-full border border-[#DFE4DA]">
                <span className="text-[#647084]">arr.length = </span>
                <strong className="text-[#25282B]">{array1D.length}</strong>
              </div>
            </div>

            {/* Stage with Stickman and Cells */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 py-6">
              {/* Teaching Stickman pointing or walking */}
              <div className="flex flex-col items-center">
                <Stickman
                  pose={isTraversing ? 'walking' : invalidIndexError ? 'confused' : 'pointing'}
                  accentColor="#0799BD"
                  width={90}
                  height={110}
                />
                <span className="text-[11px] font-mono text-[#647084] mt-1">
                  {isTraversing ? `Walking at index ${traversalIndex}` : invalidIndexError ? 'Out of bounds!' : 'Zero-indexed'}
                </span>
              </div>

              {/* Cells Row */}
              <div className="overflow-x-auto pb-4">
                <div className="flex items-center justify-center gap-3 min-w-max px-2">
                  {array1D.map((val, idx) => {
                    const isSelected = selectedIndex1D === idx;
                    const isTraversingNow = traversalIndex === idx;

                    return (
                      <div key={idx} className="flex flex-col items-center">
                        <div className="h-6 flex items-center justify-center mb-1">
                          {isTraversingNow ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#E4F3F7] text-[#0799BD] border border-[#0799BD]/30">
                              i = {idx}
                            </span>
                          ) : isSelected ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#25282B] text-white">
                              arr[{idx}]
                            </span>
                          ) : null}
                        </div>

                        {/* Cell Box */}
                        <div
                          onClick={() => {
                            setSelectedIndex1D(idx);
                            setEditingIndex(idx);
                            setEditValue(String(val));
                            setInvalidIndexError(null);
                          }}
                          className={`w-16 h-20 rounded-2xl border-2 flex flex-col items-center justify-between p-2 cursor-pointer transition select-none ${
                            isTraversingNow
                              ? 'bg-[#E4F3F7] border-[#0799BD] scale-105 shadow-sm'
                              : isSelected
                              ? 'bg-white border-[#25282B] shadow-sm'
                              : 'bg-[#F6F8F3] border-[#DFE4DA] hover:border-[#CBD2C4]'
                          }`}
                        >
                          <span className="text-[9px] font-mono text-[#647084]">arr[{idx}]</span>
                          {editingIndex === idx ? (
                            <input
                              type="number"
                              autoFocus
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onBlur={() => handleSaveEdit(idx)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveEdit(idx);
                                if (e.key === 'Escape') setEditingIndex(null);
                              }}
                              className="w-12 bg-white text-center font-bold text-[#25282B] rounded border border-[#0799BD] outline-none"
                            />
                          ) : (
                            <span className="text-xl font-bold font-mono text-[#25282B]">{val}</span>
                          )}
                          <span className="text-[9px] font-mono text-[#647084]">4 Bytes</span>
                        </div>

                        <span className="mt-2 text-xs font-mono font-semibold text-[#647084]">
                          Index {idx}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Selected Value Java Expression Banner */}
            {selectedIndex1D !== null && (
              <div className="bg-[#F6F8F3] border border-[#DFE4DA] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div>
                  <span className="text-[#647084]">Selected Java Expression: </span>
                  <strong className="text-[#0799BD] text-sm">arr[{selectedIndex1D}]</strong> ={' '}
                  <strong className="text-[#25282B] text-sm">{array1D[selectedIndex1D]}</strong>
                </div>
                <span className="text-[#647084] text-[11px]">
                  Offset: baseAddress + ({selectedIndex1D} × 4 bytes)
                </span>
              </div>
            )}

            {/* Test Boundary & Invalid Index Access */}
            <div className="bg-[#F6F8F3] border border-[#DFE4DA] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-[#647084]">Test Index Access: arr[</span>
                <input
                  type="number"
                  value={invalidIndexQuery}
                  onChange={(e) => setInvalidIndexQuery(e.target.value)}
                  className="w-14 bg-white border border-[#DFE4DA] px-2 py-1 rounded text-center text-[#25282B] focus:border-[#25282B] outline-none"
                />
                <span className="text-[#647084]">]</span>
                <button
                  onClick={testInvalidIndex}
                  className="px-3 py-1 rounded bg-[#25282B] text-white hover:bg-[#3f4347] font-semibold cursor-pointer"
                >
                  Query
                </button>
              </div>

              <div className="text-[#647084]">
                Valid Bounds: 0 to {array1D.length - 1}
              </div>
            </div>

            {/* Invalid Index Explanation */}
            {invalidIndexError && (
              <div className="p-4 rounded-xl bg-[#FCEBE8] border border-[#F26B5B]/40 text-xs font-mono text-[#F26B5B] space-y-1">
                <strong>Runtime Exception Handled Gracefully:</strong>
                <p className="text-[#25282B] font-sans text-xs">{invalidIndexError}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: 2D MATRIX LAB */}
      {activeTab === '2d' && (
        <div className="space-y-6">
          <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-3">
              <span className="text-[#647084]">Matrix Dimensions:</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E4F3F7] text-[#0799BD] font-semibold">
                Rows: {matrix.length}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E9ECF6] text-[#495F9F] font-semibold">
                Cols (Row 0): {matrix[0]?.length || 0}
              </span>
            </div>

            <button
              onClick={toggleRaggedMatrix}
              className={`px-3 py-1.5 rounded-full font-semibold border transition cursor-pointer ${
                isRagged
                  ? 'bg-[#FCEBE8] text-[#F26B5B] border-[#F26B5B]/30'
                  : 'bg-white text-[#647084] border-[#DFE4DA]'
              }`}
            >
              {isRagged ? 'Ragged Mode (Unequal Rows)' : 'Demonstrate Ragged Array'}
            </button>
          </div>

          <div className="card-surface p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#25282B]">2D Grid Coordinate Inspector</h3>
                <p className="text-xs text-[#647084]">
                  In Java, 2D arrays are "arrays of arrays". Click any cell to inspect matrix[row][col].
                </p>
              </div>
              {selectedCell && (
                <div className="p-2.5 rounded-xl bg-[#F6F8F3] border border-[#DFE4DA] text-xs font-mono">
                  matrix[{selectedCell.r}][{selectedCell.c}] ={' '}
                  <strong className="text-[#0799BD]">{matrix[selectedCell.r]?.[selectedCell.c]}</strong>
                </div>
              )}
            </div>

            {/* Matrix Visual Grid */}
            <div className="flex flex-col items-center justify-center p-6 bg-[#F6F8F3] rounded-2xl border border-[#DFE4DA] overflow-x-auto">
              <div className="space-y-3">
                {matrix.map((row, rIdx) => (
                  <div key={rIdx} className="flex items-center gap-3">
                    <span className="w-16 text-right font-mono text-xs text-[#647084] font-semibold">
                      Row {rIdx}:
                    </span>

                    <div className="flex items-center gap-3">
                      {row.map((val, cIdx) => {
                        const isSelected = selectedCell?.r === rIdx && selectedCell?.c === cIdx;
                        return (
                          <div
                            key={cIdx}
                            onClick={() => setSelectedCell({ r: rIdx, c: cIdx })}
                            className={`w-14 h-14 rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer transition select-none ${
                              isSelected
                                ? 'bg-white border-[#25282B] shadow-sm scale-105'
                                : 'bg-white border-[#DFE4DA] hover:border-[#CBD2C4]'
                            }`}
                          >
                            <span className="text-base font-bold font-mono text-[#25282B]">{val}</span>
                            <span className="text-[9px] font-mono text-[#647084]">[{rIdx}][{cIdx}]</span>
                          </div>
                        );
                      })}
                    </div>

                    <span className="text-[11px] font-mono text-[#647084]">
                      (length = {row.length})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SCANNER TRACE */}
      {activeTab === 'scanner' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Java Scanner Code */}
            <div className="card-surface p-5 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-[#DFE4DA] text-[#647084]">
                <span className="font-bold text-[#25282B] flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-[#0799BD]" />
                  Main.java (Scanner Input Template)
                </span>
              </div>
              <pre className="text-[#25282B] leading-relaxed overflow-x-auto py-2">
{`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + " ");
        }
        sc.close();
    }
}`}
              </pre>
            </div>

            {/* Input Controls & Step Viewer */}
            <div className="card-surface p-5 space-y-4 font-mono text-xs">
              <div>
                <label className="text-[#647084] font-semibold block mb-1">Standard Input Stream:</label>
                <textarea
                  rows={2}
                  value={scannerRawInput}
                  onChange={(e) => setScannerRawInput(e.target.value)}
                  className="w-full bg-[#F6F8F3] border border-[#DFE4DA] rounded-xl p-2.5 text-[#25282B] font-mono focus:border-[#25282B] outline-none"
                  placeholder="e.g. 5&#10;10 20 30 40 50"
                />
              </div>

              {/* Playback Controls */}
              <div className="flex items-center justify-between bg-[#F6F8F3] p-2 rounded-xl border border-[#DFE4DA]">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setScannerStepIdx(0)}
                    className="p-1 rounded text-[#647084] hover:text-[#25282B]"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setScannerStepIdx(p => Math.max(0, p - 1))}
                    disabled={scannerStepIdx <= 0}
                    className="px-2.5 py-1 rounded bg-white border border-[#DFE4DA] disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <button
                    onClick={() => setScannerPlaying(!scannerPlaying)}
                    className="px-3.5 py-1 rounded-lg bg-[#25282B] text-white font-bold cursor-pointer"
                  >
                    {scannerPlaying ? 'Pause' : 'Step Run'}
                  </button>
                  <button
                    onClick={() => setScannerStepIdx(p => Math.min(scannerSteps.length - 1, p + 1))}
                    disabled={scannerStepIdx >= scannerSteps.length - 1}
                    className="px-2.5 py-1 rounded bg-white border border-[#DFE4DA] disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>

                <span className="text-[#647084]">
                  {scannerStepIdx + 1} / {scannerSteps.length}
                </span>
              </div>

              {/* Step Detail */}
              {currentScannerStep && (
                <div className="p-3.5 rounded-xl bg-[#F6F8F3] border border-[#DFE4DA] space-y-1.5">
                  <div className="font-bold text-[#25282B]">{currentScannerStep.title}</div>
                  <p className="text-[#647084] font-sans text-xs leading-relaxed">
                    {currentScannerStep.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
