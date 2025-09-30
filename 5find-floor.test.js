const findFloor = require("./findFloor");

describe("findFloor", function () {
  it("finds the floor correctly in typical cases", function () {
    expect(findFloor([1, 2, 8, 10, 10, 12, 19], 5)).toBe(2);
    expect(findFloor([1, 2, 8, 10, 10, 12, 19], 20)).toBe(19);
    expect(findFloor([1, 2, 8, 10, 10, 12, 19], 0)).toBe(-1);
    expect(findFloor([1, 2, 8, 10, 10, 12, 19], 10)).toBe(10);
    expect(findFloor([1, 2, 8, 10, 10, 12, 19], 11)).toBe(10);
  });

  it("handles small arrays", function () {
    expect(findFloor([5], 5)).toBe(5);
    expect(findFloor([5], 2)).toBe(-1);
    expect(findFloor([5], 10)).toBe(5);
  });

  it("handles edge cases", function () {
    expect(findFloor([], 5)).toBe(-1);
    expect(findFloor([1, 3, 5, 7], 6)).toBe(5);
    expect(findFloor([1, 3, 5, 7], 1)).toBe(1);
    expect(findFloor([1, 3, 5, 7], -5)).toBe(-1);
  });
});

