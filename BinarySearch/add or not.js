// Problem - Given an array of integers A of size N and an integer B.
// In a single operation, any one element of the array can be increased by 1. You are allowed to do at most B such operations.
// Find the number with the maximum number of occurrences and return an array C of size 2, where C[0] is the number of occurrences, and C[1] is the number with maximum occurrence.
// If there are several such numbers, your task is to find the minimum one.

// Example Input
// Input 1:
// A = [3, 1, 2, 2, 1]
// B = 3  

// Example Output
// Output 1:
// [4, 2]

// Solution
// We can use binary search to find the number with the maximum number of occurrences.
// We can use a helper function to check if a number has the maximum number of occurrences.
// If the number has the maximum number of occurrences, we can return true.
// If the number does not have the maximum number of occurrences, we can return false.
// We can use binary search to find the number with the maximum number of occurrences.
// Time Complexity: O(n log n)  
// Space Complexity: O(1)

function addOrNot(A, B){
  A.sort((a, b) => a - b);
  let n = A.length;

  let left = 0;
  let total = 0;
  let maxFreq = 0;
  let bestNum = A[0];

  for (let right = 0; right < n; right++) {
      total += A[right];

      let windowSize = right - left + 1;
      let opsNeeded = windowSize * A[right] - total;

      while (opsNeeded > B) {
      total -= A[left];
      left++;
      windowSize = right - left + 1;
      opsNeeded = windowSize * A[right] - total;
      }

      if (
      windowSize > maxFreq ||
      (windowSize === maxFreq && A[right] < bestNum)
      ) {
      maxFreq = windowSize;
      bestNum = A[right];
      }
  }

  return [maxFreq, bestNum];
}
console.log(addOrNot([3, 1, 2, 2, 1], 3));