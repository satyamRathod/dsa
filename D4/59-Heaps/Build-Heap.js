/** Problem Description
Problem Description
Given an array A of N integers, convert that array into a min heap and return the array.
NOTE: A min heap is a binary tree where every node has a value less than or equal to its children.

Problem Constraints

1 ≤ N ≤ 105
0 ≤ A[i] ≤ 109

Input Format - First and only argument of input contains a single integer array A of length N.



Output Format - Return the reordered array A such that it forms a min heap.

Example Input - Input 1:
A = [5, 13, -2, 11, 27, 31, 0, 19]


Example Output - Output 1:

Output 1:

A = [-2, 5, 0, 13, 11, 19, 27, 31]


Example Explanation - Explanation 1:

One possible Heap is
  
                -2
               /    \
             5       0
            / \    /  \
          13  11  19   27
          /
        31

It can be seen that each parent has a value smaller than its children. Hence it is a Valid Heap.

The Heap in the Array format is [-2, 5, 0, 13, 11, 19, 27, 31].

Some more possible heaps are  [-2, 0, 5, 13, 11, 27, 19, 31], [-2, 5, 0, 11, 27, 13, 19, 31], etc. 
You can return any possible Valid Heap Structure.

 */

class Heap {
  constructor(){
    this.heap = [];
    this.size = 0;
  }

  swap(i, j){
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  heapifyup(){
    let nodeIndex = this.size - 1;
    let parentIndex = (nodeIndex - 1) >> 1; //right shift by 1 is same as dividing by 2
    while(parentIndex >= 0 && this.heap[parentIndex] > this.heap[nodeIndex]){
      this.swap(parentIndex, nodeIndex);
      nodeIndex = parentIndex;
      parentIndex = (nodeIndex - 1) >> 1;
    }
  }

  push(val){
    this.heap.push(val);
    this.size++;
    this.heapifyup()
  }

}

function buildHeap(A) {
  const heap = new Heap();
  for(let num of A){
    heap.push(num);
  }
  return heap.heap;
}

console.log(buildHeap([5, 13, -2, 11, 27, 31, 0, 19]));


// using entire array - the optimised solution O(N)

class Heaps {
  constructor(arr = []) {
    this.heap = arr;
    this.size = arr.length;
    this.buildHeap();
  }

  swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }
  

  // heapifyDown from index i
  heapifyDown(i) {
    
      let left = 2 * i + 1;
      let right = 2 * i + 2;
      let smallest = i;

      if (left < this.size && this.heap[left] < this.heap[smallest]) {
        smallest = left;
      }
      if (right < this.size && this.heap[right] < this.heap[smallest]) {
        smallest = right;
      }

      if (smallest !== i) {
        this.swap(i, smallest);
        i = smallest;
      } 
    
  }

  // Bottom-up heapify
  buildHeap() {
    // Start from last parent and heapify down
    for (let i = Math.floor(this.size / 2) - 1; i >= 0; i--) {
      this.heapifyDown(i);
    }
  }
}

function buildHeap(A) {
  const heap = new Heaps(A);
  return heap.heap;
}

console.log(buildHeap([5, 13, -2, 11, 27, 31, 0, 19]));