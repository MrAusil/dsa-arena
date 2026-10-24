'use client';

import React, { useState } from 'react';
import { useSession } from '@/lib/store/sessionContext';
import { CURRICULUM_MODULES } from '@/lib/modules/curriculum';
import { PROBLEMS } from '@/lib/problems/bank';
import { Stickman } from '@/components/stickman/Stickman';
import {
  GraduationCap,
  Play,
  Pause,
  RotateCcw,
  Projector,
  Clock,
  BookOpen,
  ArrowRight,
  Target,
  ExternalLink,
  ChevronRight,
  Flame
} from 'lucide-react';

export const InstructorDashboard: React.FC = () => {
  const {
    setActiveSection,
    projectorMode,
    setProjectorMode,
    timerRunning,
    timerSecondsRemaining,
    timerDurationSeconds,
    startTimer,
    pauseTimer,
    resetTimer,
    setCustomDuration,
    currentModuleId,
    setCurrentModuleId,
    completedModules,
    markModuleComplete,
    sessionCode,
    resetAllProgress,
    setSelectedProblemId
  } = useSession();

  const [hintsRevealed, setHintsRevealed] = useState(false);
  const [solutionsRevealed, setSolutionsRevealed] = useState(false);
  const [customTimeInput, setCustomTimeInput] = useState('120');

  const currentMod = CURRICULUM_MODULES.find(m => m.id === currentModuleId) || CURRICULUM_MODULES[0];

  const formatMinSec = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleLaunchModule = (modId: number) => {
    setCurrentModuleId(modId);
    markModuleComplete(modId);
    if (modId === 1 || modId === 5) setActiveSection('memory-lab');
    else if (modId === 2 || modId === 3) setActiveSection('algo-visualizer');
    else if (modId === 4) setActiveSection('prefix-lab');
    else if (modId >= 6 && modId <= 9) setActiveSection('string-lab');
    else setActiveSection('contest');
  };

  const elapsedPercent = Math.min(
    100,
    Math.round(((timerDurationSeconds - timerSecondsRemaining) / timerDurationSeconds) * 100)
  );

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Control Console Banner */}
      <div className="card-surface p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#E4F3F7] text-[#0799BD] border border-[#0799BD]/20">
                INSTRUCTOR CONSOLE
              </span>
              <span className="text-xs text-[#647084] font-mono">Room: {sessionCode}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#25282B] tracking-tight">
              Classroom Teaching Controller
            </h1>
            <p className="text-sm font-editorial text-[#647084] max-w-2xl">
              Conduct the 2-hour bootcamp for ~100 engineering students. Control live demonstrations, progressive reveals, and projector mode.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setProjectorMode(!projectorMode)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                projectorMode
                  ? 'bg-[#25282B] text-white border-[#25282B] shadow-sm'
                  : 'bg-white text-[#25282B] border-[#DFE4DA] hover:border-[#CBD2C4]'
              }`}
            >
              <Projector className="w-4 h-4" />
              <span>{projectorMode ? 'Projector Mode Active' : 'Enable Projector Mode'}</span>
            </button>

            <button
              onClick={() => handleLaunchModule(currentModuleId)}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold bg-[#F26B5B] hover:bg-[#e05847] text-white shadow-2xs transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Launch Module {currentMod.id}</span>
            </button>

            <button
              onClick={resetAllProgress}
              className="p-2 rounded-full bg-white border border-[#DFE4DA] text-[#647084] hover:text-[#F26B5B] hover:border-[#F26B5B] transition cursor-pointer"
              title="Reset Demo Data"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Timer & Timeline */}
        <div className="pt-4 border-t border-[#DFE4DA] grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="bg-[#F6F8F3] p-4 rounded-xl border border-[#DFE4DA] flex items-center justify-between">
            <div>
              <div className="text-[10px] text-[#647084] uppercase">Session Timer</div>
              <div className="text-2xl font-bold text-[#25282B]">
                {formatMinSec(timerSecondsRemaining)}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={timerRunning ? pauseTimer : startTimer}
                className="p-2 rounded-full bg-white border border-[#DFE4DA] text-[#25282B] hover:border-[#CBD2C4]"
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              </button>
              <button
                onClick={resetTimer}
                className="p-2 rounded-full bg-white border border-[#DFE4DA] text-[#647084] hover:text-[#25282B]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-[#F6F8F3] p-4 rounded-xl border border-[#DFE4DA] space-y-1.5">
            <div className="flex justify-between text-[#647084] text-[11px]">
              <span>CURRICULUM TIMELINE</span>
              <strong className="text-[#25282B]">{elapsedPercent}% ELAPSED</strong>
            </div>
            <div className="w-full bg-[#DFE4DA] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#0799BD] h-full transition-all duration-500"
                style={{ width: `${elapsedPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-[#647084]">
              <span>00:00 (Arrays)</span>
              <span>01:10 (Strings)</span>
              <span>02:00 (Contest)</span>
            </div>
          </div>

          <div className="bg-[#F6F8F3] p-4 rounded-xl border border-[#DFE4DA] flex items-center justify-between">
            <div>
              <div className="text-[10px] text-[#647084] uppercase">Target Duration</div>
              <div className="text-sm font-bold text-[#25282B]">120 Minutes</div>
            </div>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={customTimeInput}
                onChange={(e) => setCustomTimeInput(e.target.value)}
                className="w-14 bg-white border border-[#DFE4DA] px-2 py-1 rounded text-center text-[#25282B]"
              />
              <button
                onClick={() => setCustomDuration(Number(customTimeInput) || 120)}
                className="px-2 py-1 bg-white border border-[#DFE4DA] hover:border-[#CBD2C4] rounded text-[11px]"
              >
                Set min
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Active Module Card */}
      <div className="card-surface p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFE4DA] pb-4">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-[#0799BD]" />
            <h2 className="text-xl font-bold text-[#25282B]">
              Active Module {currentMod.id}: {currentMod.title}
            </h2>
            <span className="text-xs font-mono bg-[#F6F8F3] text-[#647084] px-3 py-1 rounded-full border border-[#DFE4DA]">
              {currentMod.targetDurationMinutes} mins ({currentMod.startMinutes}:00 - {currentMod.endMinutes}:00)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setHintsRevealed(!hintsRevealed)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition cursor-pointer ${
                hintsRevealed ? 'bg-[#E4F3F7] text-[#0799BD] border-[#0799BD]/40' : 'bg-white text-[#647084] border-[#DFE4DA]'
              }`}
            >
              {hintsRevealed ? 'Hints Visible' : 'Reveal Hints'}
            </button>
            <button
              onClick={() => setSolutionsRevealed(!solutionsRevealed)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition cursor-pointer ${
                solutionsRevealed ? 'bg-[#E4F3F7] text-[#0799BD] border-[#0799BD]/40' : 'bg-white text-[#647084] border-[#DFE4DA]'
              }`}
            >
              {solutionsRevealed ? 'Solution Visible' : 'Reveal Solution'}
            </button>
            <button
              onClick={() => handleLaunchModule(currentMod.id)}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#25282B] text-white hover:bg-[#3f4347] transition cursor-pointer"
            >
              <span>Jump to Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="bg-[#F6F8F3] p-5 rounded-2xl border border-[#DFE4DA] space-y-2">
            <span className="font-mono text-[#0799BD] font-semibold uppercase tracking-wider block">
              Teaching Objective &amp; Analogy
            </span>
            <p className="text-[#25282B] text-sm leading-relaxed">{currentMod.objective}</p>
            <div className="p-3 rounded-xl bg-[#FCEBE8] border border-[#F26B5B]/30 text-[#25282B] font-editorial italic text-sm">
              "{currentMod.analogy}"
            </div>
          </div>

          <div className="bg-[#F6F8F3] p-5 rounded-2xl border border-[#DFE4DA] space-y-2 font-mono">
            <div className="flex justify-between text-[#647084]">
              <span className="text-[#25282B] font-semibold uppercase">Complexity &amp; Common Bugs</span>
              <span>{currentMod.timeComplexity}</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-[#647084] text-[11px] pt-1">
              {currentMod.commonMistakes.map((m, idx) => (
                <li key={idx} className="text-[#F26B5B]">{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 10 Modules Schedule Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#25282B] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#0799BD]" />
          <span>Complete 2-Hour Curriculum (10 Modules)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CURRICULUM_MODULES.map((mod) => {
            const isCurrent = mod.id === currentModuleId;
            const isCompleted = completedModules.includes(mod.id);

            return (
              <div
                key={mod.id}
                onClick={() => setCurrentModuleId(mod.id)}
                className={`card-surface p-6 flex flex-col justify-between cursor-pointer ${
                  isCurrent ? 'ring-2 ring-[#25282B]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5 font-mono">
                    <span className="text-[#647084]">
                      Part {mod.id <= 5 ? '1 (Arrays)' : '2 (Strings)'} • {mod.code}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#F6F8F3] text-[#25282B] border border-[#DFE4DA]">
                      {mod.startMinutes}:00 - {mod.endMinutes}:00 ({mod.targetDurationMinutes}m)
                    </span>
                  </div>

                  <h4 className="font-bold text-base text-[#25282B] mt-1">
                    #{mod.id} {mod.title}
                  </h4>
                  <p className="text-xs text-[#647084] mt-1 line-clamp-2">
                    {mod.simpleExplanation}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#DFE4DA] flex items-center justify-between text-xs font-mono">
                  <span className={isCompleted ? 'text-[#0799BD] font-semibold' : 'text-[#647084]'}>
                    {isCompleted ? '✓ Covered' : 'Pending'}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLaunchModule(mod.id);
                    }}
                    className="flex items-center gap-1 text-[#F26B5B] font-semibold hover:underline"
                  >
                    <span>Teach Now</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
