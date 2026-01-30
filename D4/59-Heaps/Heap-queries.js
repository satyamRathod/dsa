/**
Problem Description - 
You have an empty min heap. You are given an array A consisting of N queries. Let P denote A[i][0] and Q denote A[i][1]. There are two types of queries:
P = 1, Q = -1 : Pop the minimum element from the heap.
P = 2, 1 <= Q <= 109 : Insert Q into the heap.
Return an integer array containing the answer for all the extract min operation. If the size of heap is 0, then extract min should return -1.

Problem Constraints
1 <= N <= 105
1 <= A[i][0] <= 2
1 <= A[i][1] <= 109 or A[i][1] = -1

Input Format - The only argument A is a 2D integer array

Output Format - Return an integer array

Example Input
Input 1:
A = [[1, -1], [2, 2], [2, 1], [1, -1]]
Input 2:
A = [[2, 5], [2, 3], [2, 1], [1, -1], [1, -1]]

Example Output
Output 1:
[-1, 1]
Output 2:
[1, 3]

Example Explanation
Explanation 1:
For the first extract operation the heap is empty so it gives -1. For the second extract operation the heap contains the elements 2 and 1. Extract min returns the element 1.
Explanation 2:
The heap contains the elements 5, 3 and 1. The first extract min operation gets the element 1 and the second operation gets the element 3.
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

  heapifydown(){
    let nodeIndex = 0;
    while(nodeIndex < this.size){
      let leftChildIdx = nodeIndex << 1 + 1;
      let rightChildIdx = nodeIndex << 1 + 2;
      let smallest = nodeIndex;
      if(leftChildIdx < this.size && this.heap[leftChildIdx] < this.heap[smallest]){
        smallest = leftChildIdx;
      }
      if(rightChildIdx < this.size && this.heap[rightChildIdx] < this.heap[smallest]){
        smallest = rightChildIdx;
      }
      if(smallest !== nodeIndex){
        this.swap(nodeIndex, smallest);
        nodeIndex = smallest;
      } else {
        break;
      }
    }
  }

  pop(){
    let val = this.heap[0];
    this.swap(0, this.size - 1);
    this.heap.pop();
    this.size--;
    this.heapifydown();
    return val;
  }

}

function buildHeap(A) {
  const heap = new Heap();
  const resp = []
  for(let q of A){
      
      if(q[0] == 1){
          const val = heap.pop();
      
          resp.push(val)
      } else {
          heap.push(q[1]);
      }
  }
  return resp;
}

console.log(buildHeap([[1, -1], [2, 2], [2, 1], [1, -1]]));
console.log(buildHeap([[2, 5], [2, 3], [2, 1], [1, -1], [1, -1]]));


//this is the solution from the interviewbit working

// class Heap {
//   constructor(){
//       this.heap = [];
//   }
//   _size(){
//       return this.heap.length
//   }
//   _swap(i, j){
//       [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
//   }
//   pop(){
//       const elm = this.heap[0];
//       if(elm){
//           this._swap(this._size() - 1, 0);
//           this.heap.pop();
//           this.shiftDown();
//       }
//       return elm || -1;
//   }
//   push(value){
//       this.heap.push(value);
//       this.shiftUp();
//   }
//   shiftDown(){
//       let node = 0;
//       while(node < this._size() - 1){
          
//           const left = (node << 1) + 1
//           const right = (node << 1) + 2
//           let min = this.heap[node];
//           if(this.heap[left]){
//               if(this.heap[right]){
//                   min = Math.min(this.heap[node], this.heap[left], this.heap[right])
//               } else {
//                   min = Math.min(this.heap[node], this.heap[left])
//               }
//           }
//           if(min == this.heap[node]){
//               return;
//           }
//           let childNode = left;
//           if(min == this.heap[right]){
//               childNode = right;
//           }
//           this._swap(childNode, node)
//           node = childNode;
//       }
//   }
//   shiftUp(){
//       let node = this._size() - 1 ;
//       while(node > 0){
          
//           const parent = ((node+1) >> 1) - 1;
//           if(this.heap[parent] > this.heap[node]){
//               this._swap(parent, node);
//               node = parent;
//           } else {
//               break;
//           }
//       }

//   }
// }