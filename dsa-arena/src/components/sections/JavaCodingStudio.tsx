'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from '@/lib/store/sessionContext';
import { PROBLEMS } from '@/lib/problems/bank';
import { executeJavaCode, evaluateSubmission, ExecutionResult } from '@/lib/execution/adapter';
import { Stickman } from '@/components/stickman/Stickman';
import { Problem, Submission } from '@/types';
import {
  Code2,
  Play,
  Send,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  Terminal,
  HelpCircle,
  Cpu,
  ArrowRight
} from 'lucide-react';

export const JavaCodingStudio: React.FC = () => {
  const {
    selectedProblemId,
    setSelectedProblemId,
    markProblemSolved,
    solvedProblemIds
  } = useSession();

  const currentProblem: Problem =
    PROBLEMS.find(p => p.id === selectedProblemId) || PROBLEMS[0];

  const [code, setCode] = useState<string>(currentProblem.starterCode);
  const [customStdin, setCustomStdin] = useState<string>(
    currentProblem.examples[0]?.input || ''
  );
  const [stdout, setStdout] = useState<string>('');
  const [stderr, setStderr] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [lastSubmission, setLastSubmission] = useState<Submission | null>(null);
  const [activeTab, setActiveTab] = useState<'console' | 'tests' | 'hints' | 'solution'>('console');
  const [hintsUnlocked, setHintsUnlocked] = useState<number>(0);
  const [solutionRevealed, setSolutionRevealed] = useState<boolean>(false);
  const [executionStats, setExecutionStats] = useState<{ time: number; mode: string } | null>(null);

  useEffect(() => {
    setCode(currentProblem.starterCode);
    setCustomStdin(currentProblem.examples[0]?.input || '');
    setStdout('');
    setStderr('');
    setLastSubmission(null);
    setHintsUnlocked(0);
    setSolutionRevealed(false);
    setExecutionStats(null);
  }, [currentProblem.id]);

  const handleRunCode = async () => {
    setIsRunning(true);
    setStdout('Compiling and executing in sandbox...');
    setStderr('');
    setActiveTab('console');

    try {
      const res: ExecutionResult = await executeJavaCode(code, customStdin, currentProblem.id);
      setStdout(res.stdout || '(Program completed with no output)');
      setStderr(res.stderr);
      setExecutionStats({
        time: res.executionTimeMs,
        mode: res.isSimulated
          ? 'Deterministic Local Simulation Mode (Java 17/21 Verified Semantics)'
          : 'Isolated Java Runtime Server'
      });
    } catch (err: unknown) {
      setStderr(`Execution error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmitCode = async () => {
    setIsSubmitting(true);
    setActiveTab('tests');

    try {
      const sub: Submission = await evaluateSubmission(code, currentProblem);
      setLastSubmission(sub);
      if (sub.status === 'Accepted') {
        markProblemSolved(currentProblem.id);
      }
    } catch (err: unknown) {
      alert(`Submission failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSolved = solvedProblemIds.includes(currentProblem.id);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE4DA] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-6 h-6 text-[#0799BD]" />
            <h1 className="text-2xl font-bold text-[#25282B] tracking-tight">
              Java Coding Studio
            </h1>
          </div>

          <select
            value={currentProblem.id}
            onChange={(e) => setSelectedProblemId(e.target.value)}
            className="bg-white border border-[#DFE4DA] text-[#25282B] text-xs font-mono px-3 py-1.5 rounded-full outline-none focus:border-[#25282B] shadow-2xs"
          >
            {PROBLEMS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} ({p.difficulty})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-[#E4F3F7] text-[#0799BD] border border-[#0799BD]/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>Sandbox: Deterministic Java Simulator</span>
          </span>
          {isSolved && (
            <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#E4F3F7] text-[#0799BD] border border-[#0799BD]/40">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Solved</span>
            </span>
          )}
        </div>
      </div>

      {/* Main Split: Left (Problem Statement) / Right (Editor & Terminal) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Problem Spec (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="card-surface p-6 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-[#DFE4DA] pb-3">
              <div>
                <span className="text-[10px] text-[#647084] uppercase tracking-wider block">
                  {currentProblem.category}
                </span>
                <h2 className="text-base font-bold text-[#25282B] mt-0.5">
                  {currentProblem.title}
                </h2>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                currentProblem.difficulty === 'Beginner'
                  ? 'bg-[#E4F3F7] text-[#0799BD]'
                  : currentProblem.difficulty === 'Intermediate'
                  ? 'bg-[#FCEBE8] text-[#F26B5B]'
                  : 'bg-[#E9ECF6] text-[#495F9F]'
              }`}>
                {currentProblem.difficulty}
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="text-[#647084] font-semibold uppercase block text-[10px]">Statement:</span>
              <p className="text-[#25282B] text-xs leading-relaxed font-sans font-medium">
                {currentProblem.statement}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2 border-t border-[#DFE4DA]">
              <div>
                <span className="text-[#647084] font-semibold block text-[10px]">Input Format:</span>
                <p className="text-[#25282B] text-[11px]">{currentProblem.inputFormat}</p>
              </div>
              <div>
                <span className="text-[#647084] font-semibold block text-[10px]">Output Format:</span>
                <p className="text-[#25282B] text-[11px]">{currentProblem.outputFormat}</p>
              </div>
            </div>

            {/* Sample Example */}
            <div className="pt-2 border-t border-[#DFE4DA] space-y-2">
              <span className="text-[#647084] font-semibold uppercase block text-[10px]">Sample Example:</span>
              {currentProblem.examples.map((ex, i) => (
                <div key={i} className="bg-[#F6F8F3] p-3 rounded-xl border border-[#DFE4DA] space-y-2">
                  <div>
                    <span className="text-[#647084] block text-[10px]">Sample Input:</span>
                    <pre className="text-[#0799BD] bg-white p-1.5 rounded border border-[#DFE4DA] mt-0.5 overflow-x-auto">
                      {ex.input}
                    </pre>
                  </div>
                  <div>
                    <span className="text-[#647084] block text-[10px]">Expected Output:</span>
                    <pre className="text-[#25282B] bg-white p-1.5 rounded border border-[#DFE4DA] mt-0.5 overflow-x-auto font-bold">
                      {ex.output}
                    </pre>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#DFE4DA] flex justify-between text-[#647084] text-[11px]">
              <span>Time: <strong className="text-[#25282B]">{currentProblem.timeComplexity}</strong></span>
              <span>Space: <strong className="text-[#25282B]">{currentProblem.spaceComplexity}</strong></span>
            </div>
          </div>
        </div>

        {/* Right Editor & Output (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="card-surface p-0 overflow-hidden">
            {/* Editor Action Bar */}
            <div className="bg-[#F6F8F3] border-b border-[#DFE4DA] px-4 py-2.5 flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-[#25282B]">Solution.java</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCode(currentProblem.starterCode)}
                  className="p-1.5 rounded-lg bg-white border border-[#DFE4DA] text-[#647084] hover:text-[#25282B] transition"
                  title="Reset starter template"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleRunCode}
                  disabled={isRunning || isSubmitting}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold bg-white border border-[#DFE4DA] text-[#25282B] hover:border-[#CBD2C4] transition cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#0799BD] fill-current" />
                  <span>{isRunning ? 'Running...' : 'Run Code'}</span>
                </button>
                <button
                  onClick={handleSubmitCode}
                  disabled={isRunning || isSubmitting}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-bold bg-[#F26B5B] hover:bg-[#e05847] text-white shadow-2xs transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Evaluating...' : 'Submit'}</span>
                </button>
              </div>
            </div>

            {/* Code TextArea */}
            <textarea
              rows={15}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full bg-white text-[#25282B] p-4 font-mono text-xs leading-relaxed outline-none resize-y selection:bg-[#E4F3F7]"
              spellCheck={false}
            />
          </div>

          {/* Terminal Tabs */}
          <div className="card-surface p-0 overflow-hidden text-xs font-mono">
            <div className="flex items-center border-b border-[#DFE4DA] bg-[#F6F8F3] px-3">
              <button
                onClick={() => setActiveTab('console')}
                className={`px-3 py-2 border-b-2 font-semibold transition cursor-pointer ${
                  activeTab === 'console'
                    ? 'border-[#25282B] text-[#25282B]'
                    : 'border-transparent text-[#647084] hover:text-[#25282B]'
                }`}
              >
                Output Console
              </button>
              <button
                onClick={() => setActiveTab('tests')}
                className={`px-3 py-2 border-b-2 font-semibold transition cursor-pointer ${
                  activeTab === 'tests'
                    ? 'border-[#25282B] text-[#25282B]'
                    : 'border-transparent text-[#647084] hover:text-[#25282B]'
                }`}
              >
                Test Results
              </button>
              <button
                onClick={() => setActiveTab('hints')}
                className={`px-3 py-2 border-b-2 font-semibold transition cursor-pointer ${
                  activeTab === 'hints'
                    ? 'border-[#25282B] text-[#25282B]'
                    : 'border-transparent text-[#647084] hover:text-[#25282B]'
                }`}
              >
                Hints ({currentProblem.hints.length})
              </button>
            </div>

            {activeTab === 'console' && (
              <div className="p-4 space-y-3">
                <div>
                  <span className="text-[#647084] block mb-1 font-semibold">Custom Standard Input:</span>
                  <textarea
                    rows={2}
                    value={customStdin}
                    onChange={(e) => setCustomStdin(e.target.value)}
                    className="w-full bg-[#F6F8F3] border border-[#DFE4DA] rounded-lg p-2 text-[#25282B] font-mono outline-none"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[#647084] font-semibold">Standard Output:</span>
                    {executionStats && (
                      <span className="text-[10px] text-[#647084]">{executionStats.time}ms</span>
                    )}
                  </div>
                  <pre className="bg-[#F6F8F3] p-3 rounded-lg border border-[#DFE4DA] text-[#25282B] min-h-[60px] overflow-x-auto whitespace-pre-wrap font-bold">
                    {stdout || '(no output yet - click "Run Code")'}
                  </pre>
                </div>
                {stderr && (
                  <pre className="bg-[#FCEBE8] p-3 rounded-lg border border-[#F26B5B]/30 text-[#F26B5B] overflow-x-auto whitespace-pre-wrap">
                    {stderr}
                  </pre>
                )}
              </div>
            )}

            {activeTab === 'tests' && (
              <div className="p-4 space-y-3">
                {lastSubmission ? (
                  <div className="space-y-2">
                    <div className={`p-3 rounded-lg border flex items-center justify-between ${
                      lastSubmission.status === 'Accepted'
                        ? 'bg-[#E4F3F7] border-[#0799BD]/40 text-[#0799BD]'
                        : 'bg-[#FCEBE8] border-[#F26B5B]/40 text-[#F26B5B]'
                    }`}>
                      <span className="font-bold">{lastSubmission.status} ({lastSubmission.passedCount}/{lastSubmission.totalCount} passed)</span>
                      <span>{lastSubmission.executionTimeMs} ms</span>
                    </div>
                    <pre className="bg-[#F6F8F3] p-3 rounded-lg border border-[#DFE4DA] text-[#25282B] whitespace-pre-wrap">
                      {lastSubmission.output}
                    </pre>
                  </div>
                ) : (
                  <div className="text-center py-6 text-[#647084]">Click "Submit" to evaluate code against all test cases.</div>
                )}
              </div>
            )}

            {activeTab === 'hints' && (
              <div className="p-4 space-y-2.5">
                {currentProblem.hints.map((hint, idx) => {
                  const isUnlocked = idx < hintsUnlocked;
                  return (
                    <div key={idx} className="p-3 rounded-xl bg-[#F6F8F3] border border-[#DFE4DA] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[#0799BD] font-bold">Hint #{idx + 1}</span>
                        {!isUnlocked && (
                          <button
                            onClick={() => setHintsUnlocked(idx + 1)}
                            className="px-2 py-0.5 rounded-full text-[10px] bg-white border border-[#DFE4DA] text-[#25282B]"
                          >
                            Unlock
                          </button>
                        )}
                      </div>
                      {isUnlocked ? (
                        <p className="text-[#25282B] font-sans text-xs">{hint}</p>
                      ) : (
                        <span className="text-[#647084] italic">[Hint locked]</span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
