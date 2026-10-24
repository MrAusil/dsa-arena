import { VisualizerStep } from '@/types';

export function generatePrefixSumBuildSteps(arr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];

  if (!arr || arr.length === 0) {
    steps.push({
      stepIndex: 0,
      description: 'Empty array. Prefix sum array is empty.',
      arrayState: [],
      log: 'Array is empty.'
    });
    return steps;
  }

  const prefix: number[] = new Array(arr.length).fill(0);
  prefix[0] = arr[0];

  steps.push({
    stepIndex: 0,
    description: `Preprocessing Step: prefix[0] = arr[0] = ${arr[0]}. Precomputing this table takes O(n) once, allowing any future range sum query [L, R] to be answered in O(1)!`,
    codeLine: 1,
    arrayState: [...prefix],
    pointers: { i: 0 },
    highlightedIndices: [0],
    accumulatedValue: prefix[0],
    log: `prefix[0] = ${prefix[0]}`
  });

  for (let i = 1; i < arr.length; i++) {
    const prevPrefix = prefix[i - 1];
    const currElement = arr[i];
    prefix[i] = prevPrefix + currElement;

    steps.push({
      stepIndex: steps.length,
      description: `Formula: prefix[${i}] = prefix[${i - 1}] (${prevPrefix}) + arr[${i}] (${currElement}) = ${prefix[i]}.`,
      codeLine: 4,
      arrayState: [...prefix],
      pointers: { i, 'i-1': i - 1 },
      comparedIndices: [i - 1],
      highlightedIndices: [i],
      accumulatedValue: prefix[i],
      log: `prefix[${i}] = ${prefix[i]}`
    });
  }

  steps.push({
    stepIndex: steps.length,
    description: `Prefix array build complete: [${prefix.join(', ')}]. Now you can query sum(L, R) in O(1) time without looping!`,
    codeLine: 6,
    arrayState: [...prefix],
    log: `Preprocessing completed: O(n) time, O(n) space.`
  });

  return steps;
}

export interface RangeQueryExplanation {
  L: number;
  R: number;
  formula: string;
  calcSteps: string[];
  result: number;
  prefixArray: number[];
  originalArray: number[];
}

export function computeRangeSum(
  originalArr: number[],
  prefixArr: number[],
  L: number,
  R: number
): RangeQueryExplanation {
  if (L < 0 || R >= originalArr.length || L > R) {
    return {
      L,
      R,
      formula: 'Invalid range indices',
      calcSteps: ['Constraint error: Must satisfy 0 <= L <= R < array.length'],
      result: 0,
      prefixArray: prefixArr,
      originalArray: originalArr
    };
  }

  if (L === 0) {
    const result = prefixArr[R];
    return {
      L,
      R,
      formula: 'sum(0, R) = prefix[R]',
      calcSteps: [
        `Because L == 0, the sum from index 0 to ${R} is directly captured in prefix[${R}].`,
        `sum(0, ${R}) = prefix[${R}] = ${result}`,
        `No subtraction needed since no prefix elements before index 0 need to be excluded!`
      ],
      result,
      prefixArray: prefixArr,
      originalArray: originalArr
    };
  } else {
    const totalToR = prefixArr[R];
    const prefixBeforeL = prefixArr[L - 1];
    const result = totalToR - prefixBeforeL;
    return {
      L,
      R,
      formula: `sum(L, R) = prefix[R] - prefix[L - 1]`,
      calcSteps: [
        `Prefix sum up to R (${R}): prefix[${R}] = ${totalToR} (sums arr[0...${R}])`,
        `Prefix sum before L (${L - 1}): prefix[${L - 1}] = ${prefixBeforeL} (sums arr[0...${L - 1}])`,
        `Subtract excluded portion: ${totalToR} - ${prefixBeforeL} = ${result}`,
        `Result: sum(arr[${L}...${R}]) = ${result} in instantaneous O(1) time!`
      ],
      result,
      prefixArray: prefixArr,
      originalArray: originalArr
    };
  }
}
