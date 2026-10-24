import { Problem } from '@/types';

export const PROBLEMS: Problem[] = [
  // 1. Print all array elements
  {
    id: 'p1-print-array',
    title: '1. Print All Array Elements',
    difficulty: 'Beginner',
    category: 'Array Foundations',
    statement: 'Given an integer array `arr` of size `n`, print each element separated by a single space, followed by a newline.',
    inputFormat: 'First line contains integer n. Second line contains n space-separated integers.',
    outputFormat: 'Print the elements separated by space on a single line.',
    constraints: ['1 <= n <= 1000', '-10^4 <= arr[i] <= 10^4'],
    examples: [
      { input: '5\n10 20 30 40 50', output: '10 20 30 40 50', explanation: 'Elements printed in order from index 0 to 4.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        
        // Write your loop to print elements here:
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i == n - 1 ? "" : " "));
        }
        System.out.println();
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
            System.out.print(arr[i] + (i == n - 1 ? "" : " "));
        }
        System.out.println();
        sc.close();
    }
}`,
    hints: [
      'Use a 0-indexed for-loop running from i = 0 while i < arr.length.',
      'Access elements using arr[i] inside System.out.print().',
      'Remember to print a space between items and avoid extra trailing whitespace if required.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: '5\n10 20 30 40 50', expectedOutput: '10 20 30 40 50' },
      { id: 'tc2', input: '1\n99', expectedOutput: '99', isHidden: true },
      { id: 'tc3', input: '4\n-5 0 12 -99', expectedOutput: '-5 0 12 -99', isHidden: true }
    ]
  },

  // 2. Find the sum of an array
  {
    id: 'p2-array-sum',
    title: '2. Sum of Array Elements',
    difficulty: 'Beginner',
    category: 'Array Foundations',
    statement: 'Given an array of `n` integers, calculate and return the sum of all its elements.',
    inputFormat: 'First line contains integer n. Second line contains n integers.',
    outputFormat: 'Print a single integer: total sum.',
    constraints: ['1 <= n <= 10^5', '-10^4 <= arr[i] <= 10^4'],
    examples: [
      { input: '4\n1 2 3 4', output: '10', explanation: '1 + 2 + 3 + 4 = 10' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        
        long sum = 0;
        // Calculate sum here:
        for (int num : arr) {
            sum += num;
        }
        
        System.out.println(sum);
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += sc.nextInt();
        }
        System.out.println(sum);
        sc.close();
    }
}`,
    hints: [
      'Initialize an accumulator variable `long sum = 0`. Use long to prevent integer overflow for large arrays.',
      'Iterate through the array adding each element to `sum`.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: '4\n1 2 3 4', expectedOutput: '10' },
      { id: 'tc2', input: '3\n-10 -20 30', expectedOutput: '0', isHidden: true },
      { id: 'tc3', input: '5\n100 200 300 400 500', expectedOutput: '1500', isHidden: true }
    ]
  },

  // 3. Find minimum and maximum
  {
    id: 'p3-min-max',
    title: '3. Find Minimum and Maximum',
    difficulty: 'Beginner',
    category: 'Array Foundations',
    statement: 'Given an array of `n` integers, find both the minimum and maximum element in the array.',
    inputFormat: 'First line integer n. Second line n integers.',
    outputFormat: 'Print min and max separated by a space on one line: `<min> <max>`.',
    constraints: ['1 <= n <= 10^5', '-10^6 <= arr[i] <= 10^6'],
    examples: [
      { input: '5\n12 5 27 3 18', output: '3 27', explanation: 'Minimum is 3, Maximum is 27.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        
        // Critical: Initialize min and max with arr[0], NEVER 0!
        int min = arr[0];
        int max = arr[0];
        
        for (int i = 1; i < n; i++) {
            if (arr[i] < min) min = arr[i];
            if (arr[i] > max) max = arr[i];
        }
        
        System.out.println(min + " " + max);
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        
        int min = arr[0];
        int max = arr[0];
        for (int i = 1; i < n; i++) {
            if (arr[i] < min) min = arr[i];
            if (arr[i] > max) max = arr[i];
        }
        System.out.println(min + " " + max);
        sc.close();
    }
}`,
    hints: [
      'Why not initialize with 0? If all numbers are negative, 0 is incorrectly reported as max!',
      'Check if array is non-empty, then initialize min = arr[0] and max = arr[0].',
      'Loop from index 1 to n - 1 updating min and max.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: '5\n12 5 27 3 18', expectedOutput: '3 27' },
      { id: 'tc2', input: '3\n-10 -25 -5', expectedOutput: '-25 -5', isHidden: true },
      { id: 'tc3', input: '1\n42', expectedOutput: '42 42', isHidden: true }
    ]
  },

  // 4. Count even and odd numbers
  {
    id: 'p4-even-odd',
    title: '4. Count Even and Odd Numbers',
    difficulty: 'Beginner',
    category: 'Array Foundations',
    statement: 'Given an array of `n` integers, count the total number of even and odd values.',
    inputFormat: 'First line integer n. Second line n integers.',
    outputFormat: 'Print `<evenCount> <oddCount>` on one line.',
    constraints: ['1 <= n <= 10^5', '-10^6 <= arr[i] <= 10^6'],
    examples: [
      { input: '5\n2 5 8 11 14', output: '3 2', explanation: 'Even: 2, 8, 14 (3). Odd: 5, 11 (2).' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int even = 0, odd = 0;
        
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            // Note: In Java, -5 % 2 is -1, so check val % 2 == 0!
            if (val % 2 == 0) {
                even++;
            } else {
                odd++;
            }
        }
        System.out.println(even + " " + odd);
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int even = 0, odd = 0;
        for (int i = 0; i < n; i++) {
            int v = sc.nextInt();
            if (v % 2 == 0) even++;
            else odd++;
        }
        System.out.println(even + " " + odd);
        sc.close();
    }
}`,
    hints: [
      'In Java, `%` is the remainder operator. For negative odd numbers, `num % 2` produces `-1`, not `1`.',
      'Checking `num % 2 == 0` is always safe for determining even numbers.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: '5\n2 5 8 11 14', expectedOutput: '3 2' },
      { id: 'tc2', input: '4\n-2 -3 -4 -5', expectedOutput: '2 2', isHidden: true },
      { id: 'tc3', input: '3\n0 2 4', expectedOutput: '3 0', isHidden: true }
    ]
  },

  // 5. Reverse an array in-place
  {
    id: 'p5-reverse-inplace',
    title: '5. Reverse Array In-Place',
    difficulty: 'Intermediate',
    category: 'Two Pointers',
    statement: 'Reverse an array of `n` integers in-place using two pointers with O(1) auxiliary space.',
    inputFormat: 'First line integer n. Second line n integers.',
    outputFormat: 'Print the reversed array elements separated by spaces.',
    constraints: ['0 <= n <= 10^5', '-10^6 <= arr[i] <= 10^6'],
    examples: [
      { input: '5\n10 20 30 40 50', output: '50 40 30 20 10', explanation: 'Elements swapped from outer ends inward.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        
        int left = 0;
        int right = n - 1;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
        
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i == n - 1 ? "" : " "));
        }
        System.out.println();
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        
        int left = 0, right = n - 1;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i == n - 1 ? "" : " "));
        }
        System.out.println();
        sc.close();
    }
}`,
    hints: [
      'Maintain two pointers: left starting at 0, right starting at n - 1.',
      'Swap arr[left] and arr[right], then increment left and decrement right.',
      'Stop when left >= right.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: '5\n10 20 30 40 50', expectedOutput: '50 40 30 20 10' },
      { id: 'tc2', input: '4\n1 2 3 4', expectedOutput: '4 3 2 1', isHidden: true },
      { id: 'tc3', input: '1\n7', expectedOutput: '7', isHidden: true }
    ]
  },

  // 6. Find the second-largest distinct element
  {
    id: 'p6-second-largest',
    title: '6. Second Largest Distinct Element',
    difficulty: 'Intermediate',
    category: 'Array Foundations',
    statement: 'Given an array of `n` integers, find the second largest distinct element. If no second largest distinct element exists, print -1.',
    inputFormat: 'First line integer n. Second line n integers.',
    outputFormat: 'Print the second largest distinct element or -1.',
    constraints: ['1 <= n <= 10^5', '-10^6 <= arr[i] <= 10^6'],
    examples: [
      { input: '6\n12 35 1 10 34 1', output: '34', explanation: 'Largest is 35, second largest distinct is 34.' },
      { input: '3\n10 10 10', output: '-1', explanation: 'All elements identical, no second distinct largest.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        
        Integer first = null;
        Integer second = null;
        
        for (int num : arr) {
            if (first == null || num > first) {
                second = first;
                first = num;
            } else if (num < first && (second == null || num > second)) {
                second = num;
            }
        }
        
        System.out.println(second == null ? -1 : second);
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Integer first = null, second = null;
        for (int i = 0; i < n; i++) {
            int num = sc.nextInt();
            if (first == null || num > first) {
                second = first;
                first = num;
            } else if (num < first && (second == null || num > second)) {
                second = num;
            }
        }
        System.out.println(second == null ? -1 : second);
        sc.close();
    }
}`,
    hints: [
      'Do this in a single O(n) pass without sorting!',
      'When you find a number strictly greater than `first`, the old `first` becomes `second`.',
      'If the number is strictly between `second` and `first`, update `second` only.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: '6\n12 35 1 10 34 1', expectedOutput: '34' },
      { id: 'tc2', input: '3\n10 10 10', expectedOutput: '-1', isHidden: true },
      { id: 'tc3', input: '4\n-1 -5 -2 -1', expectedOutput: '-2', isHidden: true }
    ]
  },

  // 7. Calculate a running sum
  {
    id: 'p7-running-sum',
    title: '7. Running Sum of 1D Array',
    difficulty: 'Beginner',
    category: 'Prefix Sum',
    statement: 'Given an array `arr`, return a running sum where `runningSum[i] = sum(arr[0]...arr[i])`.',
    inputFormat: 'First line integer n. Second line n integers.',
    outputFormat: 'Print the running sum array elements separated by spaces.',
    constraints: ['1 <= n <= 10^4', '-10^4 <= arr[i] <= 10^4'],
    examples: [
      { input: '4\n2 4 1 5', output: '2 6 7 12', explanation: '[2, 2+4=6, 6+1=7, 7+5=12]' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        
        for (int i = 1; i < n; i++) {
            arr[i] += arr[i - 1];
        }
        
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i == n - 1 ? "" : " "));
        }
        System.out.println();
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        for (int i = 1; i < n; i++) arr[i] += arr[i - 1];
        for (int i = 0; i < n; i++) System.out.print(arr[i] + (i == n - 1 ? "" : " "));
        System.out.println();
        sc.close();
    }
}`,
    hints: [
      'Each element arr[i] can be updated by adding arr[i - 1] to it starting at index 1.',
      'This can be done completely in-place with O(1) extra memory.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: '4\n2 4 1 5', expectedOutput: '2 6 7 12' },
      { id: 'tc2', input: '5\n1 1 1 1 1', expectedOutput: '1 2 3 4 5', isHidden: true },
      { id: 'tc3', input: '3\n3 -1 2', expectedOutput: '3 2 4', isHidden: true }
    ]
  },

  // 8. Build a prefix-sum array
  {
    id: 'p8-prefix-sum-array',
    title: '8. Build Prefix Sum Array',
    difficulty: 'Intermediate',
    category: 'Prefix Sum',
    statement: 'Given an array `arr` of size `n`, construct a prefix sum array `prefix` where `prefix[0] = arr[0]` and `prefix[i] = prefix[i - 1] + arr[i]`.',
    inputFormat: 'First line integer n. Second line n integers.',
    outputFormat: 'Print the prefix sum array separated by spaces.',
    constraints: ['1 <= n <= 10^5', '-10^4 <= arr[i] <= 10^4'],
    examples: [
      { input: '5\n2 4 1 5 3', output: '2 6 7 12 15', explanation: 'Prefix array accumulates elements up to each index.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        
        long[] prefix = new long[n];
        prefix[0] = arr[0];
        for (int i = 1; i < n; i++) {
            prefix[i] = prefix[i - 1] + arr[i];
        }
        
        for (int i = 0; i < n; i++) {
            System.out.print(prefix[i] + (i == n - 1 ? "" : " "));
        }
        System.out.println();
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] prefix = new long[n];
        for (int i = 0; i < n; i++) {
            long val = sc.nextLong();
            prefix[i] = (i == 0) ? val : prefix[i - 1] + val;
        }
        for (int i = 0; i < n; i++) {
            System.out.print(prefix[i] + (i == n - 1 ? "" : " "));
        }
        System.out.println();
        sc.close();
    }
}`,
    hints: [
      'Initialize prefix[0] with arr[0].',
      'For any i from 1 to n - 1, compute prefix[i] = prefix[i - 1] + arr[i].'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n) auxiliary',
    testCases: [
      { id: 'tc1', input: '5\n2 4 1 5 3', expectedOutput: '2 6 7 12 15' },
      { id: 'tc2', input: '3\n5 10 15', expectedOutput: '5 15 30', isHidden: true }
    ]
  },

  // 9. Answer a range-sum query
  {
    id: 'p9-range-sum-query',
    title: '9. Fast Range Sum Query (O(1))',
    difficulty: 'Intermediate',
    category: 'Prefix Sum',
    statement: 'Given an array and multiple range queries [L, R], output the sum of elements from index L to R in O(1) time per query using prefix sums.',
    inputFormat: 'First line n and q (number of queries). Second line n integers. Next q lines contain two space-separated integers L and R.',
    outputFormat: 'Print the sum for each query on a separate line.',
    constraints: ['1 <= n, q <= 10^5', '0 <= L <= R < n', '-10^4 <= arr[i] <= 10^4'],
    examples: [
      { input: '5 2\n2 4 1 5 3\n1 3\n0 4', output: '10\n15', explanation: 'Query 1 to 3: 4 + 1 + 5 = 10. Query 0 to 4: total sum = 15.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int q = sc.nextInt();
        long[] prefix = new long[n];
        for (int i = 0; i < n; i++) {
            long val = sc.nextLong();
            prefix[i] = (i == 0) ? val : prefix[i - 1] + val;
        }
        
        for (int k = 0; k < q; k++) {
            int L = sc.nextInt();
            int R = sc.nextInt();
            long ans = (L == 0) ? prefix[R] : prefix[R] - prefix[L - 1];
            System.out.println(ans);
        }
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int q = sc.nextInt();
        long[] prefix = new long[n];
        for (int i = 0; i < n; i++) {
            long val = sc.nextLong();
            prefix[i] = (i == 0) ? val : prefix[i - 1] + val;
        }
        for (int k = 0; k < q; k++) {
            int L = sc.nextInt();
            int R = sc.nextInt();
            System.out.println(L == 0 ? prefix[R] : prefix[R] - prefix[L - 1]);
        }
        sc.close();
    }
}`,
    hints: [
      'Precompute prefix sum in O(n) upfront.',
      'For each query: If L == 0, ans is prefix[R]. If L > 0, ans is prefix[R] - prefix[L - 1].',
      'Handling L == 0 correctly prevents ArrayIndexOutOfBoundsException (-1).'
    ],
    timeComplexity: 'O(n + q)',
    spaceComplexity: 'O(n) auxiliary',
    testCases: [
      { id: 'tc1', input: '5 2\n2 4 1 5 3\n1 3\n0 4', expectedOutput: '10\n15' },
      { id: 'tc2', input: '4 2\n10 20 30 40\n0 0\n2 3', expectedOutput: '10\n70', isHidden: true }
    ]
  },

  // 10. Find the main diagonal sum of a square matrix
  {
    id: 'p10-diagonal-sum',
    title: '10. Square Matrix Diagonal Sum',
    difficulty: 'Intermediate',
    category: '2D Arrays',
    statement: 'Given an n x n square matrix, calculate the sum of elements along the primary (main) diagonal where row == col.',
    inputFormat: 'First line integer n. Next n lines contain n integers each.',
    outputFormat: 'Print a single integer: the primary diagonal sum.',
    constraints: ['1 <= n <= 500', '-10^4 <= matrix[i][j] <= 10^4'],
    examples: [
      { input: '3\n1 2 3\n4 5 6\n7 8 9', output: '15', explanation: 'Primary diagonal is matrix[0][0]=1, matrix[1][1]=5, matrix[2][2]=9. Sum = 1 + 5 + 9 = 15.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                mat[i][j] = sc.nextInt();
            }
        }
        
        long diagSum = 0;
        // Optimization: Use a single loop O(n) instead of nested loop O(n^2)!
        for (int i = 0; i < n; i++) {
            diagSum += mat[i][i];
        }
        
        System.out.println(diagSum);
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long sum = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                int val = sc.nextInt();
                if (i == j) sum += val;
            }
        }
        System.out.println(sum);
        sc.close();
    }
}`,
    hints: [
      'The main diagonal consists of elements where row index equals column index: matrix[i][i].',
      'You only need one loop running from i = 0 to n - 1!'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: '3\n1 2 3\n4 5 6\n7 8 9', expectedOutput: '15' },
      { id: 'tc2', input: '2\n-5 4\n3 10', expectedOutput: '5', isHidden: true },
      { id: 'tc3', input: '1\n42', expectedOutput: '42', isHidden: true }
    ]
  },

  // 11. Print a matrix row by row
  {
    id: 'p11-print-matrix',
    title: '11. Matrix Row Traversal',
    difficulty: 'Beginner',
    category: '2D Arrays',
    statement: 'Given an `r` by `c` matrix, print each row on a new line with elements separated by a space.',
    inputFormat: 'First line contains r and c. Next r lines contain c integers each.',
    outputFormat: 'Print r lines, each containing c space-separated integers.',
    constraints: ['1 <= r, c <= 500'],
    examples: [
      { input: '2 3\n1 2 3\n4 5 6', output: '1 2 3\n4 5 6', explanation: 'Row 0 and Row 1 printed on separate lines.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                mat[i][j] = sc.nextInt();
            }
        }
        
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                System.out.print(mat[i][j] + (j == c - 1 ? "" : " "));
            }
            System.out.println();
        }
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int c = sc.nextInt();
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                System.out.print(sc.nextInt() + (j == c - 1 ? "" : " "));
            }
            System.out.println();
        }
        sc.close();
    }
}`,
    hints: [
      'Outer loop runs through each row: for (int i = 0; i < r; i++)',
      'Inner loop runs through each column: for (int j = 0; j < c; j++)',
      'After the inner loop finishes a row, print System.out.println() to advance to the next line.'
    ],
    timeComplexity: 'O(r * c)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: '2 3\n1 2 3\n4 5 6', expectedOutput: '1 2 3\n4 5 6' },
      { id: 'tc2', input: '1 2\n9 8', expectedOutput: '9 8', isHidden: true }
    ]
  },

  // 12. Reverse a string
  {
    id: 'p12-reverse-string',
    title: '12. Reverse a String',
    difficulty: 'Beginner',
    category: 'String Basics',
    statement: 'Given a string `s`, return its reverse.',
    inputFormat: 'A single line containing string s.',
    outputFormat: 'Print the reversed string.',
    constraints: ['1 <= s.length() <= 10^5'],
    examples: [
      { input: 'hello', output: 'olleh', explanation: 'Characters reversed from right to left.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        
        // Use StringBuilder for O(n) efficient reversal:
        StringBuilder sb = new StringBuilder(s);
        System.out.println(sb.reverse().toString());
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String s = sc.nextLine();
        StringBuilder sb = new StringBuilder(s);
        System.out.println(sb.reverse());
        sc.close();
    }
}`,
    hints: [
      'Using `+` in a loop creates O(n^2) intermediate string objects.',
      'StringBuilder provides a mutable buffer with an in-place `.reverse()` method running in O(n).'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n) auxiliary',
    testCases: [
      { id: 'tc1', input: 'hello', expectedOutput: 'olleh' },
      { id: 'tc2', input: 'Java', expectedOutput: 'avaJ', isHidden: true },
      { id: 'tc3', input: 'a', expectedOutput: 'a', isHidden: true }
    ]
  },

  // 13. Check a palindrome
  {
    id: 'p13-check-palindrome',
    title: '13. Palindrome String Check',
    difficulty: 'Intermediate',
    category: 'String Algorithms',
    statement: 'Given a string `s`, check if it reads the same forwards and backwards (exact character match). Output `true` or `false`.',
    inputFormat: 'A single line containing string s.',
    outputFormat: 'Print true or false.',
    constraints: ['0 <= s.length() <= 10^5'],
    examples: [
      { input: 'madam', output: 'true', explanation: 'Reads identically in both directions.' },
      { input: 'hello', output: 'false', explanation: 'Does not match.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static boolean isPalindrome(String s) {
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
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(isPalindrome(s));
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        int l = 0, r = s.length() - 1;
        boolean ok = true;
        while (l < r) {
            if (s.charAt(l) != s.charAt(r)) {
                ok = false;
                break;
            }
            l++;
            r--;
        }
        System.out.println(ok);
        sc.close();
    }
}`,
    hints: [
      'Two pointers approach: left at 0, right at length - 1.',
      'If s.charAt(left) != s.charAt(right), return false immediately.',
      'If left >= right is reached without mismatches, return true.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: 'madam', expectedOutput: 'true' },
      { id: 'tc2', input: 'hello', expectedOutput: 'false' },
      { id: 'tc3', input: 'level', expectedOutput: 'true', isHidden: true },
      { id: 'tc4', input: 'a', expectedOutput: 'true', isHidden: true }
    ]
  },

  // 14. Count vowels
  {
    id: 'p14-count-vowels',
    title: '14. Case-Insensitive Vowel Counter',
    difficulty: 'Beginner',
    category: 'String Basics',
    statement: 'Count the total number of vowels (A, E, I, O, U, both uppercase and lowercase) in a given string.',
    inputFormat: 'A single line containing string s.',
    outputFormat: 'Print the count of vowels.',
    constraints: ['0 <= s.length() <= 10^5'],
    examples: [
      { input: 'Hello World', output: '3', explanation: 'Vowels: e, o, o (3).' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = Character.toLowerCase(s.charAt(i));
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                count++;
            }
        }
        System.out.println(count);
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = Character.toLowerCase(s.charAt(i));
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') count++;
        }
        System.out.println(count);
        sc.close();
    }
}`,
    hints: [
      'Convert each character to lowercase with Character.toLowerCase(ch) to make comparison concise.',
      'Check if character is either a, e, i, o, or u.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) auxiliary',
    testCases: [
      { id: 'tc1', input: 'Hello World', expectedOutput: '3' },
      { id: 'tc2', input: 'Education', expectedOutput: '5', isHidden: true },
      { id: 'tc3', input: 'rhythm', expectedOutput: '0', isHidden: true }
    ]
  },

  // 15. Count words with repeated whitespace handled correctly
  {
    id: 'p15-count-words',
    title: '15. Robust Word Counter',
    difficulty: 'Contest Ready',
    category: 'String Algorithms',
    statement: 'Count the total number of words in a string. The string may contain leading spaces, trailing spaces, and multiple consecutive whitespace characters.',
    inputFormat: 'A single line containing string s.',
    outputFormat: 'Print total word count.',
    constraints: ['0 <= s.length() <= 10^5'],
    examples: [
      { input: 'Java is fun to learn', output: '5', explanation: '5 words.' },
      { input: '   Arrays   and   Strings  ', output: '3', explanation: 'Leading, trailing, and multi-spaces handled cleanly.' }
    ],
    starterCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        
        String trimmed = s.trim();
        int count = trimmed.isEmpty() ? 0 : trimmed.split("\\\\s+").length;
        
        System.out.println(count);
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        String trimmed = s.trim();
        int count = trimmed.isEmpty() ? 0 : trimmed.split("\\\\s+").length;
        System.out.println(count);
        sc.close();
    }
}`,
    hints: [
      'Do NOT count spaces + 1, because "   " or "" would produce wrong answers!',
      'First use s.trim() to eliminate edge spaces.',
      'If trimmed is empty, return 0.',
      'Otherwise, split by regex "\\\\s+" which collapses consecutive spaces into single delimiters.'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n) auxiliary',
    testCases: [
      { id: 'tc1', input: 'Java is fun to learn', expectedOutput: '5' },
      { id: 'tc2', input: '   Arrays   and   Strings  ', expectedOutput: '3' },
      { id: 'tc3', input: '   ', expectedOutput: '0', isHidden: true },
      { id: 'tc4', input: 'SingleWord', expectedOutput: '1', isHidden: true }
    ]
  }
];
