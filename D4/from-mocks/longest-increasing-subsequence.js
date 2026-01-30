
/**
 * Find the length of the Longest Increasing Subsequence (LIS)
 * where each element must be strictly increasing.
 *
 * @param {number[]} nums - input array
 * @return {number} length of LIS
 */
function lengthOfLIS(nums) {
  // Edge case: empty array
  if (!nums || nums.length === 0) return 0;

  /**
   * tails[i] will store the *minimum possible ending value*
   * for an increasing subsequence of length (i + 1).
   *
   * Example:
   * If tails = [2, 5, 7],
   *  - there is a subsequence of length 1 ending with 2 (best possible)
   *  - length 2 ending with 5
   *  - length 3 ending with 7
   *
   * tails is always sorted in increasing order.
   */
  const tails = [];

  // Process each number in the array
  for (const num of nums) {
    let left = 0;
    let right = tails.length;

    /**
     * Binary search:
     *
     * We find the *first* position in tails where:
     *     tails[pos] >= num
     *
     * This means num can replace tails[pos] to form a better
     * (smaller-ending) subsequence of that length.
     */
    while (left < right) {
      const mid = Math.floor((left + right) / 2);

      if (tails[mid] < num) {
        // num is bigger → LIS can extend, search right side
        left = mid + 1;
      } else {
        // num is smaller or equal → place num here
        right = mid;
      }
    }

    /**
     * After binary search:
     * - If left === tails.length, num is larger than all tails → append it
     * - Otherwise, replace tails[left] with num (a better ending value)
     */
    tails[left] = num;
  }

  /**
   * The length of tails[] is the length of the LIS.
   * This is because each index i of tails represents a subsequence
   * of length i + 1.
   */
  return tails.length;
}


// ------------------ Example Usage ------------------

console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]));
// Output: 4  (The LIS is [2, 3, 7, 18])

console.log(lengthOfLIS([0, 1, 0, 3, 2, 3]));
// Output: 4  (LIS may be [0, 1, 2, 3])

console.log(lengthOfLIS([7, 7, 7, 7]));
// Output: 1  (Only one element can be in LIS due to strict increase)


// Example:
console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])); // 4  (2, 3, 7, 18)
console.log(lengthOfLIS([0, 1, 0, 3, 2, 3]));           // 4
