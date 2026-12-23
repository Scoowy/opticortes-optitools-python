import { describe, expect, test } from "bun:test";
import { computeCutPlan } from "./cutPlan";

const box = { width: 400, height: 200 };

describe("computeCutPlan", () => {
	test("returns null without a valid plank", () => {
		expect(computeCutPlan(0, 100, 10, 10, box)).toBeNull();
		expect(computeCutPlan(100, 0, 10, 10, box)).toBeNull();
	});

	test("fits the plank in the box keeping its aspect ratio", () => {
		const plan = computeCutPlan(200, 100, 0, 0, box)!;
		expect(plan.plank.width / plan.plank.height).toBeCloseTo(2, 10);
		expect(plan.plank.width).toBeLessThanOrEqual(box.width);
		expect(plan.plank.height).toBeLessThanOrEqual(box.height);
	});

	test("limits the plank by the tighter box side", () => {
		const tall = computeCutPlan(100, 400, 0, 0, box)!;
		expect(tall.plank.height).toBe(box.height);
	});

	test("draws the piece with the same scale as the plank", () => {
		const plan = computeCutPlan(200, 100, 100, 50, box)!;
		expect(plan.piece!.width / plan.plank.width).toBeCloseTo(0.5, 10);
		expect(plan.piece!.height / plan.plank.height).toBeCloseTo(0.5, 10);
		expect(plan.fits).toBe(true);
		expect(plan.rotated).toBe(false);
	});

	test("reports the used share of the plank area", () => {
		const plan = computeCutPlan(200, 100, 100, 50, box)!;
		expect(plan.usedPercent).toBeCloseTo(25, 10);
	});

	test("rotates the piece when it only fits turned 90 degrees", () => {
		const plan = computeCutPlan(200, 100, 90, 150, box)!;
		expect(plan.fits).toBe(true);
		expect(plan.rotated).toBe(true);
		expect(plan.piece!.width).toBeGreaterThan(plan.piece!.height);
	});

	test("flags a piece larger than the plank and hides it", () => {
		const plan = computeCutPlan(200, 100, 300, 300, box)!;
		expect(plan.fits).toBe(false);
		expect(plan.piece).toBeNull();
	});

	test("has no piece when its dimensions are empty", () => {
		const plan = computeCutPlan(200, 100, 0, 50, box)!;
		expect(plan.piece).toBeNull();
		expect(plan.fits).toBe(true);
	});
});
