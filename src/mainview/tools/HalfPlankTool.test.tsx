import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { HalfPlankTool } from "./HalfPlankTool";

function inputTag(html: string, id: string): string {
	const match = html.match(new RegExp(`<input[^>]*id="${id}"[^>]*>`));
	if (!match) throw new Error(`input #${id} not found`);
	return match[0];
}

describe("HalfPlankTool", () => {
	const html = renderToStaticMarkup(
		<HalfPlankTool initialCost="100" initialDiscount="15" />,
	);

	test("computes the real cost from cost and discount", () => {
		expect(inputTag(html, "real-cost")).toContain('value="$ 85.0000"');
	});

	test("shows the PVP as half of the real cost", () => {
		expect(html).toContain("$ 42.5000");
	});

	test("real cost is read-only", () => {
		expect(inputTag(html, "real-cost").toLowerCase()).toContain("readonly");
	});

	test("cost and discount are editable", () => {
		expect(inputTag(html, "cost").toLowerCase()).not.toContain("readonly");
		expect(inputTag(html, "discount").toLowerCase()).not.toContain("readonly");
	});
});
