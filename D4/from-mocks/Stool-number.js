/**
 * Problem - There are infinite stools available numbered from 0, 1, 2, 3 .... and input times array with times[i] = [startTime, EndTime] and another input is an integer targetFriendIndex. Find the table number allocated to the customer with targetFriendIndex return integer representing stool number
 */

// npm install datastructures-js
const { MinHeap } = require("datastructures-js");

/**
 * times: array of [start, end]
 * targetFriendIndex: integer
 *
 * Return the stool number assigned to targetFriendIndex.
 */
function assignedStool(times, targetFriendIndex) {
  const n = times.length;

  // Attach index to each interval so we know which friend is which
  const events = times.map((t, i) => ({
    start: t[0],
    end: t[1],
    idx: i
  }));

  // Sort all friends by arrival time
  events.sort((a, b) => a.start - b.start);

  // Min-heap of occupied stools: [endTime, stoolNumber]
  const occupied = new MinHeap((a, b) => a[0] - b[0]);

  // Min-heap for free stools (just stool numbers)
  const freeStools = new MinHeap((a, b) => a - b);

  // Next fresh stool number if no free stools exist
  let nextStool = 0;

  for (const { start, end, idx } of events) {
    // ✅ Free any stools where the end time has passed
    while (!occupied.isEmpty() && occupied.peek()[0] <= start) {
      const [endTime, stoolNum] = occupied.pop();
      freeStools.push(stoolNum); // put stool back to available pool
    }

    // ✅ Assign smallest stool number available
    let assigned;

    if (!freeStools.isEmpty()) {
      // Reuse the smallest free stool
      assigned = freeStools.pop();
    } else {
      // No free stools → give out a new stool
      assigned = nextStool++;
    }

    // ✅ If this is the target friend → return their stool
    if (idx === targetFriendIndex) {
      return assigned;
    }

    // ✅ Mark this stool as occupied until end time
    occupied.push([end, assigned]);
  }

  return -1; // should never happen
}
