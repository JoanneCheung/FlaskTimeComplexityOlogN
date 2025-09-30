
const sortedFrequency = require("./sorted-frequency");

describe("#sortedFrequency", function () {
  it("counts the occurrences of a number in a sorted array", function () {
    expect(sortedFrequency([1, 2, 2, 2, 3, 4], 2)).toBe(3);
    expect(sortedFrequency([1, 1, 2, 3, 3, 3, 3, 4], 3)).toBe(4);
    expect(sortedFrequency([1, 2, 3, 4, 5], 6)).toBe(0);
    expect(sortedFrequency([5, 5, 5, 5], 5)).toBe(4);
  });

  it("works on edge cases", function () {
    expect(sortedFrequency([], 5)).toBe(0);                // test for empty array
    expect(sortedFrequency([1, 2, 3, 4, 5], 1)).toBe(1);   // test for target at start
    expect(sortedFrequency([1, 2, 3, 4, 5], 5)).toBe(1);   // test for target at end
    expect(sortedFrequency([7], 7)).toBe(1);               // test for single element array
    expect(sortedFrequency([7], 8)).toBe(0);               // test for target not found
  });
});


