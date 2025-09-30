//findRotatedIndex
//Write a function called findRotatedIndex which accepts a rotated array of sorted numbers and an integer. 
//The function should return the index of num in the array. If the value is not found, return -1.


function findRotatedIndex(arr, num) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === num) return mid;

    // Check if the left half is sorted
    if (arr[left] <= arr[mid]) {
      // Does the target lie in the left half?
      if (num >= arr[left] && num < arr[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }
    // Otherwise, the right half must be sorted
    else {
      // Does the target lie in the right half?
      if (num > arr[mid] && num <= arr[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1; // not found
}

module.exports = findRotatedIndex;

//Example
findRotatedIndex([3,4,5,1,2], 1); // → 3
findRotatedIndex([3,4,5,1,2], 4); // → 1
findRotatedIndex([6,7,8,1,2,3,4,5], 8); // → 2
findRotatedIndex([6,7,8,1,2,3,4,5], 10); // → -1
