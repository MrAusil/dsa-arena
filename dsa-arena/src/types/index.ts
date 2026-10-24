export type Difficulty = 'Beginner' | 'Intermediate' | 'Contest Ready';

export type TopicCategory = 'Array Foundations' | 'Two Pointers' | 'Prefix Sum' | '2D Arrays' | 'String Basics' | 'String Algorithms';

export interface VisualizerStep {
  stepIndex: number;
  description: string;
  codeLine?: number;
  arrayState?: number[];
  matrixState?: number[][];
  stringState?: string;
  pointers?: { [key: string]: number | { row: number; col: number } };
  comparedIndices?: number[];
  swappedIndices?: [number, number];
  highlightedIndices?: number[];
  activeRange?: [number, number];
  accumulatedValue?: number | string;
  minVal?: number;
  maxVal?: number;
  vowelCount?: number;
  wordCount?: number;
  isMatch?: boolean | null;
  log?: string;
}

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
  explanation?: string;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  category: TopicCategory;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  starterCode: string;
  solutionCode: string;
  hints: string[];
  timeComplexity: string;
  spaceComplexity: string;
  testCases: TestCase[];
}

export interface Submission {
  id: string;
  problemId: string;
  timestamp: number;
  status: 'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded' | 'Compilation Error' | 'Runtime Error';
  output: string;
  passedCount: number;
  totalCount: number;
  code: string;
  executionTimeMs: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  analogy?: string;
  concept: string;
}

export interface CurriculumModule {
  id: number;
  code: string;
  title: string;
  targetDurationMinutes: number;
  startMinutes: number;
  endMinutes: number;
  objective: string;
  analogy: string;
  simpleExplanation: string;
  javaCode: string;
  traceTable?: {
    headers: string[];
    rows: (string | number)[][];
  };
  timeComplexity: string;
  spaceComplexity: string;
  commonMistakes: string[];
  quickKnowledgeCheck: QuizQuestion[];
  exercises: string[]; // problem IDs
}
