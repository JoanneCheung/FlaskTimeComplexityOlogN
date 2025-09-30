//findFloor
//Write a function called findFloor which accepts a sorted array and a value x, and returns the floor of x in the array. 
//The floor of x in an array is the largest element in the array which is smaller than or equal to x. 
//If the floor does not exist, return -1.

function findFloor(arr, x) {
  let left = 0;
  let right = arr.length - 1;
  let floor = -1; // default if no floor exists

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === x) {
      // Exact match → that's the floor
      return arr[mid];
    } else if (arr[mid] < x) {
      // Candidate for floor, but maybe there's a larger one
      floor = arr[mid];
      left = mid + 1;
    } else {
      // arr[mid] > x → floor must be on the left
      right = mid - 1;
    }
  }

  return floor;
}

module.exports = findFloor;


//Examples
//If arr[mid] === x, then x itself is the floor.
//If arr[mid] > x, move left since floor must be smaller.

findFloor([1, 2, 8, 10, 10, 12, 19], 5)   // → 2
findFloor([1, 2, 8, 10, 10, 12, 19], 20)  // → 19 If arr[mid] < x, update floor = arr[mid] and move right to try to find a closer one.
findFloor([1, 2, 8, 10, 10, 12, 19], 0)   // → -1 If no candidate found, return -1.





