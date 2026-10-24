'use client';

import React from 'react';
import { useSession } from '@/lib/store/sessionContext';
import { CURRICULUM_MODULES } from '@/lib/modules/curriculum';
import { PROBLEMS } from '@/lib/problems/bank';
import { Stickman } from '@/components/stickman/Stickman';
import {
  CheckCircle2,
  Award,
  BookOpen,
  Flame,
  RotateCcw,
  Sparkles,
  Trophy,
  FileText
} from 'lucide-react';

export const SessionSummary: React.FC = () => {
  const {
    completedModules,
    solvedProblemIds,
    quizScores,
    resetAllProgress
  } = useSession();

  const totalModules = CURRICULUM_MODULES.length;
  const totalProblems = PROBLEMS.length;
  const totalQuizzes = CURRICULUM_MODULES.reduce((sum, m) => sum + m.quickKnowledgeCheck.length, 0);

  const correctQuizCount = Object.values(quizScores).filter(Boolean).length;
  const problemCompletionPct = Math.round((solvedProblemIds.length / totalProblems) * 100);
  const moduleCompletionPct = Math.round((completedModules.length / totalModules) * 100);

  const badges = [
    {
      id: 'b-array-basics',
      title: 'Array Foundations Champion',
      desc: 'Mastered 0-indexed memory and traversal',
      unlocked: completedModules.includes(1) && completedModules.includes(2)
    },
    {
      id: 'b-two-pointer',
      title: 'Two-Pointer In-Place Specialist',
      desc: 'Reversed arrays in-place with O(1) auxiliary space',
      unlocked: completedModules.includes(3) || solvedProblemIds.includes('p5-reverse-inplace')
    },
    {
      id: 'b-prefix-sum',
      title: 'Prefix Sum Architect',
      desc: 'Calculated O(1) instantaneous range sum queries',
      unlocked: completedModules.includes(4) || solvedProblemIds.includes('p9-range-sum-query')
    },
    {
      id: 'b-string-master',
      title: 'String & Palindrome Expert',
      desc: 'Mastered immutability, substring rules, and tokenization',
      unlocked: completedModules.includes(7) && completedModules.includes(8)
    },
    {
      id: 'b-contest-ready',
      title: 'Offline Contest Ready',
      desc: 'Solved 5 or more competitive programming exercises',
      unlocked: solvedProblemIds.length >= 5
    }
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Banner */}
      <div className="card-surface p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#0799BD] font-mono text-xs font-semibold">
            <Trophy className="w-4 h-4" />
            <span>DAY 3 BOOTCAMP REPORT &amp; RECAP</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25282B] tracking-tight">
            Session Summary &amp; Progress
          </h1>
          <p className="text-sm font-editorial text-[#647084] max-w-xl">
            Review your accomplishments from the 2-hour DSA bootcamp. All progress is saved in local browser storage.
          </p>
        </div>

        <button
          onClick={resetAllProgress}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FCEBE8] text-[#647084] hover:text-[#F26B5B] border border-[#DFE4DA] hover:border-[#F26B5B]/30 text-xs font-mono transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Local Progress</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card-surface p-6 font-mono space-y-2">
          <span className="text-xs text-[#647084] block font-semibold">Curriculum Modules</span>
          <div className="text-3xl font-bold text-[#25282B]">
            {completedModules.length} <span className="text-[#647084] text-base">/ {totalModules}</span>
          </div>
          <div className="text-xs text-[#0799BD]">{moduleCompletionPct}% Completed</div>
        </div>

        <div className="card-surface p-6 font-mono space-y-2">
          <span className="text-xs text-[#647084] block font-semibold">Problems Solved</span>
          <div className="text-3xl font-bold text-[#25282B]">
            {solvedProblemIds.length} <span className="text-[#647084] text-base">/ {totalProblems}</span>
          </div>
          <div className="text-xs text-[#647084]">{problemCompletionPct}% Bank Coverage</div>
        </div>

        <div className="card-surface p-6 font-mono space-y-2">
          <span className="text-xs text-[#647084] block font-semibold">Concept Checks Correct</span>
          <div className="text-3xl font-bold text-[#25282B]">
            {correctQuizCount} <span className="text-[#647084] text-base">/ {totalQuizzes}</span>
          </div>
          <div className="text-xs text-[#647084]">Knowledge Accuracy</div>
        </div>
      </div>

      {/* Badges */}
      <div className="card-surface p-6 sm:p-8 space-y-6 font-mono">
        <h3 className="text-base font-bold text-[#25282B] flex items-center gap-2">
          <Award className="w-5 h-5 text-[#0799BD]" />
          <span>Accomplishment Badges</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-5 rounded-2xl border transition flex items-start gap-4 ${
                b.unlocked
                  ? 'bg-white border-[#0799BD]/40 shadow-xs'
                  : 'bg-[#F6F8F3] border-[#DFE4DA] opacity-50'
              }`}
            >
              <div className={`p-2.5 rounded-xl ${
                b.unlocked ? 'bg-[#E4F3F7] text-[#0799BD]' : 'bg-[#DFE4DA] text-[#647084]'
              }`}>
                <Award className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="font-bold text-sm text-[#25282B]">{b.title}</div>
                <div className="text-[#647084] text-xs font-sans">{b.desc}</div>
                <div className="text-[10px] font-semibold pt-1">
                  {b.unlocked ? (
                    <span className="text-[#0799BD]">✓ Unlocked</span>
                  ) : (
                    <span className="text-[#647084]">Locked</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cheat Sheet */}
      <div className="card-surface p-6 sm:p-8 space-y-4 font-mono text-xs">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#0799BD] flex items-center gap-2">
          <FileText className="w-4 h-4" />
          <span>Day 3 Offline Contest Cheat Sheet</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[#25282B]">
          <div className="bg-[#F6F8F3] p-5 rounded-2xl border border-[#DFE4DA] space-y-2">
            <strong className="block text-sm">Arrays Checklist:</strong>
            <ul className="list-disc list-inside space-y-1 text-[11px] text-[#647084]">
              <li>0-based indexing: arr[0] is first, arr[length - 1] is last.</li>
              <li>Always initialize min/max with arr[0], never with 0.</li>
              <li>In-place reverse: left = 0, right = n - 1, swap while (left &lt; right).</li>
              <li>Prefix sum: prefix[0] = arr[0], prefix[i] = prefix[i-1] + arr[i].</li>
              <li>Range query: (L == 0) ? prefix[R] : prefix[R] - prefix[L - 1].</li>
            </ul>
          </div>

          <div className="bg-[#F6F8F3] p-5 rounded-2xl border border-[#DFE4DA] space-y-2">
            <strong className="block text-sm">Strings Checklist:</strong>
            <ul className="list-disc list-inside space-y-1 text-[11px] text-[#647084]">
              <li>s.length() has parentheses (), unlike arr.length without ().</li>
              <li>Never use == for content comparison! Always use s.equals(other).</li>
              <li>substring(start, end): start is inclusive, end is exclusive.</li>
              <li>Repeated concatenation in loops creates O(n^2) allocations. Use StringBuilder!</li>
              <li>Count words safely with s.trim().split("\\s+"), not space counting.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
