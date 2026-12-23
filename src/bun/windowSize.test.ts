import { describe, expect, test } from "bun:test";
import { MIN_WINDOW_SIZE, clampToMin } from "./windowSize";

describe("clampToMin", () => {
	test("returns null when the window is large enough", () => {
		expect(clampToMin({ width: 1200, height: 800 }, MIN_WINDOW_SIZE)).toBeNull();
		expect(clampToMin(MIN_WINDOW_SIZE, MIN_WINDOW_SIZE)).toBeNull();
	});

	test("raises both sides to the minimum", () => {
		expect(clampToMin({ width: 500, height: 300 }, MIN_WINDOW_SIZE)).toEqual(MIN_WINDOW_SIZE);
	});

	test("only raises the side that is too small", () => {
		const min = { width: 960, height: 640 };
		expect(clampToMin({ width: 800, height: 900 }, min)).toEqual({ width: 960, height: 900 });
		expect(clampToMin({ width: 1400, height: 500 }, min)).toEqual({ width: 1400, height: 640 });
	});
});
