import assert from 'node:assert';
import { generateMinMaxSteps } from '../algorithms/minmax';
import { generateReverseSteps } from '../algorithms/reverse';
import { generateRunningSumSteps } from '../algorithms/runningSum';
import { generatePrefixSumBuildSteps, computeRangeSum } from '../algorithms/prefixSum';
import { generatePalindromeSteps } from '../algorithms/palindrome';
import { generateVowelCountSteps } from '../algorithms/vowelCount';
import { generateWordCountSteps } from '../algorithms/wordCount';
import { evaluateStringOperation } from '../algorithms/stringMethods';
import { executeJavaCode, evaluateSubmission } from '../execution/adapter';
import { PROBLEMS } from '../problems/bank';

console.log('=== STARTING DSA ARENA ALGORITHM & ADAPTER TEST SUITE ===');

// 1. Min / Max Algorithm Tests
console.log('Testing Min / Max:');
{
  // Empty input
  const emptyRes = generateMinMaxSteps([]);
  assert.strictEqual(emptyRes[0].arrayState?.length, 0);

  // Single element
  const singleRes = generateMinMaxSteps([42]);
  const lastSingle = singleRes[singleRes.length - 1];
  assert.strictEqual(lastSingle.minVal, 42);
  assert.strictEqual(lastSingle.maxVal, 42);

  // Duplicates
  const dupRes = generateMinMaxSteps([7, 7, 7]);
  assert.strictEqual(dupRes[dupRes.length - 1].minVal, 7);
  assert.strictEqual(dupRes[dupRes.length - 1].maxVal, 7);

  // Negative values - critical test to ensure NOT initialized with 0
  const negRes = generateMinMaxSteps([-10, -25, -5, -30]);
  const lastNeg = negRes[negRes.length - 1];
  assert.strictEqual(lastNeg.minVal, -30);
  assert.strictEqual(lastNeg.maxVal, -5, 'Max of negative array must be -5, NOT 0!');

  // Already sorted
  const sortedRes = generateMinMaxSteps([1, 2, 3, 4, 5]);
  assert.strictEqual(sortedRes[sortedRes.length - 1].minVal, 1);
  assert.strictEqual(sortedRes[sortedRes.length - 1].maxVal, 5);

  // Reverse sorted
  const revSortedRes = generateMinMaxSteps([50, 40, 30, 20]);
  assert.strictEqual(revSortedRes[revSortedRes.length - 1].minVal, 20);
  assert.strictEqual(revSortedRes[revSortedRes.length - 1].maxVal, 50);

  // Mixed positive and negative
  const mixedRes = generateMinMaxSteps([-12, 5, 27, -3, 18]);
  assert.strictEqual(mixedRes[mixedRes.length - 1].minVal, -12);
  assert.strictEqual(mixedRes[mixedRes.length - 1].maxVal, 27);

  console.log('  ✓ Min / Max passed all 7 edge case suites');
}

// 2. Reverse Two Pointers In-Place Tests
console.log('Testing Two-Pointer Array Reversal:');
{
  // Empty input
  const emptySteps = generateReverseSteps([]);
  assert.strictEqual(emptySteps[0].arrayState?.length, 0);

  // Single element
  const singleSteps = generateReverseSteps([9]);
  assert.deepStrictEqual(singleSteps[singleSteps.length - 1].arrayState, [9]);

  // Even length
  const evenSteps = generateReverseSteps([10, 20, 30, 40]);
  assert.deepStrictEqual(evenSteps[evenSteps.length - 1].arrayState, [40, 30, 20, 10]);

  // Odd length
  const oddSteps = generateReverseSteps([1, 2, 3, 4, 5]);
  assert.deepStrictEqual(oddSteps[oddSteps.length - 1].arrayState, [5, 4, 3, 2, 1]);

  // Mixed with negatives
  const mixSteps = generateReverseSteps([-5, 0, 12, -99]);
  assert.deepStrictEqual(mixSteps[mixSteps.length - 1].arrayState, [-99, 12, 0, -5]);

  console.log('  ✓ Two-Pointer Reversal passed all edge case suites');
}

// 3. Running Sum & Prefix Sum Range Queries Tests
console.log('Testing Running Sum & Prefix Sum:');
{
  const runSteps = generateRunningSumSteps([2, 4, 1, 5]);
  assert.deepStrictEqual(runSteps[runSteps.length - 1].arrayState, [2, 6, 7, 12]);

  // Prefix Sum [2, 4, 1, 5, 3] -> [2, 6, 7, 12, 15]
  const arr = [2, 4, 1, 5, 3];
  const pref = [2, 6, 7, 12, 15];

  // Range Query L = 0 (Base Case: sum(0, 4))
  const q0 = computeRangeSum(arr, pref, 0, 4);
  assert.strictEqual(q0.result, 15);
  assert.strictEqual(q0.formula, 'sum(0, R) = prefix[R]');

  // Range Query L > 0 (sum(1, 3) = 4 + 1 + 5 = 10)
  const q1 = computeRangeSum(arr, pref, 1, 3);
  assert.strictEqual(q1.result, 10);
  assert.strictEqual(q1.formula, 'sum(L, R) = prefix[R] - prefix[L - 1]');

  // Single element range sum(2, 2) = 1
  const q2 = computeRangeSum(arr, pref, 2, 2);
  assert.strictEqual(q2.result, 1);

  console.log('  ✓ Prefix Sum & O(1) range queries passed (including L=0 boundary test)');
}

