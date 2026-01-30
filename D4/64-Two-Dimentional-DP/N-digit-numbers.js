/**
 * Problem Description

Find out the number of A digit positive numbers, whose digits on being added equals to a given number B.
Note that a valid number starts from digits 1-9 except the number 0 itself. i.e. leading zeroes are not allowed.
Since the answer can be large, output answer modulo 1000000007

Problem Constraints
1 <= A <= 1000
1 <= B <= 10000

Input Format
- First argument is the integer A
- Second argument is the integer B

Output Format
- Return a single integer, the answer to the problem

Example Input

Input 1:
 A = 2
 B = 4
Input 2:
 A = 1
 B = 3


Example Output

Output 1: 4
Output 2: 1


Example Explanation

Explanation 1:
 Valid numbers are {22, 31, 13, 40}
 Hence output 4.
Explanation 2:
 Only valid number is 3
 */


 //dp[i][s] = number of ways to form an i-digit number (leading digit can be 0 here) 
 //such that sum of digits = s
function nDigitNumbers(A, B) {
  const MOD = 1000000007;
    let dp = Array.from({length: A}, () => Array(B+1).fill(0));

    // Base case
    dp[0][0] = 1;

    // Build DP
    for (let i = 1; i < A; i++) {
        for (let s = 0; s <= B; s++) {
            for (let d = 0; d <= 9; d++) {
                if (s - d >= 0) {
                    dp[i][s] = (dp[i][s] + dp[i-1][s-d]) % MOD;
                }
            }
        }
    }

    // Count numbers with first digit [1..9]
    let ans = 0;
    for (let d = 1; d <= 9; d++) {
        if (B - d >= 0) {
            ans = (ans + dp[A-1][B-d]) % MOD;
        }
    }
    return ans;
}

console.log(nDigitNumbers(2, 4));
console.log(nDigitNumbers(1, 3));


//space optimized
function countNumbers(A, B) {
  const MOD = 1000000007;

  let dpPrev = new Array(B + 1).fill(0);
  let dpCurr = new Array(B + 1).fill(0);

  // Base case: 0 digits → sum 0 = 1 way
  dpPrev[0] = 1;

  // Fill DP for digits 1..(A-1)  (excluding the first digit)
  for (let i = 1; i < A; i++) {
      dpCurr.fill(0);
      for (let s = 0; s <= B; s++) {
          if (dpPrev[s] === 0) continue;
          for (let d = 0; d <= 9; d++) {
              if (s + d <= B) {
                  dpCurr[s + d] = (dpCurr[s + d] + dpPrev[s]) % MOD;
              }
          }
      }
      [dpPrev, dpCurr] = [dpCurr, dpPrev]; // swap references
  }

  // Count valid numbers by choosing first digit [1..9]
  let ans = 0;
  for (let d = 1; d <= 9; d++) {
      if (B - d >= 0) {
          ans = (ans + dpPrev[B - d]) % MOD;
      }
  }
  return ans;
}

// Example:
console.log(countNumbers(2, 4)); // Output: 4
console.log(countNumbers(3, 6)); // Output: 21
