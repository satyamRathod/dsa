/**
 * Problem Description

Given an integer A. Return minimum count of numbers, sum of whose squares is equal to A.

Problem Constraints
1 <= A <= 105

Input Format - First and only argument is an integer A.
Output Format - Return an integer denoting the minimum count.

Example Input
Input 1:
 A = 6
Input 2:
 A = 5

Example Output
Output 1: 3
Output 2: 2

Example Explanation
Explanation 1:
 Possible combinations are : (12 + 12 + 12 + 12 + 12 + 12) and (12 + 12 + 22).
 Minimum count of numbers, sum of whose squares is 6 is 3. 
Explanation 2:
 We can represent 5 using only 2 numbers i.e. 12 + 22 = 5
 */

//param A : integer
//return an integer
//  function minimumNumberOfSquares(A) {
//   if (A <= 0) return 0; // by convention

//   // Precompute all perfect squares <= A
//   const squares = [];
//   for (let x = 1; x * x <= A; x++) {
//     squares.push(x * x);
//   }

//   // dp[i] = min # of squares to make sum i
//   const dp = new Array(A + 1).fill(Infinity);
//   dp[0] = 0;

//   // Bottom-up fill
//   for (let i = 1; i <= A; i++) {
//     for (const s of squares) {
//       if (s > i) break;
//       dp[i] = Math.min(dp[i], dp[i - s] + 1);
//     }
//   }

//   return dp[A];

//  }

function test(A) {
  const squares = []
  for(let i=1; i*i<=A;i++){
    squares.push(i*i);
  }
  const dp = new Array(A+1).fill(A);
  dp[0] = 0;
  dp[1] = 1;
  for(let i = 1; i <= A; i++){
    for(let squre of squares){
      if(squre > i ){
        break;
      }
      dp[i] = Math.min(dp[i], dp[i-square]+1)
    }
  }
  
}
 console.log(minimumNumberOfSquares(6));
 console.log(minimumNumberOfSquares(5));
 console.log(minimumNumberOfSquares(12));