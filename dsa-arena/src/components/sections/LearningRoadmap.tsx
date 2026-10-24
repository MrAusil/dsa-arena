'use client';

import React, { useState } from 'react';
import { useSession } from '@/lib/store/sessionContext';
import { CURRICULUM_MODULES } from '@/lib/modules/curriculum';
import { Stickman } from '@/components/stickman/Stickman';
import { CurriculumModule, QuizQuestion } from '@/types';
import {
  Map,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Code2,
  ChevronRight,
  ExternalLink,
  Award,
  Sparkles,
  AlertCircle
} from 'lucide-react';

export const LearningRoadmap: React.FC = () => {
  const {
    currentModuleId,
    setCurrentModuleId,
    completedModules,
    markModuleComplete,
    setActiveSection,
    recordQuizAnswer
  } = useSession();

  const [selectedModId, setSelectedModId] = useState<number>(currentModuleId);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<{ [qId: string]: number }>({});

  const activeMod: CurriculumModule =
    CURRICULUM_MODULES.find(m => m.id === selectedModId) || CURRICULUM_MODULES[0];

  const handleSelectQuizOption = (q: QuizQuestion, optIdx: number) => {
    setSelectedQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }));
    const isCorrect = optIdx === q.correctIndex;
    recordQuizAnswer(q.id, isCorrect);
  };

  const handleLaunchLab = (modId: number) => {
    markModuleComplete(modId);
    if (modId === 1 || modId === 5) setActiveSection('memory-lab');
    else if (modId === 2 || modId === 3) setActiveSection('algo-visualizer');
    else if (modId === 4) setActiveSection('prefix-lab');
    else if (modId >= 6 && modId <= 9) setActiveSection('string-lab');
    else setActiveSection('contest');
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Header Banner */}
      <div className="card-surface p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#0799BD] font-mono text-xs font-semibold">
            <Map className="w-4 h-4" />
            <span>DAY 3 MASTERY CURRICULUM (10 MODULES)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25282B] tracking-tight">
            Learning Roadmap &amp; Concept Checks
          </h1>
          <p className="text-sm font-editorial text-[#647084] max-w-xl">
            Progress step by step from fundamental array contiguous storage to two-pointer string manipulation and prefix sums.
          </p>
        </div>

        <div className="bg-[#F6F8F3] p-4 rounded-2xl border border-[#DFE4DA] font-mono text-xs min-w-[200px]">
          <div className="flex justify-between text-[#647084] mb-1.5">
            <span>Progress:</span>
            <strong className="text-[#25282B]">{completedModules.length} / 10 Modules</strong>
          </div>
          <div className="w-full bg-[#DFE4DA] h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#0799BD] h-full transition-all duration-500"
              style={{ width: `${(completedModules.length / 10) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* 10-Module Interactive Step Map */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
        {CURRICULUM_MODULES.map((m) => {
          const isSelected = selectedModId === m.id;
          const isDone = completedModules.includes(m.id);

          return (
            <button
              key={m.id}
              onClick={() => setSelectedModId(m.id)}
              className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-white border-[#25282B] shadow-sm ring-1 ring-[#25282B]'
                  : isDone
                  ? 'bg-white border-[#0799BD]/40 text-[#25282B]'
                  : 'bg-white/80 border-[#DFE4DA] text-[#647084] hover:text-[#25282B] hover:border-[#CBD2C4]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-[#0799BD]">#{m.id}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-[#0799BD]" />}
              </div>
              <span className="font-semibold text-[#25282B] text-xs truncate block">
                {m.title}
              </span>
              <span className="text-[10px] text-[#647084] mt-2 block">
                {m.targetDurationMinutes} mins
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Module Detail */}
      {activeMod && (
        <div className="card-surface p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE4DA] pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#0799BD] mb-1">
                <span>Part {activeMod.id <= 5 ? '1: Arrays' : '2: Strings'}</span>
                <span>•</span>
                <span>{activeMod.startMinutes}:00 - {activeMod.endMinutes}:00 ({activeMod.targetDurationMinutes}m)</span>
              </div>
              <h2 className="text-2xl font-bold text-[#25282B]">
                Module {activeMod.id}: {activeMod.title}
              </h2>
            </div>

            <button
              onClick={() => handleLaunchLab(activeMod.id)}
              className="flex items-center gap-2 px-4 py-2 rounded-full font-semibold bg-[#25282B] hover:bg-[#3f4347] text-white text-xs font-mono transition cursor-pointer"
            >
              <span>Launch Interactive Lab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Simple Explanation & Analogy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#F6F8F3] p-5 rounded-2xl border border-[#DFE4DA] space-y-2">
              <span className="text-xs font-mono text-[#0799BD] uppercase font-semibold block">
                Objective &amp; Explanation
              </span>
              <p className="text-[#25282B] text-sm leading-relaxed">
                {activeMod.simpleExplanation}
              </p>
              <div className="text-xs font-mono text-[#647084] pt-2">
                Goal: {activeMod.objective}
              </div>
            </div>

            <div className="bg-[#FCEBE8] p-5 rounded-2xl border border-[#F26B5B]/30 space-y-2 flex items-start gap-4">
              <Stickman pose="teaching" accentColor="#F26B5B" width={60} height={80} className="shrink-0" />
              <div>
                <span className="text-xs font-mono text-[#F26B5B] uppercase font-semibold block">
                  Classroom Analogy
                </span>
                <p className="text-[#25282B] text-sm leading-relaxed font-editorial italic pt-1">
                  "{activeMod.analogy}"
                </p>
              </div>
            </div>
          </div>

          {/* Java Code Example */}
          <div className="bg-[#F6F8F3] border border-[#DFE4DA] rounded-2xl p-5 font-mono text-xs space-y-2">
            <div className="flex items-center justify-between text-[#647084] pb-2 border-b border-[#DFE4DA]">
              <span className="flex items-center gap-1.5 font-bold text-[#25282B]">
                <Code2 className="w-4 h-4 text-[#0799BD]" />
                Java Code Template
              </span>
              <span>{activeMod.timeComplexity}</span>
            </div>
            <pre className="text-[#25282B] leading-relaxed overflow-x-auto py-1">
              {activeMod.javaCode}
            </pre>
          </div>

          {/* Quick Knowledge Check Quizzes */}
          <div className="space-y-4 pt-2">
            <h3 className="font-bold text-[#25282B] text-base font-mono flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#0799BD]" />
              <span>Quick Knowledge Check ({activeMod.quickKnowledgeCheck.length} Questions)</span>
            </h3>

            <div className="space-y-4">
              {activeMod.quickKnowledgeCheck.map((q) => {
                const userChoice = selectedQuizAnswers[q.id];
                const hasAnswered = userChoice !== undefined;
                const isCorrect = userChoice === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="bg-[#F6F8F3] p-5 rounded-2xl border border-[#DFE4DA] space-y-3 font-mono text-xs"
                  >
                    <div className="font-semibold text-[#25282B] text-sm">
                      {q.question}
                    </div>

                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = userChoice === optIdx;
                        const isThisCorrect = q.correctIndex === optIdx;

                        let btnStyle = 'bg-white border-[#DFE4DA] text-[#25282B] hover:border-[#CBD2C4]';
                        if (hasAnswered) {
                          if (isThisCorrect) {
                            btnStyle = 'bg-[#E4F3F7] border-[#0799BD] text-[#0799BD] font-bold';
                          } else if (isChosen) {
                            btnStyle = 'bg-[#FCEBE8] border-[#F26B5B] text-[#F26B5B] line-through';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={hasAnswered}
                            onClick={() => handleSelectQuizOption(q, optIdx)}
                            className={`w-full p-3 rounded-xl border text-left text-xs transition flex items-center justify-between cursor-pointer ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {hasAnswered && isThisCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-[#0799BD]" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div className={`p-3.5 rounded-xl border text-[11px] ${
                        isCorrect
                          ? 'bg-[#E4F3F7] border-[#0799BD]/40 text-[#0799BD]'
                          : 'bg-[#FCEBE8] border-[#F26B5B]/40 text-[#F26B5B]'
                      }`}>
                        <strong>{isCorrect ? '✓ Correct!' : 'Explanation:'}</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
