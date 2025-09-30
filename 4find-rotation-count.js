//findRotationCount
//The function finds how many times a sorted array has been rotated counter-clockwise. 
//That’s the same as finding the index of the smallest element in the rotated array.

function findRotationCount(arr) {
  let left = 0;
  let right = arr.length - 1;

  // If array is not rotated at all: first element is smaller than the last, then the array is not rotated.
  if (arr[left] < arr[right]) return 0;

  //Standard binary search loop.  mid is the middle index, next and prev help check neighbors.
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    let next = (mid + 1) % arr.length;
    let prev = (mid - 1 + arr.length) % arr.length;

    // Check if mid is the smallest element (rotation point)
    //if arr[mid] is the smallest element is true, mid is exactly the rotation count
    if (arr[mid] <= arr[next] && arr[mid] <= arr[prev]) {
      return mid;
    }

    // If left half is sorted, rotation must be in right half
    if (arr[mid] >= arr[left]) {
      left = mid + 1;
    }
    // Otherwise, rotation is in left half
    else {
      right = mid - 1;
    }
  }

  return 0; // fallback (shouldn’t reach here if input is valid rotated array)
}

module.exports = findRotationCount;

//Example
//The function is a binary search that finds the index of the smallest element in the rotated sorted array.
//That index = number of rotations.

const findRotationCount = require("./findRotationCount");

console.log(findRotationCount([15, 18, 2, 3, 6, 12])); // 2;arr[0]=15, arr[5]=12, so not sorted then skip early return
//mid=2, arr[mid]=2, pre=18, next=3, 2 is less than both neighbors, rotation count =2

console.log(findRotationCount([7, 9, 11, 12, 5]));     // 4
console.log(findRotationCount([1, 2, 3, 4, 5]));       // 0 (not rotated)
