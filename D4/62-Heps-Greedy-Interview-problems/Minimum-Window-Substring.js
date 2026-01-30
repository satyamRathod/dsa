/**
 * Problem Description

Given two strings A and B of lengths m and n respectively, return the minimum window substring of A such that every character in B (including duplicates) is included in the window. If there is no such substring, return "-1".
When there are multiple answers, return the one which appears first in A.

Problem Constraints
m == A.length
n == B.length
1 <= m, n <= 105
A and B consist of uppercase and lowercase English letters.

Input Format - First argument is a string A and second argument is a string B.

Output Format - Return a string.

Example Input
Input 1:
A = "ADOBECODEBANC"
B = "ABC"
Input 2:
A = "abaca"
B = "aa"
Input 3:
A = "a"
B = "aa"

Example Output
Output 1:
"BANC"
Output 2:
 "aba"
Output 3:
 "-1"


Example Explanation

Explanation 1:
 The minimum window substring "BANC" includes 'A', 'B', and 'C' from string B.
Explanation 2:
Both "aba" and "aca" are the shortest substrings of A that contain all characters of B. 
However, since "aba" appears before "aca" in A, we return "aba".
Explanation 3:
Both 'a's from B must be included in the window.
Since the largest window of A only has one 'a', return "-1".
 */

function minimumWindowSubstring(A, B) {
  if(B.length > A.length) return "-1";

  

  const need = new Map();
  for (let c of B) {
    need.set(c, (need.get(c) || 0) + 1);
  }

  const have = new Map();
  let required = need.size; // distinct chars in B
  let formed = 0;

  let l = 0, r = 0;
  let minLen = Infinity, start = 0;

  while (r < A.length) {
    let c = A[r];
    have.set(c, (have.get(c) || 0) + 1);

    if (need.has(c) && have.get(c) === need.get(c)) {
      formed++;
    }

    // Try to shrink window
    while (l <= r && formed === required) {
      if (r - l + 1 < minLen) {
        minLen = r - l + 1;
        start = l;
      }

      let leftChar = A[l];
      have.set(leftChar, have.get(leftChar) - 1);
      if (need.has(leftChar) && have.get(leftChar) < need.get(leftChar)) {
        formed--;
      }
      l++;
    }

    r++;
  }

  return minLen === Infinity ? "-1" : A.substring(start, start + minLen);
}

console.log(minimumWindowSubstring("ADOBECODEBANC", "ABC"));
console.log(minimumWindowSubstring("abaca", "aa"));
console.log(minimumWindowSubstring("a", "aa"));