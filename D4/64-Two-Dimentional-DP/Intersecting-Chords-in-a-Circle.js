/**
 * Problem Description

Given a number A, return number of ways you can draw A chords in a circle with 2 x A points such that no 2 chords intersect.
Two ways are different if there exists a chord which is present in one way and not in other.
Return the answer modulo 109 + 7.

Problem Constraints
1 <= A <= 103

Input Format - The first and the only argument contains the integer A.

Output Format - Return an integer answering the query as described in the problem statement.

Example Input
Input 1:
 A = 1
Input 2:
 A = 2

Example Output
Output 1: 1
Output 2: 2

Example Explanation

Explanation 1:
 If points are numbered 1 to 2 in clockwise direction, then different ways to draw chords are: {(1-2)} only. So, we return 1.

Explanation 2:
 If points are numbered 1 to 4 in clockwise direction, then different ways to draw chords are:{(1-2), (3-4)} and {(1-4), (2-3)}.
 So, we return 2.
*/

//param A : integer
//return an integer
function intersectingChordsInACircle(A) {
  const dp = new Array(A+1).fill(0);
  dp[0] = 1;
  dp[1] = 1;
  for(let i = 2; i<=A; i++){
    for(let j = 0; j<i; j++){
      dp[i] = (dp[i] + dp[j] * dp[i-j-1]) % 1000000007;   //this is catalan number formula. here dp[i] is the number of ways to draw chords in a circle with 2*i points. each chord splits the circle into 2 parts, so we can use dp[j] to count the number of ways to draw chords in the first part and dp[i-j-1] to count the number of ways to draw chords in the second part.
    }
  }
  return dp[A];
}

console.log(intersectingChordsInACircle(1));
console.log(intersectingChordsInACircle(2));