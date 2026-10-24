export interface ScannerStep {
  stepIndex: number;
  codeLine: number;
  title: string;
  explanation: string;
  scannerBuffer: string[];
  currentToken: string | null;
  variableN: number | null;
  arrState: (number | null)[];
  currentIndex: number | null;
  outputBuffer: string[];
  mistakeTip?: string;
}

export function generateScannerSteps(inputRaw: string): { steps: ScannerStep[]; error?: string } {
  // Tokenize input by whitespace
  const tokens = inputRaw.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return {
      steps: [],
      error: 'Input stream is empty. java.util.NoSuchElementException will occur when calling sc.nextInt()!'
    };
  }

  const steps: ScannerStep[] = [];
  const buffer = [...tokens];
  const output: string[] = [];

  // Step 1: Scanner initialization
  steps.push({
    stepIndex: 0,
    codeLine: 5,
    title: 'Scanner sc = new Scanner(System.in);',
    explanation: 'A Scanner object wraps standard input (keyboard or piped stream) and reads formatted tokens delimited by whitespace.',
    scannerBuffer: [...buffer],
    currentToken: null,
    variableN: null,
    arrState: [],
    currentIndex: null,
    outputBuffer: [],
    mistakeTip: 'Common mistake: Forgetting import java.util.Scanner; or forgetting to close Scanner with sc.close() at the end.'
  });

  // Step 2: int n = sc.nextInt();
  const nToken = buffer.shift();
  const nVal = parseInt(nToken || '0', 10);
  if (isNaN(nVal) || nVal < 0) {
    steps.push({
      stepIndex: 1,
      codeLine: 7,
      title: 'InputMismatchException',
      explanation: `Expected an integer for array size n, but received "${nToken}". Scanner throws InputMismatchException.`,
      scannerBuffer: [...buffer],
      currentToken: nToken || null,
      variableN: null,
      arrState: [],
      currentIndex: null,
      outputBuffer: [],
      mistakeTip: 'Ensure input begins with a valid non-negative integer representing array length.'
    });
    return { steps };
  }

  steps.push({
    stepIndex: steps.length,
    codeLine: 7,
    title: 'int n = sc.nextInt();',
    explanation: `sc.nextInt() consumes the next token ("${nToken}") and parses it as integer n = ${nVal}. This defines how many elements will be stored.`,
    scannerBuffer: [...buffer],
    currentToken: nToken ?? null,
    variableN: nVal,
    arrState: [],
    currentIndex: null,
    outputBuffer: [],
    mistakeTip: 'If n is negative (e.g., -5), Java throws NegativeArraySizeException on the next line!'
  });

  // Step 3: int[] arr = new int[n];
  const arr: (number | null)[] = new Array(nVal).fill(null);
  steps.push({
    stepIndex: steps.length,
    codeLine: 8,
    title: 'int[] arr = new int[n];',
    explanation: `Array of size ${nVal} is dynamically allocated on the heap. Default values in Java int arrays are automatically initialized to 0. Indices are strictly 0 to ${nVal - 1}.`,
    scannerBuffer: [...buffer],
    currentToken: null,
    variableN: nVal,
    arrState: [...arr],
    currentIndex: null,
    outputBuffer: [],
    mistakeTip: 'In Java, array sizes cannot change dynamically after creation (fixed capacity).'
  });

  // Step 4: Loop reading inputs
  for (let i = 0; i < nVal; i++) {
    if (buffer.length === 0) {
      steps.push({
        stepIndex: steps.length,
        codeLine: 11,
        title: 'java.util.NoSuchElementException',
        explanation: `Array expected ${nVal} numbers, but input stream ran out at index ${i}! NoSuchElementException is thrown.`,
        scannerBuffer: [],
        currentToken: null,
        variableN: nVal,
        arrState: [...arr],
        currentIndex: i,
        outputBuffer: [...output],
        mistakeTip: `Make sure the input contains at least ${nVal} numbers following n.`
      });
      return { steps };
    }

    const token = buffer.shift()!;
    const val = parseInt(token, 10);
    arr[i] = isNaN(val) ? 0 : val;

    steps.push({
      stepIndex: steps.length,
      codeLine: 11,
      title: `arr[${i}] = sc.nextInt(); // read ${token}`,
      explanation: `Iteration i = ${i}: sc.nextInt() consumed "${token}". Storing ${val} into cell arr[${i}].`,
      scannerBuffer: [...buffer],
      currentToken: token,
      variableN: nVal,
      arrState: [...arr],
      currentIndex: i,
      outputBuffer: [...output],
      mistakeTip: 'Off-by-one bug: Using i <= n instead of i < n causes ArrayIndexOutOfBoundsException at i = n.'
    });
  }

  // Step 5: Output printing
  for (let i = 0; i < nVal; i++) {
    output.push(String(arr[i]));
    steps.push({
      stepIndex: steps.length,
      codeLine: 15,
      title: `System.out.print(arr[${i}] + " ");`,
      explanation: `Printing element at index ${i}: "${arr[i]} " to console stdout.`,
      scannerBuffer: [...buffer],
      currentToken: null,
      variableN: nVal,
      arrState: [...arr],
      currentIndex: i,
      outputBuffer: [...output],
      mistakeTip: 'System.out.print prints on the same line, while System.out.println appends a newline.'
    });
  }

  // Step 6: Close scanner
  steps.push({
    stepIndex: steps.length,
    codeLine: 18,
    title: 'sc.close();',
    explanation: 'Cleanly closes the underlying stream and releases OS file handle/scanner resources. Good programming practice!',
    scannerBuffer: [...buffer],
    currentToken: null,
    variableN: nVal,
    arrState: [...arr],
    currentIndex: null,
    outputBuffer: [...output]
  });

  return { steps };
}
