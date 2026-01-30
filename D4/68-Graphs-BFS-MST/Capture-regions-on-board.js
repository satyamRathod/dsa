/**
 * Problem Description

Given a 2-D board A of size N x M containing 'X' and 'O', capture all regions surrounded by 'X'.
A region is captured by flipping all 'O's into 'X's in that surrounded region.

Problem Constraints
1 <= N, M <= 1000

Input Format - First and only argument is a N x M character matrix A.



Output Format - Return nothing. Make changes to the the input only as matrix is passed by reference.



Example Input

Input 1:

 A = [ 
       [X, X, X, X],
       [X, O, O, X],
       [X, X, O, X],
       [X, O, X, X] 
     ]
Input 2:

 A = [
       [X, O, O],
       [X, O, X],
       [O, O, O]
     ]


Example Output

Output 1:

 After running your function, the board should be:
 A = [
       [X, X, X, X],
       [X, X, X, X],
       [X, X, X, X],
       [X, O, X, X]
     ]
Output 2:

 After running your function, the board should be:
 A = [
       [X, O, O],
       [X, O, X],
       [O, O, O]
     ]


Example Explanation

Explanation 1:

 O in (4,2) is not surrounded by X from below.
Explanation 2:

 No O's are surrounded.
 */

function captureRegionsOnBoard(board) {
  const n = board.length;
  if (n === 0) return board;
  const m = board[0].length;
  if (m === 0) return board;

  // Convert each row to an array so we can modify characters easily
  for (let i = 0; i < n; i++) board[i] = board[i].split("");

  // DFS helper
  function dfs(i, j) {
    if (i < 0 || i >= n || j < 0 || j >= m || board[i][j] !== "O") return;
    board[i][j] = "#"; // mark as safe (connected to border)
    dfs(i - 1, j);
    dfs(i + 1, j);
    dfs(i, j - 1);
    dfs(i, j + 1);
  }

  // Step 1: Start DFS from all border 'O's
  for (let i = 0; i < n; i++) {
    if (board[i][0] === "O") dfs(i, 0);
    if (board[i][m - 1] === "O") dfs(i, m - 1);
  }
  for (let j = 0; j < m; j++) {
    if (board[0][j] === "O") dfs(0, j);
    if (board[n - 1][j] === "O") dfs(n - 1, j);
  }

  // Step 2: Flip remaining 'O' to 'X' and '#' back to 'O'
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (board[i][j] === "O") board[i][j] = "X";
      else if (board[i][j] === "#") board[i][j] = "O";
    }
  }

  // Convert rows back to strings
  return board.map((row) => row.join(""));
}

console.log(captureRegionsOnBoard([["X", "X", "X", "X"], ["X", "O", "O", "X"], ["X", "X", "O", "X"], ["X", "O", "X", "X"]]));