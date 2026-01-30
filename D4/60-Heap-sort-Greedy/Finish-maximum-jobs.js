/**
 * Problem Description

There are N jobs to be done, but you can do only one job at a time. Given an array A denoting the start time of the jobs and an array B denoting the finish time of the jobs. Your aim is to select jobs in such a way so that you can finish the maximum number of jobs. Return the maximum number of jobs you can finish.

Problem Constraints
1 <= N <= 105
1 <= A[i] < B[i] <= 109

Input Format -
The first argument is an integer array A of size N, denoting the start time of the jobs.
The second argument is an integer array B of size N, denoting the finish time of the jobs.

Output Format - Return an integer denoting the maximum number of jobs you can finish.

Example Input -
Input 1:
 A = [1, 5, 7, 1]
 B = [7, 8, 8, 8]
Input 2:
 A = [3, 2, 6]
 B = [9, 8, 9]

Example Output -
Output 1: 2
Output 2:1

Example Explanation -
Explanation 1:
 We can finish the job in the period of time: (1, 7) and (7, 8).
Explanation 2:
 Since all three jobs collide with each other. We can do only 1 job.
 */

 //param A : array of integers
 //param B : array of integers
 //return an integer
 function finishMaximumJobs(A, B) {
  const arr = [];
  for(let i=0; i<A.length; i++){
    arr.push([A[i], B[i]]);
  }
  arr.sort((a,b) => a[1] - b[1]);
  let lastEndTime = 0;
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    const [startTime, endTime] = arr[i];
    if(startTime >= lastEndTime) {
      count++;
      lastEndTime = endTime; 
    }
  }
  return count;
 }

 console.log(finishMaximumJobs([1, 5, 7, 1], [7, 8, 8, 8]));
 console.log(finishMaximumJobs([3, 2, 6], [9, 8, 9]));