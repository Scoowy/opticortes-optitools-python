import { describe, expect, test } from "bun:test";
import { piecePvp, pricePerM2 } from "./priceM2";

describe("pricePerM2", () => {
	test("divides the plank price by its area", () => {
		expect(pricePerM2(2, 50)).toBe(25);
	});

	test("returns 0 instead of dividing by zero", () => {
		expect(pricePerM2(0, 50)).toBe(0);
	});

	test("does not round the result", () => {
		expect(pricePerM2(3, 10)).toBeCloseTo(3.3333333333, 10);
	});
});

describe("piecePvp", () => {
	test("multiplies piece area by price per m2", () => {
		expect(piecePvp(0.5, 16.8)).toBeCloseTo(8.4, 10);
	});

	test("returns 0 when the area is 0", () => {
		expect(piecePvp(0, 16.8)).toBe(0);
	});
});
