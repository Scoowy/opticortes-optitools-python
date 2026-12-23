import { describe, expect, test } from "bun:test";
import { closeTab, emptyTabs, openTab } from "./tabs";

describe("tabs", () => {
	test("opening a tool adds a tab and activates it", () => {
		const s = openTab(emptyTabs, "priceM2");
		expect(s.tabs).toHaveLength(1);
		expect(s.tabs[0].tool).toBe("priceM2");
		expect(s.activeId).toBe(s.tabs[0].id);
	});

	test("the same tool can be opened several times with distinct ids", () => {
		const s = openTab(openTab(emptyTabs, "halfPlank"), "halfPlank");
		expect(s.tabs).toHaveLength(2);
		expect(s.tabs[0].id).not.toBe(s.tabs[1].id);
		expect(s.activeId).toBe(s.tabs[1].id);
	});

	test("closing the active tab activates its left neighbour", () => {
		const s = openTab(openTab(emptyTabs, "priceM2"), "halfPlank");
		const closed = closeTab(s, s.tabs[1].id);
		expect(closed.tabs).toHaveLength(1);
		expect(closed.activeId).toBe(closed.tabs[0].id);
	});

	test("closing an inactive tab keeps the active one", () => {
		const s = openTab(openTab(emptyTabs, "priceM2"), "halfPlank");
		const closed = closeTab(s, s.tabs[0].id);
		expect(closed.activeId).toBe(s.tabs[1].id);
	});

	test("closing the last tab leaves no active tab", () => {
		const s = openTab(emptyTabs, "priceM2");
		expect(closeTab(s, s.tabs[0].id)).toEqual(emptyTabs);
	});

	test("closing an unknown id changes nothing", () => {
		const s = openTab(emptyTabs, "priceM2");
		expect(closeTab(s, "nope")).toEqual(s);
	});
});
