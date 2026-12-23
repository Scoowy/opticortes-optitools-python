import { describe, expect, test } from "bun:test";
import { costReal, halfPlankPvp } from "./halfPlank";

describe("costReal", () => {
	test("applies a percentage discount", () => {
		expect(costReal(100, 15)).toBeCloseTo(85, 10);
	});

	test("returns the cost unchanged with 0% discount", () => {
		expect(costReal(100, 0)).toBe(100);
	});

	test("returns 0 with 100% discount", () => {
		expect(costReal(100, 100)).toBe(0);
	});

	test("keeps full precision (no intermediate rounding)", () => {
		expect(costReal(10.12345, 33.3)).toBeCloseTo(10.12345 * (1 - 0.333), 10);
	});
});

describe("halfPlankPvp", () => {
	test("is half of the real cost", () => {
		expect(halfPlankPvp(85)).toBe(42.5);
	});

	test("returns 0 for a 0 cost", () => {
		expect(halfPlankPvp(0)).toBe(0);
	});
});
