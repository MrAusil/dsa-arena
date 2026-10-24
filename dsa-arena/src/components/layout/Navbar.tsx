'use client';

import React from 'react';
import { useSession, AppSection } from '@/lib/store/sessionContext';
import {
  GraduationCap,
  Map,
  Cpu,
  Activity,
  Layers,
  Type,
  Code2,
  Trophy,
  Timer,
  CheckCircle2,
  Play,
  Pause,
  RotateCcw,
  Projector,
  Flame,
  Home,
  ArrowRight
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activeSection,
    setActiveSection,
    projectorMode,
    setProjectorMode,
    timerRunning,
    timerSecondsRemaining,
    startTimer,
    pauseTimer,
    resetTimer,
    completedModules,
    solvedProblemIds,
    sessionCode
  } = useSession();

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const navItems: { id: AppSection; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Roadmap', icon: <Home className="w-3.5 h-3.5" /> },
    { id: 'memory-lab', label: 'Memory Lab', icon: <Cpu className="w-3.5 h-3.5" /> },
    { id: 'algo-visualizer', label: 'Visualizer', icon: <Activity className="w-3.5 h-3.5" /> },
    { id: 'prefix-lab', label: 'Prefix Sum', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'string-lab', label: 'Strings', icon: <Type className="w-3.5 h-3.5" /> },
    { id: 'coding-studio', label: 'Studio', icon: <Code2 className="w-3.5 h-3.5" /> },
    { id: 'practice-arena', label: 'Arena (15)', icon: <Flame className="w-3.5 h-3.5" /> },
    { id: 'contest', label: 'Contest', icon: <Trophy className="w-3.5 h-3.5" /> },
    { id: 'instructor', label: 'Instructor', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { id: 'summary', label: 'Progress', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#E8EBE1]/90 backdrop-blur-md border-b border-[#DFE4DA] select-none">
      {/* Top Bar: Brand, Session Clock, Projector & CTA */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveSection('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            {/* Small Stickman Icon */}
            <div className="w-8 h-8 rounded-full bg-white border border-[#DFE4DA] flex items-center justify-center shadow-2xs group-hover:border-[#25282B] transition-colors">
              <svg width="20" height="20" viewBox="0 0 100 120" fill="none" stroke="#25282B" strokeWidth="5" strokeLinecap="round">
                <circle cx="50" cy="28" r="18" fill="white" />
                <line x1="50" y1="46" x2="50" y2="82" />
                <path d="M 50 56 L 24 40 L 14 26" />
                <line x1="14" y1="26" x2="4" y2="16" stroke="#0799BD" strokeWidth="6" />
                <path d="M 50 56 L 76 68" />
                <path d="M 50 82 L 34 114" />
                <path d="M 50 82 L 66 114" />
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base text-[#25282B] tracking-tight">
                  DSA Arena
                </span>
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#E4F3F7] text-[#0799BD] border border-[#0799BD]/20">
                  Day 3
                </span>
              </div>
              <span className="text-[10px] text-[#647084] font-editorial hidden sm:block">
                Arrays &amp; Strings Mastery
              </span>
            </div>
          </button>
        </div>

        {/* Global Session Timer & Controls */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-[#DFE4DA] text-xs font-mono shadow-2xs">
            <Timer className={`w-3.5 h-3.5 ${timerRunning ? 'text-[#F26B5B] animate-spin' : 'text-[#647084]'}`} />
            <span className={`font-semibold ${timerSecondsRemaining < 300 ? 'text-[#F26B5B] font-bold' : 'text-[#25282B]'}`}>
              {formatTimer(timerSecondsRemaining)}
            </span>
            <button
              onClick={timerRunning ? pauseTimer : startTimer}
              className="p-1 text-[#647084] hover:text-[#25282B] transition"
              title={timerRunning ? 'Pause' : 'Start'}
            >
              {timerRunning ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
            </button>
            <button
              onClick={resetTimer}
              className="p-1 text-[#647084] hover:text-[#F26B5B] transition"
              title="Reset"
            >
              <RotateCcw className="w-2.5 h-2.5" />
            </button>
          </div>

          {/* Projector Mode Toggle */}
          <button
            onClick={() => setProjectorMode(!projectorMode)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition cursor-pointer ${
              projectorMode
                ? 'bg-[#25282B] text-white border-[#25282B] font-bold shadow-xs'
                : 'bg-white text-[#647084] border-[#DFE4DA] hover:border-[#CBD2C4] hover:text-[#25282B]'
            }`}
            title="Classroom Projector View"
          >
            <Projector className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Projector</span>
          </button>

          {/* Compact Action */}
          {activeSection === 'home' ? (
            <button
              onClick={() => setActiveSection('algo-visualizer')}
              className="flex items-center gap-1 px-3.5 py-1 rounded-full text-xs font-semibold text-white bg-[#F26B5B] hover:bg-[#e05847] shadow-2xs transition cursor-pointer"
            >
              <span>Start Learning</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          ) : (
            <button
              onClick={() => setActiveSection('home')}
              className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-[#647084] bg-white border border-[#DFE4DA] hover:text-[#25282B] hover:border-[#CBD2C4] transition cursor-pointer"
            >
              <span>Roadmap</span>
            </button>
          )}
        </div>
      </div>

      {/* Nav Tabs Scrollable Strip */}
      <nav className="max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center gap-1 overflow-x-auto scrollbar-none border-t border-[#DFE4DA] py-1.5 text-xs">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full whitespace-nowrap font-medium transition cursor-pointer ${
                isActive
                  ? 'bg-[#25282B] text-white shadow-2xs'
                  : 'text-[#647084] hover:text-[#25282B] hover:bg-white/60'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
