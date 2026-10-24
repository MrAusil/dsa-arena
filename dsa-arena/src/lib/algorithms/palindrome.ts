import { VisualizerStep } from '@/types';

export function generatePalindromeSteps(s: string): VisualizerStep[] {
  const steps: VisualizerStep[] = [];

  // Empty string check
  if (s.length === 0) {
    steps.push({
      stepIndex: 0,
      description: 'String is empty (""). By conventional mathematical & algorithmic definition, an empty string reads the same forwards and backwards, so it is a palindrome (true).',
      codeLine: 1,
      stringState: s,
      isMatch: true,
      log: 'Base case: empty string is a valid palindrome.'
    });
    return steps;
  }

  // Single character check
  if (s.length === 1) {
    steps.push({
      stepIndex: 0,
      description: `String has length 1 ("${s}"). Left = 0, Right = 0. Since left == right, loop terminates immediately. A single character is always a palindrome (true).`,
      codeLine: 4,
      stringState: s,
      pointers: { left: 0, right: 0 },
      highlightedIndices: [0],
      isMatch: true,
      log: 'Single char: always palindrome.'
    });
    return steps;
  }

  let left = 0;
  let right = s.length - 1;

  steps.push({
    stepIndex: 0,
    description: `Initialize two pointers: left = 0 (pointing to '${s[left]}') and right = s.length() - 1 = ${right} (pointing to '${s[right]}'). This algorithm performs exact character comparison with O(n) time and O(1) auxiliary space.`,
    codeLine: 2,
    stringState: s,
    pointers: { left, right },
    highlightedIndices: [left, right],
    log: `Initialized left=0 ('${s[left]}'), right=${right} ('${s[right]}')`
  });

  while (left < right) {
    const charL = s[left];
    const charR = s[right];
    const matches = charL === charR;

    steps.push({
      stepIndex: steps.length,
      description: `Comparing characters: s.charAt(${left}) ['${charL}'] == s.charAt(${right}) ['${charR}'] ? ${matches ? 'MATCH! Characters are identical.' : 'MISMATCH! Characters do not match.'}`,
      codeLine: 5,
      stringState: s,
      pointers: { left, right },
      comparedIndices: [left, right],
      highlightedIndices: [left, right],
      isMatch: matches,
      log: `Compared '${charL}' vs '${charR}' -> ${matches ? 'Matched' : 'Mismatched'}`
    });

    if (!matches) {
      steps.push({
        stepIndex: steps.length,
        description: `Mismatch detected at indices ${left} and ${right}! Because '${charL}' != '${charR}', "${s}" CANNOT be a palindrome. Returning false early.`,
        codeLine: 6,
        stringState: s,
        pointers: { left, right },
        comparedIndices: [left, right],
        isMatch: false,
        log: `Result: NOT a palindrome (false). Stopped after ${left + 1} comparisons.`
      });
      return steps;
    }

    left++;
    right--;

    steps.push({
      stepIndex: steps.length,
      description: `Characters matched, so advance pointers: left++ -> ${left}, right-- -> ${right}.`,
      codeLine: 9,
      stringState: s,
      pointers: { left, right },
      highlightedIndices: left <= right ? [left, right] : undefined,
      log: `Advancing pointers: left=${left}, right=${right}`
    });
  }

  steps.push({
    stepIndex: steps.length,
    description: `Termination: left (${left}) >= right (${right}). All mirrored character pairs matched successfully without contradiction! Result: "${s}" IS A PALINDROME (true). Time: O(n), Auxiliary space: O(1).`,
    codeLine: 13,
    stringState: s,
    pointers: { left, right },
    isMatch: true,
    log: `Result: IS a palindrome (true).`
  });

  return steps;
}
