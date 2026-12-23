import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import App from "./App";

describe("App", () => {
	const html = renderToStaticMarkup(<App />);

	test("shows a home screen with a card per tool when no tab is open", () => {
		expect(html).toContain("Bienvenido");
		expect((html.match(/data-testid="tool-card"/g) ?? []).length).toBe(2);
	});

	test("lists both tools in the sidebar", () => {
		expect(html).toContain("Precio por m²");
		expect(html).toContain("Media plancha");
	});

	test("renders no tab strip until a tool is opened", () => {
		expect(html).not.toContain('role="tablist"');
	});
});

describe("theme selector", () => {
	const html = renderToStaticMarkup(<App />);

	test("offers light, dark and system modes", () => {
		for (const label of ["Claro", "Oscuro", "Sistema"]) {
			expect(html).toContain(`aria-label="${label}"`);
		}
	});

	test("system is selected by default", () => {
		expect(html).toMatch(/aria-label="Sistema"[^>]*aria-pressed="true"/);
		expect(html).toMatch(/aria-label="Claro"[^>]*aria-pressed="false"/);
	});
});
