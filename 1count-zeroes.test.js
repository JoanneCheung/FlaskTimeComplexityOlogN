const countZeroes = require("./count-zeroes");

describe("#countZeroes", function () {
  it("counts the number of zeroes", function () {
    expect(countZeroes([1, 1, 1, 1, 0, 0])).toBe(2);
    expect(countZeroes([1, 0, 0, 0, 0])).toBe(4);
    expect(countZeroes([0, 0, 0])).toBe(3);
    expect(countZeroes([1, 1, 1, 1])).toBe(0);
  });

  it("works on an empty array", function () {
    expect(countZeroes([])).toBe(0);
  });

  it("works when all are ones", function () {
    expect(countZeroes([1, 1, 1, 1, 1])).toBe(0);
  });

  it("works when all are zeroes", function () {
    expect(countZeroes([0, 0, 0, 0, 0])).toBe(5);
  });
});
