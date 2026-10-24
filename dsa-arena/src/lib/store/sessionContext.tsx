'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type AppSection =
  | 'home'
  | 'instructor'
  | 'roadmap'
  | 'memory-lab'
  | 'algo-visualizer'
  | 'prefix-lab'
  | 'string-lab'
  | 'coding-studio'
  | 'practice-arena'
  | 'contest'
  | 'summary';

interface SessionContextType {
  activeSection: AppSection;
  setActiveSection: (sec: AppSection) => void;
  projectorMode: boolean;
  setProjectorMode: (val: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  // Timer state
  timerRunning: boolean;
  timerSecondsRemaining: number;
  timerDurationSeconds: number;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  setCustomDuration: (minutes: number) => void;
  // Module & Problem tracking
  currentModuleId: number;
  setCurrentModuleId: (id: number) => void;
  completedModules: number[];
  markModuleComplete: (id: number) => void;
  solvedProblemIds: string[];
  markProblemSolved: (id: string) => void;
  selectedProblemId: string;
  setSelectedProblemId: (id: string) => void;
  quizScores: { [quizId: string]: boolean };
  recordQuizAnswer: (quizId: string, isCorrect: boolean) => void;
  resetAllProgress: () => void;
  // Classroom sync
  sessionCode: string;
  isInstructorMode: boolean;
  setIsInstructorMode: (val: boolean) => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [projectorMode, setProjectorMode] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  // 120 minutes = 7200 seconds
  const [timerDurationSeconds, setTimerDurationSeconds] = useState<number>(120 * 60);
  const [timerSecondsRemaining, setTimerSecondsRemaining] = useState<number>(120 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const [currentModuleId, setCurrentModuleId] = useState<number>(1);
  const [completedModules, setCompletedModules] = useState<number[]>([1]);
  const [solvedProblemIds, setSolvedProblemIds] = useState<string[]>([]);
  const [selectedProblemId, setSelectedProblemId] = useState<string>('p1-print-array');
  const [quizScores, setQuizScores] = useState<{ [quizId: string]: boolean }>({});

  const [sessionCode] = useState<string>('DSA-BOOTCAMP-2026');
  const [isInstructorMode, setIsInstructorMode] = useState<boolean>(true);

  // Load progress from localStorage on client mount
  useEffect(() => {
    try {
      const savedModules = localStorage.getItem('dsa_arena_completed_modules');
      if (savedModules) setCompletedModules(JSON.parse(savedModules));

      const savedProblems = localStorage.getItem('dsa_arena_solved_problems');
      if (savedProblems) setSolvedProblemIds(JSON.parse(savedProblems));

      const savedQuizzes = localStorage.getItem('dsa_arena_quiz_scores');
      if (savedQuizzes) setQuizScores(JSON.parse(savedQuizzes));

      const savedProjector = localStorage.getItem('dsa_arena_projector');
      if (savedProjector) setProjectorMode(savedProjector === 'true');
    } catch {
      // Ignore localStorage exceptions in restrictive environments
    }
  }, []);

  // Timer tick effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerRunning && timerSecondsRemaining > 0) {
      interval = setInterval(() => {
        setTimerSecondsRemaining(prev => {
          if (prev <= 1) {
            setTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning, timerSecondsRemaining]);

  const startTimer = () => setTimerRunning(true);
  const pauseTimer = () => setTimerRunning(false);
  const resetTimer = () => {
    setTimerRunning(false);
    setTimerSecondsRemaining(timerDurationSeconds);
  };
  const setCustomDuration = (minutes: number) => {
    const totalSecs = minutes * 60;
    setTimerDurationSeconds(totalSecs);
    setTimerSecondsRemaining(totalSecs);
  };

  const markModuleComplete = (id: number) => {
    setCompletedModules(prev => {
      if (prev.includes(id)) return prev;
      const updated = [...prev, id];
      try {
        localStorage.setItem('dsa_arena_completed_modules', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const markProblemSolved = (id: string) => {
    setSolvedProblemIds(prev => {
      if (prev.includes(id)) return prev;
      const updated = [...prev, id];
      try {
        localStorage.setItem('dsa_arena_solved_problems', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const recordQuizAnswer = (quizId: string, isCorrect: boolean) => {
    setQuizScores(prev => {
      const updated = { ...prev, [quizId]: isCorrect };
      try {
        localStorage.setItem('dsa_arena_quiz_scores', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const resetAllProgress = () => {
    setCompletedModules([1]);
    setSolvedProblemIds([]);
    setQuizScores({});
    resetTimer();
    try {
      localStorage.removeItem('dsa_arena_completed_modules');
      localStorage.removeItem('dsa_arena_solved_problems');
      localStorage.removeItem('dsa_arena_quiz_scores');
    } catch {}
  };

  return (
    <SessionContext.Provider
      value={{
        activeSection,
        setActiveSection,
        projectorMode,
        setProjectorMode: (val: boolean) => {
          setProjectorMode(val);
          try {
            localStorage.setItem('dsa_arena_projector', String(val));
          } catch {}
        },
        reducedMotion,
        setReducedMotion,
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
        solvedProblemIds,
        markProblemSolved,
        selectedProblemId,
        setSelectedProblemId,
        quizScores,
        recordQuizAnswer,
        resetAllProgress,
        sessionCode,
        isInstructorMode,
        setIsInstructorMode
      }}
    >
      <div
        className={`${
          projectorMode
            ? 'projector-mode text-base lg:text-lg contrast-125'
            : ''
        } ${reducedMotion ? 'motion-reduce' : ''}`}
      >
        {children}
      </div>
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
}
