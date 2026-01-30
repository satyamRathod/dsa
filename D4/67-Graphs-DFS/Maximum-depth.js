/**
 * Problem Description

Given a Tree of A nodes having A-1 edges. Each node is numbered from 1 to A where 1 is the root of the tree.

You are given Q queries. In each query, you will be given two integers L and X. Find the value of such node which lies at level L mod (MaxDepth + 1) and has value greater than or equal to X.

Answer to the query is the smallest possible value or -1, if all the values at the required level are smaller than X.

NOTE:

Level and Depth of the root is considered as 0.
It is guaranteed that each edge will be connecting exactly two different nodes of the tree.
Please read the input format for more clarification.


Problem Constraints

2 <= A, Q(size of array E and F) <= 105
1 <= B[i], C[i] <= A
1 <= D[i], E[i], F[i] <= 106


Input Format

The first argument is an integer A denoting the number of nodes.
The second and third arguments are the integer arrays B and C where for each i (0 <= i < A-1), B[i] and C[i] are the nodes connected by an edge.
The fourth argument is an integer array D, where D[i] denotes the value of the (i+1)th node
The fifth and sixth arguments are the integer arrays E and F where for each i (0 <= i < Q), E[i] denotes L and F[i] denotes X for ith query.


Output Format
Return an array of integers where the ith element denotes the answer to ith query.

Example Input

Input 1:

 A = 5
 B = [1, 4, 3, 1]
 C = [5, 2, 4, 4]
 D = [7, 38, 27, 37, 1]
 E = [1, 1, 2]
 F = [32, 18, 26]
Input 2:

 A = 3
 B = [1, 2]
 C = [3, 1]
 D = [7, 15, 27]
 E = [1, 10, 1]
 F = [29, 6, 26]


Example Output

Output 1:

 [37, 37, 27]
Output 2:

 [-1, 7, 27]


Example Explanation

Explanation 1:

      1[7]
     /    \
   5[1]  4[37]
        /    \
       2[38]  3[27]

 Query 1: 
    L = 1, X = 32
    Nodes for level 1 are 5, 4
    Value of Node 5 = 1 < 32
    Value of Node 4 = 37 >= 32
    Ans = 37
Explanation 2:

      1[7]
     /    \
   2[15]  3[27]

 Query 1: 
    L = 1, X = 6
    Nodes for level 1 are 2, 3 having value 15 and 27 respectively.
    Answer = -1 (Since no node is greater or equal to 29).
 Query 1: 
    L = 10 % 2 = 0, X = 6
    Nodes for level 0 is 1 having value 7.
    Answer = 7.     
 */

 //param A : integer
 //param B : array of integers
 //param C : array of integers
 //param D : array of integers
 //param E : array of integers
 //param F : array of integers
 //return an array of integers
function maximumDepth(A, B, C, D, E, F) {
  // 1. Build adjacency list
  const adj = Array.from({ length: A + 1 }, () => []);
  for (let i = 0; i < A - 1; i++) {
    adj[B[i]].push(C[i]);
    adj[C[i]].push(B[i]);
  }

  // 2. BFS to compute levels and maxDepth
  const level = Array(A + 1).fill(-1);
  const queue = [1];
  level[1] = 0;
  let maxDepth = 0;

  while (queue.length) {
    const node = queue.shift();
    for (const nei of adj[node]) {
      if (level[nei] === -1) {
        level[nei] = level[node] + 1;
        maxDepth = Math.max(maxDepth, level[nei]);
        queue.push(nei);
      }
    }
  }

  // 3. Group node values by level
  const levels = Array.from({ length: maxDepth + 1 }, () => []);
  for (let i = 1; i <= A; i++) {
    const lvl = level[i];
    if (lvl >= 0) levels[lvl].push(D[i - 1]);
  }

  // 4. Sort each level’s values
  for (let lvl = 0; lvl <= maxDepth; lvl++) {
    levels[lvl].sort((a, b) => a - b);
  }

  // 5. Binary search helper
  const lowerBound = (arr, x) => {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] >= x) hi = mid;
      else lo = mid + 1;
    }
    return lo < arr.length ? arr[lo] : -1;
  };

  // 6. Answer queries
  const result = [];
  for (let i = 0; i < E.length; i++) {
    const L = E[i], X = F[i];
    const lvl = L % (maxDepth + 1);
    const ans = lowerBound(levels[lvl], X);
    result.push(ans);
  }

  return result;
}