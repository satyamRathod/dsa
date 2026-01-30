/**
 * Problem Description

There are A islands and there are M bridges connecting them. Each bridge has some cost attached to it.
We need to find bridges with minimal cost such that all islands are connected.
It is guaranteed that input data will contain at least one possible scenario in which all islands are connected with each other.


Problem Constraints

1 <= A, M <= 6*104
1 <= B[i][0], B[i][1] <= A
1 <= B[i][2] <= 103


Input Format
The first argument contains an integer, A, representing the number of islands.
The second argument contains an 2-d integer matrix, B, of size M x 3 where Island B[i][0] and B[i][1] are connected using a bridge of cost B[i][2].


Output Format
Return an integer representing the minimal cost required.



Example Input

Input 1:

 A = 4
 B = [  [1, 2, 1]
        [2, 3, 4]
        [1, 4, 3]
        [4, 3, 2]
        [1, 3, 10]  ]
Input 2:

 A = 4
 B = [  [1, 2, 1]
        [2, 3, 2]
        [3, 4, 4]
        [1, 4, 3]   ]


Example Output

Output 1: 6
Output 2: 6


Example Explanation

Explanation 1:

 We can choose bridges (1, 2, 1), (1, 4, 3) and (4, 3, 2), where the total cost incurred will be (1 + 3 + 2) = 6.
Explanation 2:

 We can choose bridges (1, 2, 1), (2, 3, 2) and (1, 4, 3), where the total cost incurred will be (1 + 2 + 3) = 6.
 */

 const { MinHeap } = require("datastructures-js");
//param A : integer
//param B : array of array of integers
//return an integer
 function commutableIslands(A, B) {
  const adj = Array.from({ length: A + 1 }, () => []);

  for (const [u, v, cost] of B) {
    adj[u].push([v, cost]);
    adj[v].push([u, cost]);
  }

  const visited = new Set();
  const heap = new MinHeap((a, b) => b ? a[0] - b[0]: a[0]); // a = [cost, node]

  heap.push([0, 1]); // Start with node 1, cost 0

  let totalCost = 0;

  while (heap.size() > 0 && visited.size < A) {
    const [cost, node] = heap.pop();
    // console.log('node', cost, node, visited)
    if (visited.has(node)) continue;
    // console.log("in")
    visited.add(node);
    totalCost += cost;

    for (const [neighbor, edgeCost] of adj[node]) {
      if (!visited.has(neighbor)) {
        heap.push([edgeCost, neighbor]);
      }
    }
  }

  return totalCost;
 }

 console.log(commutableIslands(4, [[1, 2, 1], [2, 3, 4], [1, 4, 3], [4, 3, 2], [1, 3, 10]]));