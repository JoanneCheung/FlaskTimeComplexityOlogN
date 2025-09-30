//countZeroes
//Given an array of 1s and 0s which has all 1s first followed by all 0s, 
//write a function called countZeroes, which returns the number of zeroes in the array.

function countZeroes(arr) {
  let left = 0;
  let right = arr.length - 1;
  let firstZeroIndex = -1;

  // Binary search to find the first 0 in the array
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === 0) {
      firstZeroIndex = mid;
      right = mid - 1;  // keep searching left for earlier zero
    } else {
      left = mid + 1;   // move right if we’re still in the 1’s zone
    }
  }

  if (firstZeroIndex === -1) return 0; // no zeroes at all
  return arr.length - firstZeroIndex;  // total zeroes
}

module.exports = countZeroes;

//countZeroes([1,1,1,1,0,0]) // 2
countZeroes([1,0,0,0,0]) // 4
countZeroes([0,0,0]) // 3
countZeroes([1,1,1,1]) // 0