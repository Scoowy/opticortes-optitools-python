import { describe, expect, test } from "bun:test";
import { formatMoney, formatNumber, toNumber } from "./format";

describe("format", () => {
	test("formatMoney rounds only for display", () => {
		expect(formatMoney(8.4, 2)).toBe("$ 8.40");
		expect(formatMoney(42.5, 4)).toBe("$ 42.5000");
		expect(formatMoney(1 / 3, 2)).toBe("$ 0.33");
	});

	test("formatNumber uses fixed decimals", () => {
		expect(formatNumber(2, 4)).toBe("2.0000");
	});

	test("toNumber parses user text and falls back to 0", () => {
		expect(toNumber("12.5")).toBe(12.5);
		expect(toNumber("")).toBe(0);
		expect(toNumber("abc")).toBe(0);
		expect(toNumber("-3")).toBe(0);
	});
});