// 4. Palindrome Detection Tests
console.log('Testing Palindrome Detection:');
{
  // Empty string
  const empSteps = generatePalindromeSteps('');
  assert.strictEqual(empSteps[empSteps.length - 1].isMatch, true);

  // Single character
  const singleSteps = generatePalindromeSteps('a');
  assert.strictEqual(singleSteps[singleSteps.length - 1].isMatch, true);

  // Valid palindromes
  for (const word of ['madam', 'level', 'racecar', 'noon']) {
    const s = generatePalindromeSteps(word);
    assert.strictEqual(s[s.length - 1].isMatch, true, `Expected ${word} to be palindrome`);
  }

  // Non-palindromes
  for (const word of ['hello', 'world', 'java']) {
    const s = generatePalindromeSteps(word);
    assert.strictEqual(s[s.length - 1].isMatch, false, `Expected ${word} NOT to be palindrome`);
  }

  console.log('  ✓ Palindrome detection passed all 7 edge case suites');
}

// 5. Vowel Counting Tests
console.log('Testing Vowel Counting:');
{
  const s1 = generateVowelCountSteps('Hello World');
  assert.strictEqual(s1[s1.length - 1].vowelCount, 3);

  const s2 = generateVowelCountSteps('Education');
  assert.strictEqual(s2[s2.length - 1].vowelCount, 5);

  const s3 = generateVowelCountSteps('rhythm');
  assert.strictEqual(s3[s3.length - 1].vowelCount, 0);

  const s4 = generateVowelCountSteps('');
  assert.strictEqual(s4[s4.length - 1].vowelCount, 0);

  const s5 = generateVowelCountSteps('AEIOUaeiou');
  assert.strictEqual(s5[s5.length - 1].vowelCount, 10);

  console.log('  ✓ Vowel counter passed case-insensitive and no-vowel tests');
}

// 6. Word Counting Tests
console.log('Testing Word Counting:');
{
  const w1 = generateWordCountSteps('Java is fun to learn');
  assert.strictEqual(w1.comparison.robustTrimSplitCount, 5);
  assert.strictEqual(w1.comparison.manualLoopCount, 5);

  // Leading, trailing, and multiple spaces
  const w2 = generateWordCountSteps('   Arrays   and   Strings  ');
  assert.strictEqual(w2.comparison.robustTrimSplitCount, 3);
  assert.strictEqual(w2.comparison.manualLoopCount, 3);

  // Empty string
  const w3 = generateWordCountSteps('');
  assert.strictEqual(w3.comparison.robustTrimSplitCount, 0);
  assert.strictEqual(w3.comparison.manualLoopCount, 0);

  // Whitespace only
  const w4 = generateWordCountSteps('      ');
  assert.strictEqual(w4.comparison.robustTrimSplitCount, 0);
  assert.strictEqual(w4.comparison.manualLoopCount, 0);

  console.log('  ✓ Robust word counting passed repeated spaces and empty string tests');
}

// 7. String Methods and Substring Boundary Tests
console.log('Testing String Methods & Substrings:');
{
  const sub1 = evaluateStringOperation('HELLO', 'substring2', { start: 1, end: 4 });
  assert.strictEqual(sub1.returnedValue, '"ELL"');
  assert.strictEqual(sub1.isSuccess, true);

  // Substring index bounds check
  const subErr = evaluateStringOperation('HELLO', 'substring2', { start: 2, end: 10 });
  assert.strictEqual(subErr.isSuccess, false);
  assert.ok(subErr.error?.includes('StringIndexOutOfBoundsException'));

  // Content vs Reference comparison
  const eqRes = evaluateStringOperation('hello', 'equals', { other: 'hello' });
  assert.strictEqual(eqRes.returnedValue, 'true');

  console.log('  ✓ String methods & substring boundary tests passed');
}

// 8. Problem Bank & Execution Engine Verification (All 15 Problems)
console.log('Testing Problem Bank & Deterministic Execution Adapter:');
async function runProblemTests() {
  assert.strictEqual(PROBLEMS.length, 15, 'Problem bank must contain at least 15 complete problems');

  for (const prob of PROBLEMS) {
    const sub = await evaluateSubmission(prob.solutionCode, prob);
    assert.strictEqual(
      sub.status,
      'Accepted',
      `Problem ${prob.id} (${prob.title}) failed reference verification! Output:\n${sub.output}`
    );
    assert.strictEqual(
      sub.passedCount,
      prob.testCases.length,
      `Problem ${prob.id} did not pass all test cases`
    );
  }

  console.log(`  ✓ All 15 problems passed automated submission test verification!`);
  console.log('=== ALL AUTOMATED TESTS PASSED SUCCESSFULLY ===');
}

runProblemTests().catch(err => {
  console.error('Test Suite Failed:', err);
  process.exit(1);
});
