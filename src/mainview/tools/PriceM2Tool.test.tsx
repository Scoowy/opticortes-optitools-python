import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PriceM2Tool } from "./PriceM2Tool";

/** Text of the total tile with the given test id. */
function total(html: string, id: string): string {
	const match = html.match(new RegExp(`data-testid="${id}"[^>]*>.*?<dd[^>]*>(.*?)</dd>`));
	if (!match) throw new Error(`total #${id} not found`);
	return match[1].replace(/<[^>]*>/g, "");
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
		expect(total(html, "plank-m2")).toBe("2.0000 m²");
		expect(total(html, "plank-pm2")).toBe("$ 25.0000");
	});

	test("computes piece area and its PVP", () => {
		expect(total(html, "piece-m2")).toBe("0.2000 m²");
		expect(total(html, "piece-pvp")).toBe("$ 5.00");
	});

	test("only the measures and the plank PVP are editable inputs", () => {
		const ids = [...html.matchAll(/<input[^>]*id="([^"]+)"/g)].map((m) => m[1]);
		expect(ids.sort()).toEqual(["piece-large", "piece-width", "plank-large", "plank-pvp", "plank-width"]);
	});

	test("shows $ 0.00 when the plank area is 0", () => {
		expect(total(renderToStaticMarkup(<PriceM2Tool />), "piece-pvp")).toBe("$ 0.00");
	});
});
