
const findRotationCount = require("./findRotationCount");

describe("findRotationCount", function () {
  it("works on a rotated array", function () {
    expect(findRotationCount([15, 18, 2, 3, 6, 12])).toBe(2);
    expect(findRotationCount([7, 9, 11, 12, 5])).toBe(4);
    expect(findRotationCount([7, 9, 11, 12, 15])).toBe(0);
    expect(findRotationCount([4, 5, 1, 2, 3])).toBe(2);
    expect(findRotationCount([5, 1, 2, 3, 4])).toBe(1);
  });

  it("works on small arrays", function () {
    expect(findRotationCount([1])).toBe(0);
    expect(findRotationCount([2, 1])).toBe(1);
    expect(findRotationCount([1, 2])).toBe(0);
  });
});
