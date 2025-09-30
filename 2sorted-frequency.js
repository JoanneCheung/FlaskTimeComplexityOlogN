//sortedFrequency
//Given a sorted array and a number
//write a function called sortedFrequency that counts the occurrences of the number in the array

//Purpose: Given a sorted array, count how many times target appears.
//Every time it finds target, it stores that index in result, then keeps searching left (right = mid - 1) 
//to see if there’s an earlier occurrence.


function sortedFrequency(arr, target) {
  if (!arr || arr.length === 0) return 0;

  const first = findFirst(arr, target);
  if (first === -1) {
    // target not in array
    return 0;
  }
  const last = findLast(arr, target);

  return last - first + 1;
}

// Helper: find the first index where arr[idx] === target, or -1 if not found
//At the end, result holds the leftmost index of target, or -1 if not found.

function findFirst(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let result = -1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      result = mid;
      // Try to go left to see if there is an earlier occurrence
      right = mid - 1;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return result;
}

// Helper: find the last index where arr[idx] === target, or -1 if not found
// Similar to findFirst, but instead of searching left, it searches right (left = mid +1)
// after finding target.  This ensures it finds the last occurence of the target.

function findLast(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let result = -1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      result = mid;
      // Try to go right to see if there's a later occurrence
      left = mid + 1;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return result;
}

// Export if using in Node / test file
module.exports = sortedFrequency;

sortedFrequency([1, 2, 2, 2, 3, 4], 2);  // → 3  
sortedFrequency([1, 1, 2, 3, 3, 3, 3, 4], 3);  // → 4  
sortedFrequency([1, 2, 3, 4, 5], 6);  // → 0 (6 is not present)  
sortedFrequency([], 5);  // → 0  
sortedFrequency([5, 5, 5, 5], 5);  // → 4  
