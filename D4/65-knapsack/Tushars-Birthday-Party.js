/**
 * Problem Description

As it is Tushar's Birthday on March 1st, he decided to throw a party to all his friends at TGI Fridays in Pune. Given are the eating capacity of each friend, filling capacity of each dish and cost of each dish. A friend is satisfied if the sum of the filling capacity of dishes he ate is equal to his capacity. Find the minimum cost such that all of Tushar's friends are satisfied (reached their eating capacity).
NOTE:
Each dish is supposed to be eaten by only one person. Sharing is not allowed.
Each friend can take any dish unlimited number of times.
There always exists a dish with filling capacity 1 so that a solution always exists.

Problem Constraints
|A| <= 1000
|B| <= 1000
|C| <= 1000

Input Format
- First Argument is vector A, denoting eating capacities
- Second Argument is vector B, denoting filling capacities
- Third Argument is vector C, denoting cost

Output Format
- Return a single integer, the answer to the problem

Example Input

Input 1:
A = [2, 4, 6]
B = [2, 1, 3]
C = [2, 5, 3]

Input 2:
A = [2]
B = [1]
C = [2]


Example Output

Output 1: 12
Output 2: 4

Example Explanation

Explanation 1:
  First friend takes dish 1, Second friend takes dish 1 twice and third friend takes dish 3 twice.
So 2 + 2*2 + 3*2 = 12.

Explanation 2: Only way is to take 2 dishes of cost 2, hence 4.
 */
//param A : array of integers eating capacities
//param B : array of integers filling capacities
//param C : array of integers cost
//return an integer
function birthdayParty(A, B, C) {
  return birthdayParty(A, B, C);
}

console.log(birthdayParty([2, 4, 6], [2, 1, 3], [2, 5, 3]));
console.log(birthdayParty([2], [1], [2]));

function birthdayParty(friends, dishCapacity, dishCost) {
  const MOD = 1000000007;

  // Function to calculate minimum cost for a single friend
  function minCostForCapacity(capacity) {
    const dp = new Array(capacity + 1).fill(Infinity);
    dp[0] = 0; // base case: cost 0 for capacity 0

    for (let c = 1; c <= capacity; c++) {
      for (let i = 0; i < dishCapacity.length; i++) {
        if (c - dishCapacity[i] >= 0) {
          dp[c] = Math.min(dp[c], dp[c - dishCapacity[i]] + dishCost[i]);
        }
      }
    }
    return dp[capacity];
  }

  // Calculate total cost for all friends
  let totalCost = 0;
  for (let i = 0; i < friends.length; i++) {
    totalCost = (totalCost + minCostForCapacity(friends[i])) % MOD;
  }

  return totalCost;
}
