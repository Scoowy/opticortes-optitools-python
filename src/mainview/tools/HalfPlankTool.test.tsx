import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { HalfPlankTool } from "./HalfPlankTool";

function total(html: string, id: string): string {
	const match = html.match(new RegExp(`data-testid="${id}"[^>]*>.*?<dd[^>]*>(.*?)</dd>`));
	if (!match) throw new Error(`total #${id} not found`);
	return match[1].replace(/<[^>]*>/g, "");
}

describe("HalfPlankTool", () => {
	const html = renderToStaticMarkup(<HalfPlankTool initialCost="100" initialDiscount="15" />);

	test("computes the real cost from cost and discount", () => {
		expect(total(html, "real-cost")).toBe("$ 85.0000");
	});

	test("shows the PVP as half of the real cost", () => {
		expect(total(html, "half-pvp")).toBe("$ 42.5000");
	});

	test("real cost is calculated, never an input", () => {
		expect(html).not.toMatch(/<input[^>]*id="real-cost"/);
	});

	test("only cost and discount are editable", () => {
		const ids = [...html.matchAll(/<input[^>]*id="([^"]+)"/g)].map((m) => m[1]);
		expect(ids.sort()).toEqual(["cost", "discount"]);
	});
});
