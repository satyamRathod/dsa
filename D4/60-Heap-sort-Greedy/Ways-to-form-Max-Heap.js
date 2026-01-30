/** 
 * Problem Description
Max Heap is a special kind of complete binary tree in which, for every node, the value present in that node is greater than the value present in its children nodes.
Find the number of distinct Max Heap that can be made from A distinct integers.
In short, you have to ensure the following properties for the max heap :
Heap has to be a complete binary tree ( A complete binary tree is a binary tree in which every level, except possibly the last, is completely filled, and all nodes are as far left as possible.)
Every node is greater than all its children.
NOTE: If you want to know more about Heaps, please visit this link. Return your answer modulo 109 + 7.

Problem Constraints
1 <= A <= 100

Input Format - The first and only argument is an integer A.
Output Format - Return an integer denoting the number of distinct Max Heap.

Example Input
Input 1:
 A = 4
Input 2:
 A = 10

Example Output
Output 1: 3
Output 2: 3360

Example Explanation
Explanation 1:

 Let us take 1, 2, 3, 4 as our 4 distinct integers
 Following are the 3 possible max heaps from these 4 numbers :
      4           4                     4
    /  \         / \                   / \ 
   3    2   ,   2   3      and        3   1
  /            /                     /    
 1            1                     2
Explanation 2:

 Number of distinct heaps possible with 10 distinct integers = 3360.
*/

const MOD = 1000000007n;

// Pascal's triangle for nCr % MOD (BigInt)
function computeNCR(n) {
  const nCr = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0n));
  for (let i = 0; i <= n; i++) {
    nCr[i][0] = 1n;
    nCr[i][i] = 1n;
    for (let j = 1; j < i; j++) {
      nCr[i][j] = (nCr[i - 1][j - 1] + nCr[i - 1][j]) % MOD;
    }
  }
  return nCr;
}

function getLeft(totalNodes) {
  if (totalNodes <= 1) return 0;

  const h = Math.floor(Math.log2(totalNodes)); // height of heap
  const maxNodesAtH = 1 << h;                  // 2^h
  const nodesAbove = maxNodesAtH - 1;          // nodes before last level
  const nodesLast = totalNodes - nodesAbove;   // nodes in last level

  const leftMax = maxNodesAtH >> 1;            // max nodes left can take at last level
  const leftLast = Math.min(leftMax, nodesLast);

  return ( (maxNodesAtH >> 1) - 1 ) + leftLast;
}

function waysToFormMaxHeap(n) {
  const nCr = computeNCR(n);
  const dp = Array(n + 1).fill(0n);
  dp[0] = 1n;
  dp[1] = 1n;

  for (let i = 2; i <= n; i++) {
    const L = getLeft(i);
    const R = i - 1 - L;
    const ways = nCr[i - 1][L]; // BigInt
    dp[i] = (((ways * dp[L]) % MOD) * dp[R]) % MOD; // BigInt-safe mult
  }

  // Convert to Number for convenience (result fits safely)
  return Number(dp[n]);
}

console.log(waysToFormMaxHeap(4));
console.log(waysToFormMaxHeap(10));