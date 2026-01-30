// Given two sorted arrays A and B of size M and N respectively, return the median of the two sorted arrays.
// Round of the value to the floor integer [2.6=2, 2.2=2]

// Problem Constraints

// 0 <= M <= 105
// 0 <= N <= 105
// -109 <= A[i], B[i] <= 109

// Input Format

// First argument A is an array of integers.
// First argument B is an array of integers.


// Output Format

// Return an integer.


// Example Input

// Input 1:
// A = [5, 7]
// B = [6]
// Input 2:
// A = [1, 2]
// B = [3, 4]


// Example Output

// Output 1:
// 6
// Output 2:
// 2


// Example Explanation

// Example 1:
// merged array = [5, 6, 7] and median is 6.
// Example 2:
// merged array = [1, 2, 3, 4] and median is 
// (2 + 3) / 2 = 2.5 
//             = floor(2.5) 
//             = 2

// from chat gpt instead of merging two sorted arrays and finding the median.
function medianOfTwoSorterArr(A, B) {
  let m = A.length, n = B.length;
  let total = m + n;
  let mid = Math.floor(total / 2);

  let i = 0, j = 0, count = 0;
  let prev = 0, curr = 0;

  while (count <= mid) {
    prev = curr;

    if (i < m && (j >= n || A[i] <= B[j])) {
      curr = A[i];
      i++;
    } else {
      curr = B[j];
      j++;
    }

    count++;
  }

  if (total % 2 === 0) {
    return Math.floor((prev + curr) / 2);
  } else {
    return curr;
  }
}



// This is merging two sorted arrays and finding the median

// function medianOfTwoSorterArr(A, B){
//   const arr =[]
//   let i= 0; 
//   let j = 0;
//   while(i<A.length && j< B.length){
//       if(A[i] < B[j]){
//           arr.push(A[i]);
//           i++;
//       } else {
//           arr.push(B[j]);
//           j++;
//       }
//   }
  
//   if(i < A.length){
//       for(let k = i; k<A.length; k++){
//           arr.push(A[k])
//       }
//   }
//   if(j < B.length){
//       for(let k = j; k<B.length; k++){
//           arr.push(B[k])
//       }
//   }
//   const mid = Math.floor(arr.length/2)
  
//   if(arr.length % 2 == 0){
//       return Math.floor((arr[mid]+ arr[mid-1])/2)
//   } else {
//       return arr[mid];
//   }
// }