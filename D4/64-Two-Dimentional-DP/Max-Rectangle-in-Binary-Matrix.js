/**
 * Problem Description

Given a 2-D binary matrix A of size N x M filled with 0's and 1's, find the largest rectangle containing only ones and return its area.

Problem Constraints
1 <= N, M <= 100

Input Format - The first argument is a 2-D binary array A.

Output Format - Return an integer denoting the area of the largest rectangle containing only ones.



Example Input

Input 1:

 A = [
       [1, 1, 1]
       [0, 1, 1]
       [1, 0, 0] 
     ]

Input 2:

 A = [
       [0, 1, 0]
       [1, 1, 1]
     ] 

Example Output

Output 1: 4
Output 2: 3


Example Explanation

Explanation 1:
 As the max area rectangle is created by the 2x2 rectangle created by (0, 1), (0, 2), (1, 1) and (1, 2).
Explanation 2:
 As the max area rectangle is created by the 1x3 rectangle created by (1, 0), (1, 1) and (1, 2).
 */

 //param A : array of array of integers
 //return an integer
function maxRectangleInBinaryMatrix(A) {
  let rows = A.length;
  let cols = A[0].length;

  //calculate width till each cell. counting zeroes on the left;
  for(let i = 0; i<rows; i++){
    for(let j = 1; j<cols; j++){
      if(A[i][j] === 1){
        A[i][j] = A[i][j-1] + 1;
      }
    }
  }

  let maxArea = 0;
  for(let i = 0; i<rows; i++){
    for(let j = 0; j<cols; j++){
      let height = 1;
      let width = A[i][j];
      while(i-height+1 >= 0 && A[i-height+1][j] > 0){
        width = Math.min(width, A[i-height+1][j]);
        maxArea = Math.max(maxArea, height * width);
        height++;
      }
    }
  }
  return maxArea;
}

console.log(maxRectangleInBinaryMatrix([[1, 1, 1], [0, 1, 1], [1, 0, 0]]));
console.log(maxRectangleInBinaryMatrix([[0, 1, 0], [1, 1, 1]]));


function maxRectangleInBinaryMatrix(A) {
  let rows = A.length;
  if (rows === 0) return 0;
  let cols = A[0].length;

  // heights[j] = consecutive ones ending at current row in column j
  let heights = new Array(cols).fill(0);
  let maxArea = 0;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      heights[j] = A[i][j] === 1 ? heights[j] + 1 : 0;
    }
    maxArea = Math.max(maxArea, largestRectangleArea(heights));
  }

  return maxArea;
}

function largestRectangleArea(heights) {
  let stack = [];
  let maxArea = 0;

  for (let i = 0; i <= heights.length; i++) {
    let h = i === heights.length ? 0 : heights[i];
    while (stack.length && h < heights[stack[stack.length - 1]]) {
      let height = heights[stack.pop()];
      let leftIndex = stack.length ? stack[stack.length - 1] : -1;
      let width = i - leftIndex - 1;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}

// Example:
console.log(maxRectangleInBinaryMatrix([
  [1,0,1,0,0],
  [1,0,1,1,1],
  [1,1,1,1,1],
  [1,0,0,1,0]
])); // 6
// 📝 Why this is simpler
// No need to mutate A into widths.

// No nested upward expansion loop.

// Time complexity O(N × M) instead of up to O(N² × M).