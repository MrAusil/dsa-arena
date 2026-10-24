import { VisualizerStep } from '@/types';

export function generateRunningSumSteps(arr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];

  if (!arr || arr.length === 0) {
    steps.push({
      stepIndex: 0,
      description: 'Empty array. Running sum is empty.',
      arrayState: [],
      log: 'Array length is 0.'
    });
    return steps;
  }

  const running: number[] = new Array(arr.length).fill(0);
  running[0] = arr[0];

  steps.push({
    stepIndex: 0,
    description: `Base case: runningSum[0] = arr[0] = ${arr[0]}. The cumulative sum at the first element is simply the element itself.`,
    codeLine: 1,
    arrayState: [...running],
    pointers: { i: 0 },
    highlightedIndices: [0],
    accumulatedValue: running[0],
    log: `runningSum[0] = ${running[0]}`
  });

  for (let i = 1; i < arr.length; i++) {
    const prevSum = running[i - 1];
    const currVal = arr[i];
    running[i] = prevSum + currVal;

    steps.push({
      stepIndex: steps.length,
      description: `Index ${i}: runningSum[${i}] = runningSum[${i - 1}] (${prevSum}) + arr[${i}] (${currVal}) = ${running[i]}. Every step builds upon the previous cumulative sum!`,
      codeLine: 4,
      arrayState: [...running],
      pointers: { i, prev: i - 1 },
      comparedIndices: [i - 1],
      highlightedIndices: [i],
      accumulatedValue: running[i],
      log: `Step ${i}: ${prevSum} + ${currVal} = ${running[i]}`
    });
  }

  steps.push({
    stepIndex: steps.length,
    description: `Running sum completed! Final cumulative array: [${running.join(', ')}]. Time: O(n), Space: O(n) or O(1) in-place.`,
    codeLine: 7,
    arrayState: [...running],
    accumulatedValue: running[running.length - 1],
    log: `Running sum finished: [${running.join(', ')}]`
  });

  return steps;
}
