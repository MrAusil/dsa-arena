'use client';

import React from 'react';
import { useSession } from '@/lib/store/sessionContext';
import { Navbar } from '@/components/layout/Navbar';
import { EditorialHome } from '@/components/sections/EditorialHome';
import { InstructorDashboard } from '@/components/sections/InstructorDashboard';
import { LearningRoadmap } from '@/components/sections/LearningRoadmap';
import { ArrayMemoryLab } from '@/components/sections/ArrayMemoryLab';
import { AlgorithmVisualizer } from '@/components/sections/AlgorithmVisualizer';
import { PrefixSumLab } from '@/components/sections/PrefixSumLab';
import { StringPlayground } from '@/components/sections/StringPlayground';
import { JavaCodingStudio } from '@/components/sections/JavaCodingStudio';
import { PracticeProblemArena } from '@/components/sections/PracticeProblemArena';
import { TimedContestMode } from '@/components/sections/TimedContestMode';
import { SessionSummary } from '@/components/sections/SessionSummary';

export default function HomePage() {
  const { activeSection, setActiveSection, projectorMode } = useSession();

  return (
    <div className="min-h-screen flex flex-col bg-[#E8EBE1] text-[#25282B]">
      {/* Persistent Navigation & Session Header */}
      <Navbar />

      {/* Main Learning Workspace */}
      <main className={`flex-1 ${projectorMode ? 'px-2 sm:px-6' : 'px-3 sm:px-6'}`}>
        {activeSection === 'home' && <EditorialHome />}
        {activeSection === 'instructor' && <InstructorDashboard />}
        {activeSection === 'roadmap' && <LearningRoadmap />}
        {activeSection === 'memory-lab' && <ArrayMemoryLab />}
        {activeSection === 'algo-visualizer' && <AlgorithmVisualizer />}
        {activeSection === 'prefix-lab' && <PrefixSumLab />}
        {activeSection === 'string-lab' && <StringPlayground />}
        {activeSection === 'coding-studio' && <JavaCodingStudio />}
        {activeSection === 'practice-arena' && <PracticeProblemArena />}
        {activeSection === 'contest' && <TimedContestMode />}
        {activeSection === 'summary' && <SessionSummary />}
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#DFE4DA] bg-white/50 backdrop-blur-xs py-6 px-6 text-xs font-mono text-[#647084] mt-12">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0799BD]" />
            <strong className="text-[#25282B]">DSA Arena</strong>
            <span>•</span>
            <span className="font-editorial text-sm">Day 3: Arrays &amp; Strings Mastery</span>
            <span>•</span>
            <span className="text-[#0799BD] font-semibold">Java 17/21</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[#647084] text-[11px]">
            <span>120-min Classroom Teaching Flow</span>
            <span>•</span>
            <span>O(1) Auxiliary Space Algorithms</span>
            <span>•</span>
            <button
              onClick={() => setActiveSection('instructor')}
              className="hover:text-[#25282B] underline transition cursor-pointer"
            >
              Instructor Mode
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveSection('contest')}
              className="hover:text-[#25282B] underline transition cursor-pointer"
            >
              Contest Mode
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
