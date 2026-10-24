import { VisualizerStep } from '@/types';

export interface WordCountComparison {
  inputString: string;
  naiveCount: number; // fails on multiple spaces
  robustTrimSplitCount: number;
  manualLoopCount: number;
  tokenList: string[];
  explanation: string;
}

export function generateWordCountSteps(s: string): { steps: VisualizerStep[]; comparison: WordCountComparison } {
  const steps: VisualizerStep[] = [];

  // Manual loop state machine step-by-step
  let inWord = false;
  let wordCount = 0;
  const wordsFound: string[] = [];
  let currentWordBuffer = '';

  steps.push({
    stepIndex: 0,
    description: `Analyzing input string: "${s}". Length = ${s.length}. Note that simplistic solutions like "counting spaces + 1" fail horribly on empty strings (""), leading spaces ("  hello"), trailing spaces, or multiple spaces between words ("a    b").`,
    codeLine: 1,
    stringState: s,
    wordCount: 0,
    log: `Starting robust word counting on "${s}".`
  });

  if (s.length === 0) {
    steps.push({
      stepIndex: 1,
      description: 'String is empty (""). Total words = 0.',
      codeLine: 2,
      stringState: s,
      wordCount: 0,
      log: 'Word count: 0.'
    });
  } else {
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      const isSpace = /\s/.test(ch);

      if (!isSpace) {
        currentWordBuffer += ch;
        if (!inWord) {
          // Transition: whitespace -> inside word
          inWord = true;
          wordCount++;
          steps.push({
            stepIndex: steps.length,
            description: `Index ${i} ('${ch}'): Transition from whitespace/boundary into a new word! inWord becomes true, wordCount++ -> ${wordCount}.`,
            codeLine: 6,
            stringState: s,
            pointers: { i },
            highlightedIndices: [i],
            wordCount,
            log: `Word #${wordCount} started with '${ch}' at index ${i}`
          });
        } else {
          steps.push({
            stepIndex: steps.length,
            description: `Index ${i} ('${ch}'): Continuing current word "${currentWordBuffer}". inWord remains true.`,
            codeLine: 8,
            stringState: s,
            pointers: { i },
            highlightedIndices: [i],
            wordCount,
            log: `Continuing word: ${currentWordBuffer}`
          });
        }
      } else {
        // Space encountered
        if (inWord) {
          wordsFound.push(currentWordBuffer);
          currentWordBuffer = '';
          inWord = false;
          steps.push({
            stepIndex: steps.length,
            description: `Index ${i} (whitespace): Word boundary reached! Word completed. inWord becomes false. Waiting for the next non-space character.`,
            codeLine: 10,
            stringState: s,
            pointers: { i },
            wordCount,
            log: `Word completed at space index ${i}`
          });
        } else {
          steps.push({
            stepIndex: steps.length,
            description: `Index ${i} (whitespace): Consecutive or leading whitespace ignored. inWord remains false.`,
            codeLine: 12,
            stringState: s,
            pointers: { i },
            wordCount,
            log: `Ignoring extra whitespace at index ${i}`
          });
        }
      }
    }

    if (inWord && currentWordBuffer.length > 0) {
      wordsFound.push(currentWordBuffer);
    }
  }

  // Java split approach comparison
  const trimmed = s.trim();
  const tokens = trimmed.length === 0 ? [] : trimmed.split(/\s+/);
  const naiveCount = s.length === 0 ? 0 : s.split(' ').length;

  steps.push({
    stepIndex: steps.length,
    description: `Word counting completed! Total valid words: ${wordCount}. Java idiomatic approach: s.trim().isEmpty() ? 0 : s.trim().split("\\\\s+").length. Words: [${tokens.map(t => `"${t}"`).join(', ')}].`,
    codeLine: 15,
    stringState: s,
    wordCount,
    log: `Finished: ${wordCount} words detected.`
  });

  return {
    steps,
    comparison: {
      inputString: s,
      naiveCount,
      robustTrimSplitCount: tokens.length,
      manualLoopCount: wordCount,
      tokenList: tokens,
      explanation: `Naive space counting reported ${naiveCount} words (incorrect if spaces are repeated or at ends). The robust regex and state machine methods correctly report ${tokens.length} words.`
    }
  };
}
