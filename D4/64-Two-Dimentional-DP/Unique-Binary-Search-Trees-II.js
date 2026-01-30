/**
 * Problem Description
Given an integer A, how many structurally unique BST's (binary search trees) exist that can store values 1...A?

Problem Constraints
1 <= A <=18

Input Format - First and only argument is the integer A



Output Format - Return a single integer, the answer to the problem

Example Input
Input 1: 1
Input 2: 2

Example Output
Output 1: 1
Output 2: 2

Example Explanation

Explanation 1:
 Only single node tree is possible.
Explanation 2:
 2 trees are possible, one rooted at 1 and other rooted at 2.
 */
//param A : integer
//return an integer
function uniqueBinarySearchTreesII(A) {
  const dp = new Array(A+1).fill(0);
  dp[0] = 1;
  dp[1] = 1;
  for(let i = 2; i<=A; i++){
    for(let j = 1; j<= i; j++){
      let left = dp[j-1] || 1;  
      let right = dp[i-j] || 1;
      dp[i] = dp[i] + left * right;  ///ways = left * right
    }
  }
  return dp[A];
}

console.log(uniqueBinarySearchTreesII(1));
console.log(uniqueBinarySearchTreesII(2));