'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from '@/lib/store/sessionContext';
import { PROBLEMS } from '@/lib/problems/bank';
import { evaluateSubmission } from '@/lib/execution/adapter';
import { Stickman } from '@/components/stickman/Stickman';
import { Problem, Submission } from '@/types';
import confetti from 'canvas-confetti';
import {
  Trophy,
  Timer,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Send
} from 'lucide-react';

export const TimedContestMode: React.FC = () => {
  const contestProblemIds = ['p3-min-max', 'p5-reverse-inplace', 'p9-range-sum-query', 'p15-count-words'];
  const contestProblems: Problem[] = contestProblemIds
    .map(id => PROBLEMS.find(p => p.id === id)!)
    .filter(Boolean);

  const [contestStarted, setContestStarted] = useState<boolean>(false);
  const [contestFinished, setContestFinished] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(45 * 60);
  const [activeProblemIdx, setActiveProblemIdx] = useState<number>(0);
  const [codeBuffers, setCodeBuffers] = useState<{ [id: string]: string }>({});
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const currentProblem = contestProblems[activeProblemIdx] || contestProblems[0];

  useEffect(() => {
    const initialCodes: { [id: string]: string } = {};
    contestProblems.forEach(p => {
      initialCodes[p.id] = p.starterCode;
    });
    setCodeBuffers(initialCodes);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (contestStarted && !contestFinished && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setContestFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [contestStarted, contestFinished, timeLeft]);

  const formatContestTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleStartContest = () => {
    setContestStarted(true);
    setContestFinished(false);
    setTimeLeft(45 * 60);
    setSubmissions([]);
  };

  const handleSubmitContestCode = async () => {
    if (!currentProblem) return;
    setIsSubmitting(true);
    const currentCode = codeBuffers[currentProblem.id] || currentProblem.starterCode;

    try {
      const sub = await evaluateSubmission(currentCode, currentProblem);
      setSubmissions(prev => [sub, ...prev]);

      if (sub.status === 'Accepted') {
        confetti({
          particleCount: 75,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    } catch (err: unknown) {
      alert(`Submission error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getProblemStatus = (probId: string) => {
    const subs = submissions.filter(s => s.problemId === probId);
    if (subs.some(s => s.status === 'Accepted')) return 'ACCEPTED';
    if (subs.length > 0) return 'ATTEMPTED';
    return 'UNSOLVED';
  };

  const totalScore = contestProblems.reduce((sum, p) => {
    return sum + (getProblemStatus(p.id) === 'ACCEPTED' ? 100 : 0);
  }, 0);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Contest Banner */}
      <div className="card-surface p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#F26B5B] font-mono text-xs font-semibold">
            <Trophy className="w-4 h-4" />
            <span>OFFLINE CONTEST SIMULATOR · 4 PROBLEMS · 400 PTS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25282B] tracking-tight">
            Day 3 Arrays &amp; Strings Speed Challenge
          </h1>
          <p className="text-sm font-editorial text-[#647084] max-w-xl">
            Simulate offline contest pressure. Solve 4 curated array and string challenges within 45 minutes without hints.
          </p>
        </div>

        {/* Contest Timer & Start */}
        <div className="flex items-center gap-4 bg-[#F6F8F3] p-4 rounded-2xl border border-[#DFE4DA] font-mono">
          <div>
            <div className="text-[10px] text-[#647084] uppercase">Contest Clock</div>
            <div className={`text-2xl sm:text-3xl font-bold tracking-wider ${
              timeLeft < 300 ? 'text-[#F26B5B] animate-pulse' : 'text-[#25282B]'
            }`}>
              {formatContestTime(timeLeft)}
            </div>
          </div>

          <div>
            {!contestStarted ? (
              <button
                onClick={handleStartContest}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold bg-[#F26B5B] hover:bg-[#e05847] text-white shadow-sm transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>START CONTEST</span>
              </button>
            ) : contestFinished ? (
              <button
                onClick={handleStartContest}
                className="flex items-center gap-2 px-4 py-2 rounded-full font-bold bg-[#0799BD] hover:bg-[#0687a7] text-white transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>RETRY CONTEST</span>
              </button>
            ) : (
              <button
                onClick={() => setContestFinished(true)}
                className="px-4 py-2 rounded-full font-semibold bg-[#FCEBE8] text-[#F26B5B] border border-[#F26B5B]/40 text-xs transition cursor-pointer"
              >
                End &amp; Submit
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Split Contest Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Problem List & Spec (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="card-surface p-3 flex items-center justify-between gap-2 font-mono text-xs">
            {contestProblems.map((p, idx) => {
              const status = getProblemStatus(p.id);
              const isActive = activeProblemIdx === idx;

              return (
                <button
                  key={p.id}
                  onClick={() => setActiveProblemIdx(idx)}
                  className={`flex-1 py-2 px-2 rounded-xl font-bold transition flex flex-col items-center gap-0.5 border cursor-pointer ${
                    isActive
                      ? 'bg-[#25282B] text-white border-[#25282B]'
                      : status === 'ACCEPTED'
                      ? 'bg-[#E4F3F7] text-[#0799BD] border-[#0799BD]/40'
                      : status === 'ATTEMPTED'
                      ? 'bg-[#FCEBE8] text-[#F26B5B] border-[#F26B5B]/40'
                      : 'bg-[#F6F8F3] text-[#647084] border-[#DFE4DA]'
                  }`}
                >
                  <span>P{idx + 1}</span>
                  <span className="text-[10px] font-normal">
                    {status === 'ACCEPTED' ? '✓ 100' : '0/100'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="card-surface p-4 flex items-center justify-between font-mono text-xs">
            <span className="text-[#647084]">Current Contest Score:</span>
            <span className="text-xl font-bold text-[#0799BD]">
              {totalScore} <span className="text-[#647084] text-xs">/ 400 pts</span>
            </span>
          </div>

          {currentProblem && (
            <div className="card-surface p-6 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-[#DFE4DA] pb-2">
                <h3 className="font-bold text-[#25282B] text-sm">
                  {currentProblem.title}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#F6F8F3] text-[#0799BD]">
                  {currentProblem.difficulty}
                </span>
              </div>

              <p className="text-[#25282B] text-xs leading-relaxed font-sans font-medium">
                {currentProblem.statement}
              </p>

              <div className="bg-[#F6F8F3] p-3 rounded-xl border border-[#DFE4DA] space-y-1.5 text-[11px]">
                <div className="text-[#0799BD]">Input: {currentProblem.examples[0]?.input.replace(/\n/g, ' ')}</div>
                <div className="text-[#25282B] font-bold">Expected: {currentProblem.examples[0]?.output}</div>
              </div>
            </div>
          )}
        </div>

        {/* Right Code Editor & Submission Log (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="card-surface p-0 overflow-hidden">
            <div className="bg-[#F6F8F3] border-b border-[#DFE4DA] px-4 py-2.5 flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-[#25282B]">Solution.java</span>
              <button
                onClick={handleSubmitContestCode}
                disabled={isSubmitting || !contestStarted || contestFinished}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-bold bg-[#F26B5B] hover:bg-[#e05847] text-white disabled:opacity-40 transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Evaluating...' : 'Submit Solution'}</span>
              </button>
            </div>

            <textarea
              rows={15}
              value={codeBuffers[currentProblem?.id] || ''}
              onChange={(e) => {
                if (currentProblem) {
                  setCodeBuffers(prev => ({ ...prev, [currentProblem.id]: e.target.value }));
                }
              }}
              className="w-full bg-white text-[#25282B] p-4 font-mono text-xs leading-relaxed outline-none"
              placeholder="Write your Java contest solution here..."
              spellCheck={false}
            />
          </div>

          {/* Submission Log */}
          <div className="card-surface p-5 space-y-3 font-mono text-xs">
            <h4 className="font-bold text-[#25282B] uppercase tracking-wider text-xs">
              Submission Attempts ({submissions.length})
            </h4>

            {submissions.length === 0 ? (
              <div className="text-center py-6 text-[#647084] italic">
                No submissions logged yet. Start contest and submit your solution.
              </div>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-3 rounded-xl bg-[#F6F8F3] border border-[#DFE4DA] flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      {sub.status === 'Accepted' ? (
                        <CheckCircle2 className="w-4 h-4 text-[#0799BD]" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#F26B5B]" />
                      )}
                      <span className="font-bold text-[#25282B]">{sub.problemId}</span>
                      <span className={sub.status === 'Accepted' ? 'text-[#0799BD]' : 'text-[#F26B5B]'}>
                        {sub.status}
                      </span>
                    </div>

                    <div className="text-[#647084] text-[11px]">
                      Passed: {sub.passedCount}/{sub.totalCount} ({sub.executionTimeMs}ms)
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
