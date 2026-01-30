/**
 * Problem Description

You are climbing a staircase and it takes A steps to reach the top.
Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?
Return the number of distinct ways modulo 1000000007

Problem Constraints
1 <= A <= 10^5

Input Format - The first and the only argument contains an integer A, the number of steps.

Output Format - Return an integer, representing the number of ways to reach the top.

Example Input
Input 1:
 A = 2
Input 2:
 A = 3

Example Output
Output 1:
 2
Output 2:
 3

Example Explanation

Explanation 1:
 Distinct ways to reach top: [1, 1], [2].
Explanation 2:
 Distinct ways to reach top: [1 1 1], [1 2], [2 1].
 */

 //param A : integer
 //return an integer
 function stairs(A) {
  const MOD = 1000000007;
  let dp1 = 1;
  let dp2 = 1;

  for(let i = 2; i<=A; i++){
    let ways = (dp1 + dp2) % MOD;
    dp1 = dp2;
    dp2 = ways;
  }
  return dp2;
 }

 console.log(stairs(2));
 console.log(stairs(3));