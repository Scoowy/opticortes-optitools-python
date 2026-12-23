import { describe, expect, test } from "bun:test";
import { THEME_KEY, applyTheme, loadTheme, parseTheme, saveTheme } from "./theme";

function fakeRoot() {
	const attrs = new Map<string, string>();
	return {
		attrs,
		setAttribute: (k: string, v: string) => void attrs.set(k, v),
		removeAttribute: (k: string) => void attrs.delete(k),
	};
}

function fakeStorage(initial: Record<string, string> = {}) {
	const data = new Map(Object.entries(initial));
	return {
		data,
		getItem: (k: string) => data.get(k) ?? null,
		setItem: (k: string, v: string) => void data.set(k, v),
	};
}

describe("parseTheme", () => {
	test("accepts the three valid modes", () => {
		expect(parseTheme("light")).toBe("light");
		expect(parseTheme("dark")).toBe("dark");
		expect(parseTheme("system")).toBe("system");
	});

	test("falls back to system for anything else", () => {
		expect(parseTheme(null)).toBe("system");
		expect(parseTheme("")).toBe("system");
		expect(parseTheme("blue")).toBe("system");
	});
});

describe("applyTheme", () => {
	test("forces light or dark with data-theme", () => {
		const root = fakeRoot();
		applyTheme("dark", root);
		expect(root.attrs.get("data-theme")).toBe("dark");
		applyTheme("light", root);
		expect(root.attrs.get("data-theme")).toBe("light");
	});

	test("system removes the attribute so the OS decides", () => {
		const root = fakeRoot();
		applyTheme("dark", root);
		applyTheme("system", root);
		expect(root.attrs.has("data-theme")).toBe(false);
	});
});

describe("loadTheme / saveTheme", () => {
	test("defaults to system when nothing is stored", () => {
		expect(loadTheme(fakeStorage())).toBe("system");
	});

	test("round-trips the saved mode", () => {
		const storage = fakeStorage();
		saveTheme(storage, "dark");
		expect(storage.data.get(THEME_KEY)).toBe("dark");
		expect(loadTheme(storage)).toBe("dark");
	});

	test("ignores a corrupted stored value", () => {
		expect(loadTheme(fakeStorage({ [THEME_KEY]: "???" }))).toBe("system");
	});

	test("never throws when storage is unavailable", () => {
		const broken = {
			getItem: () => { throw new Error("blocked"); },
			setItem: () => { throw new Error("blocked"); },
		};
		expect(loadTheme(broken)).toBe("system");
		expect(() => saveTheme(broken, "light")).not.toThrow();
	});
});
