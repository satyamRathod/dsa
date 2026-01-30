// Given an array of integers A and an integer B, find and return the maximum value K such that there is no subarray in A of size K with the sum of elements greater than B.

// Problem Constraints
// 1 <= |A| <= 100000
// 1 <= A[i] <= 10^9
// 1 <= B <= 10^9

// Input Format
// The first argument given is the integer array A.
// The second argument given is integer B.

// Output Format
// Return the maximum value of K (sub array length).

// Example Input
// Input 1:
// A = [1, 2, 3, 4, 5]
// B = 10

// Example Output
// Output 1:
// 2

// Example Explanation
// Explanation 1:
// The subarray [4, 5] is the largest size of the subarray with the sum of elements less than 10.


// Solution
// We can use binary search to find the maximum value of K.
// We can use a helper function to check if a subarray of size K has a sum of elements greater than B.
// If the subarray has a sum of elements greater than B, we can return false.
// If the subarray has a sum of elements less than or equal to B, we can return true.
// We can use binary search to find the maximum value of K.

// Time Complexity: O(n log n)
// Space Complexity: O(1)


// Code
function specialInteger(A, B) {
    let left = 1;
    let right = A.length;
    let result = 0;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (check(A, B, mid)) {
            result = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}
function check(A, B, K) {
    let sum = 0;
    for (let i = 0; i < K; i++) {
        sum += A[i];
    }
    if (sum > B) {
        return false;
    }
    for (let i = K; i < A.length; i++) {
        sum += A[i] - A[i - K];
        if (sum > B) {
            return false;
        }
    }
    return true;
}
console.log(specialInteger([1, 2, 3, 4, 5], 10));




