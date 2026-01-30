/** Problem Description
You are given an array A of integers that represent the lengths of ropes.
You need to connect these ropes into one rope. The cost of joining two ropes equals the sum of their lengths.
Find and return the minimum cost to connect these ropes into one rope.

Problem Constraints
1 <= length of the array <= 100000
1 <= A[i] <= 1000

Input Format - The only argument given is the integer array A.
Output Format - Return an integer denoting the minimum cost to connect these ropes into one rope.

Example Input - Input 1:
 A = [1, 2, 3, 4, 5]

Example Input - Input 2:
 A = [5, 17, 100, 11]

Example Output - Output 1:
 33

Example Output - Output 2:
 182

Example Explanation - Explanation 1:
 Given array A = [1, 2, 3, 4, 5].
 Connect the ropes in the following manner:
 1 + 2 = 3
 3 + 3 = 6
 4 + 5 = 9
 6 + 9 = 15

 So, total cost  to connect the ropes into one is 3 + 6 + 9 + 15 = 33.

Example Explanation - Explanation 2:
 Given array A = [5, 17, 100, 11].
 Connect the ropes in the following manner:
 5 + 11 = 16
 16 + 17 = 33
 33 + 100 = 133

 So, total cost  to connect the ropes into one is 16 + 33 + 133 = 182.
 */

const { PriorityQueue } = require('datastructures-js');
 function connectRopes(A) {
    const pq = new PriorityQueue((a, b) => a - b);
    for(let num of A) {
      pq.push(num);
    }

    let totalCost = 0;

    while(pq.size() > 1){
      let rope1 = pq.pop(); //pull 2 smallest ropes everytime;
      let rope2 = pq.pop();

      let newRope = rope1 + rope2;
      totalCost = totalCost + newRope

      pq.push(newRope);
    }

    return totalCost;
 }

 console.log(connectRopes([1, 2, 3, 4, 5]));
 console.log(connectRopes([5, 17, 100, 11]));