'use client';

import React, { useState } from 'react';
import { useSession } from '@/lib/store/sessionContext';
import { PROBLEMS } from '@/lib/problems/bank';
import { Difficulty, TopicCategory } from '@/types';
import {
  Flame,
  Search,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const PracticeProblemArena: React.FC = () => {
  const {
    setSelectedProblemId,
    setActiveSection,
    solvedProblemIds
  } = useSession();

  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const difficulties: ('ALL' | Difficulty)[] = ['ALL', 'Beginner', 'Intermediate', 'Contest Ready'];
  const categories: ('ALL' | TopicCategory)[] = [
    'ALL',
    'Array Foundations',
    'Two Pointers',
    'Prefix Sum',
    '2D Arrays',
    'String Basics',
    'String Algorithms'
  ];

  const filteredProblems = PROBLEMS.filter((p) => {
    if (selectedDifficulty !== 'ALL' && p.difficulty !== selectedDifficulty) return false;
    if (selectedCategory !== 'ALL' && p.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.statement.toLowerCase().includes(q);
    }
    return true;
  });

  const handleOpenProblem = (probId: string) => {
    setSelectedProblemId(probId);
    setActiveSection('coding-studio');
  };

  const solvedCount = solvedProblemIds.length;
  const progressPercent = Math.round((solvedCount / PROBLEMS.length) * 100);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Header Banner */}
      <div className="card-surface p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#F26B5B] font-mono text-xs font-semibold">
            <Flame className="w-4 h-4" />
            <span>DAY 3 PRACTICE BANK (15 COMPLETE EXERCISES)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25282B] tracking-tight">
            Practice Problem Arena
          </h1>
          <p className="text-sm font-editorial text-[#647084] max-w-xl">
            From basic 1D array loops to two-pointer string manipulation and O(1) prefix sum queries. Solve exercises to prepare for the contest.
          </p>
        </div>

        <div className="bg-[#F6F8F3] p-4 rounded-2xl border border-[#DFE4DA] font-mono text-xs min-w-[200px] space-y-1.5">
          <div className="flex justify-between text-[#647084]">
            <span>Solved:</span>
            <strong className="text-[#25282B]">{solvedCount} / {PROBLEMS.length} ({progressPercent}%)</strong>
          </div>
          <div className="w-full bg-[#DFE4DA] h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#0799BD] h-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 bg-[#F6F8F3] px-3 py-1.5 rounded-xl border border-[#DFE4DA] w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#647084]" />
          <input
            type="text"
            placeholder="Search problems..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-[#25282B] placeholder-[#647084] outline-none w-full text-xs"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#F6F8F3] p-1 rounded-full border border-[#DFE4DA]">
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium transition cursor-pointer ${
                  selectedDifficulty === diff
                    ? 'bg-[#25282B] text-white font-bold'
                    : 'text-[#647084] hover:text-[#25282B]'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#F6F8F3] border border-[#DFE4DA] text-[#25282B] px-3 py-1.5 rounded-full outline-none text-xs"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'ALL' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Problems Grid (15 Problems) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProblems.map((prob) => {
          const isSolved = solvedProblemIds.includes(prob.id);

          return (
            <div
              key={prob.id}
              onClick={() => handleOpenProblem(prob.id)}
              className="card-surface p-6 flex flex-col justify-between cursor-pointer group space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#647084] text-[10px] uppercase font-bold tracking-wider">
                    {prob.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    prob.difficulty === 'Beginner'
                      ? 'bg-[#E4F3F7] text-[#0799BD]'
                      : prob.difficulty === 'Intermediate'
                      ? 'bg-[#FCEBE8] text-[#F26B5B]'
                      : 'bg-[#E9ECF6] text-[#495F9F]'
                  }`}>
                    {prob.difficulty}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#25282B] group-hover:text-[#0799BD] transition-colors">
                  {prob.title}
                </h3>

                <p className="text-[#647084] text-xs line-clamp-2 leading-relaxed">
                  {prob.statement}
                </p>
              </div>

              <div className="pt-3 border-t border-[#DFE4DA] flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  {isSolved ? (
                    <span className="flex items-center gap-1 text-[#0799BD] font-semibold text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Solved</span>
                    </span>
                  ) : (
                    <span className="text-[#647084] text-[11px]">Unsolved</span>
                  )}
                  <span className="text-[#647084]">•</span>
                  <span className="text-[#647084] text-[11px]">
                    {prob.testCases.length} tests
                  </span>
                </div>

                <span className="flex items-center gap-1 text-[#0799BD] text-xs font-semibold group-hover:translate-x-1 transition-transform">
                  <span>Code</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
