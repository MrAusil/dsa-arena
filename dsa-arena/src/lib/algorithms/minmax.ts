import { VisualizerStep } from '@/types';

export function generateMinMaxSteps(arr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];

  if (!arr || arr.length === 0) {
    steps.push({
      stepIndex: 0,
      description: 'Array is empty. Handle boundary check: cannot access arr[0].',
      codeLine: 1,
      arrayState: [],
      log: 'Edge case handled: Array length is 0. Accessing arr[0] would throw ArrayIndexOutOfBoundsException.'
    });
    return steps;
  }

  let minVal = arr[0];
  let maxVal = arr[0];
  let compCount = 0;

  steps.push({
    stepIndex: 0,
    description: `Initialize min = arr[0] (${minVal}) and max = arr[0] (${maxVal}). Notice we initialize with arr[0], NOT 0! If we used 0, all-negative arrays would give wrong max 0, and all-positive arrays might give wrong min 0.`,
    codeLine: 1,
    arrayState: [...arr],
    highlightedIndices: [0],
    minVal,
    maxVal,
    pointers: { i: 0 },
    log: `Initialized: min = ${minVal}, max = ${maxVal} from index 0.`
  });

  for (let i = 1; i < arr.length; i++) {
    const current = arr[i];

    // Step comparing with min
    compCount++;
    const isNewMin = current < minVal;
    steps.push({
      stepIndex: steps.length,
      description: `Index ${i} (value ${current}): Checking if arr[${i}] < min (${current} < ${minVal}). ${isNewMin ? 'Yes! New minimum found.' : 'No.'}`,
      codeLine: 4,
      arrayState: [...arr],
      comparedIndices: [i],
      highlightedIndices: isNewMin ? [i] : undefined,
      minVal,
      maxVal,
      pointers: { i },
      log: `Comparison #${compCount}: ${current} < ${minVal} -> ${isNewMin}`
    });

    if (isNewMin) {
      minVal = current;
      steps.push({
        stepIndex: steps.length,
        description: `Updated min = ${minVal}.`,
        codeLine: 5,
        arrayState: [...arr],
        highlightedIndices: [i],
        minVal,
        maxVal,
        pointers: { i },
        log: `min updated to ${minVal}`
      });
    }

    // Step comparing with max
    compCount++;
    const isNewMax = current > maxVal;
    steps.push({
      stepIndex: steps.length,
      description: `Index ${i} (value ${current}): Checking if arr[${i}] > max (${current} > ${maxVal}). ${isNewMax ? 'Yes! New maximum found.' : 'No.'}`,
      codeLine: 7,
      arrayState: [...arr],
      comparedIndices: [i],
      highlightedIndices: isNewMax ? [i] : undefined,
      minVal,
      maxVal,
      pointers: { i },
      log: `Comparison #${compCount}: ${current} > ${maxVal} -> ${isNewMax}`
    });

    if (isNewMax) {
      maxVal = current;
      steps.push({
        stepIndex: steps.length,
        description: `Updated max = ${maxVal}.`,
        codeLine: 8,
        arrayState: [...arr],
        highlightedIndices: [i],
        minVal,
        maxVal,
        pointers: { i },
        log: `max updated to ${maxVal}`
      });
    }
  }

  steps.push({
    stepIndex: steps.length,
    description: `Traversal complete! Final Minimum = ${minVal}, Final Maximum = ${maxVal}. Total comparisons made: ${compCount}. Time complexity: O(n), Auxiliary space: O(1).`,
    codeLine: 10,
    arrayState: [...arr],
    minVal,
    maxVal,
    log: `Done! min = ${minVal}, max = ${maxVal}`
  });

  return steps;
}
