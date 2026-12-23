import { describe, expect, test } from "bun:test";
import { CM2_PER_M2, squareMeters } from "./geometry";

describe("squareMeters", () => {
	test("converts cm x cm to m2", () => {
		expect(squareMeters(244, 122)).toBeCloseTo(2.9768, 10);
	});

	test("returns 0 when any side is 0", () => {
		expect(squareMeters(0, 122)).toBe(0);
		expect(squareMeters(244, 0)).toBe(0);
	});

	test("exposes the unit constant", () => {
		expect(CM2_PER_M2).toBe(10000);
	});
});
