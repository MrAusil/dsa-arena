import { VisualizerStep } from '@/types';

export function generateVowelCountSteps(s: string): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const VOWELS = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);

  if (s.length === 0) {
    steps.push({
      stepIndex: 0,
      description: 'String is empty (""). Length is 0, so loop does not execute. Vowel count = 0.',
      codeLine: 1,
      stringState: s,
      vowelCount: 0,
      log: 'Empty string: 0 vowels.'
    });
    return steps;
  }

  let count = 0;

  steps.push({
    stepIndex: 0,
    description: `Initialize count = 0. We will iterate through all characters from index 0 to s.length() - 1 (${s.length - 1}) and inspect each character using s.charAt(i).`,
    codeLine: 2,
    stringState: s,
    vowelCount: 0,
    pointers: { i: 0 },
    log: `Starting vowel scan for "${s}".`
  });

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const isVowel = VOWELS.has(ch);

    steps.push({
      stepIndex: steps.length,
      description: `Index ${i}: Inspecting char '${ch}'. Checking if '${ch.toLowerCase()}' is in {a, e, i, o, u}. Condition: ${isVowel ? 'TRUE (Vowel found!)' : 'FALSE (Consonant, whitespace, or symbol)'}`,
      codeLine: 5,
      stringState: s,
      pointers: { i },
      highlightedIndices: isVowel ? [i] : undefined,
      comparedIndices: [i],
      vowelCount: count,
      isMatch: isVowel,
      log: `char '${ch}' -> ${isVowel ? 'Vowel' : 'Not vowel'}`
    });

    if (isVowel) {
      count++;
      steps.push({
        stepIndex: steps.length,
        description: `Incrementing vowel counter: count++ -> ${count}. Found '${ch}' at index ${i}.`,
        codeLine: 6,
        stringState: s,
        pointers: { i },
        highlightedIndices: [i],
        vowelCount: count,
        isMatch: true,
        log: `count incremented to ${count}`
      });
    }
  }

  steps.push({
    stepIndex: steps.length,
    description: `Loop finished! Scanned all ${s.length} characters. Total vowels found: ${count}. Time complexity: O(n), Auxiliary space: O(1).`,
    codeLine: 9,
    stringState: s,
    vowelCount: count,
    log: `Scan complete: ${count} vowels in "${s}".`
  });

  return steps;
}
