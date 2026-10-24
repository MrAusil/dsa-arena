'use client';

import React from 'react';
import { useSession } from '@/lib/store/sessionContext';
import { Stickman } from '@/components/stickman/Stickman';
import { ArrowRight, Clock, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

export const EditorialHome: React.FC = () => {
  const {
    setActiveSection,
    completedModules,
    solvedProblemIds,
    setCurrentModuleId
  } = useSession();

  const handleLaunchTrack = (trackId: 'foundations' | 'algo' | 'strings') => {
    if (trackId === 'foundations') {
      setCurrentModuleId(1);
      setActiveSection('memory-lab');
    } else if (trackId === 'algo') {
      setCurrentModuleId(3);
      setActiveSection('algo-visualizer');
    } else {
      setCurrentModuleId(6);
      setActiveSection('string-lab');
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 sm:px-12 py-8 sm:py-16 space-y-16">
      {/* Editorial Hero Section */}
      <section className="text-center max-w-3xl mx-auto space-y-6">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-mono font-medium tracking-wider uppercase text-[#647084] bg-white/70 border border-[#DFE4DA] shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0799BD]" />
          <span>DAY 03 · 2 HOURS · 10 LEARNING MODULES</span>
        </div>

        {/* Main Confident Charcoal Heading */}
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#25282B] leading-[1.1]">
          Arrays &amp; Strings, <br />
          <span className="font-editorial italic font-normal text-[#25282B]">Made Visible.</span>
        </h1>

        {/* Refined Editorial Description */}
        <p className="font-editorial text-lg sm:text-2xl text-[#647084] leading-relaxed max-w-2xl mx-auto">
          From your first array index to two-pointer algorithms and string manipulation — understand every step by watching it happen.
        </p>

        {/* Small Stickman interacting with an array demo cell */}
        <div className="pt-2 flex items-center justify-center gap-3">
          <Stickman pose="pointing" accentColor="#0799BD" width={70} height={90} />
          <div className="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-[#DFE4DA] shadow-xs font-mono text-xs">
            <span className="text-[#647084] text-[10px] pr-1">int[] arr =</span>
            {[12, 7, 25, 4, 18].map((val, idx) => (
              <div
                key={idx}
                className={`w-9 h-11 rounded-lg border flex flex-col items-center justify-between p-1 ${
                  idx === 0
                    ? 'bg-[#E4F3F7] border-[#0799BD] text-[#0799BD] font-bold'
                    : 'bg-[#F6F8F3] border-[#DFE4DA] text-[#25282B]'
                }`}
              >
                <span className="text-[8px] text-[#647084]">[{idx}]</span>
                <span className="font-bold text-xs">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Balanced Editorial Cards (Matching Reference) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {/* Card 1: Array Foundations */}
        <div
          onClick={() => handleLaunchTrack('foundations')}
          className="card-surface p-7 sm:p-8 flex flex-col justify-between cursor-pointer group"
        >
          <div className="space-y-5">
            {/* Top row: Label + Duration */}
            <div className="flex items-center justify-between text-xs">
              <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold tracking-wider text-[#0799BD] bg-[#E4F3F7]">
                FOUNDATIONS
              </span>
              <span className="text-[#647084] text-xs font-medium flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>20 minutes</span>
              </span>
            </div>

            {/* Title */}
            <div>
              <h2 className="text-2xl font-bold text-[#25282B] group-hover:text-[#0799BD] transition-colors">
                Array Essentials
              </h2>
              <p className="text-xs text-[#647084] mt-1">
                Memory model, contiguous storage, and bounds safety
              </p>
            </div>

            {/* Stickman Illustration */}
            <div className="h-32 flex items-center justify-center py-2">
              <Stickman pose="holdingArray" accentColor="#0799BD" width={110} height={120} />
            </div>

            {/* 3 Previews */}
            <div className="space-y-2 pt-2 border-t border-[#DFE4DA] text-xs font-mono text-[#25282B]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0799BD]" />
                <span>Array memory &amp; 0-based indexing</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0799BD]" />
                <span>Scanner input &amp; linear traversal</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0799BD]" />
                <span>Minimum and maximum safety (arr[0])</span>
              </div>
            </div>
          </div>

          {/* Bottom Card Footer */}
          <div className="pt-6 mt-6 border-t border-[#DFE4DA] flex items-center justify-between text-xs">
            <span className="font-mono text-[#647084]">
              {completedModules.filter(m => [1, 2].includes(m)).length}/2 covered
            </span>
            <span className="font-semibold text-[#0799BD] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              <span>Open Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Card 2: Algorithm Lab */}
        <div
          onClick={() => handleLaunchTrack('algo')}
          className="card-surface p-7 sm:p-8 flex flex-col justify-between cursor-pointer group"
        >
          <div className="space-y-5">
            {/* Top row */}
            <div className="flex items-center justify-between text-xs">
              <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold tracking-wider text-[#F26B5B] bg-[#FCEBE8]">
                ALGORITHM LAB
              </span>
              <span className="text-[#647084] text-xs font-medium flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>25 minutes</span>
              </span>
            </div>

            {/* Title */}
            <div>
              <h2 className="text-2xl font-bold text-[#25282B] group-hover:text-[#F26B5B] transition-colors">
                Think in Pointers
              </h2>
              <p className="text-xs text-[#647084] mt-1">
                In-place transformations and prefix sum queries
              </p>
            </div>

            {/* Stickman Illustration */}
            <div className="h-32 flex items-center justify-center py-2">
              <Stickman pose="usingPointers" accentColor="#F26B5B" width={110} height={120} />
            </div>

            {/* 3 Previews */}
            <div className="space-y-2 pt-2 border-t border-[#DFE4DA] text-xs font-mono text-[#25282B]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26B5B]" />
                <span>Reverse array in-place with O(1) space</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26B5B]" />
                <span>Cumulative running sum progression</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26B5B]" />
                <span>Prefix sum &amp; O(1) range queries [L, R]</span>
              </div>
            </div>
          </div>

          {/* Bottom Card Footer */}
          <div className="pt-6 mt-6 border-t border-[#DFE4DA] flex items-center justify-between text-xs">
            <span className="font-mono text-[#647084]">
              {completedModules.filter(m => [3, 4, 5].includes(m)).length}/3 covered
            </span>
            <span className="font-semibold text-[#F26B5B] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              <span>Open Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Card 3: String Mastery */}
        <div
          onClick={() => handleLaunchTrack('strings')}
          className="card-surface p-7 sm:p-8 flex flex-col justify-between cursor-pointer group"
        >
          <div className="space-y-5">
            {/* Top row */}
            <div className="flex items-center justify-between text-xs">
              <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold tracking-wider text-[#495F9F] bg-[#E9ECF6]">
                STRING MASTERY
              </span>
              <span className="text-[#647084] text-xs font-medium flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>25 minutes</span>
              </span>
            </div>

            {/* Title */}
            <div>
              <h2 className="text-2xl font-bold text-[#25282B] group-hover:text-[#495F9F] transition-colors">
                Characters &amp; Logic
              </h2>
              <p className="text-xs text-[#647084] mt-1">
                Immutability, substring slicing, and tokenization
              </p>
            </div>

            {/* Stickman Illustration */}
            <div className="h-32 flex items-center justify-center py-2">
              <Stickman pose="readingString" accentColor="#495F9F" width={110} height={120} />
            </div>

            {/* 3 Previews */}
            <div className="space-y-2 pt-2 border-t border-[#DFE4DA] text-xs font-mono text-[#25282B]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#495F9F]" />
                <span>charAt(), substring(start, end) rules</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#495F9F]" />
                <span>Two-pointer Palindrome verification</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#495F9F]" />
                <span>Vowels, words &amp; StringBuilder efficiency</span>
              </div>
            </div>
          </div>

          {/* Bottom Card Footer */}
          <div className="pt-6 mt-6 border-t border-[#DFE4DA] flex items-center justify-between text-xs">
            <span className="font-mono text-[#647084]">
              {completedModules.filter(m => [6, 7, 8, 9].includes(m)).length}/4 covered
            </span>
            <span className="font-semibold text-[#495F9F] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              <span>Open Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </section>

      {/* Prominent Understated Coral CTA Button */}
      <section className="text-center pt-2">
        <button
          onClick={() => setActiveSection('algo-visualizer')}
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-base font-semibold text-white bg-[#F26B5B] hover:bg-[#e05847] shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Enter the Learning Lab</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Supporting Editorial Quote */}
      <section className="max-w-2xl mx-auto text-center border-t border-[#DFE4DA] pt-8">
        <blockquote className="font-editorial italic text-lg text-[#647084]">
          "In competitive programming, you don't memorize loops. You see the pointers move in your mind before you write a single line of Java."
        </blockquote>
        <div className="text-xs font-mono uppercase tracking-wider text-[#8E9A86] mt-2">
          — DSA Arena Teaching Principle
        </div>
      </section>
    </div>
  );
};
