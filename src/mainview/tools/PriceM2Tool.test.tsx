import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PriceM2Tool } from "./PriceM2Tool";

function inputTag(html: string, id: string): string {
	const match = html.match(new RegExp(`<input[^>]*id="${id}"[^>]*>`));
	if (!match) throw new Error(`input #${id} not found`);
	return match[0];
}

describe("PriceM2Tool", () => {
	const html = renderToStaticMarkup(
		<PriceM2Tool
			initial={{
				plankLarge: "200",
				plankWidth: "100",
				plankPvp: "50",
				pieceLarge: "50",
				pieceWidth: "40",
			}}
		/>,
	);

	test("computes plank area and price per m2", () => {
		expect(inputTag(html, "plank-m2")).toContain('value="2.0000"');
		expect(inputTag(html, "plank-pm2")).toContain('value="$ 25.0000"');
	});

	test("computes piece area and its PVP", () => {
		expect(inputTag(html, "piece-m2")).toContain('value="0.2000"');
		expect(html).toContain("$ 5.00");
	});

	test("derived fields are read-only", () => {
		for (const id of ["plank-m2", "plank-pm2", "piece-m2"]) {
			expect(inputTag(html, id).toLowerCase()).toContain("readonly");
		}
	});

	test("shows $ 0.00 when the plank area is 0", () => {
		const empty = renderToStaticMarkup(<PriceM2Tool />);
		expect(empty).toContain("$ 0.00");
	});
});
