const assert = require('node:assert'); // Do not touch this

/* 
 * You'll earn points for each test your function passes. 
 * There are 15 tests total: 5 that you can see and work with, 
 * plus 10 hidden tests that I'll use to evaluate your final submission.
 */

/* 
 * To test your function just run this file using one of the following:
 * - the F5 (varies dependinng on your config)
 * - Run>Start Debugging
 * - running node problem_2.js on the terminal
 */
function isValidParentheses(str) {

  // TODO: Write your solution here.

  const stack = [];

  const bracketPairs ={
    ')': '(',
    '}': '{',
    ']': '['
  };

  for (let z = 0; z < str.length; z++) {
    const char = str[z];
  

  if (char in bracketPairs) {
    const topElement = stack.length > 0 ? stack.pop() : '#';

    if (bracketPairs[char] !== topElement) {
        return false;
    }
  } else{
    stack.push(char);
  }
}
  return stack.length === 0;

}

/* 
 * +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 * Ignore everything under this part as this is only to help you asses if what you built is accurate.
 * DO NOT MODIFY ANYTHING UNDER THIS COMMENT, ANY MODIFICATION COULD RESULT WITH THE INVALIDATION OF YOUR
 * SUBMISSION.
 * +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 */

// Helper to run tests
function runTest(id, input, expected) {
  try {
    const result = isValidParentheses(input);
    assert.strictEqual(result, expected);
    console.log(`Test ${id} Passed: "${input}" => ${expected}`);
  } catch (err) {
    console.error(`Test ${id} Failed: "${input}" | Expected ${expected} but got ${!expected}`);
  }
}

console.log("Starting Parentheses Validation Tests...\n");
// --- 15 COMPREHENSIVE TEST CASES ---

// Basic Valid Cases
runTest(1, "()", true);
runTest(2, "[]", true);
runTest(3, "{}", true);

// Combined Valid Cases
runTest(4, "()[]{}", true);
runTest(5, "{[()]}", true);

console.log("\nTests Completed.");