export interface StringMethodResult {
  expression: string;
  returnedValue: string;
  visualIndices?: number[];
  visualSubstringRange?: [number, number];
  isSuccess: boolean;
  explanation: string;
  error?: string;
  category: string;
}

export function evaluateStringOperation(
  sourceStr: string,
  operation: string,
  params: { index?: number; start?: number; end?: number; other?: string; appendText?: string }
): StringMethodResult {
  const len = sourceStr.length;

  switch (operation) {
    case 'length': {
      return {
        expression: `s.length()`,
        returnedValue: `${len}`,
        visualIndices: Array.from({ length: len }, (_, i) => i),
        isSuccess: true,
        explanation: `Returns total number of 16-bit char values in the string. Notice length is a method length() with parentheses in String, unlike array.length which is a field without parentheses!`,
        category: 'Basic'
      };
    }

    case 'charAt': {
      const idx = params.index ?? 0;
      if (idx < 0 || idx >= len) {
        return {
          expression: `s.charAt(${idx})`,
          returnedValue: 'Exception thrown',
          isSuccess: false,
          error: `StringIndexOutOfBoundsException: String index out of range: ${idx}. Valid indices are 0 to ${len - 1}.`,
          explanation: `In Java, accessing an index < 0 or >= s.length() throws StringIndexOutOfBoundsException.`,
          category: 'Access'
        };
      }
      return {
        expression: `s.charAt(${idx})`,
        returnedValue: `'${sourceStr.charAt(idx)}'`,
        visualIndices: [idx],
        isSuccess: true,
        explanation: `Extracts the single char at 0-based index ${idx}. Returns character primitive '${sourceStr.charAt(idx)}'.`,
        category: 'Access'
      };
    }

    case 'substring1': {
      const start = params.start ?? 0;
      if (start < 0 || start > len) {
        return {
          expression: `s.substring(${start})`,
          returnedValue: 'Exception thrown',
          isSuccess: false,
          error: `StringIndexOutOfBoundsException: begin ${start}, end ${len}, length ${len}`,
          explanation: `The start index must be within range 0 <= beginIndex <= s.length().`,
          category: 'Slicing'
        };
      }
      const sub = sourceStr.substring(start);
      return {
        expression: `s.substring(${start})`,
        returnedValue: `"${sub}"`,
        visualSubstringRange: [start, len],
        isSuccess: true,
        explanation: `Extracts characters from inclusive index ${start} through the end of the string (index ${len - 1}). Result length is ${sub.length}.`,
        category: 'Slicing'
      };
    }

    case 'substring2': {
      const start = params.start ?? 0;
      const end = params.end ?? len;
      if (start < 0 || end > len || start > end) {
        return {
          expression: `s.substring(${start}, ${end})`,
          returnedValue: 'Exception thrown',
          isSuccess: false,
          error: `StringIndexOutOfBoundsException: begin ${start}, end ${end}, length ${len}. Constraint 0 <= beginIndex <= endIndex <= length violated.`,
          explanation: `Java substring requires start >= 0, end <= s.length(), and start <= end.`,
          category: 'Slicing'
        };
      }
      const sub = sourceStr.substring(start, end);
      return {
        expression: `s.substring(${start}, ${end})`,
        returnedValue: `"${sub}"`,
        visualSubstringRange: [start, end],
        isSuccess: true,
        explanation: `CRITICAL RULE: Start index ${start} is INCLUSIVE, but end index ${end} is EXCLUSIVE! The number of extracted characters is exactly end - start (${end} - ${start} = ${end - start}).`,
        category: 'Slicing'
      };
    }

    case 'equals': {
      const other = params.other ?? '';
      const isEquals = sourceStr === other;
      return {
        expression: `s.equals("${other}")`,
        returnedValue: `${isEquals}`,
        isSuccess: true,
        explanation: `s.equals() compares the exact SEQUENCE OF CHARACTERS (content comparison). Because "${sourceStr}" ${isEquals ? 'matches' : 'does not match'} "${other}" character-by-character, it returns ${isEquals}.`,
        category: 'Comparison'
      };
    }

    case 'referenceVsContent': {
      return {
        expression: `new String("${sourceStr}") == new String("${sourceStr}") vs .equals()`,
        returnedValue: `== returns false | .equals() returns true`,
        isSuccess: true,
        explanation: `== compares memory memory references (object addresses). Two distinct 'new String()' instances occupy separate heap memory, so == is FALSE. Always use .equals() in Java to check if two strings hold the same text!`,
        category: 'Comparison'
      };
    }

    case 'immutability': {
      const appended = sourceStr + (params.appendText ?? ' World');
      return {
        expression: `String s = "${sourceStr}"; s + "${params.appendText ?? ' World'}";`,
        returnedValue: `New Object: "${appended}" (original s remains "${sourceStr}")`,
        isSuccess: true,
        explanation: `Strings in Java are IMMUTABLE. Once created in memory, characters cannot be changed in-place. Concatenation creates a brand new String object in the heap. The original String object is never mutated!`,
        category: 'Immutability'
      };
    }

    case 'stringBuilder': {
      const app = params.appendText ?? ' World';
      const sbResult = sourceStr + app;
      const reversed = sbResult.split('').reverse().join('');
      return {
        expression: `StringBuilder sb = new StringBuilder("${sourceStr}"); sb.append("${app}"); sb.reverse();`,
        returnedValue: `"${reversed}"`,
        isSuccess: true,
        explanation: `StringBuilder provides a MUTABLE buffer of characters. Unlike String concatenation in a loop (which creates O(N) discardable intermediate objects), StringBuilder.append() modifies the internal char array directly in O(1) amortized time. sb.reverse() reverses in-place!`,
        category: 'StringBuilder'
      };
    }

    default:
      return {
        expression: 'unknown',
        returnedValue: 'unknown',
        isSuccess: false,
        explanation: 'Unknown string operation',
        category: 'General'
      };
  }
}
