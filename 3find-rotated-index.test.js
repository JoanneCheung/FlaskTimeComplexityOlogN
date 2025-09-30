const findRotatedIndex = require("./findRotatedIndex");

describe("#findRotatedIndex", function () {
  it("finds the index of a number in a rotated sorted array", function () {
    expect(findRotatedIndex([3, 4, 1, 2], 4)).toBe(1)
    expect(findRotatedIndex([6, 7, 8, 9, 1, 2, 3, 4], 8)).toBe(2)
    expect(findRotatedIndex([6, 7, 8, 9, 1, 2, 3, 4], 3)).toBe(6)
    expect(findRotatedIndex([37, 44, 66, 102, 10, 22], 14)).toBe(-1)
    expect(findRotatedIndex([6, 7, 8, 9, 1, 2, 3, 4], 12)).toBe(-1)
  });

  it("returns -1 if the number is not found", function () {
    expect(findRotatedIndex([3, 4, 5, 1, 2], 10)).toBe(-1);
    expect(findRotatedIndex([6, 7, 8, 1, 2, 3, 4, 5], 9)).toBe(-1);
  });

  it("works on edge cases", function () {
    expect(findRotatedIndex([], 1)).toBe(-1);                // test for empty array
    expect(findRotatedIndex([1], 1)).toBe(0);                // test for single target present
    expect(findRotatedIndex([1], 2)).toBe(-1);               // test for target absent
    expect(findRotatedIndex([1, 2, 3, 4, 5], 3)).toBe(2);    // test for no rotation
  });
});
