/**
 * Problem Description
Given a sorted matrix of integers A of size N x M and an integer B.
Each of the rows and columns of matrix A is sorted in ascending order, find the Bth smallest element in the matrix.
NOTE: Return The Bth smallest element in the sorted order, not the Bth distinct element.

Problem Constraints
1 <= N, M <= 500
1 <= A[i] <= 10^9
1 <= B <= N * M

Input Format
- The first argument given is the integer matrix A.
- The second argument given is an integer B.

Output Format - Return the B-th smallest element in the matrix.

Example Input
Input 1:

 A = [ [9, 11, 15],
       [10, 15, 17] ] 
 B = 6
Input 2:
 A = [  [5, 9, 11],
        [9, 11, 13],
        [10, 12, 15],
        [13, 14, 16],
        [16, 20, 21] ]
 B = 12

Example Output
Output 1: 17
Output 2: 16

Example Explanation
Explanation 1:
 6th smallest element in the sorted matrix is 17.
Explanation 2:
 12th smallest element in the sorted matrix is 16.
 */

 const { PriorityQueue } = require('datastructures-js');
 function kthSmallestElementInSortedMatrix(A, B) {
  let rows = A.length;
  let cols = A[0].length;
  let pq = new PriorityQueue((a,b) => a-b);
  for(let i=0; i<rows; i++){
    for(let j=0; j<cols; j++){
      pq.push(A[i][j]);
    }
  }
  while (B > 1) {
    pq.pop();
    B--;
  }
  return pq.pop();
 }

 //Approach 2 - using k sorted arrays and heap
 function kthSmallestElementInSortedMatrix1(A, B) {
  const pq = new PriorityQueue((a,b) => a[0]-b[0]);
  for(let i=0; i<A.length; i++){
    pq.push([A[i][0], i, 0])
  }


  while(B > 1){
    const [val, row, col] = pq.pop();
    let newCol = col+1;
    if(newCol < A[row].length){
      pq.push([A[row][newCol], row, newCol]);
    }
    B--;
  }

  return pq.pop()[0];
  }

  console.log(kthSmallestElementInSortedMatrix1([[9, 11, 15], [10, 15, 17]], 6));
  console.log(kthSmallestElementInSortedMatrix1([[5, 9, 11], [9, 11, 13], [10, 12, 15], [13, 14, 16], [16, 20, 21]], 12));
 

 console.log(kthSmallestElementInSortedMatrix([[9, 11, 15], [10, 15, 17]], 6));
 console.log(kthSmallestElementInSortedMatrix([[5, 9, 11], [9, 11, 13], [10, 12, 15], [13, 14, 16], [16, 20, 21]], 12));