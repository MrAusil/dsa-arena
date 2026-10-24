import { VisualizerStep } from '@/types';

export function generateReverseSteps(initialArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...initialArr];

  if (arr.length === 0) {
    steps.push({
      stepIndex: 0,
      description: 'Array is empty (length = 0). Nothing to reverse. Left and right pointers cannot be placed.',
      codeLine: 1,
      arrayState: [],
      log: 'Edge case: empty array reversed is empty array.'
    });
    return steps;
  }

  if (arr.length === 1) {
    steps.push({
      stepIndex: 0,
      description: 'Array has 1 element. Left = 0, Right = 0. Since left == right, loop condition (left < right) is false immediately. Array remains unchanged.',
      codeLine: 4,
      arrayState: [...arr],
      pointers: { left: 0, right: 0 },
      log: 'Single element array: already reversed in O(1).'
    });
    return steps;
  }

  let left = 0;
  let right = arr.length - 1;

  steps.push({
    stepIndex: 0,
    description: `Initialize two pointers: left = 0 (points to ${arr[left]}) and right = arr.length - 1 = ${right} (points to ${arr[right]}). In-place reversal uses O(1) auxiliary space without allocating a second array!`,
    codeLine: 1,
    arrayState: [...arr],
    pointers: { left, right },
    highlightedIndices: [left, right],
    log: `Initialized left=0 (${arr[left]}), right=${right} (${arr[right]})`
  });

  while (left < right) {
    // Condition check
    steps.push({
      stepIndex: steps.length,
      description: `Loop condition check: left (${left}) < right (${right}) is TRUE. We need to swap arr[${left}] (${arr[left]}) and arr[${right}] (${arr[right]}).`,
      codeLine: 4,
      arrayState: [...arr],
      pointers: { left, right },
      comparedIndices: [left, right],
      log: `Condition left < right holds (${left} < ${right}). Preparing swap.`
    });

    // Swap operation
    const temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    steps.push({
      stepIndex: steps.length,
      description: `Swapped: temp = arr[${left}]; arr[${left}] = arr[${right}]; arr[${right}] = temp. Values swapped between indices ${left} and ${right}!`,
      codeLine: 5,
      arrayState: [...arr],
      pointers: { left, right },
      swappedIndices: [left, right],
      highlightedIndices: [left, right],
      log: `Swapped index ${left} (${arr[left]}) <-> index ${right} (${arr[right]})`
    });

    // Pointer movement
    left++;
    right--;

    steps.push({
      stepIndex: steps.length,
      description: `Pointers advance: left++ -> ${left}, right-- -> ${right}. Shrinking the unreversed window.`,
      codeLine: 8,
      arrayState: [...arr],
      pointers: { left, right },
      highlightedIndices: left <= right ? [left, right] : undefined,
      log: `Updated pointers: left=${left}, right=${right}`
    });
  }

  steps.push({
    stepIndex: steps.length,
    description: `Termination: left (${left}) >= right (${right}). The two pointers have met or crossed. Array is completely reversed in-place! Time: O(n/2) = O(n), Space: O(1).`,
    codeLine: 10,
    arrayState: [...arr],
    pointers: { left, right },
    log: `Reversal complete. Final array: [${arr.join(', ')}]`
  });

  return steps;
}
