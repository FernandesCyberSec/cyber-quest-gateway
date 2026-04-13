import { describe, it, expect } from "vitest";
import { shuffleArray } from "@/shared/lib/shuffle";

describe("shuffleArray", () => {
  it("should return an array of the same length", () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffleArray(input);
    expect(result).toHaveLength(input.length);
  });

  it("should contain all original elements", () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffleArray(input);
    expect(result.sort()).toEqual(input.sort());
  });

  it("should not mutate the original array", () => {
    const input = [1, 2, 3, 4, 5];
    const copy = [...input];
    shuffleArray(input);
    expect(input).toEqual(copy);
  });

  it("should handle empty array", () => {
    expect(shuffleArray([])).toEqual([]);
  });

  it("should handle single element", () => {
    expect(shuffleArray([42])).toEqual([42]);
  });
});
