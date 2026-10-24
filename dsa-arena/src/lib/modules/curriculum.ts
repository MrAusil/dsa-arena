import { CurriculumModule } from '@/types';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  // MODULE 1
  {
    id: 1,
    code: 'MOD-01',
    title: 'Array Foundations & Memory Model',
    targetDurationMinutes: 15,
    startMinutes: 0,
    endMinutes: 15,
    objective: 'Understand 0-based indexing, contiguous memory allocation in the JVM, fixed array size, and default values.',
    analogy: 'A row of locked postal lockers numbered 0 to 4. Each locker holds exactly one integer. You cannot add a 6th locker once built; you would need a new postal building.',
    simpleExplanation: 'In Java, an array is an indexed object stored contiguously in heap memory. The variable holds a reference to the array object. Array sizes are fixed at creation time.',
    javaCode: `int[] arr = new int[5]; // Allocated on heap with default 0s
arr[0] = 12;
arr[1] = 7;
arr[2] = 25;
arr[3] = 4;
arr[4] = 18;

System.out.println("Length: " + arr.length); // 5 (field, no parentheses)
System.out.println("First element: " + arr[0]); // 12`,
    traceTable: {
      headers: ['Index', 'Variable', 'Value in Memory', 'Operation'],
      rows: [
        [0, 'arr[0]', 12, 'arr[0] = 12'],
        [1, 'arr[1]', 7, 'arr[1] = 7'],
        [2, 'arr[2]', 25, 'arr[2] = 25'],
        [3, 'arr[3]', 4, 'arr[3] = 4'],
        [4, 'arr[4]', 18, 'arr[4] = 18']
      ]
    },
    timeComplexity: 'Access: O(1) instantaneous by index | Search: O(n)',
    spaceComplexity: 'O(n) heap memory',
    commonMistakes: [
      'Accessing index 5 on an array of length 5 -> throws ArrayIndexOutOfBoundsException!',
      'Thinking array.length is a method call with parentheses (it is a field: arr.length).',
      'Attempting to resize an array directly (Java arrays have immutable length).'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q1-1',
        question: 'What is the index of the first element in any Java array?',
        options: ['1', '0', '-1', 'Depends on JVM configuration'],
        correctIndex: 1,
        explanation: 'Java arrays are strictly 0-indexed. The first item is always at index 0.',
        concept: 'Indexing'
      },
      {
        id: 'q1-2',
        question: 'What happens when an array of length 5 is accessed at index 5 (e.g. arr[5])?',
        options: [
          'Returns null',
          'Returns 0',
          'Throws ArrayIndexOutOfBoundsException',
          'Expands the array automatically'
        ],
        correctIndex: 2,
        explanation: 'For length 5, valid indices are 0, 1, 2, 3, 4. Index 5 is out of bounds and throws runtime exception.',
        concept: 'Bounds Checking'
      }
    ],
    exercises: ['p1-print-array']
  },

  // MODULE 2
  {
    id: 2,
    code: 'MOD-02',
    title: 'Traversal, Minimum and Maximum',
    targetDurationMinutes: 13,
    startMinutes: 15,
    endMinutes: 28,
    objective: 'Master linear traversal and tracking extreme values safely with arr[0] initialization.',
    analogy: 'A teacher looking for the tallest student in a classroom: they ask the first student to stand on stage, then compare every next student against whoever is currently on stage.',
    simpleExplanation: 'Always initialize min and max with arr[0] (after verifying array is non-empty). Never initialize with 0, or arrays with only negative numbers will produce a wrong maximum of 0!',
    javaCode: `int min = arr[0];
int max = arr[0];

for (int i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
        min = arr[i];
    }
    if (arr[i] > max) {
        max = arr[i];
    }
}`,
    traceTable: {
      headers: ['i', 'arr[i]', 'Current min', 'Current max', 'Action'],
      rows: [
        [0, 12, 12, 12, 'Initialized min=12, max=12'],
        [1, 5, 5, 12, '5 < 12 -> min updated to 5'],
        [2, 27, 5, 27, '27 > 12 -> max updated to 27'],
        [3, 3, 3, 27, '3 < 5 -> min updated to 3'],
        [4, 18, 3, 27, 'No update']
      ]
    },
    timeComplexity: 'O(n) time (single pass, 2n comparisons)',
    spaceComplexity: 'O(1) auxiliary space',
    commonMistakes: [
      'Initializing int min = 0; which fails when all numbers are positive (>0).',
      'Initializing int max = 0; which fails when all numbers are negative (<0).',
      'Starting loop from i = 0 unnecessarily (i = 1 is sufficient since arr[0] is already captured).'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q2-1',
        question: 'Why is initializing `int max = 0;` dangerous for an array containing [-10, -25, -5]?',
        options: [
          'It throws a NullPointerException',
          'It will report max as 0 instead of the real maximum -5',
          'It will cause an infinite loop',
          'The Java compiler will reject it'
        ],
        correctIndex: 1,
        explanation: 'Since all array values are negative, none are > 0. The output would erroneously claim 0 is in the array!',
        concept: 'Initialization'
      }
    ],
    exercises: ['p3-min-max', 'p2-array-sum']
  },

  // MODULE 3
  {
    id: 3,
    code: 'MOD-03',
    title: 'Reversing an Array with Two Pointers',
    targetDurationMinutes: 13,
    startMinutes: 28,
    endMinutes: 41,
    objective: 'Master in-place array manipulation using two pointers moving inward simultaneously.',
    analogy: 'Two people folding a carpet from opposite ends meeting at the center.',
    simpleExplanation: 'Maintain a `left` pointer at index 0 and a `right` pointer at index n - 1. Swap the elements at these pointers, increment `left`, decrement `right`, and repeat until left >= right.',
    javaCode: `int left = 0;
int right = arr.length - 1;

while (left < right) {
    int temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    left++;
    right--;
}`,
    traceTable: {
      headers: ['left', 'right', 'arr[left]', 'arr[right]', 'Swapped Array'],
      rows: [
        [0, 4, 10, 50, '[50, 20, 30, 40, 10]'],
        [1, 3, 20, 40, '[50, 40, 30, 20, 10]'],
        [2, 2, 30, 30, 'left == right -> Stop loop']
      ]
    },
    timeComplexity: 'O(n) time (n/2 swaps)',
    spaceComplexity: 'O(1) auxiliary space (true in-place)',
    commonMistakes: [
      'Using `left <= right` which unnecessarily swaps the middle element with itself.',
      'Allocating a brand new array `int[] temp = new int[n]` which consumes O(n) unnecessary memory.',
      'Forgetting to decrement right (causes infinite loop).'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q3-1',
        question: 'Which condition is appropriate for reversing an array using two pointers in-place?',
        options: ['left != right', 'left < right', 'left <= right', 'right > 0'],
        correctIndex: 1,
        explanation: '`left < right` correctly swaps all pairs and stops without redundant middle-element self-swaps.',
        concept: 'Two Pointers'
      }
    ],
    exercises: ['p5-reverse-inplace']
  },

  // MODULE 4
  {
    id: 4,
    code: 'MOD-04',
    title: 'Running Sum and Prefix Sum',
    targetDurationMinutes: 14,
    startMinutes: 41,
    endMinutes: 55,
    objective: 'Understand cumulative sums and O(1) range query preprocessing.',
    analogy: 'An odometer in a car: each mile adds to the running total. To find miles traveled between day 3 and day 7, subtract odometer reading on day 2 from day 7.',
    simpleExplanation: 'Running sum creates a cumulative sequence. A prefix sum array allows answering ANY range sum query [L, R] in O(1) time using the formula: prefix[R] - (L > 0 ? prefix[L - 1] : 0).',
    javaCode: `// Build prefix sum array: O(n)
long[] prefix = new long[arr.length];
prefix[0] = arr[0];
for (int i = 1; i < arr.length; i++) {
    prefix[i] = prefix[i - 1] + arr[i];
}

// Range sum query [L, R]: O(1)
long sum = (L == 0) ? prefix[R] : prefix[R] - prefix[L - 1];`,
    traceTable: {
      headers: ['Index i', 'arr[i]', 'prefix[i]', 'Calculation'],
      rows: [
        [0, 2, 2, 'prefix[0] = 2'],
        [1, 4, 6, '2 + 4 = 6'],
        [2, 1, 7, '6 + 1 = 7'],
        [3, 5, 12, '7 + 5 = 12'],
        [4, 3, 15, '12 + 3 = 15']
      ]
    },
    timeComplexity: 'Build: O(n) once | Each Query: O(1) constant time',
    spaceComplexity: 'O(n) auxiliary space for prefix table',
    commonMistakes: [
      'Forgetting the L == 0 boundary check! If L = 0, accessing prefix[L - 1] accesses prefix[-1] and crashes.',
      'Re-summing with a loop for every query (O(Q * N)) instead of using prefix subtraction (O(Q)).'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q4-1',
        question: 'What is the prefix sum of array [2, 4, 1] at index 2?',
        options: ['1', '6', '7', '12'],
        correctIndex: 2,
        explanation: 'prefix[2] = 2 + 4 + 1 = 7.',
        concept: 'Prefix Sum'
      },
      {
        id: 'q4-2',
        question: 'Why do we check if L == 0 when querying range sum [L, R]?',
        options: [
          'Because 0 is not a valid index in Java',
          'To avoid accessing prefix[0 - 1] = prefix[-1], which throws an exception',
          'Because sum is always 0 when L == 0',
          'To make the query O(log n)'
        ],
        correctIndex: 1,
        explanation: 'When L == 0, the sum from 0 to R is simply prefix[R]. Trying to do prefix[L-1] would access index -1.',
        concept: 'Boundary Handling'
      }
    ],
    exercises: ['p7-running-sum', 'p8-prefix-sum-array', 'p9-range-sum-query']
  },

  // MODULE 5
  {
    id: 5,
    code: 'MOD-05',
    title: 'Two-Dimensional Arrays & Matrices',
    targetDurationMinutes: 15,
    startMinutes: 55,
    endMinutes: 70,
    objective: 'Master matrix indexing, nested loops, row vs column traversals, and ragged arrays.',
    analogy: 'A spreadsheet grid where row is horizontal and column is vertical, or movie theater seats (Row D, Seat 5).',
    simpleExplanation: 'In Java, a 2D array is technically an "array of arrays". `matrix.length` gives the number of rows, and `matrix[row].length` gives the number of columns in that specific row.',
    javaCode: `int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

for (int r = 0; r < matrix.length; r++) {
    for (int c = 0; c < matrix[r].length; c++) {
        System.out.print(matrix[r][c] + " ");
    }
    System.out.println();
}`,
    timeComplexity: 'Traversal: O(rows * cols)',
    spaceComplexity: 'O(rows * cols)',
    commonMistakes: [
      'Mixing up row and column indices (e.g., matrix[col][row]).',
      'Assuming all rows must have identical lengths (Java supports jagged/ragged arrays).',
      'Using `matrix[0].length` without checking if `matrix.length > 0`.'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q5-1',
        question: 'In `int[][] mat = new int[3][4]`, what does `mat.length` return?',
        options: ['12', '4', '3', '7'],
        correctIndex: 2,
        explanation: '`mat.length` represents the number of rows (first dimension = 3).',
        concept: '2D Dimensions'
      }
    ],
    exercises: ['p10-diagonal-sum', 'p11-print-matrix']
  },

  // MODULE 6
  {
    id: 6,
    code: 'MOD-06',
    title: 'Java String Fundamentals & Immutability',
    targetDurationMinutes: 10,
    startMinutes: 70,
    endMinutes: 80,
    objective: 'Understand string indexing, character representation, and Java string immutability.',
    analogy: 'A book printed on stone tablets: you cannot erase a character from the tablet; if you want to change a word, you must carve a brand new tablet.',
    simpleExplanation: 'Strings in Java are immutable objects backed by a char/byte array. Modifying a string produces a new String object. The original object is unchanged.',
    javaCode: `String s = "HELLO";
System.out.println("Length: " + s.length()); // 5 (method call!)
System.out.println("Char at 1: " + s.charAt(1)); // 'E'

// Immutability in action:
s.concat(" WORLD"); // Creates new string, but ignored!
System.out.println(s); // Still "HELLO"!`,
    timeComplexity: 'charAt(): O(1) | length(): O(1) | concat(): O(n)',
    spaceComplexity: 'O(n) for created string objects',
    commonMistakes: [
      'Writing `s.length` without parentheses (compiler error: length() is a method on String).',
      'Thinking `s.toUpperCase()` modifies `s` in place (it returns a new string).',
      'Using `s[i]` like in C++ or Python (Java requires `s.charAt(i)`).'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q6-1',
        question: 'What does `String s = "Hi"; s.concat("!"); System.out.println(s);` output?',
        options: ['Hi!', 'Hi', 'Compilation Error', 'NullPointerException'],
        correctIndex: 1,
        explanation: 'Strings are immutable! Since the return value of concat() was not assigned back to s, s remains "Hi".',
        concept: 'Immutability'
      }
    ],
    exercises: ['p12-reverse-string']
  },

  // MODULE 7
  {
    id: 7,
    code: 'MOD-07',
    title: 'String Methods: charAt, Substring & Equals',
    targetDurationMinutes: 10,
    startMinutes: 80,
    endMinutes: 90,
    objective: 'Master substring boundary rules (inclusive start, exclusive end) and reference vs content comparison.',
    analogy: 'Using scissors to cut a ribbon: you cut AT mark 1 and AT mark 4. The ribbon you get is from mark 1 up to mark 3.99 (4 is excluded).',
    simpleExplanation: '`substring(start, end)` is inclusive of start and exclusive of end. Always use `.equals()` to compare strings in Java, because `==` checks whether both point to the same memory location.',
    javaCode: `String s = "HELLO";
String sub = s.substring(1, 4); // "ELL" (indices 1, 2, 3)

String a = new String("test");
String b = new String("test");
System.out.println(a == b);      // false (different heap memory addresses)
System.out.println(a.equals(b)); // true  (same characters)`,
    timeComplexity: 'substring: O(k) where k is length of substring | equals: O(n)',
    spaceComplexity: 'O(k) for substring',
    commonMistakes: [
      'Using `==` to compare strings (compares references, leading to intermittent subtle bugs).',
      'Thinking `substring(1, 4)` includes index 4 (it excludes 4).',
      'Passing end index > s.length() which throws StringIndexOutOfBoundsException.'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q7-1',
        question: 'What does `s.substring(1, 4)` return for `String s = "HELLO";`?',
        options: ['"HELL"', '"ELL"', '"ELLO"', '"HEL"'],
        correctIndex: 1,
        explanation: 'Indices 1, 2, 3 correspond to chars \'E\', \'L\', \'L\'. Index 4 is exclusive.',
        concept: 'Substring'
      },
      {
        id: 'q7-2',
        question: 'Why should `.equals()` normally be used instead of `==` for String comparison in Java?',
        options: [
          'Because == does not compile with Strings',
          'Because == compares memory references, while .equals() compares character content',
          'Because .equals() runs in O(1) time',
          'Because == is case-insensitive'
        ],
        correctIndex: 1,
        explanation: '`==` compares object references (memory addresses). `.equals()` checks if the characters inside are identical.',
        concept: 'String Equality'
      }
    ],
    exercises: ['p13-check-palindrome']
  },

  // MODULE 8
  {
    id: 8,
    code: 'MOD-08',
    title: 'Palindrome Detection & Two Pointers',
    targetDurationMinutes: 10,
    startMinutes: 90,
    endMinutes: 100,
    objective: 'Implement exact character palindrome verification using two pointers.',
    analogy: 'A mirror in the middle of a word where each character must reflect its twin on the opposite side.',
    simpleExplanation: 'Compare `s.charAt(left)` with `s.charAt(right)`. If any pair differs, return false immediately. If left and right meet without differences, it is a palindrome.',
    javaCode: `public static boolean isPalindrome(String s) {
    int left = 0;
    int right = s.length() - 1;

    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}`,
    timeComplexity: 'O(n) time (n/2 comparisons)',
    spaceComplexity: 'O(1) auxiliary space',
    commonMistakes: [
      'Creating a reversed string copy `sb.reverse().toString()` which wastes O(n) memory.',
      'Failing to handle empty strings `""` or single character strings `"a"` (both are palindromes).',
      'Case sensitivity issues (make sure requirement states exact characters or normalized).'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q8-1',
        question: 'What is the result of checking palindrome for "level"?',
        options: ['true', 'false', 'Null', 'Exception'],
        correctIndex: 0,
        explanation: '"level" reads identically backwards and forwards.',
        concept: 'Palindrome'
      }
    ],
    exercises: ['p13-check-palindrome']
  },

  // MODULE 9
  {
    id: 9,
    code: 'MOD-09',
    title: 'Counting Vowels, Words & StringBuilder',
    targetDurationMinutes: 10,
    startMinutes: 100,
    endMinutes: 110,
    objective: 'Master character classification, robust whitespace tokenization, and StringBuilder efficiency.',
    analogy: 'Using a notepad with an eraser (StringBuilder) versus buying a new notebook every time you write a single word (String concatenation).',
    simpleExplanation: 'Counting words by `spaces + 1` fails on multiple spaces and empty strings! Use `s.trim().split("\\\\s+")` or a state machine. Use `StringBuilder` inside loops for O(n) performance instead of O(n^2).',
    javaCode: `// Robust word count:
String trimmed = s.trim();
int wordCount = trimmed.isEmpty() ? 0 : trimmed.split("\\\\s+").length;

// StringBuilder efficiency:
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 1000; i++) {
    sb.append(i).append(" ");
}
String result = sb.toString();`,
    timeComplexity: 'Word count: O(n) | StringBuilder append: O(1) amortized',
    spaceComplexity: 'O(n)',
    commonMistakes: [
      'Using `s = s + ch` inside a loop of size N (creates N string objects and takes O(N^2) time!).',
      'Counting words with `s.split(" ")` which creates empty tokens for consecutive spaces.'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q9-1',
        question: 'How many vowels are in the word "Education"?',
        options: ['4', '5', '3', '6'],
        correctIndex: 1,
        explanation: 'E, u, a, i, o -> total 5 vowels (case-insensitive).',
        concept: 'Vowel Counting'
      }
    ],
    exercises: ['p14-count-vowels', 'p15-count-words']
  },

  // MODULE 10
  {
    id: 10,
    code: 'MOD-10',
    title: 'Offline Contest Preparation & Speed Drills',
    targetDurationMinutes: 10,
    startMinutes: 110,
    endMinutes: 120,
    objective: 'Synthesize arrays and strings under timed conditions to excel in offline DSA contests.',
    analogy: 'A flight simulator before flying the real plane: testing speed, edge case recognition, and accuracy.',
    simpleExplanation: 'In competitive programming, read constraints carefully, initialize accumulators and pointers correctly, avoid off-by-one errors, and test edge cases (empty, single-element, negatives) before submitting.',
    javaCode: `// Contest Starter Checklist:
// 1. Array index bounds: 0 <= i < n
// 2. String methods have (): s.length() vs arr.length
// 3. String content comparison: always .equals()
// 4. Prefix sum: handle L == 0 check
// 5. Min/Max: initialize with arr[0]`,
    timeComplexity: 'Optimal solutions: O(n) time, O(1) or O(n) space',
    spaceComplexity: 'Target O(1) auxiliary whenever in-place is feasible',
    commonMistakes: [
      'Submitting without testing empty array or single-element array.',
      'Integer overflow: using int instead of long for large sums.'
    ],
    quickKnowledgeCheck: [
      {
        id: 'q10-1',
        question: 'What is the most common reason for Time Limit Exceeded (TLE) in string construction problems?',
        options: [
          'Using Scanner instead of BufferedReader',
          'Repeated string concatenation (s += ...) in a loop creating O(n^2) allocations instead of StringBuilder',
          'Using while loops instead of for loops',
          'Printing with System.out.println'
        ],
        correctIndex: 1,
        explanation: 'Repeated string concatenation creates a new string copy on every iteration, turning an O(n) task into an O(n^2) task.',
        concept: 'Performance'
      }
    ],
    exercises: ['p6-second-largest', 'p15-count-words']
  }
];
