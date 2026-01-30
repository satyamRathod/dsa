/**
 * Problem Description

Given character matrix A of dimensions N×M consisting of O's and X's, where O = white, X = black.

Return the number of black shapes. A black shape consists of one or more adjacent X's (diagonals not included)


Problem Constraints
1 <= N, M <= 1000

A[i][j] = 'X' or 'O'

Input Format
The First and only argument is character matrix A.

Output Format
Return a single integer denoting number of black shapes.

Example Input

Input 1:
 A = [ [X, X, X], [X, X, X], [X, X, X] ]

Input 2:
 A = [ [X, O], [O, X] ]

Example Output

Output 1: 1
Output 2: 2


Example Explanation

Explanation 1:
 All X's belong to single shapes
Explanation 2:
 Both X's belong to different shapes
 */

function blackShapes(board) {
  // store the rows and cols values
  const N = A.length,
    M = A[0].length;

  // initialize the result and visited state matrix
  // we need the matrix to know the status of each cell during traversal whether it is already covered or not
  let result = 0,
    visited = Array(N)
      .fill(null)
      .map((_) => Array(M).fill(false));

  // function to cover a cell
  function traverse(row, col, shouldAdd) {
    // return if the cell is invalid OR if the cell is 'O' OR if the cell is already visited
    if (
      row < 0 ||
      row >= N ||
      col < 0 ||
      col >= M ||
      A[row][col] == "O" ||
      visited[row][col]
    )
      return;

    // if the flag is allowed then it means that a new shape is being traversed
    shouldAdd && result++;

    // mark the visited status of the cell
    visited[row][col] = true;

    // traverse the adjacent cells and set the flag as false as we are in the same shape presently
    traverse(row - 1, col, false);
    traverse(row + 1, col, false);
    traverse(row, col + 1, false);
    traverse(row, col - 1, false);
  }

  // loop through each cell and call the traverse logic
  for (i = 0; i < N; i++) {
    for (j = 0; j < M; j++) {
      traverse(i, j, true);
    }
  }

  // return result
  return result;
}

console.log(blackShapes([["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]));
console.log(blackShapes([["X", "O"], ["O", "X"]]));